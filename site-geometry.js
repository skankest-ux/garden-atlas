import {pagesGarden} from './pages-bridge.js';
import {native} from './model.js';
import {lot} from './site.js';
import {inside} from './solar.js';

export const siteKinds = {
  trail:'Gravel path', furniture:'Furniture', grass:'Grass', chips:'Wood chips', ivy:'Ivy', soil:'Soil', bed:'Planting bed',
  concrete:'Concrete', gravel:'Gravel', deck:'Wood decking', roof:'Building',
  fence:'Fence', edge:'Plan outline', road:'Road', ground:'Site surface'
};
export const groundKinds = new Set(['grass','chips','ivy','soil','bed']);
export const drawKinds = ['trail','grass','chips','ivy','soil','bed','concrete','gravel','deck','roof','fence'];
export const lineKinds = new Set(['fence','road','trail']);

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
// Keep lot as the survey parcel. Extend only the working garden to the
// near edge of road 0, following both changes of bearing along the frontage.
function gardenFrontage(parcel,road){
  const segments=[];
  for(const line of road.paths){
    for(let i=1;i<line.length;i++){
      const [a,b]=[line[i-1],line[i]].sort((a,b)=>a[1]-b[1]);
      if(b[1]===a[1])continue;
      const slope=(b[0]-a[0])/(b[1]-a[1]);
      const intercept=a[0]-slope*a[1]-road.width/2*Math.hypot(1,slope);
      segments.push({slope,intercept,y:a[1],end:b[1]});
    }
  }
  segments.sort((a,b)=>a.y-b.y);
  const curb=y=>{
    const edge=segments.find(s=>y<=s.end)??segments.at(-1);
    return [edge.intercept+edge.slope*y,y];
  };
  const extend=([x,y],[u,v])=>{
    const dx=x-u,dy=y-v;
    for(const edge of segments){
      const t=(edge.intercept+edge.slope*y-x)/(dx-edge.slope*dy);
      const yy=y+t*dy;
      if(t>=0&&yy>=edge.y&&yy<=edge.end)return [x+t*dx,yy];
    }
    return [x,y];
  };
  const south=extend(parcel[0],parcel[1]),north=extend(parcel.at(-1),parcel.at(-2));
  const bends=segments.slice(1).filter(s=>s.y>north[1]&&s.y<south[1]).map(s=>curb(s.y));
  return {boundary:[south,...parcel.slice(1,-1),north,...bends],curb};
}
const frontage=gardenFrontage(lot,native.roads[0]);
export const gardenLot=frontage.boundary;
export function includeFrontage(plants){
  return plants.map(p=>p.neighbor&&!inside(p.x,p.y,lot)&&inside(p.x,p.y,gardenLot)?{...p,neighbor:false}:p);
}
// The two curves of the driveway apron are in SketchUp ground face 54.
const apronPath=native.areas[54].paths[0].slice(1);
const drivewayApron={id:'driveway-apron',kind:'concrete',name:'Driveway apron',
  paths:[[frontage.curb(apronPath[0][1]),...apronPath,frontage.curb(apronPath.at(-1)[1])]]};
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
  ...faces.filter(f=>f.kind==='ground'),...seedGroundCovers.map(f=>f.id==='lawn-base'?{...f,paths:[gardenLot]}:f),
  drivewayApron,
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
    if(f?.kind==='furniture'&&(!f.box||!['x','y','w','h','angle'].every(k=>Number.isFinite(f.box[k]))||f.box.w<.25||f.box.h<.25||f.box.w>250||f.box.h>250||typeof f.piece!=='string'))return false;
    if(f?.corners!==undefined&&(!Array.isArray(f.corners)||!f.corners.every(r=>Array.isArray(r)&&r.every(v=>typeof v==='boolean'))))return false;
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
