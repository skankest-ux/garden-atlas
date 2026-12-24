import {gardenFetch,pagesGarden} from './pages-bridge.js';
const syncMetaKey='garden-atlas-shared-state';

export function markSharedEditOffline(){
  try{
    const state=JSON.parse(localStorage.getItem(syncMetaKey));
    if(state)localStorage.setItem(syncMetaKey,JSON.stringify({...state,pending:true}));
  }catch{}
}

export async function connectGardenSync({getProject,applyProject,validate,canApply,onStatus,hasLocalProject}){
  if(!['https:','http:'].includes(location.protocol))return null;
  async function download(){
    const response=await gardenFetch('api/project',{cache:'no-store',signal:AbortSignal.timeout(6000)});
    if(!response.ok)return null;
    const state=await response.json();
    return Number.isInteger(state.revision)&&(state.project===null||validate(state.project))?state:null;
  }
  let cloud;
  try{cloud=await download();}catch{return null;}
  if(!cloud)return null;
  const localWasSaved=hasLocalProject();
  let previous=null;
  try{if(!pagesGarden)previous=JSON.parse(localStorage.getItem(syncMetaKey));}catch{}
  const local=getProject();
  let revision=previous?.revision??cloud.revision;
  let queued=previous?.pending?structuredClone(local):null;
  let conflict=false,busy=false,remoteRevision=cloud.revision,retryTimer;
  let received=cloud;

  function remember(){
    if(pagesGarden)return;
    try{localStorage.setItem(syncMetaKey,JSON.stringify({revision,pending:Boolean(queued)}));}catch{}
  }
  function report(label){
    remember();
    onStatus({label,conflict,revision});
  }
  function later(){
    clearTimeout(retryTimer);
    retryTimer=setTimeout(()=>void pump(),2500);
  }
  async function send(project){
    return gardenFetch('api/project',{method:'PUT',headers:{'Content-Type':'application/json','X-Garden-Client':'1'},
      body:JSON.stringify({baseRevision:revision,project}),signal:AbortSignal.timeout(10000)});
  }
  async function pump(){
    if(busy||conflict)return;
    busy=true;
    try{
      if(queued){
        const snapshot=queued;
        report('Saving to server…');
        const response=await send(snapshot);
        if(response.status===409){
          conflict=true;report('Two edits need review');return;
        }
        if(!response.ok)throw new Error('Save failed');
        revision=(await response.json()).revision;
        if(queued===snapshot)queued=null;
      }
      if(!queued&&remoteRevision>revision){
        if(!canApply()){later();return;}
        const incoming=received?.revision===remoteRevision?received:await download();
        if(!incoming?.project)throw new Error('Download failed');
        if(queued){conflict=true;report('Two edits need review');return;}
        if(!canApply()){received=incoming;later();return;}
        applyProject(incoming.project);
        revision=incoming.revision;
      }
      if(queued)later();
      report(queued?'Changes waiting to sync':revision?'Synced to server':'Shared garden ready');
    }catch{
      report(queued?'Offline · changes kept on device':'Server unavailable');
      later();
    }finally{busy=false;}
  }

  if(queued&&revision!==cloud.revision){
    conflict=JSON.stringify(local)!==JSON.stringify(cloud.project);
    if(!conflict){queued=null;revision=cloud.revision;}
  }else if(!previous&&localWasSaved&&cloud.project&&JSON.stringify(local)!==JSON.stringify(cloud.project)){
    queued=structuredClone(local);conflict=true;
  }else if(cloud.project&&!queued){
    if(canApply()){
      applyProject(cloud.project);revision=cloud.revision;
    }else revision=-1;
  }else if(!cloud.project&&localWasSaved){
    queued=structuredClone(local);revision=0;
  }
  report(conflict?'Two edits need review':revision?'Synced to server':'Shared garden ready');
  if(pagesGarden||location.hostname.endsWith('.trycloudflare.com')){
    let polling=false;
    setInterval(async()=>{
      if(polling||document.hidden)return;
      polling=true;
      try{
        const response=await gardenFetch('api/revision',{cache:'no-store',signal:AbortSignal.timeout(4000)});
        if(response.ok){
          remoteRevision=Math.max(remoteRevision,(await response.json()).revision);
          void pump();
        }
      }catch{}finally{polling=false;}
    },3500);
  }else{
    const events=new EventSource(new URL('api/events',location.href));
    events.onmessage=event=>{
      remoteRevision=Math.max(remoteRevision,Number(event.data)||0);
      void pump();
    };
  }
  window.addEventListener('online',()=>void pump());
  window.addEventListener('focus',()=>void pump());
  void pump();
  return {
    save(snapshot){
      queued=structuredClone(snapshot);
      report(conflict?'Two edits need review':'Changes waiting to sync');
      void pump();
    },
    async resolve(useLocal){
      if(!conflict||busy)return;
      busy=true;
      try{
        const incoming=await download();
        if(!incoming)throw new Error('Download failed');
        revision=incoming.revision;remoteRevision=revision;
        if(useLocal)queued=structuredClone(getProject());
        else{
          if(incoming.project)applyProject(incoming.project);
          queued=null;
        }
        conflict=false;
        report(useLocal?'Changes waiting to sync':'Synced to server');
      }catch{report('Server unavailable · local copy kept');}
      finally{busy=false;}
      void pump();
    },
    download
  };
}
