(()=>{
 if(window.__qm45)return
 window.__qm45=true
 const slots=new Set(['home_hero','home_community','header','mobile_sticky','article_end','public_record','footer'])
 const mobile=matchMedia('(max-width:767px) and (min-height:480px)')
 let bar,frame,seen=new Set(),path='',observer
 const current=()=>/^\/(?:articles(?:\/[\w-]+)*|search|record)?$/.test(location.pathname)
 const prod=location.origin==='https://qmaoball.com'
 const internal=document.currentScript?.hasAttribute('data-internal')||new URLSearchParams(location.search).get('qm_internal')==='1'
 const reason=internal?'internal_test':navigator.webdriver?'automation':/bot|spider|crawl|preview|headless|slurp|meta-external|facebookexternalhit|lighthouse|playwright|puppeteer|codex|chatgpt|pingdom|line-poker|monitoring/i.test(navigator.userAgent)?'suspicious':''
 const pref='qm-analytics45',id='G-G157V6SZH7'
 const audit=prod&&location.pathname==='/'&&location.hash==='#qm-ga-verify46'
 let live=false,last='',gaSeen=new Set()
 const read=k=>{try{return localStorage.getItem(k)}catch{return 'no'}}
 const blocked=()=>navigator.globalPrivacyControl||navigator.doNotTrack==='1'||read('qm-ga35')==='no'||read('qm-statistics')==='no'||read(pref)==='no'
 function allowed(){return prod&&!reason&&!blocked()&&read(pref)==='yes'&&current()&&!document.prerendering}
 const params=new URLSearchParams(location.search)
 const tag=(params.get('utm_source')||'').toLowerCase()
 const platform=({ig:'instagram',fb:'facebook'})[tag]||tag
 const medium=(params.get('utm_medium')||'').toLowerCase()
 const social=/^(instagram|facebook|threads|line|youtube|tiktok)$/
 const paid=/^(paid_social|paid|cpc|ppc|paid_search)$/.test(medium)
 const ref=(()=>{try{return new URL(document.referrer)}catch{return null}})()
 const same=/^(www\.)?qmaoball\.com$/.test(ref?.hostname||'')
 function source(){
  if(path||/^(reload|back_forward)$/.test(performance.getEntriesByType('navigation')[0]?.type)||same)return 'internal'
  if(social.test(platform))return platform+(paid?'_paid':medium==='organic_social'?'_organic':'_unspecified')
  if(platform==='google')return paid?'google_paid':medium==='organic'?'google_search':'unclassified'
  if(tag||medium)return 'unclassified'
  const host=ref?.hostname||''
  const m=host.match(/(?:^|\.)(instagram|facebook|threads|youtube|line|tiktok)\.(com|me|net)$/)
  if(m)return m[1]+'_unspecified'
  if(params.has('fbclid'))return 'meta_unspecified'
  if(params.has('gclid'))return 'google_paid'
  if(/(^|\.)google\.(com|com\.tw|co\.jp)$/.test(host))return 'google_search'
  return /(^|\.)(bing|yahoo|duckduckgo)\.(com|com\.tw)$/.test(host)?'search':host?'referral':'unattributed'
 }
 function g(){window.dataLayer.push(arguments)}
 function ga(name,slot,page){
  if(!allowed()||document.hidden)return
  const p=location.pathname
  const diagnostic=audit?{page_location:'https://qmaoball.com/?qm_ga_test=verify46',page_title:'QM_VERIFY46',debug_mode:1,traffic_type:'qm_validation'}:{}
  if(!live){
   if(window.gtag||window.google_tag_manager)return
   window.dataLayer=window.dataLayer||[];live=true
   g('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied'})
   g('set',{send_page_view:false,page_location:location.origin+p,page_referrer:same?'':ref?.origin||'',page_title:page,...diagnostic,allow_google_signals:false,allow_ad_personalization_signals:false})
   g('js',new Date())
   g('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+p,page_referrer:same?'':ref?.origin||'',page_title:page,...diagnostic})
   const script=document.createElement('script')
   script.async=true;script.referrerPolicy='no-referrer'
   script.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(script)
  }
  const item=p.match(/^\/articles\/([gp]-\d+)$/)?.[1]||'none'
  const data={send_to:id,transport_type:'beacon',page_path:p,page_location:location.origin+p,page_title:page,...diagnostic,page_type:page,article_id:item,content_category:document.querySelector('main[data-topic]')?.dataset.topic||page}
  if(last!==p){
   gaSeen.clear()
   const prev=last?location.origin+last:same&&/^\/(record|articles(\/[\w-]+)*)?$/.test(ref.pathname)?ref.origin+ref.pathname:!same&&ref?.protocol.startsWith('http')?ref.origin:''
   if(!last&&!same&&social.test(platform)&&/^(organic_social|paid_social)$/.test(medium)){
    data.campaign_source=platform;data.campaign_medium=medium
    const campaign=params.get('utm_campaign')
    if(/^(qmaosports|qmaoballs|qmaoball)_contact$/.test(campaign))data.campaign_name=campaign
   }
   g('event','page_view',{...data,page_referrer:prev});last=p
  }
  if(name==='view')return
  if(name==='line_impression'){if(gaSeen.has(slot))return;gaSeen.add(slot)}
  g('event',name==='line_click'?name:'line_cta_view',{...data,line_slot:slot,cta_position:slot})
 }
 function emit(name,slot,onlyGA=false){
  try{
   if(!prod||!current()||blocked()||document.prerendering)return
   const page=location.pathname==='/'?'home':location.pathname==='/record'?'record':location.pathname==='/search'?'search':/^\/articles\/[pg]-\d+$/.test(location.pathname)?'detail':'list'
   if(reason&&name!=='view')return true
   if(!onlyGA&&!audit){
    const payload=JSON.stringify(reason?{name:'excluded',page,slot:reason}:{name,page,slot})
    const headers={'Content-Type':'application/json','X-QM-Event':crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(18)),n=>n.toString(16).padStart(2,'0')).join('')}
    const send=()=>fetch('/api/count',{method:'POST',credentials:'omit',referrerPolicy:'strict-origin',redirect:'error',keepalive:true,headers,body:payload})
    send().catch(()=>{})
   }
   ga(name,slot,page)
   return true
  }catch{}
 }
 if(current()&&document.querySelector('.navLine')&&!document.querySelector('script[src^="/ads40.js"]')){
  const policy=document.createElement('script')
  policy.src='/ads40.js'
  document.head.append(policy)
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
  if(document.hidden||document.prerendering)return
  if(path!==location.pathname){seen.clear();emit("view",source());path=location.pathname}
  else if(allowed()&&last!==path)emit('view','internal',true)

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
   if(a.hidden||!valid(a)||document.querySelector('dialog[open]'))continue
   if(seen.has(slot)&&(!allowed()||gaSeen.has(slot)))continue
   const r=a.getBoundingClientRect()
   if(!r.width||!r.height||!a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))continue
   if(emit('line_impression',slot,seen.has(slot)))seen.add(slot)
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(refresh)}
 function consent(){
  if(live&&!allowed()&&!document.prerendering){
   window['ga-disable-'+id]=true
   for(const c of document.cookie.split(';'))if(/^_ga(?:_|=)/.test(c.trim()))for(const domain of ['',';Domain=qmaoball.com'])document.cookie=c.trim().split('=')[0]+'=;Max-Age=0;Path=/;Secure'+domain
   location.reload();return
  }
  schedule()
 }
 for(const t of ['storage','qm-consent','pageshow'])window.addEventListener(t,consent)
 for(const t of ['popstate'])window.addEventListener(t,schedule)
 for(const key of ['pushState','replaceState']){
  const original=history[key]
  history[key]=function(...args){const result=original.apply(this,args);schedule();return result}
 }
 document.addEventListener('prerenderingchange',schedule)
 document.addEventListener('visibilitychange',schedule)
 for(const t of ['resize','scroll','focusin','focusout','toggle','pageshow'])window.addEventListener(t,schedule,true)
 new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true})
 schedule()
})()
