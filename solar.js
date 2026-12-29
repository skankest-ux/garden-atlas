import {pagesGarden} from './pages-bridge.js';
const radians = Math.PI/180;
function solarClock(){
  return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
}
const siteClock=solarClock();
const offsetCache = new Map();
export const latitude = pagesGarden.data.latitude;
export const longitude = pagesGarden.data.longitude;
export const labels = ['Deep shade','Shade','Part shade','Part sun','Full sun'];
export const category = n => n<.5?0:n<2?1:n<4?2:n<6?3:4;
// Apparent solar longitude, obliquity and equation of time (Meeus / NOAA).
export function sun(date,minute){
  const utc=Date.parse(date+'T12:00:00Z');
  if(!offsetCache.has(date)){
    const p=Object.fromEntries(siteClock.formatToParts(utc).map(p=>[p.type,p.value]));
    offsetCache.set(date,{offset:(+p.hour-12)*60 + +p.minute,zone:p.timeZoneName});
  }
  const {offset,zone}=offsetCache.get(date);
  const T=(utc/86400000-10957.5+(minute-720-offset)/1440)/36525;
  const L=(280.46646+T*(36000.76983+.0003032*T))*radians;
  const M=(357.52911+T*(35999.05029-.0001537*T))*radians;
  const e=.016708634-T*(.000042037+.0000001267*T);
  const C=(1.914602-T*(.004817+.000014*T))*Math.sin(M)+(.019993-.000101*T)*Math.sin(2*M)+.000289*Math.sin(3*M);
  const omega=(125.04-1934.136*T)*radians;
  const lambda=L+(C-.00569-.00478*Math.sin(omega))*radians;
  const eps=(23+(26+(21.448-T*(46.815+T*(.00059-.001813*T)))/60)/60+.00256*Math.cos(omega))*radians;
  const decl=Math.asin(Math.sin(eps)*Math.sin(lambda)),y=Math.tan(eps/2)**2;
  const eq=4/radians*(y*Math.sin(2*L)-2*e*Math.sin(M)+4*e*y*Math.sin(M)*Math.cos(2*L)-.5*y*y*Math.sin(4*L)-1.25*e*e*Math.sin(2*M));
  const noon=720-eq-4*longitude+offset;
  const a=(minute-noon)*radians/4,lat=latitude*radians;
  const up=Math.sin(lat)*Math.sin(decl)+Math.cos(lat)*Math.cos(decl)*Math.cos(a);
  const east=-Math.cos(decl)*Math.sin(a);
  const north=Math.cos(lat)*Math.sin(decl)-Math.sin(lat)*Math.cos(decl)*Math.cos(a);
  const azimuth=Math.atan2(east,north);
  const elevation=Math.asin(up)/radians;
  const altitude=elevation+refraction(elevation);
  const apparent=altitude*radians,horizontal=Math.cos(apparent);
  // These bounds follow the apparent solar center for a center-ray study.
  const horizon=-.575*radians;
  const half=4*Math.acos((Math.sin(horizon)-Math.sin(lat)*Math.sin(decl))/(Math.cos(lat)*Math.cos(decl)))/radians;
  return {east:horizontal*Math.sin(azimuth),north:horizontal*Math.cos(azimuth),up:Math.sin(apparent),
    noon,rise:noon-half,set:noon+half,altitude,azimuth:(azimuth/radians+360)%360,zone};
}
function refraction(elevation){
  if(elevation>85)return 0;
  if(elevation>5){
    const tan=Math.tan(elevation*radians);
    return (58.1/tan-.07/tan**3+.000086/tan**5)/3600;
  }
  if(elevation>-.575)return (1735+elevation*(-518.2+elevation*(103.4+elevation*(-12.79+elevation*.711))))/3600;
  return -20.774/Math.tan(elevation*radians)/3600;
}
export function daylightWindow(date,part){
  const mid=sun(date,720),rise=sun(date,mid.rise).rise,set=sun(date,mid.set).set;
  return [part==='pm'?720:rise,part==='am'?720:set];
}
export function datesFor(mode,day){
  if(mode==='day')return [day];
  const months={spring:[3,4,5],summer:[6,7,8],fall:[9,10,11],winter:[1,2,12],year:[1,2,3,4,5,6,7,8,9,10,11,12]}[mode];
  return months.flatMap(m=>[4,12,20,27].map(d=>day.slice(0,4)+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0')));
}
export function sampleWeight(date){
  return new Date(Date.UTC(+date.slice(0,4),+date.slice(5,7),0)).getUTCDate()/4;
}
export function leafFactor(date){
  // Estimated spring flush Mar 17 to Apr 29 and autumn drop Oct 25 to Dec 11.
  const n=+date.slice(5,7)*31 + +date.slice(8);
  return Math.max(0,Math.min(1,(n-110)/43,(383-n)/48));
}

export function path(ctx,points) {
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1))ctx.lineTo(...p);
  ctx.closePath();
}
export function inside(x,y,points) {
  let result=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [ax,ay]=points[i], [bx,by]=points[j];
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)result=!result;
  }
  return result;
}
function structureShadow(b,dx,dy){
  const tx=dx*b.height,ty=dy*b.height;
  return [b.points,b.points.map(([x,y])=>[x+tx,y+ty]),...b.points.map((a,i)=>{
    const c=b.points[(i+1)%b.points.length];
    return [a,c,[c[0]+tx,c[1]+ty],[a[0]+tx,a[1]+ty]];
  })];
}
// Horizontal ground displacement per foot of height, east and south positive.
export function shadowProjection(position,terrain=[0,0]){
  const vertical=position.up-terrain[0]*position.east+terrain[1]*position.north;
  if(position.up<=0||vertical<=0)return null;
  const dx=-position.east/vertical,dy=position.north/vertical,run=Math.hypot(dx,dy);
  return {dx,dy,run,vertical};
}
// All spatial coordinates are feet, east and south positive. Height is
// relative to the local ground plane. Project the entire 3-D crown onto it.
export function compileShadowScene(position,date,objects,buildings,terrain=[0,0],bounds,receiver=0){
  const projection=shadowProjection(position,terrain);
  if(!projection)return {night:true,trees:[],structures:[]};
  const {dx,dy,run,vertical}=projection;
  const ux=run?dx/run:1,uy=run?dy/run:0;
  const season=leafFactor(date),trees=[];
  for(const plant of objects){
    if(plant.height<=receiver||plant.width<=0)continue;
    const r=plant.width/2;
    const top=plant.height,base=Math.min(top-.001,plant.crownBase),half=(top-base)/2;
    const x=plant.x+dx*(top-half-receiver),y=plant.y+dy*(top-half-receiver);
    const low=!!plant.groundCrown;
    const extX=low?r+Math.abs(dx)*half:Math.sqrt(r*r+(dx*half)**2);
    const extY=low?r+Math.abs(dy)*half:Math.sqrt(r*r+(dy*half)**2);
    if(bounds&&(x+extX<bounds[0]||y+extY<bounds[1]||x-extX>bounds[2]||y-extY>bounds[3]))continue;
    const shade=plant.evergreen?plant.density:(plant.leafOffDensity??plant.density*.17)*(1-season)+plant.density*season;
    if(shade<=0)continue;
    const a=Math.sqrt(r*r+(run*half)**2);
    // Density specifies a vertical central ray's loss. Optical path lengths
    // scale by the chord through an ellipsoid (cylinder for dense low foliage).
    const depth=-Math.log(Math.max(1e-8,1-shade))/vertical;
    trees.push({plant,shade,x,y,ux,uy,extX,extY,low,reach:run*half,r,
      cut:Math.max(-1,(receiver-top+half)/half),ratio:r/a,invA:1/(a*a),invB:1/(r*r),k:low?depth:depth*r/a,
      ellipse:[x,y,a,r,Math.atan2(uy,ux)]});
  }
  const structures=[];
  for(const original of buildings){
    if(original.height<=receiver)continue;
    const building=receiver?{...original,height:original.height-receiver}:original;
    if(bounds){
      // Points and roof samples often miss even the swept bounding box.
      // Skip allocating and testing every projected wall in those cases.
      let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
      for(const p of building.points){
        l=Math.min(l,p[0]);r=Math.max(r,p[0]);t=Math.min(t,p[1]);b=Math.max(b,p[1]);
      }
      const tx=dx*building.height,ty=dy*building.height;
      if(l+Math.min(0,tx)>bounds[2]||t+Math.min(0,ty)>bounds[3]||
        r+Math.max(0,tx)<bounds[0]||b+Math.max(0,ty)<bounds[1])continue;
    }
    structures.push({building,shapes:structureShadow(building,dx,dy)});
  }
  return {night:false,trees,structures};
}
function opticalDepth(c,u,v){
  if(!c.low){
    const chord=1-u*u*c.invA-v*v*c.invB;
    if(chord<=0)return 0;
    const scale=Math.sqrt(chord);
    if(c.cut<=-1)return c.k*scale;
    const z=u*c.reach*c.invA,half=c.ratio*scale;
    return c.k*Math.max(0,z+half-Math.max(c.cut,z-half))/(2*c.ratio);
  }
  const span=c.r*c.r-v*v;
  if(span<=0)return 0;
  if(c.reach<1e-7)return u*u<span?c.k*(1-c.cut)/2:0;
  const s=Math.sqrt(span);
  return c.k*Math.max(0,Math.min(c.reach,u+s)-Math.max(c.cut*c.reach,u-s))/(2*c.reach);
}
// A ray to the sun can only meet crowns whose horizontal footprint
// overlaps its bearing. Index whole circles, including both sector edges.
// This is just a broad phase. The 3D chord calculation is still exact.
export function angularIndex(point,objects){
  const count=96,delta=2*Math.PI/count;
  const buckets=Array.from({length:count},()=>[]);
  for(const plant of objects){
    const x=plant.x-point[0],y=plant.y-point[1],distance=Math.hypot(x,y);
    if(distance<=plant.width/2){
      for(const bucket of buckets)bucket.push(plant);
      continue;
    }
    const bearing=Math.atan2(y,x),sweep=Math.asin(plant.width/(2*distance))+1e-9;
    const last=Math.floor((bearing+sweep)/delta);
    for(let n=Math.floor((bearing-sweep)/delta);n<=last;n++)buckets[(n+count)%count].push(plant);
  }
  return pos=>buckets[(Math.floor(Math.atan2(-pos.north,pos.east)/delta)+count)%count];
}
export function pointDepth(c,x,y){
  const dx=x-c.x,dy=y-c.y;
  return opticalDepth(c,dx*c.ux+dy*c.uy,dy*c.ux-dx*c.uy);
}
export function shadeAt(point,position,date,objects,buildings,terrain=[0,0],receiver=0){
  const scene=compileShadowScene(position,date,objects,buildings,terrain,[...point,...point],receiver);
  if(scene.night)return {night:true,structures:[],canopies:[],blocked:1};
  const structures=scene.structures.filter(s=>s.shapes.some(shape=>inside(...point,shape))).map(s=>s.building);
  const canopies=scene.trees.map(c=>({plant:c.plant,shade:1-Math.exp(-pointDepth(c,...point))}))
    .filter(entry=>entry.shade>0).sort((a,b)=>b.shade-a.shade);
  return {structures,canopies,blocked:structures.length?1:1-canopies.reduce((t,c)=>t*(1-c.shade),1)};
}
// Sample at cell centers, without anti-aliasing opaque walls into dappled light.
// Accumulating optical depths gives the product of independent transmissions.
export function rasterDepth(scene,grid,depth,hard){
  const {x,y,w,h,step}=grid,inv=1/step;
  const spans=grid.spans;
  depth.fill(0);hard.fill(scene.night?1:0);
  for(const c of scene.trees){
    const l=Math.max(0,Math.ceil((c.x-c.extX-x)*inv));
    const r=Math.min(w-1,Math.floor((c.x+c.extX-x)*inv));
    const t=Math.max(0,Math.ceil((c.y-c.extY-y)*inv));
    const b=Math.min(h-1,Math.floor((c.y+c.extY-y)*inv));
    if(l>r||t>b)continue;
    const du=step*c.ux,dv=-step*c.uy,dx=x+l*step-c.x;
    const {invA,invB,k}=c,full=!c.low&&c.cut<=-1;
    // An oblique shadow can be hundreds of feet long. Both crown models
    // are inside the strip |v| <= radius, even when cut by a roof plane.
    const half=c.r/Math.abs(dv),clip=2*half+6<r-l;
    for(let row=t;row<=b;row++){
      const dy=y+row*step-c.y;
      let u=dx*c.ux+dy*c.uy,v=dy*c.ux-dx*c.uy;
      let first=row*w+l,last=row*w+r;
      if(clip){
        const mid=-v/dv;
        if(mid+half<-1||mid-half>r-l+1)continue;
        last=Math.min(last,first+Math.ceil(mid+half)+1);
        const skip=Math.max(0,Math.floor(mid-half)-1);
        // Keep the same floating point increments as point-by-point sampling.
        for(let n=0;n<skip;n++){u+=du;v+=dv;}
        first+=skip;
      }
      if(spans){
        const lo=spans[row*2],hi=spans[row*2+1];
        if(first>=hi||last<lo)continue;
        last=Math.min(last,hi-1);
        if(first<lo){u+=du*(lo-first);v+=dv*(lo-first);first=lo;}
      }
      if(full){
        for(let i=first;i<=last;i++,u+=du,v+=dv){
          const chord=1-u*u*invA-v*v*invB;
          if(chord>0)depth[i]+=k*Math.sqrt(chord);
        }
      }else{
        for(let i=first;i<=last;i++,u+=du,v+=dv)depth[i]+=opticalDepth(c,u,v);
      }
    }
  }
  const crossings=[];
  for(const s of scene.structures)for(const poly of s.shapes){
    let low=Infinity,high=-Infinity;
    for(const p of poly){low=Math.min(low,p[1]);high=Math.max(high,p[1]);}
    const end=Math.min(h,Math.ceil((high-y)*inv));
    for(let row=Math.max(0,Math.ceil((low-y)*inv));row<end;row++){
      const yy=y+step*row;
      crossings.length=0;
      for(let i=0,j=poly.length-1;i<poly.length;j=i++){
        const p=poly[i],q=poly[j];
        if((p[1]>yy)!==(q[1]>yy))crossings.push(p[0]+(yy-p[1])*(q[0]-p[0])/(q[1]-p[1]));
      }
      if(crossings.length>2)crossings.sort((a,b)=>a-b);
      else if(crossings[0]>crossings[1])crossings.reverse();
      for(let j=0;j<crossings.length;j+=2){
        const a=Math.max(0,Math.ceil((crossings[j]-x)*inv)),b=Math.min(w,Math.ceil((crossings[j+1]-x)*inv));
        if(a<b)hard.fill(1,row*w+a,row*w+b);
      }
    }
  }
}
export function newStudy(size){
  const fields=['am','pm','amOpen','pmOpen','amD','pmD','amLoad','pmLoad','hotPM',
    'amDirect','pmDirect','amSky','pmSky','amClear','pmClear'];
  return Object.fromEntries(fields.map(k=>[k,new Float32Array(k.endsWith('Clear')?1:size)]));
}
// Traditional ASHRAE A, B, C (IEA SHC Task 22, Table 1). Interpolate between
// the 21sts to avoid monthly jumps when scrubbing the daily study.
export function skyCoefficients(day){
  const table=[[1230,.142,.058],[1215,.144,.060],[1186,.156,.071],[1136,.180,.097],
    [1104,.196,.121],[1088,.205,.134],[1085,.207,.136],[1107,.201,.122],
    [1151,.177,.092],[1192,.160,.073],[1221,.149,.063],[1233,.142,.057]];
  const [y,m,d]=day.split('-').map(Number),i=m-1-(d<21?1:0);
  const a=Date.UTC(y,i,21),b=Date.UTC(y,i+1,21),f=(Date.UTC(y,m-1,d)-a)/(b-a);
  return table[(i+12)%12].map((v,k)=>v+(table[(i+1)%12][k]-v)*f);
}
// Uniform diffuse radiance over the sky dome, incident on a horizontal sensor.
// Uniform sampling of sin²(elevation) includes both solid angle and cosine
// projection. Use one fixed golden-angle sequence for all dates and windows.
// Work only in the visible study footprint, with a sampling border.
function studyBounds(grid){
  let l=0,r=grid.w-1;
  if(grid.spans){
    l=grid.w;r=0;
    for(let row=0;row<grid.h;row++){
      const a=grid.spans[2*row],b=grid.spans[2*row+1];
      if(a<b){l=Math.min(l,a-row*grid.w);r=Math.max(r,b-row*grid.w-1);}
    }
  }
  return [grid.x+l*grid.step,grid.y,grid.x+r*grid.step,grid.y+(grid.h-1)*grid.step];
}
export function skyAccess(grid,day,objects,structures,terrain,count=384){
  const size=grid.w*grid.h,depth=new Float32Array(size),hard=new Uint8Array(size);
  const sky=new Float32Array(size),bounds=studyBounds(grid);
  for(let i=0;i<count;i++){
    const u=(i+.5)/count,r=Math.sqrt(1-u),az=i*Math.PI*(3-Math.sqrt(5));
    const ray={up:Math.sqrt(u),east:r*Math.sin(az),north:r*Math.cos(az)};
    const scene=compileShadowScene(ray,day,objects,structures,terrain,bounds);
    if(scene.night)continue;
    rasterDepth(scene,grid,depth,hard);
    const spans=grid.spans;
    if(spans){
      for(let n=0;n<spans.length;n+=2){
        const end=spans[n+1];
        for(let j=spans[n];j<end;j++)if(!hard[j])sky[j]+=depth[j]===0?1:Math.exp(-depth[j]);
      }
    }else for(let j=0;j<size;j++)if(grid.valid[j]&&!hard[j])sky[j]+=depth[j]===0?1:Math.exp(-depth[j]);
  }
  for(let j=0;j<size;j++)sky[j]/=count;
  return sky;
}
export function integrateDay(grid,day,objects,structures,terrain,data,weight=1,interval=5,skyCache=new Map()){
  const size=grid.w*grid.h,depth=new Float32Array(size),hard=new Uint8Array(size);
  const bounds=studyBounds(grid);
  const month=+day.slice(5,7);
  const phase=leafFactor(day),[A,B,C]=skyCoefficients(day);
  // Reuse sky samples only with an identical grid, terrain, obstacles and leaf phase.
  if(!skyCache.has(phase))skyCache.set(phase,skyAccess(grid,day,objects,structures,terrain));
  const sky=skyCache.get(phase);
  for(const part of ['am','pm']){
    const [start,end]=daylightWindow(day,part);
    const effective=data[part],open=data[part+'Open'],dapple=data[part+'D'],load=data[part+'Load'];
    const direct=data[part+'Direct'],diffuse=data[part+'Sky'];
    let skyEnergy=0,reference=0;
    for(let t=start;t<end;t+=interval){
      const minutes=Math.min(interval,end-t),dt=minutes*weight/60;
      const position=sun(day,t+minutes/2);
      if(position.up<=0)continue;
      const normal=dt*A*Math.exp(-B/position.up)/1000,incident=normal*position.up;
      skyEnergy+=normal*C;
      reference+=incident+normal*C;
      const scene=compileShadowScene(position,day,objects,structures,terrain,bounds);
      if(scene.night)continue;
      rasterDepth(scene,grid,depth,hard);
      const hot=month>=5&&month<=9&&t>=840&&t<1080;
      const spans=grid.spans;
      for(let n=0;n<(spans?spans.length:2);n+=2){
        const until=spans?spans[n+1]:size;
        for(let i=spans?spans[n]:0;i<until;i++){
          if(hard[i]||(!spans&&!grid.valid[i]))continue;
          const beam=depth[i]===0?1:Math.exp(-depth[i]),hours=dt*beam;
          effective[i]+=hours;
          direct[i]+=beam*incident;
          if(depth[i]===0)open[i]+=dt;
          else if(beam>=.1&&beam<=.9)dapple[i]+=dt;
          load[i]+=hours*position.up;
          if(hot)data.hotPM[i]+=hours*position.up;
        }
      }
    }
    data[part+'Clear'][0]+=reference;
    for(let i=0;i<size;i++)diffuse[i]+=skyEnergy*sky[i];
  }
}



// Use the same calculation in the portable offline file and the ES modules.
export function studyWorker(){
  const code=[
    "const radians=Math.PI/180,latitude="+latitude+",longitude="+longitude+",offsetCache=new Map();",
    solarClock,'const siteClock=solarClock();',
    sun,refraction,daylightWindow,leafFactor,structureShadow,shadowProjection,compileShadowScene,opticalDepth,
    rasterDepth,studyBounds,skyAccess,skyCoefficients,integrateDay,newStudy,sampleWeight,
    "onmessage="+function({data:{grid,samples,objects,structures,terrain,sky}}){
      const result=newStudy(grid.w*grid.h),skyCache=new Map(sky);
      const days=samples.reduce((a,d)=>a+sampleWeight(d),0);
      for(let i=0;i<samples.length;i++){
        const date=samples[i];
        integrateDay(grid,date,objects,structures,terrain,result,sampleWeight(date)/days,5,skyCache);
        if(i+1<samples.length)postMessage({done:i+1});
      }
      // Two stable phases cover most dates. Discard transitional phases.
      const reusable=[...skyCache].filter(([phase])=>phase===0||phase===1);
      const buffers=[...Object.values(result),...reusable.map(row=>row[1])].map(a=>a.buffer);
      postMessage({result,sky:reusable},buffers);
    }
  ].join('\n');
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
  try{return new Worker(url);}finally{URL.revokeObjectURL(url);}
}

export function fenceSegments(lines){
  return lines.flatMap(fence=>fence.centerline.slice(1).map((end,i)=>{
  const start=fence.centerline[i];
  const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
  const dx=-(end[1]-start[1])*.13/length,dy=(end[0]-start[0])*.13/length;
  return {name:fence.name,height:fence.height,kind:'fence',
    points:[[start[0]+dx,start[1]+dy],[end[0]+dx,end[1]+dy],[end[0]-dx,end[1]-dy],[start[0]-dx,start[1]-dy]]};
}));
}
