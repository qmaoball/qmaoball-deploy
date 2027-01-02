(()=>{
 if(window.__qm45)return
 window.__qm45=true
 const slots=new Set(['home_hero','home_community','header','mobile_sticky','article_end','public_record','footer','home_latest'])
 const mobile=matchMedia('(max-width:767px) and (min-height:480px)')
 let bar,frame,seen=new Set(),path='',observer
 const current=()=>/^\/(?:articles(?:\/[\w-]+)*|search|record)?$/.test(location.pathname)
 const prod=location.origin==='https://qmaoball.com'
 const audit=new URLSearchParams(location.search).has('qm_ga_test')||location.hash==='#qm-ga-verify46'
 const internal=audit||document.currentScript?.hasAttribute('data-internal')||new URLSearchParams(location.search).get('qm_internal')==='1'
 const reason=internal?'internal_test':navigator.webdriver?'automation':/bot|crawl|spider|facebookexternalhit|meta-external|line-poker/i.test(navigator.userAgent)?'robot':/bot|spider|crawl|preview|headless|slurp|meta-external|facebookexternalhit|lighthouse|playwright|puppeteer|codex|chatgpt|pingdom|line-poker|monitoring/i.test(navigator.userAgent)?'suspicious':''
 const pref='qm-analytics45',id='G-G157V6SZH7'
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
  if(social.test(platform))return platform+(paid?'_paid':['organic_social','organic'].includes(medium)?'_organic':'_unspecified')
  if(platform==='google')return paid?'google_paid':medium==='organic'?'google_organic':'unclassified'
  if(tag==='direct'&&medium==='none')return 'direct'
  if(tag||medium)return 'unclassified'
  const host=ref?.hostname||''
  const m=host.match(/(?:^|\.)(instagram|facebook|threads|youtube|line|tiktok)\.(com|me|net)$/)
  if(host==='t.co')return 'referral'
  if(host==='l.instagram.com'||host==='instagram.com')return 'instagram_unspecified'
  if(/(^|\.)threads\.net$/.test(host))return 'threads_unspecified'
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
  if(!live){
   if(window.gtag||window.google_tag_manager)return
   window.dataLayer=window.dataLayer||[];live=true
   g('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied'})
   g('set',{send_page_view:false,page_location:location.origin+p,page_referrer:same?'':ref?.origin||'',page_title:page,allow_google_signals:false,allow_ad_personalization_signals:false})
   g('js',new Date())
   g('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+p,page_referrer:same?'':ref?.origin||'',page_title:page})
   const script=document.createElement('script')
   script.async=true;script.referrerPolicy='no-referrer'
   script.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(script)
  }
  const item=p.match(/^\/articles\/([gp]-\d+)$/)?.[1]||'none'
  const data={send_to:id,transport_type:'beacon',page_path:p,page_location:location.origin+p,page_title:page,page_type:page,article_id:item,content_category:document.querySelector('main[data-topic]')?.dataset.topic||page}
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
  if(name==='line_impression'){if(gaSeen.has(slot==='record_sticky'?'public_record':slot))return;gaSeen.add(slot)}
  g('event',name==='line_click'?name:'line_cta_view',{...data,line_slot:slot,cta_position:slot})
 }
 function emit(name,slot,onlyGA=false,seconds){
  try{
   if(!prod||!current()||blocked()||document.prerendering)return
   const page=location.pathname==='/'?'home':location.pathname==='/record'?'record':location.pathname==='/search'?'search':/^\/articles\/[pg]-\d+$/.test(location.pathname)?'detail':location.pathname==='/articles'&&new URLSearchParams(location.search).get('kind')==='learn'?'knowledge':'list'
   if(reason&&name!=='view')return true
   if(!onlyGA&&!audit){
    const payload=JSON.stringify(reason?{name:'excluded',page,slot:reason}:{name,page,slot,seconds,source:originClass||'internal',device,account,placement,article:location.pathname.match(/^\/articles\/([gp]-[1-9]\d{0,9})$/)?.[1]||''})
    const headers={'Content-Type':'application/json','X-QM-Event':crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(18)),n=>n.toString(16).padStart(2,'0')).join('')}
    const send=()=>fetch('/api/count',{method:'POST',credentials:'omit',referrerPolicy:'strict-origin',redirect:'error',keepalive:true,headers,body:payload})
    send().then(r=>{if(r.status===503&&!blocked())return send()}).catch(()=>{if(!blocked())send().catch(()=>{})})
   }
   if(name==='view'||name.startsWith('line_'))ga(name,slot==='record_sticky'?'public_record':slot,page)
   return true
  }catch{}
 }
 if(current()&&document.querySelector('.navLine')&&!document.querySelector('script[src^="/ads40.js"]')){
  const policy=document.createElement('script')
  policy.src='/ads40.js'
  document.head.append(policy)
 }
 const device=/ipad|tablet|android(?!.*mobile)/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?'tablet':/mobile|iphone|ipod/i.test(navigator.userAgent)?'mobile':'desktop'
 const account=/^(qmaosports|qmaoballs|qmaoball)_contact$/.test(params.get('utm_campaign'))?params.get('utm_campaign').split('_')[0]:'none'
 const placement=/^(profile|story|ad|post|page)$/.test(params.get('utm_content'))?params.get('utm_content'):'none'
 let originClass='',elapsed=0,sent=0,lastTick=0,activity=0,engaged=false,depth=0
 const visibleSince=new Map()
 const pos=a=>a.dataset.recordLine==='sticky'?'record_sticky':a.dataset.lineSlot
 function flush(){
  const seconds=Math.min(60,Math.floor(elapsed/1000)-sent)
  if(seconds>0&&path===location.pathname){emit('seconds','none',false,seconds);sent+=seconds}
 }
 function tick(){
  const now=performance.now(),delta=now-lastTick
  lastTick=now
  if(!path||path!==location.pathname||reason||blocked()||!current()||document.hidden||document.prerendering||!document.hasFocus()||document.querySelector('dialog[open]')||now-activity>30000||delta>1800)return
  const article=document.querySelector('article'),end=article?.querySelector('.invite31')
  if(/^\/articles\/[gp]-\d+$/.test(path)&&!end)return
  if(end){
   const top=(article.querySelector('.contents14')||article.querySelector('.tools06'))?.getBoundingClientRect().bottom??article.getBoundingClientRect().top
   const bottom=end.getBoundingClientRect().top
   if(bottom<=0||top>=innerHeight||bottom<=top)return
   const pct=100*(innerHeight-top)/(bottom-top)
   for(const level of [25,50,75,90])if(pct>=level&&depth<level&&elapsed>=1000){depth=level;emit('depth'+level,'none')}
  }
  const old=elapsed
  elapsed+=delta
  for(const sec of [10,30,60])if(old<sec*1000&&elapsed>=sec*1000)emit('read'+sec,'none')
  if(elapsed/1000-sent>=15)flush()
 }
 for(const t of ['pointerdown','keydown','wheel','touchmove','scroll'])addEventListener(t,e=>{
  if(!e.isTrusted||document.hidden||document.querySelector('dialog[open]'))return
  activity=performance.now()
  if(!engaged&&path&&t!=='scroll'&&!(e.target instanceof Element&&e.target.closest('#privacy-policy,[href="#privacy-policy"]'))&&!blocked()&&!reason){engaged=true;emit('engage','none')}
 },{capture:true,passive:true})
 addEventListener('pagehide',flush)
 addEventListener('blur',()=>{flush();visibleSince.clear()})
 addEventListener('focus',()=>{lastTick=activity=performance.now();schedule()})
 document.addEventListener('visibilitychange',()=>{
  visibleSince.clear()
  if(document.hidden)flush()
  else lastTick=activity=performance.now()
 })
 if(prod&&!reason)setInterval(tick,1000)
 function valid(a){return a&&slots.has(a.dataset.lineSlot)&&a.href===document.querySelector('.navLine')?.href&&a.hostname==='line.me'}
 function click(e){
  const a=e.target.closest?.('a[data-line-slot]')
  if(e.isTrusted&&valid(a)&&(e.type==='click'?e.button===0:e.button===1))emit('line_click',pos(a))
 }
 for(const t of ['click','auxclick'])document.addEventListener(t,click,true)
 const shown=new Set()
 if('IntersectionObserver' in window)observer=new IntersectionObserver(entries=>{
  for(const e of entries){if(e.intersectionRatio>=.5&&e.isIntersecting)shown.add(e.target);else{shown.delete(e.target);visibleSince.delete(e.target)}}
  schedule()
 },{threshold:[0,.5]})
 function refresh(){
  frame=0
  const head=document.querySelector('.navLine')
  if(!head||!current()){bar?.remove();bar=null;document.documentElement.classList.remove('hasDock31');return}
  if(document.hidden||document.prerendering)return
  if(path!==location.pathname){
   bar?.remove();bar=null
   const entry=source()
   originClass=entry==='internal'?(originClass||'internal'):entry
   seen.clear();visibleSince.clear();elapsed=sent=depth=0;engaged=false;lastTick=activity=performance.now()
   emit("view",entry);path=location.pathname
  }
  else if(allowed()&&last!==path)emit('view','internal',true)

  if(!bar){
   bar=document.createElement('a');bar.className='dock31';bar.hidden=true
   if(path==='/')bar.href='#test'
   else{bar.dataset.lineSlot='mobile_sticky';bar.target='_blank';bar.rel='noopener noreferrer';bar.href=head.href}
   bar.textContent=location.pathname==='/'?'測我是哪一種':'加叔 LINE｜查看今日公推';document.body.append(bar)
  }
  document.documentElement.classList.toggle('hasDock31',mobile.matches)
  const inline=[...document.querySelectorAll('a[data-line-slot]')]
  for(const a of inline)observer?.observe(a)
  const active=document.activeElement
  const reading=document.querySelector('.prose51')?.closest('article')
  const protectedArea=reading?.getBoundingClientRect()
  bar.hidden=!mobile.matches||(protectedArea&&protectedArea.top<innerHeight+16&&protectedArea.bottom>0)||
    [...document.querySelectorAll('.invite31,.share,#test,#hero a[href="#test"],.types69 a[href="#test"],#recent a[href="#test"]')].some(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight+16&&r.bottom>0})||!!document.querySelector('.mast17 details[open],dialog[open]')||
    active.matches('input,select,textarea,[contenteditable=true]')||
    (active!==bar&&active.matches(':focus-visible')&&active.getBoundingClientRect().bottom>innerHeight-90)||
    inline.some(a=>{if(a===head||a===bar)return false;const r=a.getBoundingClientRect();return r.height&&r.bottom>0&&r.top<innerHeight})
  if(!bar.hidden){
   const box=bar.getBoundingClientRect()
   const hit=document.elementsFromPoint(innerWidth/2,box.y+box.height/2)
   if(hit.some(el=>el!==bar&&el.matches('button,summary,input,select,textarea,[role=button],.share a,.inviteRow a')))bar.hidden=true
  }
  for(const a of shown){
   if(!a.isConnected){visibleSince.delete(a);shown.delete(a);observer?.unobserve(a);continue}
   const slot=pos(a)
   if(a.hidden||!valid(a)||!document.hasFocus()||document.querySelector('dialog[open]')){visibleSince.delete(a);continue}
   if(seen.has(slot)&&(!allowed()||gaSeen.has(slot==='record_sticky'?'public_record':slot)))continue
   const r=a.getBoundingClientRect()
   const x=Math.max(0,r.left),y=Math.max(0,r.top),w=Math.min(innerWidth,r.right)-x,h=Math.min(innerHeight,r.bottom)-y
   if(w<=0||h<=0||w*h<r.width*r.height*.5||!a.contains(document.elementFromPoint(x+w/2,y+h/2))){visibleSince.delete(a);continue}
   const now=performance.now()
   if(!visibleSince.has(a)){visibleSince.set(a,now);setTimeout(schedule,1010);continue}
   if(now-visibleSince.get(a)<1000)continue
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
