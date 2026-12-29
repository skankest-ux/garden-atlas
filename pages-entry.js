const form=document.querySelector('#pagesSignin'),button=form.querySelector('button'),status=form.querySelector('[role=status]');
const encoder=new TextEncoder();
const api='https://api.github.com/repos/skankest-ux/garden-atlas/contents/garden.enc';
function encode64(bytes){
  let s='';
  for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(s);
}
function decode64(s){
  if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(s);
  const raw=atob(s),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
}
async function unpack(key,bytes,context){
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:encoder.encode(context)},key,bytes.slice(12));
  return new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
}
async function pack(key,data,context){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const bytes=await new Response(new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(context)},key,bytes);
  const result=new Uint8Array(12+ct.byteLength);result.set(iv);result.set(new Uint8Array(ct),12);
  return encode64(result);
}
const localKey='garden-atlas.encrypted.v1',authKey=localKey+'.editor';
async function runtime(key,{data,files,state}){
  const $=id=>document.getElementById(id);
  let stored=localStorage.getItem(localKey);
  let local=stored?await unpack(key,decode64(stored),'atlas-device'):{...state,pending:false};
  let token='';
  const saved=localStorage.getItem(authKey);
  if(saved)try{token=await unpack(key,decode64(saved),'atlas-editor');}catch{}
  let writing=Promise.resolve(),unsaved=false,problem='',stale=false;
  window.addEventListener('beforeunload',event=>{
    if(unsaved){event.preventDefault();event.returnValue='';}
  });
  // Only the optional map layers need the full encrypted reference package.
  // Share the download between both aerial images. Allow retry on network errors.
  let loadingFiles;
  async function request(path){
    if(!['aerial.jpg','context-aerial.jpg','survey.jpg'].includes(path))return new Response(null,{status:404});
    if(!files){
      loadingFiles??=loadSeed(key,'./garden.bin?v=dafdf34ce864','atlas-seed');
      try{files=(await loadingFiles).files;}finally{loadingFiles=null;}
    }
    if(!files||!Object.hasOwn(files,path))return new Response(null,{status:404});
    return new Response(decode64(files[path]),{headers:{'Content-Type':'image/jpeg'}});
  }
  const headers=()=>({Accept:'application/vnd.github+json',...(token?{Authorization:'Bearer '+token}:{})});
  const readRemote=etag=>fetch(api+'?ref=garden-data',{
    headers:{...headers(),...(etag?{'If-None-Match':etag}:{})},
    cache:'no-store',redirect:'error',signal:AbortSignal.timeout(12000)
  });
  // Overlap a first device's read with the remaining module downloads.
  // The initial edit gate still waits for validation and conflict checks.
  let opening=stored?null:readRemote().catch(()=>null);
  async function connect({getProject,validate,applyProject,canApply,onStatus}){
    let busy=false,conflict=false,timer,remote=null,confirmed=false;
    // Reuse a validator on later visits only for a complete, clean device
    // snapshot originally read from this server. Edits have no validator.
    if(stored&&local.pending===false&&local.etag&&local.sha&&
       Number.isSafeInteger(local.revision)&&local.revision>0&&validate(local.project)){
      const {etag,sha,revision,project}=local;
      remote={etag,sha,revision,project};
    }
    const report=label=>onStatus({label:problem||(unsaved?'Saving on this device…':label),conflict,revision:local.revision});
    function fail(message){
      if(problem!==message){
        problem=message;
        report(message);
        alert(message);
      }
    }
    function unchanged(){
      if(stale||localStorage.getItem(localKey)!==stored){
        stale=true;
        fail('Another tab saved changes. This tab cannot save. Export any edits here before reloading.');
        return false;
      }
      return true;
    }
    function remember(next){
      local=next;
      unsaved=true;
      writing=writing.then(async()=>{
        if(stale)return;
        const packed=await pack(key,next,'atlas-device');
        const commit=()=>{
          if(!unchanged())return;
          localStorage.setItem(localKey,packed);
          stored=packed;
          if(next===local){
            unsaved=false;problem='';
            report(conflict?'Two edits need review':next.pending?
              (token?'Changes waiting to sync':'Saved on this device · enable shared editing to publish'):
              'GitHub garden · revision '+next.revision+(confirmed?' · changes published':' · saved on this device'));
          }
        };
        if(navigator.locks)await navigator.locks.request(localKey,commit);
        else commit();
      }).catch(()=>fail('Not saved on this device. Check browser storage and export a garden backup now.'));
    }
    const error=r=>Object.assign(new Error('GitHub unavailable'),{status:r.status});
    async function download(){
      const first=opening;
      opening=null;
      // Validators belong to this exact response, never to a local edit or PUT.
      const previous=remote;
      const r=await (first||readRemote(previous?.etag));
      if(!r)throw Error('Shared garden unavailable');
      if(r.status===304&&previous?.etag)return previous;
      if(!r.ok)throw error(r);
      const file=await r.json(),etag=r.headers.get('ETag');
      if(previous?.sha===file.sha)return remote={...previous,etag};
      const next=await unpack(key,decode64(file.content),'atlas-project');
      if(!Number.isSafeInteger(next.revision)||next.revision<0||!(next.project===null&&next.revision===0||validate(next.project)))throw new Error('Invalid garden');
      return remote={...next,sha:file.sha,etag};
    }
    function soon(ms=1200){clearTimeout(timer);timer=setTimeout(pump,ms);}
    async function pump(){
      if(busy||conflict||stale)return;
      busy=true;
      try{
        await writing;
        if(problem||!unchanged())return;
        const latest=await download();
        await writing;
        if(problem||!unchanged())return;
        if(local.pending){
          if(latest.revision!==local.revision){
            if(JSON.stringify(latest.project)===JSON.stringify(local.project))remember({...latest,pending:false});
            else{conflict=true;report('Two edits need review');return;}
          }else if(token){
            const current=local,revision=current.revision+1;
            const content=await pack(key,{revision,project:current.project},'atlas-project');
            if(content.length>1350000){report('Garden too large to sync · export a backup');return;}
            if(!unchanged()||current!==local){soon();return;}
            report('Saving to GitHub…');
            const response=await fetch(api,{method:'PUT',headers:{...headers(),'Content-Type':'application/json'},redirect:'error',
              signal:AbortSignal.timeout(18000),body:JSON.stringify({message:'Save garden revision '+revision,content,sha:latest.sha,branch:'garden-data'})});
            if(!response.ok)throw error(response);
            const result=await response.json();
            confirmed=true;
            remote={project:current.project,revision,sha:result.content.sha};
            remember({revision,project:local.project,pending:current!==local});
            if(local.pending)soon();
          }
        }else if(latest.revision>local.revision&&latest.project){
          if(!canApply()){report('Update waiting · close open tools to load');soon(5000);return;}
          applyProject(structuredClone(latest.project));remember({...latest,pending:false});
        }
        report(local.pending?(token?'Changes waiting to sync':'Saved on this device · enable shared editing to publish'):
          'GitHub garden · revision '+local.revision+(token?(confirmed?' · changes published':' · token saved, next edit will check write access'):' · edits stay on this device'));
      }catch(e){
        if(e.status===409){conflict=true;report('Two edits need review');}
        else report(token&&[401,403,404].includes(e.status)?'Check GitHub editing permission · saved on device':local.pending?'GitHub unavailable · saved on device':'GitHub sync unavailable · using device copy');
      }finally{busy=false;}
    }
    const tokenField=$('tokenField'),settings=tokenField.closest('details');
    tokenField.onsubmit=event=>event.preventDefault();
    settings.addEventListener('toggle',()=>{
      tokenField.replaceChildren();
      if(settings.open)tokenField.append($('tokenTemplate').content.cloneNode(true));
    });
    $('enableEditing').onclick=async()=>{
      if(!$('editorToken'))return;
      if(busy){report('Sync in progress. Try again in a moment.');return;}
      const input=$('editorToken'),value=input.value.trim();
      input.value='';
      if(!value.startsWith('github_pat_')){report('Use a fine-grained GitHub token scoped to garden-atlas.');return;}
      confirmed=false;
      token=value;
      localStorage.setItem(authKey,await pack(key,token,'atlas-editor'));
      $('forgetEditor').hidden=false;report('Checking GitHub…');void pump();
    };
    $('forgetEditor').hidden=!token;
    $('forgetEditor').onclick=()=>{token='';localStorage.removeItem(authKey);$('forgetEditor').hidden=true;report('Editing permission removed from this device');};
    report('Checking GitHub…');void pump().finally(gardenReady);
    let lastRead=Date.now();
    const check=()=>{if(!document.hidden&&Date.now()-lastRead>(token?15000:155000)){lastRead=Date.now();void pump();}};
    setInterval(check,5000);window.addEventListener('online',pump);window.addEventListener('focus',check);
    $('gardenRefresh').onclick=()=>{if(!conflict)void pump();};
    return {download,save(project){
      if(!validate(project)){unsaved=true;fail('Not saved. Check garden data and export a backup.');return;}
      remember({revision:local.revision,project:structuredClone(project),pending:true});
      report(conflict?'Two edits need review':token?'Changes waiting to sync':'Saved on this device · enable shared editing to publish');
      if(token)soon();
    },async resolve(useLocal){
      if(!conflict||busy)return;
      busy=true;
      try{
        await writing;
        if(problem||!unchanged())return;
        const latest=await download();
        await writing;
        if(problem||!unchanged())return;
        if(!useLocal&&!latest.project){report('No shared edits yet');return;}
        if(!useLocal)applyProject(structuredClone(latest.project));
        remember({revision:latest.revision,project:useLocal?structuredClone(getProject()):latest.project,pending:useLocal});
        conflict=false;soon(0);
      }catch{report('Could not retrieve shared copy');}finally{busy=false;}
    }};
  }
  async function lookup(slug){
    if(!token||!(/^[a-z]{2,32}-[a-z]{2,35}$/).test(slug))throw Error();
    const r=await fetch('https://api.github.com/repos/skankest-ux/garden-atlas/dispatches',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({event_type:'plant-reference',client_payload:{slug}})});
    if(!r.ok)throw Error();
  }
  // The editable UI may mutate arrays. Keep the server copy immutable for 304s.
  return {data,request,connect,lookup,project:structuredClone(local.project)};
}
// Store a non-extractable browser key only with explicit consent.
const deviceKey='garden-atlas-device-v1';
async function remembered(action,key){
  const db=await new Promise((resolve,reject)=>{
    const req=indexedDB.open(deviceKey,1);
    req.onupgradeneeded=()=>req.result.createObjectStore('device');
    req.onsuccess=()=>resolve(req.result);
    req.onerror=req.onblocked=()=>reject(Error('Device storage unavailable'));
  });
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('device',action==='get'?'readonly':'readwrite');
      const store=tx.objectStore('device');
      const req=action==='put'?store.put(key,'key'):store[action]('key');
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error);
    });
  }finally{db.close();}
}
let gardenReady;
const firstCheck=new Promise(resolve=>{gardenReady=resolve;});
function showSignIn(message=''){
  document.body.classList.remove('pages-opening');
  document.body.classList.add('pages-locked');
  form.classList.remove('checking');
  status.textContent=message;
  button.disabled=false;
}
const startUrl='./garden-start.bin?v=684874d68451';
async function loadSeed(key,url,context){
  const file=await fetch(url,{cache:'force-cache'});
  if(!file.ok)throw Error('Missing data');
  return unpack(key,new Uint8Array(await file.arrayBuffer()),context);
}
// The library's sliced main-thread path waits on hundreds of timers on
// phones. Use the same library and cost parameters off the UI thread.
async function deviceKeyBytes(password,salt){
  const input=encoder.encode(password),saltBytes=encoder.encode(salt);
  let worker,url;
  try{
    const script=new URL('./scrypt.js?v=3f33bf88067b',import.meta.url).href;
    const code='importScripts('+JSON.stringify(script)+');onmessage='+function({data}){
      const bytes=self.scrypt.syncScrypt(data.input,data.salt,16384,8,1,32);
      self.postMessage(bytes,[bytes.buffer]);
    }.toString();
    url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    worker=new Worker(url);
    return await new Promise((resolve,reject)=>{
      worker.onmessage=({data})=>resolve(data);
      worker.onerror=event=>{event.preventDefault();reject(Error('Worker unavailable'));};
      worker.onmessageerror=reject;
      worker.postMessage({input,salt:saltBytes});
    });
  }catch{
    return await window.scrypt.scrypt(input,saltBytes,16384,8,1,32);
  }finally{
    worker?.terminate();
    if(url)URL.revokeObjectURL(url);
    input.fill(0);
  }
}
async function openGarden(key,saveKey=false){
  const seed=await loadSeed(key,startUrl,'atlas-start');
  const bridge=await runtime(key,seed);
  const [map,plants]=await Promise.all([import('./atlas-map.js?v=c7b10afdfe38'),import('./atlas-plants.js?v=09ceb7f0be56')]);
  map.mount(bridge,plants);
  if(saveKey){
    try{await remembered('put',key);}
    catch{alert('This browser could not remember the device. You can still use the garden.');}
  }
  document.getElementById('signOutGarden').onclick=async()=>{
    try{
      await remembered('delete');
      localStorage.removeItem('garden-atlas.encrypted.v1.editor');
      location.reload();
    }catch{alert('This browser could not forget the device. Try again before leaving it unattended.');}
  };
  // Only show a previously saved device copy while the sync check runs.
  // A first visit must still load the shared project before allowing edits.
  if(!localStorage.getItem(localKey))await firstCheck;
  document.body.classList.remove('pages-opening');
  form.remove();
  // The worker caches only public versioned assets and encrypted starter files.
  // Editing and opening the garden work even without cache storage.
  if('serviceWorker' in navigator&&new URL('./',import.meta.url).pathname==='/garden-atlas/'){
    navigator.serviceWorker.register('./garden-worker.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
  }
}
async function resume(){
  let key;
  try{key=await remembered('get');}catch{}
  if(!key){showSignIn();return;}
  try{await openGarden(key);}
  catch(e){
    showSignIn(e.gardenRecovery?e.message:'Could not reopen this garden. Check your connection or sign in again.');
  }
}
form.addEventListener('submit',async event=>{
  event.preventDefault();button.disabled=true;
  const username=form.elements.username.value.toLowerCase().trim(),password=form.elements.password.value;
  form.elements.password.value='';
  status.textContent='Opening your garden…';
  try{
    const config={salt:'046ce27db233d6ad7335ec1ea10a12c7'};

    const raw=await deviceKeyBytes(password,config.salt);
    const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt','encrypt']);
    raw.fill(0);
    if(!['jake','randi'].includes(username))throw new DOMException('Invalid username','OperationError');
    form.classList.add('checking');
    await openGarden(key,form.elements.remember.checked);
  }catch(e){
    showSignIn(e.gardenRecovery?e.message:e.name==='OperationError'?'Check your Garden Atlas username and password.':'Could not open the garden. Check your connection and browser storage, then reload.');
  }finally{button.disabled=false;}
});

void resume();
