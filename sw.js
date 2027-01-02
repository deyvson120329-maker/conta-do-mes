const C='contas-v26';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('contas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 // Comprovante vindo do Compartilhar do celular: guarda no aparelho e abre o app
 if(e.request.method==='POST'&&u.origin===location.origin&&u.pathname.endsWith('/receber'))return e.respondWith((async()=>{let q='vazio';try{const L=(await e.request.formData()).getAll('arquivo').filter(x=>x.size);
  if(L.length){await caches.delete('recebido');const h=await caches.open('recebido');for(const[n,f]of L.entries())await h.put('arquivo'+n,new Response(f,{headers:{'content-type':f.type||'application/octet-stream','x-nome':encodeURIComponent(f.name||'')}}));q='1'}}catch{}return Response.redirect('./?recebido='+q,303)})());
 if(e.request.method!=='GET'||!(u.origin===location.origin||u.href.startsWith('https://www.gstatic.com/firebasejs/')))return;
 // Arquivos do app: confere sempre com o servidor, para nunca misturar versão nova com antiga
 e.respondWith((u.origin===location.origin?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
