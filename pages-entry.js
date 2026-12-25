import {usePagesGarden} from './pages-bridge.js';

const form=document.querySelector('#pagesSignin');
const button=form.querySelector('button');
const status=form.querySelector('[role=status]');

form.addEventListener('submit',async event=>{
  event.preventDefault();
  button.disabled=true;
  status.textContent='Opening your garden…';
  const bytes=new TextEncoder().encode(form.elements.username.value.trim()+':'+form.elements.password.value);
  const authorization='Basic '+btoa(String.fromCharCode(...bytes));
  form.elements.password.value='';
  try{
    const config=await fetch('./backend.json',{cache:'no-store'}).then(response=>response.json());
    const endpoint=new URL(config.origin);
    if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password)throw new Error('Invalid server configuration');
    function request(path,options={}){
      const url=new URL(path,endpoint);
      if(url.origin!==endpoint.origin)throw new Error('Invalid server request');
      const headers=new Headers(options.headers);
      headers.set('Authorization',authorization);
      return fetch(url,{...options,headers,redirect:'error'});
    }
    const response=await request('api/site',{cache:'no-store',signal:AbortSignal.timeout(12000)});
    if(response.status===401){
      status.textContent='Check your Garden Atlas username and password.';
      form.elements.password.focus();
      return;
    }
    if(!response.ok)throw new Error('Garden server unavailable');
    usePagesGarden({data:await response.json(),request});
    document.body.classList.remove('pages-locked');
    await import('./app.js?v=4d2fb74060e2');
    form.remove();
  }catch{
    document.body.classList.add('pages-locked');
    status.textContent='The private garden server could not be reached. Try again in a moment.';
  }finally{button.disabled=false;}
});
