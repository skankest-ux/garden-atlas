import {plantKey,plantIdentity,plantGroupName,plantSymbolCode,plantStatus,plantKinds} from './plant-tools.js?v=8476f0132229';
import {plantCareFor,plantWaterLevel} from './plant-care.js?v=8995678d7dc2';

const scheduleNameOrder=new Intl.Collator(undefined,{numeric:true}).compare;
export function scheduleGroups(plants,inventory=[]){
  const grouped=new Map();
  const byStock=new Map();
  for(const plant of plants){
    const key=plantIdentity(plant);
    if(!grouped.has(key))grouped.set(key,{key,plant:{...plant,name:plantGroupName(plant.varietyName||plant.name)},items:[],stock:[],existing:0,proposed:0,offsite:0});
    const entry=grouped.get(key);
    entry.items.push(plant);
    if(plant.inventoryKey&&!byStock.has(plant.inventoryKey))byStock.set(plant.inventoryKey,entry);
    if(plant.neighbor)entry.offsite++;
    else entry[plant.status]++;
  }
  for(const record of inventory){
    const key=plantIdentity(record);
    const mapped=byStock.get(record.key)??grouped.get(key);
    if(mapped){mapped.stock.push(record);continue;}
    grouped.set(key,{key,plant:record,items:[],stock:[record],existing:0,proposed:0,offsite:0});
  }
  return [...grouped.values()].sort((a,b)=>scheduleNameOrder(a.plant.name,b.plant.name));
}

export function indexScheduleStock(inventory){
  const byKey=new Map(),byName=new Map();
  for(const row of inventory){
    const name=plantKey(row.name);
    // Keep the first match for each lookup, including duplicate purchases.
    if(!byKey.has(row.key))byKey.set(row.key,row);
    if(!byName.has(name))byName.set(name,row);
  }
  return plant=>byKey.get(plant.inventoryKey)??byName.get(plantKey(plant.name));
}

export function scheduleNeeds(plant,stock){
  const care=plantCareFor(plant)??(!plant.botanical&&stock?plantCareFor(stock):null);
  return [plant.sunNeed||stock?.sunNeed||care?.profile.light.join(' / ')||'',
    plant.waterNeed||stock?.waterNeed||(care?plantWaterLevel(care.profile):'')];
}

export function scheduleSheets(plants,inventory){
  const grouped=scheduleGroups(plants,inventory),stockFor=indexScheduleStock(inventory);
  const scheduleRows=grouped.map(group=>{
    const p=group.plant;
    const needs=(group.items.length?group.items:group.stock).map(p=>scheduleNeeds(p,stockFor(p)));
    const combined=[0,1].map(i=>needs.every(n=>n[i]===needs[0][i])?needs[0][i]:'Varies');
    return [plantSymbolCode(p),p.name,...combined,p.kind,group.items.length,group.existing,group.proposed,group.offsite,
      group.stock.length?group.stock.reduce((sum,record)=>sum+(Number(record.qty)||0),0):'',
      group.items.length?Math.max(...group.items.map(p=>p.height)):'',
      group.items.length?Math.max(...group.items.map(p=>p.width)):'',
      group.items.length?Math.max(...group.items.map(p=>p.matureWidth)):'',
      p.botanical??stockFor(p)?.botanical??'',group.key];
  });
  const details=[...plants].sort((a,b)=>scheduleNameOrder(a.name,b.name));
  const detailRows=details.map(p=>{
    const stock=stockFor(p);
    return [p.id,plantSymbolCode(p),p.name,...scheduleNeeds(p,stock),p.kind,plantStatus(p),1,
      p.location??stock?.location??'',p.height,p.width,p.matureWidth,p.crownBase,p.evergreen?'Evergreen':'Deciduous',
      p.season??stock?.season,p.year??stock?.year,p.source??stock?.source,p.purchaseSize??stock?.purchaseSize,
      p.x,p.y,p.estimated?'Estimated':'Confirmed',p.note??'',p.botanical??stock?.botanical??'',''];
  });
  const inventoryRows=inventory.map(p=>[p.name,...scheduleNeeds(p),p.kind,p.evergreen?'Evergreen':'Deciduous',
    p.location,p.qty,p.season,p.year,p.source,p.purchaseSize,p.cost,p.botanical,p.key]);
  return [
    {name:'Plant schedule',headers:['Key','Plant','Sun','Water','Type','On plan','Existing','Proposed','Off-site','Qty listed','Max height (ft)','Max spread (ft)','Max mature spread (ft)','Botanical name','Group ID'],rows:scheduleRows,records:grouped,widths:[9,42,35,35,14,11,11,11,10,11,17,17,21,35],hiddenColumns:[14]},
    {name:'Plant details',headers:['Plan ID','Key','Plant','Sun','Water','Type','Status','Qty','Location','Height (ft)','Spread (ft)','Mature spread (ft)','Canopy base (ft)','Foliage','Season planted','Year planted','Source','Purchase size','East (ft)','South (ft)','Dimensions','Notes','Botanical name','Action'],rows:detailRows,records:details,widths:[29,9,43,35,35,13,13,9,24,13,13,18,16,15,15,14,27,15,13,13,15,72,36]},
    {name:'Inventory reference',headers:['Plant','Sun','Water','Type','Foliage','Location','Qty listed','Season planted','Year planted','Source','Purchase size','Cost as listed','Botanical name','Inventory ID'],rows:inventoryRows,records:inventory,widths:[53,35,35,14,14,27,12,16,14,28,17,16,42],money:[11],hiddenColumns:[13]},
  ];
}

const scheduleIdHeaders=['Group ID','Plan ID','Inventory ID'];

export function scheduleExportSheets(plants,inventory,exportId){
  const sheets=scheduleSheets(plants,inventory);
  const baseline=sheets.flatMap((sheet,index)=>sheet.rows.map((row,i)=>{
    const members=index===0?sheet.records[i]:null;
    return [sheet.name,row[sheet.headers.indexOf(scheduleIdHeaders[index])],
      JSON.stringify(row.map(value=>value??'')),
      members?JSON.stringify({plants:members.items.map(p=>p.id),inventory:members.stock.map(p=>p.key)}):''];
  }));
  return [...sheets,
    {name:'How to import',headers:['Edit the Excel workbook and import it into Garden Atlas'],rows:[
      ['Plant schedule: edit names, botanical names, type, sun and water for a whole group.'],
      ['Plant details: edit an individual plant. Add a row with a blank Plan ID, plant name, type, height, spread, east and south coordinates to place a new plant.'],
      ['To remove a mapped plant, type Delete in its Action cell. A missing row keeps the current plant.'],
      ['Inventory reference: edit the purchase details, type, foliage and care of an existing inventory entry.'],
      ['Counts, maximum dimensions and symbol codes are calculated. Keep the ID columns and the hidden snapshot sheet.'],
      ['Sort or move rows and columns with their headers and IDs. Save the workbook as .xlsx.'],
    ],widths:[124]},
    {name:'Export snapshot',hidden:true,headers:['Sheet','ID','Values','Members'],rows:[['Workbook',exportId,'[]'],...baseline]},
  ];
}

const groupImportFields={'Plant':'name','Sun':'sunNeed','Water':'waterNeed','Type':'kind','Botanical name':'botanical'};
const stockImportFields={...groupImportFields,'Foliage':'evergreen','Location':'location','Qty listed':'qty',
  'Season planted':'season','Year planted':'year','Source':'source','Purchase size':'purchaseSize','Cost as listed':'cost'};
const detailImportFields={...groupImportFields,'Status':'status','Location':'location','Height (ft)':'height',
  'Spread (ft)':'width','Mature spread (ft)':'matureWidth','Canopy base (ft)':'crownBase','Foliage':'evergreen',
  'Season planted':'season','Year planted':'year','Source':'source','Purchase size':'purchaseSize',
  'East (ft)':'x','South (ft)':'y','Dimensions':'estimated','Notes':'note'};
const scheduleImportFields=[groupImportFields,detailImportFields,stockImportFields];
const scheduleLimits={height:[0,250],width:[.01,250],matureWidth:[.01,250],crownBase:[0,250],
  x:[-100000,100000],y:[-100000,100000],year:[1,9999],qty:[0,1000000],cost:[0,1000000]};
const scheduleCellText=value=>String(value??'').trim();

function importedScheduleValue(value,key){
  if(value===null)throw Error('Replace formula errors and formulas without saved values with plain values.');
  const text=scheduleCellText(value);
  if(Object.hasOwn(scheduleLimits,key)){
    if(!text&&['year','qty','cost'].includes(key))return '';
    const number=Number(text),[low,high]=scheduleLimits[key];
    if(!text||!Number.isFinite(number)||number<low||number>high||
      (['year','qty'].includes(key)&&!Number.isInteger(number)))throw Error('Enter a number within the allowed range.');
    return number;
  }
  if(key==='kind'){
    const kind=text.toLowerCase()==='ground cover'?'mass':text.toLowerCase();
    if(!plantKinds.includes(kind))throw Error('Use tree, shrub, mass, grass, fern, or perennial for Type.');
    return kind;
  }
  if(key==='status'){
    const status=text.toLowerCase().replace('-','');
    if(!['existing','proposed','offsite'].includes(status))throw Error('Use Existing, Proposed, or Off-site for Status.');
    return status;
  }
  if(key==='evergreen'||key==='estimated'){
    const options=key==='evergreen'?['evergreen','deciduous']:['estimated','confirmed'];
    const value=text.toLowerCase();
    if(!options.includes(value))throw Error('Use '+options.join(' or ')+'.');
    return value===options[0];
  }
  if(key==='name'&&!text)throw Error('Enter a plant name.');
  if(text.length>(key==='note'?4000:250))throw Error('Shorten this cell before importing.');
  return text;
}

function scheduleImportMatches(a,b,key){
  const left=scheduleCellText(a),right=scheduleCellText(b);
  if(Object.hasOwn(scheduleLimits,key)&&left&&right&&Number.isFinite(Number(left))&&Number.isFinite(Number(right))){
    return Math.abs(Number(left)-Number(right))<1e-8;
  }
  return left===right;
}

export function planScheduleImport(book,live){
  const snapshot=book.get('Export snapshot');
  if(!snapshot||snapshot[0]?.[2]!=='Values')throw Error('Start with a fresh Garden Atlas Excel export and keep its Export snapshot sheet.');
  const exportId=snapshot.find(row=>row[0]==='Workbook')?.[1];
  if(!exportId||exportId.length>160)throw Error('The export snapshot is missing its workbook ID.');
  const original=new Map();
  for(const [sheet,id,values,members] of snapshot.slice(1)){
    if(!sheet||!id)continue;
    const cells=JSON.parse(values);
    if(!Array.isArray(cells))throw Error('The export snapshot is damaged.');
    original.set(sheet+'|'+id,{cells,members:members?JSON.parse(members):null});
  }
  const edits=[];
  const newRowOccurrences=new Map();
  let importedSheets=0;
  for(let i=0;i<live.length;i++){
    const sheet=live[i],rows=book.get(sheet.name);
    if(!rows)continue;
    importedSheets++;
    const headers=(rows[0]??[]).map(value=>scheduleCellText(value).toLowerCase());
    const column=header=>headers.indexOf(header.toLowerCase());
    const idHeader=scheduleIdHeaders[i],idIndex=column(idHeader);
    if(idIndex<0)throw Error(sheet.name+' is missing the '+idHeader+' column.');
    const seen=new Set(),current=new Map(sheet.rows.map((row,index)=>[row[sheet.headers.indexOf(idHeader)],{row,record:sheet.records[index]}]));
    rows.slice(1).forEach((row,index)=>{
      if(!row.some(value=>value===null||scheduleCellText(value)))return;
      const location=sheet.name+' row '+(index+2);
      const id=scheduleCellText(row[idIndex]),before=original.get(sheet.name+'|'+id),existing=current.get(id);
      const action=i===1?scheduleCellText(row[column('Action')]).toLowerCase():'';
      if(action&&action!=='delete')throw Error(location+' · Action can be blank or Delete.');
      if(id&&seen.has(id))throw Error(location+' · The ID appears more than once.');
      if(id)seen.add(id);
      if((id&&!before)||(!id&&i!==1))throw Error(location+' · Keep the original ID. Leave it blank only for a new mapped plant.');
      if(action==='delete'&&!id)throw Error(location+' · Delete needs an existing Plan ID.');
      const fields={};
      for(const [header,key] of Object.entries(scheduleImportFields[i])){
        const input=column(header);
        if(input<0||action==='delete')continue;
        const output=sheet.headers.indexOf(header);
        const value=row[input]===null?null:row[input]??'';
        const old=before?.cells[output]??'';
        if(value!==null&&scheduleImportMatches(value,old,key))continue;
        if(existing&&scheduleImportMatches(value,existing.row[output],key)&&value!==null)continue;
        if(existing&&!scheduleImportMatches(old,existing.row[output],key)){
          throw Error(location+' · '+header+' changed in Garden Atlas after export. Export a fresh copy to resolve it.');
        }
        try{fields[key]=importedScheduleValue(value,key);}
        catch(error){throw Error(location+' · '+header+' · '+error.message);}
      }
      if(action==='delete'){
        if(!existing)return;
        if(Object.entries(detailImportFields).some(([header,key])=>{
          const j=sheet.headers.indexOf(header);
          return !scheduleImportMatches(before.cells[j],existing.row[j],key);
        }))throw Error(location+' · This plant changed after export. Export a fresh copy before removing it.');
      }else if(!Object.keys(fields).length)return;
      if(id&&!existing)throw Error(location+' · This record is no longer in the garden. Export a fresh copy.');
      if(!id&&['name','kind','height','width','x','y'].some(key=>!Object.hasOwn(fields,key))){
        throw Error(location+' · New plants need Plant, Type, Height, Spread, East, and South.');
      }
      let importKey;
      if(!id){
        const signature=JSON.stringify([exportId,fields]);
        const instance=(newRowOccurrences.get(signature)??0)+1;
        newRowOccurrences.set(signature,instance);
        importKey=signature+'#'+instance;
      }
      edits.push({section:i,id,fields,action,location,members:before?.members,record:existing?.record,importKey});
    });
  }
  if(!importedSheets)throw Error('The workbook has no Garden Atlas schedule sheets.');
  return edits;
}
