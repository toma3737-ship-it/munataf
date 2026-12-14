(()=> {
 const button=document.getElementById('menuToggle');
 const panel=document.getElementById('sideNav');
 const backdrop=document.getElementById('sideNavBackdrop');
 if(!button||!panel||!backdrop)return;
 const close=()=>{panel.classList.remove('open');backdrop.classList.remove('open');button.setAttribute('aria-expanded','false')};
 button.addEventListener('click',()=>{const open=panel.classList.toggle('open');backdrop.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open))});
 backdrop.addEventListener('click',close);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 Promise.all([
   fetch('/api/types').then(r=>r.ok?r.json():null).catch(()=>null),
   fetch('/api/categories').then(r=>r.ok?r.json():null).catch(()=>null)
 ]).then(([types,categories])=>{
   const typeBox=document.getElementById('sideTypes'),topicBox=document.getElementById('sideTopics');
   if(typeBox&&types?.types?.length)typeBox.innerHTML=types.types.map(x=>`<a href="/archive.html?type=${encodeURIComponent(x.name)}"><span>${esc(x.name)}</span><span class="side-mark"></span></a>`).join('');
   if(topicBox&&categories?.categories?.length)topicBox.innerHTML=categories.categories.map(x=>`<a href="/archive.html?topic=${encodeURIComponent(x.name)}"><span>${esc(x.name)}</span><span class="side-mark"></span></a>`).join('');
 });
})();