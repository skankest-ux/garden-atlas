// Garden Atlas · static delivery only. Do not intercept requests to GitHub's
// data API, other sites under this origin, or unrecognized routes.
const release='913ae5601406907a';
const core=["./", "style.css?v=5b25f8e6308d", "pages-entry.js?v=beddae14c713", "atlas-map.js?v=8691f4e7dd1b", "atlas-plants.js?v=09ceb7f0be56", "scrypt.js?v=3f33bf88067b", "garden-start.bin?v=684874d68451"];
const prefix='garden-atlas:static:',version=prefix+release;
const media='garden-atlas:media:v1';
const scope=self.registration.scope;
const url=path=>new URL(path,scope).href;
const shell=new Set(core.map(url));
const home=url('./');
async function required(path,cache){
  const key=url(path);
  const response=await fetch(key,{cache:'force-cache',credentials:'same-origin',redirect:'error'});
  if(!response.ok)throw Error('Application download incomplete');
  if(key===home&&!(await response.clone().text()).includes('name="atlas-release" content="'+release+'"')){
    const current=await fetch(key,{cache:'reload',credentials:'same-origin',redirect:'error'});
    if(!current.ok||!(await current.clone().text()).includes('name="atlas-release" content="'+release+'"'))throw Error('Application version changed');
    return cache.put(key,current);
  }
  await cache.put(key,response);
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  // An incomplete download must never displace a working version.
  const cache=await caches.open(version);
  await Promise.all(core.map(path=>required(path,cache)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
})()));
async function local(request,navigation){
  let saved;
  try{saved=await (await caches.open(version)).match(navigation?home:request.url);}
  catch{}
  if(!saved)return fetch(request);
  // Normal openings are immediate. An explicit refresh can pick up a release
  // before installation finishes, with a bounded wait on a poor connection.
  if(navigation&&['reload','no-cache'].includes(request.cache)){
    const fresh=fetch(request).then(r=>r.ok?r:saved,()=>saved);
    return Promise.race([fresh,new Promise(done=>setTimeout(()=>done(saved),600))]);
  }
  return saved;
}
let writes=0;
async function picture(request,event){
  let store;
  try{
    store=await caches.open(media);
    const stored=await store.match(request.url);
    if(stored)return stored;
  }catch{}
  const fresh=await fetch(request);
  if(store&&fresh.ok&&!fresh.redirected&&fresh.type==='basic'&&fresh.status===200){
    const copy=fresh.clone();
    event.waitUntil((async()=>{
      await store.put(request.url,copy);
      if(++writes%12===1){
        const keys=await store.keys();
        for(const old of keys.slice(0,Math.max(0,keys.length-180)))await store.delete(old);
      }
    })().catch(()=>{}));
  }
  return fresh;
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(scope)||req.headers.has('Authorization')||req.headers.has('Range'))return;
  const path=req.url.slice(scope.length);
  const nav=req.mode==='navigate'&&(path===''||path==='index.html');
  if(nav||shell.has(req.url))event.respondWith(local(req,nav));
  else if(/^(?:photos\/[\w.-]+\.webp|albums\/[\w-]+\.json\?v=[0-9a-f]{12}|garden\.bin\?v=[0-9a-f]{12})$/.test(path)){
    event.respondWith(picture(req,event));
  }
});
