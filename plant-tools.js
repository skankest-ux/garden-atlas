export function plantKey(name){
  return String(name??'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}

export function plantGroupName(name){
  const value=String(name??'');
  if(/nuttall oak/i.test(value))return 'Nuttall oak';
  return value
    .replace(/^(Rear red oak|Carport holly) \d+$/i,'$1')
    .replace(/^(South neighbor cherry laurel)(?: \d+| · blue mark)$/i,'$1');
}

export function plantIdentity(plant){return plantKey(plantGroupName(plant.varietyName||plant.name));}

export const plantKinds=['tree','shrub','mass','grass','fern','perennial'];
export const plantKindLabel=kind=>kind==='mass'?'Ground cover':kind[0].toUpperCase()+kind.slice(1);
export const plantTypeOptions=[['all','All types'],...plantKinds.map(kind=>[kind,plantKindLabel(kind)]),
  ['evergreen','Evergreen'],['deciduous','Deciduous'],['flower','Flowering']];

export function matchesPlantType(plant,type){
  if(type==='all')return true;
  if(type==='evergreen')return plant.evergreen===true;
  if(type==='deciduous')return plant.evergreen===false&&(plant.kind==='tree'||plant.kind==='shrub');
  if(type==='flower')return plant.kind==='perennial'||
    /\b(azalea|camellia|cherry|coneflower|daylily|dogwood|forsythia|hibiscus|hydrangea|lilac|magnolia|myrtle|phlox|redbud|rose|viburnum|wisteria)\b/.test(plantKey(plant.name));
  return plant.kind===type;
}

const plantRowOrder=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'}).compare;
const comparePlantNames=(a,b)=>plantRowOrder(a.name,b.name);
export function sortPlantRows(rows,order){
  return rows.sort((a,b)=>{
    if(order==='most'&&a.amount!==b.amount)return b.amount-a.amount;
    if(order==='least'&&a.amount!==b.amount)return a.amount-b.amount;
    return order==='za'?comparePlantNames(b,a):comparePlantNames(a,b);
  });
}

export function plantArt(p){
  const name=plantKey(p.name);
  if(p.kind==='tree')return p.evergreen
    ?{fill:'#799480',edge:'#355946',path:'M16 3 21 11 25 11 23 15 28 20 23 21 24 26 18 25 16 29 14 25 8 26 9 21 4 20 9 15 7 11 11 11ZM16 7v18'}
    :{fill:'#a7ba7a',edge:'#546a3a',path:'M16 28V8m0 11 7-5m-7 9-8-5m8-4-5-4m5 7 5-8M13 29h6'};
  if(p.kind==='fern')return {fill:'#82b49a',edge:'#3c705a',path:'M16 28C12 20 7 20 3 21c5-5 9-4 12 0C9 13 7 12 4 12c7-2 9 2 12 6C14 11 14 7 16 3c3 4 3 8 1 15 3-4 5-8 12-6-3 0-5 1-11 9 3-4 7-5 12 0-4-1-9-1-14 7Z'};
  if(p.kind==='grass')return {fill:'#ceb374',edge:'#776744',path:'M16 29C11 22 9 12 4 7c7 2 10 10 12 16C14 13 15 7 17 3c2 7 1 12 0 20 4-9 7-13 12-16-4 5-7 14-12 22Z'};
  if(p.kind==='mass')return {fill:'#97baa0',edge:'#527e63',path:'M9 8h.1m7 0h.1m7 0h.1M6 15h.1m7 0h.1m7 0h.1m7 0h.1m-18 7h.1m7 0h.1m7 0h.1'};
  if(p.kind==='perennial'){
    const warm=/coneflower|yarrow|gold|coreopsis|rudbeckia|amsonia/.test(name);
    const cool=/iris|salvia|aster|blue|veronica/.test(name);
    return {fill:warm?'#e4bd70':cool?'#a6acd9':'#d9aac3',edge:warm?'#8f6b2f':cool?'#5c668f':'#8f5f78',path:'M16 13C10 10 14 3 17 5c3-2 5 5 2 8 6-3 11 2 7 6-1 4-6 2-8 0 2 5-2 10-6 7-4-2-3-7 0-9-7 3-10-3-7-6 2-2 7-1 9 3zm1 3h.1'};
  }
  const burgundy=/loropetalum|purple leaf|wine|midnight rose/.test(name);
  const flowering=/azalea|hydrangea|camellia|butterfly bush|forsythia/.test(name);
  return {fill:burgundy?'#b190a0':flowering?'#bdd09a':'#9cba8a',edge:burgundy?'#775362':'#52724e',path:'M7 20q2-8 8-5-1 7-8 5Zm10-7q-1-7 7-8 1 7-7 8Zm1 7q6-4 9 3-7 2-9-3Zm-3 7q-3-7 2-17'};
}

export function plantIcon(p){
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 32 32');
  svg.setAttribute('aria-hidden','true');
  const art=plantArt(p);
  const surround=document.createElementNS(ns,p.kind==='tree'?'circle':'path');
  if(p.kind==='tree'){
    surround.setAttribute('cx',16);surround.setAttribute('cy',16);surround.setAttribute('r',14);
  }else{
    surround.setAttribute('d','M16 2Q22 1 25 6Q31 9 30 16Q31 23 24 27Q20 32 15 30Q9 31 5 25Q0 22 2 16Q0 11 5 7Q9 1 16 2Z');
  }
  surround.setAttribute('fill',art.fill);
  surround.setAttribute('stroke',art.edge);
  const ink=document.createElementNS(ns,'path');
  ink.setAttribute('d',art.path);
  ink.setAttribute('fill','none');
  ink.setAttribute('stroke',art.edge);
  ink.setAttribute('stroke-width',p.kind==='mass'?'2.8':'1.35');
  ink.setAttribute('stroke-linejoin','round');ink.setAttribute('stroke-linecap','round');
  svg.append(surround,ink);
  return svg;
}

export function plantSymbolCode(p){
  const generic=String(p.name).match(/^(Tree|Shrub|Small planting) (\d+)$/i);
  if(generic)return generic[1][0].toUpperCase()+generic[2];
  const words=(p.botanical||plantGroupName(p.name)).match(/[A-Za-z]+/g)||[];
  if(words.length===1)return words[0].slice(0,3).toUpperCase();
  return (words[0]?.slice(0,1)||'P').toUpperCase()+(words[1]?.slice(0,3)||'').toLowerCase();
}

export function plantStatus(p){
  return p.neighbor?'Off-site':p.status==='proposed'?'Proposed':'Existing';
}
