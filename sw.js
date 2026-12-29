// Keeps the game on the device. Asks for the version first; loads the whole game again only when it has changed.
const N='bz-game',G=['./','voice.json'];
self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const rd=async(c,k)=>{const r=await c.match(k);return r?r.text():''};
let job=null;const fresh=()=>job??=(async()=>{const c=await caches.open(N),old=await rd(c,'v');let v='';try{const a=new AbortController(),t=setTimeout(()=>a.abort(),4000),r=await fetch('version.json',{cache:'no-store',signal:a.signal});clearTimeout(t);if(r.ok)v=(await r.json()).v}catch{}
 if(v&&v!=old){try{const R=await Promise.all(G.map(u=>fetch(u,{cache:'no-cache'})));if(R.every(r=>r.ok)){await Promise.all(G.map((u,i)=>c.put(u,R[i])));await c.put('v',new Response(v))}}catch{}}})().finally(()=>{setTimeout(()=>job=null,3000)});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),b=new URL('./',self.location);if(e.request.method!='GET'||u.origin!=b.origin)return;const p=u.pathname.replace(/index[.]html$/,'').slice(b.pathname.length);
 if(e.request.mode=='navigate'&&!p)e.respondWith((async()=>{await fresh();const c=await caches.open(N);return await c.match('./')||fetch(e.request)})());
 else if(p=='voice.json')e.respondWith((async()=>{const c=await caches.open(N);return await c.match(p)||fetch(e.request)})())});
