(()=>{
 const $=s=>document.querySelector(s),article=$('main>article'),key='qm-list14';
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 const menu=$('.mast17 details');
 menu?.addEventListener('keydown',e=>{
  if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
 });
 menu?.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
 if(!article){
  if(!$('.ed-find'))return;
  try{
   const last=JSON.parse(sessionStorage.getItem(key)||'null');
   if(last?.list===location.href&&performance.getEntriesByType('navigation')[0]?.type!=='navigate')scrollTo(0,last.y);
   document.addEventListener('click',e=>{
    const link=e.target.closest('.qm-story');if(link)sessionStorage.setItem(key,JSON.stringify({list:location.href,detail:link.href,y:scrollY}))
   })
  }catch{}
  return;
 }
 try{
  const last=JSON.parse(sessionStorage.getItem(key)||'null'),back=$('[data-list]');
  if(last?.detail===location.href&&new URL(last.list).origin===location.origin&&new URL(last.list).pathname.startsWith('/articles')){
   back.textContent='← 返回篩選結果';back.href=last.list;
   back.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&document.referrer===last.list&&history.length>1){e.preventDefault();history.back()}}
  }
 }catch{}
 if(typeof HTMLDialogElement!=='undefined')for(const photo of article.querySelectorAll('.illustration20 img')){
  photo.tabIndex=0;photo.setAttribute('role','button');photo.setAttribute('aria-label','放大圖片：'+photo.alt)
  photo.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();photo.click()}}
  photo.onclick=()=>{
   const d=document.createElement('dialog');d.className='zoom53';d.setAttribute('aria-label','圖片檢視')
   const nav=document.createElement('nav'),area=document.createElement('div'),img=new Image()
   img.alt=photo.alt;img.src=photo.currentSrc||photo.src;area.append(img);d.append(nav,area)
   let zoom=1
   const fit=()=>{if(!img.naturalWidth)return;img.style.width=Math.min(area.clientWidth,area.clientHeight*img.naturalWidth/img.naturalHeight)*zoom+'px'}
   const scale=z=>{zoom=Math.min(5,Math.max(1,z));fit();area.scrollTo((area.scrollWidth-area.clientWidth)/2,(area.scrollHeight-area.clientHeight)/2)}
   for(const [label,fn] of [['縮小',()=>scale(zoom/1.5)],['放大',()=>scale(zoom*1.5)],['關閉',()=>d.close()]]){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;nav.append(b)
   }
   img.onclick=()=>scale(zoom===1?2:1);area.onclick=e=>{if(e.target===area)d.close()}
   d.onclose=()=>{removeEventListener('resize',fit);d.remove();photo.focus({preventScroll:true})}
   document.body.append(d);d.showModal();img.onload=fit;fit();addEventListener('resize',fit)
  }
 }
 const url=$('[rel=canonical]').href,copy=$('[data-copy]'),share=$('[data-share]'),msg=$('.share [role=status]');
 const tools=$('.tools06');
 if(tools){
  const sizes=tools.querySelectorAll('[data-size]');
  sizes.forEach(b=>b.onclick=()=>{
   article.classList.toggle('large06',b.dataset.size==='large');
   sizes.forEach(item=>item.setAttribute('aria-pressed',String(item===b)));
  });
  tools.querySelector('[data-link06]').onclick=async()=>{
   const field=tools.querySelector('input'),status=tools.querySelector('[role=status]');
   try{await navigator.clipboard.writeText(url);status.textContent='已複製';field.hidden=true}
   catch{status.textContent='請手動複製';field.hidden=false;field.focus();field.select()}
  };
 }
 copy.hidden=false;copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);msg.textContent='已複製'}catch{prompt('請複製這個連結',url)}};
 if(navigator.share){share.hidden=false;share.onclick=async()=>{try{await navigator.share({title:document.title,url})}catch(e){if(e.name!=='AbortError')copy.click()}}}
 const bar=document.createElement('div');bar.className='progress14';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 function update(){const r=article.getBoundingClientRect(),long=r.height>innerHeight*1.3;bar.hidden=!long;$('[data-up]').hidden=document.documentElement.scrollHeight<innerHeight*1.25;bar.style.transform='scaleX('+Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))+')'}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);if(window.ResizeObserver)new ResizeObserver(update).observe(article);update()
})();
