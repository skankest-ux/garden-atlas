const xmlHead='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const xmlText=value=>String(value??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
const sheetNs='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const relNs='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const pkgRel='http://schemas.openxmlformats.org/package/2006/relationships';
const encode=new TextEncoder();

function columnName(index){
  let name='';
  for(let n=index+1;n>0;n=Math.floor((n-1)/26))name=String.fromCharCode(65+(n-1)%26)+name;
  return name;
}

function worksheet(sheet){
  const rows=[sheet.headers,...sheet.rows];
  const last=columnName(sheet.headers.length-1);
  const range=`A1:${last}${rows.length}`;
  const cols=sheet.headers.map((text,i)=>{
    const size=sheet.widths?.[i]??Math.min(33,Math.max(13,text.length+3));
    return `<col min="${i+1}" max="${i+1}" width="${size}" customWidth="1"${sheet.hiddenColumns?.includes(i)?' hidden="1"':''}/>`;
  }).join('');
  const contents=rows.map((row,i)=>`<row r="${i+1}"${i===0?' ht="23" customHeight="1"':''}>${row.map((value,j)=>{
    if(value==null||value==='')return '';
    const cell=`${columnName(j)}${i+1}`;
    const style=i===0?1:sheet.money?.includes(j)?2:0;
    return typeof value==='number'&&Number.isFinite(value)
      ?`<c r="${cell}" s="${style}"><v>${value}</v></c>`
      :`<c r="${cell}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xmlText(value)}</t></is></c>`;
  }).join('')}</row>`).join('');
  return xmlHead+`<worksheet xmlns="${sheetNs}"><dimension ref="${range}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${cols}</cols><sheetData>${contents}</sheetData><autoFilter ref="${range}"/></worksheet>`;
}

function crc32(bytes){
  let crc=0xffffffff;
  for(const byte of bytes){
    crc^=byte;
    for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  }
  return (crc^0xffffffff)>>>0;
}

function zipXml(entries){
  const chunks=[],central=[];
  let offset=0,centralSize=0;
  for(const [path,xml] of entries){
    const name=encode.encode(path),data=encode.encode(xml),crc=crc32(data);
    const local=new Uint8Array(30+name.length),header=new DataView(local.buffer);
    header.setUint32(0,0x04034b50,true);header.setUint16(4,20,true);header.setUint16(12,33,true);
    header.setUint32(14,crc,true);header.setUint32(18,data.length,true);header.setUint32(22,data.length,true);
    header.setUint16(26,name.length,true);local.set(name,30);
    chunks.push(local,data);
    const dir=new Uint8Array(46+name.length),directory=new DataView(dir.buffer);
    directory.setUint32(0,0x02014b50,true);directory.setUint16(4,20,true);directory.setUint16(6,20,true);directory.setUint16(14,33,true);
    directory.setUint32(16,crc,true);directory.setUint32(20,data.length,true);directory.setUint32(24,data.length,true);
    directory.setUint16(28,name.length,true);directory.setUint32(42,offset,true);dir.set(name,46);
    central.push(dir);centralSize+=dir.length;
    offset+=local.length+data.length;
  }
  const end=new Uint8Array(22),footer=new DataView(end.buffer);
  footer.setUint32(0,0x06054b50,true);footer.setUint16(8,entries.length,true);footer.setUint16(10,entries.length,true);
  footer.setUint32(12,centralSize,true);footer.setUint32(16,offset,true);
  return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}

export function scheduleWorkbook(sheets){
  const contentType='application/vnd.openxmlformats-officedocument.spreadsheetml';
  const ids=sheets.map((_,i)=>i+1);
  const styles=xmlHead+`<styleSheet xmlns="${sheetNs}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF355143"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="2" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  return zipXml([
    ['[Content_Types].xml',xmlHead+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${contentType}.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${contentType}.styles+xml"/>${ids.map(id=>`<Override PartName="/xl/worksheets/sheet${id}.xml" ContentType="${contentType}.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels',xmlHead+`<Relationships xmlns="${pkgRel}"><Relationship Id="rId1" Type="${relNs}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml',xmlHead+`<workbook xmlns="${sheetNs}" xmlns:r="${relNs}"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${sheets.map((sheet,i)=>`<sheet name="${xmlText(sheet.name)}" sheetId="${ids[i]}" r:id="rId${ids[i]}"${sheet.hidden?' state="veryHidden"':''}/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels',xmlHead+`<Relationships xmlns="${pkgRel}">${ids.map(id=>`<Relationship Id="rId${id}" Type="${relNs}/worksheet" Target="worksheets/sheet${id}.xml"/>`).join('')}<Relationship Id="rId${ids.length+1}" Type="${relNs}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml',styles],
    ...sheets.map((sheet,i)=>[`xl/worksheets/sheet${ids[i]}.xml`,worksheet(sheet)]),
  ]);
}

const scheduleFileLimit=24*1024*1024;
async function openScheduleZip(file){
  if(file.size>scheduleFileLimit)throw Error('Choose an .xlsx workbook under 24 MB.');
  const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer),decoder=new TextDecoder();
  const u16=i=>view.getUint16(i,true);
  const u32=i=>view.getUint32(i,true);
  let end=bytes.length-22;
  while(end>=Math.max(0,bytes.length-65557)&&(u32(end)!==0x06054b50||end+22+u16(end+20)!==bytes.length))end--;
  if(end<0||end<bytes.length-65557||u32(end)!==0x06054b50||u16(end+4)||u16(end+6))throw Error('Choose a valid, unencrypted .xlsx workbook.');
  let cursor=u32(end+16);
  const entries=new Map();
  for(let i=0;i<u16(end+10);i++){
    if(u32(cursor)!==0x02014b50)throw Error('The workbook archive is damaged.');
    const nameSize=u16(cursor+28),packed=u32(cursor+20),size=u32(cursor+24);
    const offset=u32(cursor+42),compression=u16(cursor+10),flags=u16(cursor+8);
    const name=decoder.decode(bytes.subarray(cursor+46,cursor+46+nameSize));
    if(!entries.has(name))entries.set(name,{offset,size,packed,compression,flags});
    cursor+=46+nameSize+u16(cursor+30)+u16(cursor+32);
  }
  return async function readWorkbookFile(name){
    const record=entries.get(name);
    if(!record)return null;
    const {offset,size,packed,compression,flags}=record;
    if(flags&1||size>scheduleFileLimit||u32(offset)!==0x04034b50)throw Error('The workbook contains a protected or oversized sheet.');
    const start=offset+30+u16(offset+26)+u16(offset+28);
    if(start+packed>bytes.length)throw Error('The workbook archive is truncated.');
    const data=bytes.subarray(start,start+packed);
    if(compression===0){
      if(packed!==size)throw Error('The workbook contains an invalid sheet.');
      return decoder.decode(data);
    }
    if(compression!==8)throw Error('Save the file as a standard Excel .xlsx workbook.');
    const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    let length=0,xml='';
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      length+=value.length;
      if(length>size){await reader.cancel();throw Error('The workbook contains an oversized sheet.');}
      xml+=decoder.decode(value,{stream:true});
    }
    if(length!==size)throw Error('The workbook contains an incomplete sheet.');
    return xml+decoder.decode();
  };
}

const workbookTags=(node,tag)=>Array.from(node.getElementsByTagNameNS('*',tag));
function parseWorkbookXml(xml){
  if(!xml||/<!DOCTYPE/i.test(xml))throw Error('The workbook is missing a required worksheet.');
  const doc=new DOMParser().parseFromString(xml,'application/xml');
  if(doc.getElementsByTagName('parsererror').length)throw Error('The workbook contains invalid worksheet XML.');
  return doc;
}
function workbookText(node){
  return workbookTags(node,'t').filter(text=>text.parentElement?.localName!=='rPh').map(text=>text.textContent).join('');
}
function parseScheduleWorksheet(xml,strings){
  return workbookTags(parseWorkbookXml(xml),'row').map(row=>{
    const values=[];
    for(const cell of workbookTags(row,'c')){
      const column=/^([A-Z]+)[0-9]+$/.exec(cell.getAttribute('r'))?.[1];
      if(!column||column.length>3)continue;
      const index=[...column].reduce((n,ch)=>n*26+ch.charCodeAt(0)-64,0)-1;
      const raw=workbookTags(cell,'v')[0]?.textContent;
      const type=cell.getAttribute('t');
      if(type==='inlineStr')values[index]=workbookText(cell);
      else if(type==='s'){
        if(!Number.isInteger(+raw)||strings[+raw]===undefined)throw Error('The workbook has an invalid text reference.');
        values[index]=strings[+raw];
      }else if(type==='e'||(raw===undefined&&workbookTags(cell,'f').length))values[index]=null;
      else if(type==='b')values[index]=raw==='1'?'TRUE':'FALSE';
      else values[index]=raw??'';
    }
    return values;
  });
}

export async function readScheduleWorkbook(file,names){
  const read=await openScheduleZip(file);
  const workbook=parseWorkbookXml(await read('xl/workbook.xml'));
  const relations=parseWorkbookXml(await read('xl/_rels/workbook.xml.rels'));
  const byId=new Map(workbookTags(relations,'Relationship').filter(rel=>rel.getAttribute('TargetMode')!=='External')
    .map(rel=>[rel.getAttribute('Id'),rel.getAttribute('Target')]));
  const zipPath=path=>{
    if(!path||/[:\\?#]/.test(path))throw Error('The workbook contains an invalid worksheet location.');
    return new URL(path,'https://workbook.invalid/xl/workbook.xml').pathname.slice(1);
  };
  const textRel=workbookTags(relations,'Relationship').find(rel=>rel.getAttribute('Type')?.endsWith('/sharedStrings'));
  const shared=await read(textRel?zipPath(textRel.getAttribute('Target')):'xl/sharedStrings.xml');
  const strings=shared?workbookTags(parseWorkbookXml(shared),'si').map(workbookText):[];
  const output=new Map();
  for(const sheet of workbookTags(workbook,'sheet')){
    const name=sheet.getAttribute('name');
    if(!names.includes(name))continue;
    const key=Array.from(sheet.attributes).find(attr=>attr.localName==='id'&&attr.namespaceURI)?.value;
    output.set(name,parseScheduleWorksheet(await read(zipPath(byId.get(key))),strings));
  }
  return output;
}
