document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');let f=b.dataset.filter;document.querySelectorAll('.card').forEach(c=>c.classList.toggle('hidden',f!=='all'&&c.dataset.type!==f));}));
// On-site media viewer: images and videos
(()=>{
 const box=document.querySelector('#lightbox');
 const pic=box.querySelector('.lightbox-img'), vid=box.querySelector('.lightbox-video'), cap=box.querySelector('.lightbox-caption');
 const links=[...document.querySelectorAll('a[data-lightbox],a[data-video]')]; let idx=0;
 function show(i){
   idx=(i+links.length)%links.length;const a=links[idx], isVideo=a.hasAttribute('data-video');
   vid.pause();vid.removeAttribute('src');vid.load();pic.style.display=isVideo?'none':'block';vid.style.display=isVideo?'block':'none';
   if(isVideo){vid.src=a.href;vid.play().catch(()=>{});}else{pic.src=a.href;pic.alt=a.querySelector('img')?.alt||'';}
   cap.textContent=a.closest('.card')?.querySelector('h3')?.textContent||'';
   box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.classList.add('lightbox-open');
 }
 function close(){vid.pause();vid.removeAttribute('src');vid.load();box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.classList.remove('lightbox-open');pic.src='';}
 links.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();show(i)}));
 box.querySelector('.lightbox-close').addEventListener('click',close);
 box.querySelector('.lightbox-prev').addEventListener('click',()=>show(idx-1));
 box.querySelector('.lightbox-next').addEventListener('click',()=>show(idx+1));
 box.addEventListener('click',e=>{if(e.target===box)close()});
 document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
})();
// Mobile navigation toggle
(()=>{
 const burger=document.querySelector('.burger'), nav=document.querySelector('header nav');
 if(!burger||!nav)return;
 burger.addEventListener('click',()=>{
   const opened=nav.classList.toggle('mobile-open');
   burger.setAttribute('aria-expanded',String(opened));
   burger.textContent=opened?'×':'☰';
 });
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
   nav.classList.remove('mobile-open');burger.setAttribute('aria-expanded','false');burger.textContent='☰';
 }));
})();
