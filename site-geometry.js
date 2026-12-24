import {pagesGarden} from './pages-bridge.js';
import {native} from './model.js';
import {lot} from './site.js';
import {inside} from './solar.js';

export const siteKinds = {
  grass:'Grass', chips:'Wood chips', ivy:'Ivy', soil:'Soil', bed:'Planting bed',
  concrete:'Concrete', gravel:'Gravel', deck:'Wood decking', roof:'Building',
  fence:'Fence', edge:'Plan outline', road:'Road', ground:'Site surface'
};
export const groundKinds = new Set(['grass','chips','ivy','soil','bed']);
export const drawKinds = ['grass','chips','ivy','soil','bed','concrete','gravel','deck','roof','fence'];
export const lineKinds = new Set(['fence','road']);

function roundedBed(points) {
  return points.flatMap((point,index)=>{
    const before=points[(index+points.length-1)%points.length],after=points[(index+1)%points.length];
    return Array.from({length:5},(_,step)=>{
      const t=step/5,u=1-t;
      return point.map((p,d)=>u*u*(before[d]+p)/2+2*t*u*p+t*t*(after[d]+p)/2);
    });
  });
}

// Approximate zones from yard photos and the plan. Drawn boundaries can be
// corrected in Site edit. Survey parcel geometry remains the reference.
export const seedGroundCovers=pagesGarden.data.seedGroundCovers;
const counters={};
const faces=native.areas.flatMap((a,index)=>{
  if(a.kind==='roof')return [];
  const next=(counters[a.kind]??0)+1;
  counters[a.kind]=next;
  return [{...a,id:'plan-'+index,name:siteKinds[a.kind]+' '+next}];
});
const measured=native.buildings.map((b,index)=>{
  const roof=native.areas.find(face=>face.kind==='roof'&&face.paths[0][0].every((v,i)=>v===b.points[0][i]));
  return {...b,id:'building-'+index,kind:'roof',paths:roof?.paths??[b.points]};
});
export const baseSite=[
  ...faces.filter(f=>f.kind==='ground'),...seedGroundCovers,
  {id:'patio-bed',name:native.gardenBed.name,kind:'bed',paths:[roundedBed(native.gardenBed.points)]},
  ...faces.filter(f=>f.kind!=='ground'),...measured,
  ...native.fences.map((f,index)=>({...f,id:'fence-'+index,kind:'fence',paths:[f.centerline]})),
  ...native.roads.map((r,index)=>({...r,id:'road-'+index,kind:'road'}))
];
const baseById=new Map(baseSite.map(f=>[f.id,f]));
export function siteLayers(changes){
  const items=baseSite.flatMap(f=>Object.hasOwn(changes,f.id)?
    changes[f.id]?[{...f,...changes[f.id]}]:[]:[f]);
  for(const [id,f] of Object.entries(changes))if(f&&!baseById.has(id))items.push({...f,id});
  return items;
}
export function hasSiteGeometry(id){return baseById.has(id);}
export function validSiteChanges(changes){
  if(changes===undefined)return true;
  if(!changes||Array.isArray(changes)||typeof changes!=='object'||Object.keys(changes).length>1500)return false;
  return Object.entries(changes).every(([id,f])=>{
    if(!/^[a-z0-9-]{1,90}$/.test(id)||id==='constructor'||id==='prototype')return false;
    if(f===null)return hasSiteGeometry(id);
    return f&&Object.hasOwn(siteKinds,f.kind)&&typeof f.name==='string'&&f.name.trim().length>0&&f.name.length<=90&&
      Array.isArray(f.paths)&&f.paths.length>0&&f.paths.length<=60&&f.paths.every(ring=>
        Array.isArray(ring)&&ring.length>=(lineKinds.has(f.kind)?2:3)&&ring.length<=5000&&
        ring.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=5000)))&&
      (!['roof','fence'].includes(f.kind)||(Number.isFinite(f.height)&&f.height>=1&&f.height<=80))&&
      (f.kind!=='road'||(Number.isFinite(f.width)&&f.width>0&&f.width<=100));
  });
}
export function geometryAt(point,items,scale){
  const [x,y]=point;
  return items.find(feature=>{
    if(lineKinds.has(feature.kind)||feature.kind==='edge'){
      const tolerance=Math.max(7/scale,feature.kind==='road'?feature.width/2:0);
      return feature.paths.some(ring=>ring.some(([ax,ay],i)=>{
        if(i===0&&feature.kind!=='edge')return false;
        const [bx,by]=ring[(i+ring.length-1)%ring.length],dx=bx-ax,dy=by-ay;
        const t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
        return Math.hypot(x-ax-t*dx,y-ay-t*dy)<=tolerance;
      }));
    }
    return feature.paths.reduce((hit,ring)=>inside(x,y,ring)?!hit:hit,false);
  });
}
export function polygonArea(points) {
  return Math.abs(points.reduce((area,[x,y],i)=>{
    const [nx,ny]=points[(i+1)%points.length];
    return area+x*ny-y*nx;
  },0))/2;
}
