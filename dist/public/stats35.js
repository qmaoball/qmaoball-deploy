(()=>{
 if(location.origin!=='https://qmaoball.com'||!/^\/(?:articles(?:\/[\w-]+)*|search|record)?$/.test(location.pathname)||!document.querySelector('.navLine')||navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==="1")return
 const key='qm-ga35',id='G-G157V6SZH7',disable='ga-disable-'+id
 const panel=document.createElement('details')
 panel.style.cssText='max-width:72rem;margin:auto;padding:12px 20px 30px;color:#ccd5dd;font:15px/1.7 system-ui'
 panel.innerHTML='<summary style="cursor:pointer;min-height:44px">流量統計偏好</summary><p>允許後，本站會使用 Google Analytics Cookie，將公開頁面的瀏覽、來源、互動時間與 LINE 好友入口曝光及點擊傳給 Google。點擊不代表加好友。拒絕不影響閱讀，隨時可在此撤回。</p><button type="button">允許統計</button> <button type="button">不允許</button> <span role="status"></span>'
 panel.dataset.consent='true'
 document.body.append(panel)
 const status=panel.querySelector('span')
 const choice=()=>{try{return localStorage.getItem(key)}catch{return null}}
 let enabled=false,loading=false,installed=false
 function stop(){
  window[disable]=true
  enabled=false
  for(const name of ['_ga','_ga_'+id.slice(2)])for(const domain of ['',';Domain=qmaoball.com'])document.cookie=name+'=;Max-Age=0;Path=/;Secure'+domain
 }
 function sync(){
  const yes=choice()==='yes'
  status.textContent=yes?'已允許':choice()==='no'?'已停用':'未啟用'
  if(!yes){if(enabled)stop();return}
  start()
 }
 panel.querySelectorAll('button').forEach((b,i)=>{
  b.style.cssText='background:#17232d;color:white;padding:0 14px;min-height:44px;border:1px solid #647282;border-radius:6px;cursor:pointer'
  b.onclick=()=>{
   if(i)stop()
   try{localStorage.setItem(key,i?'no':'yes')}catch{status.textContent='無法儲存偏好，統計未啟用';return}
   sync()
  }
 })
 const tag=function(){window.dataLayer.push(arguments)}
 const seen=new Set(),visible=new Set()
 const contact=document.querySelector('.navLine').href
 function slot(a){
  if(!a||a.href!==contact||a.hostname!=='line.me')return ''
  if(['home_hero','home_community','header','mobile_sticky','article_end','public_record','footer'].includes(a.dataset.lineSlot))return a.dataset.lineSlot
  if(a.matches('.navLine'))return 'header'
  if(a.closest('#hero'))return 'home_hero'
  if(a.closest('#member-info'))return 'home_community'
  if(a.dataset.recordLine==='sticky')return 'mobile_sticky'
  if(location.pathname==='/record')return 'public_record'
  if(/^\/articles\/[gp]-\d+$/.test(location.pathname))return 'article_end'
  return 'footer'
 }
 function send(event,s){
  if(enabled&&choice()==='yes'&&s)tag('event',event,{line_slot:s,send_to:id})
 }
 function show(){
  if(!enabled||document.hidden)return
  for(const a of visible){
   const s=slot(a)
   if(a.isConnected&&s&&!seen.has(s)){send('line_impression',s);seen.add(s)}
  }
 }
 async function start(){
  if(enabled||loading)return
  loading=true
  try{
   const r=await fetch('/api/measurement-config',{cache:'no-store',redirect:'error'})
   if(!r.ok||(await r.json()).measurement!==id||choice()!=='yes')return
   window[disable]=false
   window.dataLayer=window.dataLayer||[]
   if(!installed){
    installed=true
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    tag('js',new Date())
    const script=document.createElement('script')
    script.src='https://www.googletagmanager.com/gtag/js?id='+id
    script.async=true;script.referrerPolicy='origin';document.head.append(script)
   }
   const source=new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
   const social=/^(ig|instagram|threads|line|facebook|fb|youtube)$/.test(source||'')
   const ref=document.referrer?new URL(document.referrer).origin+'/':''
   const options={page_location:location.origin+location.pathname,page_referrer:ref,page_title:'捲毛叔結構學',allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false}
   if(social)Object.assign(options,{campaign_source:source,campaign_medium:'social'})
   tag('config',id,options)
   enabled=true
   tag('event','page_view',{send_to:id})
   show()
  }catch{}finally{loading=false}
 }
 for(const t of ['click','auxclick'])document.addEventListener(t,e=>{
  if(e.isTrusted&&e.button===(t==='click'?0:1))send('line_click',slot(e.target.closest?.('a')))
 },true)
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(rows=>{
   for(const r of rows)if(r.intersectionRatio>=.5&&r.isIntersecting)visible.add(r.target);else visible.delete(r.target)
   show()
  },{threshold:[0,.5]})
  const observe=()=>document.querySelectorAll('a[href^="https://line.me/"]').forEach(a=>io.observe(a))
  observe();new MutationObserver(observe).observe(document.body,{childList:true,subtree:true})
 }
 document.addEventListener('visibilitychange',show)
 window.addEventListener('storage',sync)
 window.addEventListener('pageshow',sync)
 sync()
 if(!['/','/record'].includes(location.pathname))return
 const ads='qm-meta38'
 const controls=document.createElement('div')
 controls.innerHTML='<p>廣告成效另行選擇。允許後，Meta 像素會使用 Cookie，接收本頁瀏覽與 LINE 聯絡點擊，用於廣告歸因及再行銷。拒絕不影響閱讀，可隨時撤回。</p><button>允許廣告衡量</button> <button>拒絕廣告衡量</button> <span role="status"></span>'
 panel.append(controls)
 const state=controls.querySelector('span')
 const allowed=()=>{try{return localStorage.getItem(ads)==='yes'}catch{return false}}
 let active=false
 async function updateAds(){
  state.textContent=allowed()?'已允許':'未啟用'
  if(!allowed()){
   for(const name of ['_fbp','_fbc'])for(const domain of ['',';Domain=qmaoball.com'])document.cookie=name+'=;Max-Age=0;Path=/;Secure'+domain
   if(active){active=false;try{window.fbq('consent','revoke')}finally{location.reload()}}
   return
  }
  try{
   const r=await fetch('/api/measurement-config',{cache:'no-store',redirect:'error'})
   if(!r.ok||(await r.json()).measurement!==id||!allowed()||active||window.fbq)return
   active=true
   const fb=window.fbq=window._fbq=function(){fb.callMethod?fb.callMethod.apply(fb,arguments):fb.queue.push(arguments)}
   Object.assign(fb,{push:fb,loaded:true,version:'2.0',queue:[]})
   fb('init','3424131837790631')
   fb('track','PageView')
   const script=document.createElement('script')
   script.src='https://connect.facebook.net/en_US/fbevents.js'
   script.async=true;document.head.append(script)
  }catch{}
 }
 controls.querySelectorAll('button').forEach((b,i)=>{
  b.style.cssText=panel.querySelector('button').style.cssText
  b.onclick=()=>{try{localStorage.setItem(ads,i?'no':'yes')}catch{state.textContent='偏好無法儲存';return}updateAds()}
 })
 for(const t of ['click','auxclick'])document.addEventListener(t,e=>{
  if(active&&allowed()&&e.isTrusted&&e.button===(t==='click'?0:1)&&slot(e.target.closest?.('a')))try{window.fbq('track','Lead')}catch{}
 },true)
 window.addEventListener('storage',updateAds)
 window.addEventListener('pageshow',updateAds)
 updateAds()
})()
