import {gardenFetch,pagesGarden} from './pages-bridge.js';
// Version the key whenever the solar solver or grid sampling changes.
export const studyCacheVersion='garden-study-1';
const persistedStudyLimit=16;
let studyDatabase;
let sharedStudies=false;
export function enableSharedStudies(){sharedStudies=true;}

async function sharedStudyUrl(key){
  if(!sharedStudies||!globalThis.crypto?.subtle)return null;
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
  const id=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
  return 'api/studies/'+id;
}
export async function readSharedStudy(key,makeFields){
  try{
    const url=await sharedStudyUrl(key);
    if(!url||!globalThis.DecompressionStream)return null;
    const response=await gardenFetch(url,{signal:AbortSignal.timeout(3200)});
    if(!response.ok)return null;
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
    const packed=await new Response(stream).arrayBuffer();
    const fields=makeFields();
    const arrays=Object.values(fields);
    if(packed.byteLength!==arrays.reduce((size,field)=>size+field.byteLength,0))return null;
    let offset=0;
    for(const field of arrays){
      field.set(new Float32Array(packed,offset,field.length));
      offset+=field.byteLength;
    }
    return fields;
  }catch{return null;}
}
export async function writeSharedStudy(key,fields){
  try{
    const url=await sharedStudyUrl(key);
    if(!url||!globalThis.CompressionStream)return;
    const packed=new Blob(Object.values(fields).filter(value=>value instanceof Float32Array));
    const compressed=await new Response(packed.stream().pipeThrough(new CompressionStream('gzip'))).blob();
    await gardenFetch(url,{method:'PUT',headers:{'Content-Type':'application/octet-stream','X-Garden-Client':'1'},
      body:compressed,signal:AbortSignal.timeout(12000)});
  }catch{}
}

function openStudyDatabase(){
  if(pagesGarden)return Promise.resolve(null);
  if(studyDatabase)return studyDatabase;
  studyDatabase=new Promise(resolve=>{
    try{
      const request=indexedDB.open('garden-atlas-studies',1);
      request.onupgradeneeded=()=>{
        const store=request.result.createObjectStore('studies',{keyPath:'key'});
        store.createIndex('saved','saved');
      };
      request.onsuccess=()=>resolve(request.result);
      request.onerror=request.onblocked=()=>resolve(null);
    }catch{resolve(null);}
  });
  return studyDatabase;
}
export async function readStudy(key){
  const db=await openStudyDatabase();
  if(!db)return null;
  return new Promise(resolve=>{
    try{
      const request=db.transaction('studies').objectStore('studies').get(key);
      request.onsuccess=()=>resolve(request.result?.result??null);
      request.onerror=()=>resolve(null);
    }catch{resolve(null);}
  });
}
export async function writeStudy(key,result){
  const db=await openStudyDatabase();
  if(!db)return;
  try{
    const tx=db.transaction('studies','readwrite');
    const store=tx.objectStore('studies');
    store.put({key,result,saved:Date.now()});
    const total=store.count();
    total.onsuccess=()=>{
      let excess=total.result-persistedStudyLimit;
      if(excess<=0)return;
      const oldest=store.index('saved').openCursor();
      oldest.onsuccess=()=>{
        const cursor=oldest.result;
        if(!cursor||excess--<=0)return;
        cursor.delete();cursor.continue();
      };
    };
  }catch{}
}
