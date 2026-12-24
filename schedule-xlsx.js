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
    return `<col min="${i+1}" max="${i+1}" width="${size}" customWidth="1"/>`;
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
    ['xl/workbook.xml',xmlHead+`<workbook xmlns="${sheetNs}" xmlns:r="${relNs}"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${sheets.map((sheet,i)=>`<sheet name="${xmlText(sheet.name)}" sheetId="${ids[i]}" r:id="rId${ids[i]}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels',xmlHead+`<Relationships xmlns="${pkgRel}">${ids.map(id=>`<Relationship Id="rId${id}" Type="${relNs}/worksheet" Target="worksheets/sheet${id}.xml"/>`).join('')}<Relationship Id="rId${ids.length+1}" Type="${relNs}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml',styles],
    ...sheets.map((sheet,i)=>[`xl/worksheets/sheet${ids[i]}.xml`,worksheet(sheet)]),
  ]);
}
