import {plantKey,plantIdentity,plantGroupName,plantSymbolCode,plantStatus} from './plant-tools.js';
const identificationLabel={estimated:'Estimated ID',owner:'Owner identification',user:'Set by user'};

export function scheduleGroups(plants){
  const grouped=new Map();
  for(const plant of plants){
    const key=plantIdentity(plant);
    if(!grouped.has(key))grouped.set(key,{key,plant:{...plant,name:plantGroupName(plant.varietyName||plant.name)},items:[],existing:0,proposed:0,offsite:0});
    const entry=grouped.get(key);
    entry.items.push(plant);
    if(plant.neighbor)entry.offsite++;
    else entry[plant.status]++;
  }
  return [...grouped.values()].sort((a,b)=>a.plant.name.localeCompare(b.plant.name,undefined,{numeric:true}));
}

function stockFor(plant,inventory){
  return inventory.find(p=>p.key===plant.inventoryKey)??inventory.find(p=>plantKey(p.name)===plantKey(plant.name));
}

export function scheduleSheets(plants,inventory){
  const grouped=scheduleGroups(plants);
  const scheduleRows=grouped.map(group=>{
    const p=group.plant;
    return [plantSymbolCode(p),p.name,p.botanical??stockFor(p,inventory)?.botanical??'',p.kind,group.items.length,group.existing,group.proposed,group.offsite,
      Math.max(...group.items.map(p=>p.height)),Math.max(...group.items.map(p=>p.width)),Math.max(...group.items.map(p=>p.matureWidth)),
      [...new Set(group.items.map(p=>identificationLabel[p.identificationStatus]).filter(Boolean))].join(' / ')];
  });
  const detailRows=[...plants].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})).map(p=>{
    const stock=stockFor(p,inventory);
    return [p.id,plantSymbolCode(p),p.name,p.botanical??stock?.botanical??'',p.kind,plantStatus(p),1,
      p.location??stock?.location??'',p.height,p.width,p.matureWidth,p.crownBase,p.evergreen?'Evergreen':'Deciduous',
      stock?.season,stock?.year,stock?.source,stock?.purchaseSize,p.x,p.y,p.estimated?'Estimated':'Confirmed',p.note??'',
      identificationLabel[p.identificationStatus]??'',p.identificationEvidence??''];
  });
  const inventoryRows=inventory.map(p=>[p.name,p.botanical,p.location,p.qty,p.season,p.year,p.source,p.purchaseSize,p.cost]);
  return [
    {name:'Plant schedule',headers:['Key','Plant','Botanical name','Type','On plan','Existing','Proposed','Off-site','Max height (ft)','Max spread (ft)','Max mature spread (ft)','Identification'],rows:scheduleRows,widths:[9,42,35,14,11,11,11,10,17,17,21,24]},
    {name:'Plant details',headers:['Plan ID','Key','Plant','Botanical name','Type','Status','Qty','Location','Height (ft)','Spread (ft)','Mature spread (ft)','Canopy base (ft)','Foliage','Season planted','Year planted','Source','Purchase size','East (ft)','South (ft)','Dimensions','Notes','Identification','Identification notes'],rows:detailRows,widths:[29,9,43,36,13,13,9,24,13,13,18,16,15,15,14,27,15,13,13,15,72,24,72]},
    {name:'Inventory reference',headers:['Plant','Botanical name','Location','Qty listed','Season planted','Year planted','Source','Purchase size','Cost as listed'],rows:inventoryRows,widths:[53,42,27,12,16,14,28,17,16],money:[8]},
  ];
}
