(()=>{
 const slots=new Set(['home_hero','home_community','header','mobile_sticky','article_end','public_record','footer'])
 const mobile=matchMedia('(max-width:767px) and (min-height:480px)')
 let bar,frame,seen=new Set(),path='',observer
 const current=()=>/^\/(?:articles(?:\/[\w-]+)*|search|record)?$/.test(location.pathname)
 const excluded=document.currentScript?.hasAttribute('data-internal')||navigator.webdriver||/bot|spider|crawl|preview|headless|slurp/i.test(navigator.userAgent)
 if(current()&&document.querySelector('.navLine')&&!document.querySelector('script[src^="/ads40.js"]')){
  const policy=document.createElement('script')
  policy.src='/ads40.js'
  document.head.append(policy)
 }
 function source(){
  if(performance.getEntriesByType('navigation')[0]?.type==='reload'||path)return 'internal'
  const ref=document.referrer?new URL(document.referrer).hostname:''
  if(ref===location.hostname)return 'internal'
  const tag=new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
  if(/^(ig|instagram|threads|line|facebook|fb|youtube)$/.test(tag)||/(^|\.)(instagram|facebook|threads|youtube|line)\.(com|me|net)$/.test(ref))return 'social'
  return /(^|\.)(google|bing|yahoo|duckduckgo)\./.test(ref)?'search':ref?'referral':'direct'
 }
 function emit(name,slot){
  try{
   if(excluded||!current()||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||localStorage.getItem('qm-ga35')==='no'||localStorage.getItem('qm-statistics')==='no')return
   const page=location.pathname==='/'?'home':location.pathname==='/record'?'record':location.pathname==='/search'?'search':/^\/articles\/[pg]-\d+$/.test(location.pathname)?'detail':'list'
   fetch('/api/count',{method:'POST',credentials:'omit',referrerPolicy:'strict-origin',redirect:'error',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({name,page,slot})}).catch(()=>{})
   return true
  }catch{}
 }
 function valid(a){return a&&slots.has(a.dataset.lineSlot)&&a.href===document.querySelector('.navLine')?.href&&a.hostname==='line.me'}
 function click(e){
  const a=e.target.closest?.('a[data-line-slot]')
  if(e.isTrusted&&valid(a)&&(e.type==='click'?e.button===0:e.button===1))emit('line_click',a.dataset.lineSlot)
 }
 for(const t of ['click','auxclick'])document.addEventListener(t,click,true)
 const shown=new Set()
 if('IntersectionObserver' in window)observer=new IntersectionObserver(entries=>{
  for(const e of entries)e.intersectionRatio>=.5&&e.isIntersecting?shown.add(e.target):shown.delete(e.target)
  schedule()
 },{threshold:[0,.5]})
 function refresh(){
  frame=0
  const head=document.querySelector('.navLine')
  if(!head||!current()){bar?.remove();bar=null;document.documentElement.classList.remove('hasDock31');return}
  if(path!==location.pathname){if(document.hidden)return;seen.clear();emit("view",source());path=location.pathname}

  if(!bar){
   bar=document.createElement('a');bar.className='dock31';bar.dataset.lineSlot='mobile_sticky'
   bar.target='_blank';bar.rel='noopener noreferrer';bar.href=head.href;bar.hidden=true
   bar.textContent='加 LINE 好友｜詢問入群資格';document.body.append(bar)
  }
  document.documentElement.classList.toggle('hasDock31',mobile.matches)
  const inline=[...document.querySelectorAll('a[data-line-slot]')]
  for(const a of inline)observer?.observe(a)
  const active=document.activeElement
  bar.hidden=!mobile.matches||!!document.querySelector('.mast17 details[open],dialog[open]')||
    active.matches('input,select,textarea,[contenteditable=true]')||
    (active!==bar&&active.matches(':focus-visible')&&active.getBoundingClientRect().bottom>innerHeight-90)||
    inline.some(a=>{if(a===head||a===bar)return false;const r=a.getBoundingClientRect();return r.height&&r.bottom>0&&r.top<innerHeight})
  if(!bar.hidden){
   const box=bar.getBoundingClientRect()
   const hit=document.elementsFromPoint(innerWidth/2,box.y+box.height/2)
   if(hit.some(el=>el!==bar&&el.matches('button,summary,input,select,textarea,[role=button],.share a,.inviteRow a')))bar.hidden=true
  }
  for(const a of shown){
   if(!a.isConnected){shown.delete(a);observer?.unobserve(a);continue}
   const slot=a.dataset.lineSlot
   if(!document.hidden&&!a.hidden&&valid(a)&&!seen.has(slot)&&emit('line_impression',slot))seen.add(slot)
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(refresh)}
 document.addEventListener('visibilitychange',schedule)
 for(const t of ['resize','scroll','focusin','focusout','toggle','pageshow'])window.addEventListener(t,schedule,true)
 new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true})
 schedule()
})()
