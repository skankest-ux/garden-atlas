import {plantKey,plantIdentity,plantGroupName,plantSymbolCode,plantStatus} from './plant-tools.js';
import {plantCareFor,plantWaterLevel} from './plant-care.js';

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

export function scheduleNeeds(plant,stock){
  const care=plantCareFor(plant)??(!plant.botanical&&stock?plantCareFor(stock):null);
  return [plant.sunNeed??care?.profile.light.join(' / ')??'',plant.waterNeed??(care?plantWaterLevel(care.profile):'')];
}

export function scheduleSheets(plants,inventory){
  const grouped=scheduleGroups(plants);
  const scheduleRows=grouped.map(group=>{
    const p=group.plant;
    const needs=group.items.map(p=>scheduleNeeds(p,stockFor(p,inventory)));
    const combined=[0,1].map(i=>needs.every(n=>n[i]===needs[0][i])?needs[0][i]:'Varies');
    return [plantSymbolCode(p),p.name,...combined,p.kind,group.items.length,group.existing,group.proposed,group.offsite,
      Math.max(...group.items.map(p=>p.height)),Math.max(...group.items.map(p=>p.width)),Math.max(...group.items.map(p=>p.matureWidth)),
      p.botanical??stockFor(p,inventory)?.botanical??''];
  });
  const detailRows=[...plants].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})).map(p=>{
    const stock=stockFor(p,inventory);
    return [p.id,plantSymbolCode(p),p.name,...scheduleNeeds(p,stock),p.kind,plantStatus(p),1,
      p.location??stock?.location??'',p.height,p.width,p.matureWidth,p.crownBase,p.evergreen?'Evergreen':'Deciduous',
      p.season??stock?.season,p.year??stock?.year,p.source??stock?.source,p.purchaseSize??stock?.purchaseSize,
      p.x,p.y,p.estimated?'Estimated':'Confirmed',p.note??'',p.botanical??stock?.botanical??''];
  });
  const inventoryRows=inventory.map(p=>[p.name,...scheduleNeeds(p),p.location,p.qty,p.season,p.year,p.source,p.purchaseSize,p.cost,p.botanical]);
  return [
    {name:'Plant schedule',headers:['Key','Plant','Sun','Water','Type','On plan','Existing','Proposed','Off-site','Max height (ft)','Max spread (ft)','Max mature spread (ft)','Botanical name'],rows:scheduleRows,widths:[9,42,35,35,14,11,11,11,10,17,17,21,35]},
    {name:'Plant details',headers:['Plan ID','Key','Plant','Sun','Water','Type','Status','Qty','Location','Height (ft)','Spread (ft)','Mature spread (ft)','Canopy base (ft)','Foliage','Season planted','Year planted','Source','Purchase size','East (ft)','South (ft)','Dimensions','Notes','Botanical name'],rows:detailRows,widths:[29,9,43,35,35,13,13,9,24,13,13,18,16,15,15,14,27,15,13,13,15,72,36]},
    {name:'Inventory reference',headers:['Plant','Sun','Water','Location','Qty listed','Season planted','Year planted','Source','Purchase size','Cost as listed','Botanical name'],rows:inventoryRows,widths:[53,35,35,27,12,16,14,28,17,16,42],money:[9]},
  ];
}
