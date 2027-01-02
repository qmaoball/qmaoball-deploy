(()=>{
 if(location.origin!=='https://qmaoball.com'||!/^\/(?:articles(?:\/[\w-]+)*|search|record)?$/.test(location.pathname)||!document.querySelector('.navLine')||document.getElementById('privacy-policy'))return
 const blocked=navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==="1"
 const footer=document.querySelector('footer')||document.body.appendChild(document.createElement('footer'))
 const link=document.createElement('a')
 link.href='#privacy-policy'
 link.textContent='隱私政策'
 link.setAttribute('aria-haspopup','dialog')
 link.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 12px;color:#adb9c2;font:14px system-ui;text-decoration:underline;text-underline-offset:4px'
 if(footer.parentNode===document.body&&!footer.childElementCount)footer.style.cssText='text-align:center;padding-bottom:calc(12px + env(safe-area-inset-bottom))'
 function attach(){
  if(link.isConnected)return
  const target=document.querySelector('footer')
  if(target)target.append(link)
  else{footer.append(link);document.body.append(footer)}
 }
 attach()
 if(location.pathname==='/record')new MutationObserver(attach).observe(document.body,{childList:true,subtree:true})
 const panel=document.createElement('dialog')
 panel.id='privacy-policy'
 panel.setAttribute('aria-labelledby','privacy-title')
 panel.style.cssText='position:fixed;inset:0;margin:auto;width:min(460px,92vw);box-sizing:border-box;max-height:85vh;overflow:auto;overscroll-behavior:contain;background:#101a23;border:1px solid #495863;border-radius:12px;padding:20px;color:#dce4eb;font:16px/1.65 system-ui'
 panel.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between"><strong id="privacy-title" style="font-size:21px">隱私政策</strong><button type="button" style="cursor:pointer;min-width:48px;min-height:44px;color:white;background:transparent;border:0">關閉</button></div><p style="margin:12px 0">本站以匿名方式彙總瀏覽量、來源、裝置類別、有效閱讀時間、捲動深度、互動與 LINE 入口曝光及點擊次數，不用追蹤 Cookie 辨識個人。點擊不代表新增好友。</p><strong style="color:#ffac68">廣告衡量設定</strong>'
 document.body.append(panel)
 link.onclick=e=>{e.preventDefault();panel.showModal()}
 panel.querySelector('button').onclick=()=>panel.close()
 const stats=document.createElement('div')
 stats.innerHTML='<strong style="color:#ffac68">流量統計設定</strong><p>允許後才會使用 Google Analytics 的 Cookie，統計瀏覽、互動、來源與 LINE 聯絡意圖。拒絕也會停止本機新增匿名計數，不影響閱讀或廣告選擇。可隨時在此撤回。</p><button>允許統計</button> <button>拒絕統計</button> <span role="status"></span>'
 panel.insertBefore(stats,panel.lastElementChild)
 const key='qm-analytics45'
 function status(){
  try{stats.querySelector('span').textContent=blocked?'瀏覽器已限制':localStorage.getItem(key)==='yes'?'已允許':localStorage.getItem(key)==='no'?'已拒絕':'GA4 未啟用'}catch{}
 }
 stats.querySelectorAll('button').forEach((b,i)=>{
  b.style.cssText='background:#17232d;color:white;padding:0 14px;min-height:44px;border:1px solid #647282;border-radius:6px;cursor:pointer'
  b.onclick=()=>{try{
   localStorage.setItem(key,i?'no':'yes')
   if(!i)for(const k of ['qm-statistics','qm-ga35'])localStorage.removeItem(k)
   status();window.dispatchEvent(new Event('qm-consent'))
  }catch{stats.querySelector('span').textContent='無法儲存'}}
 })
 status();window.addEventListener('storage',status)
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
 const eligible=!blocked&&(['/','/record'].includes(location.pathname)||(/^\/articles\/p-\d+$/.test(location.pathname)&&!!document.querySelector('article .invite31 + .hint71')))
 const ads='qm-meta38'
 const controls=document.createElement('div')
 controls.innerHTML='<p>廣告成效另行選擇。允許後，Meta 像素會使用 Cookie，接收本頁瀏覽與 LINE 聯絡點擊，用於廣告歸因及再行銷。拒絕不影響閱讀，可隨時撤回。</p><button>允許廣告衡量</button> <button>拒絕廣告衡量</button> <span role="status"></span>'
 controls.style.cssText='display:flex;flex-wrap:wrap;gap:10px;margin-top:8px'
 controls.querySelector('span').style.width='100%'
 panel.append(controls)
 const state=controls.querySelector('span')
 const allowed=()=>{try{return localStorage.getItem(ads)==='yes'}catch{return false}}
 let active=false
 async function updateAds(){
  state.textContent=blocked?'瀏覽器已限制廣告衡量':allowed()?'已允許':'未啟用'
  if(!allowed()){
   for(const name of ['_fbp','_fbc'])for(const domain of ['',';Domain=qmaoball.com'])document.cookie=name+'=;Max-Age=0;Path=/;Secure'+domain
   if(active){active=false;try{window.fbq('consent','revoke')}finally{location.reload()}}
   return
  }
  if(!eligible)return
  try{
   const r=await fetch('/api/measurement-config',{cache:'no-store',redirect:'error'})
   if(!r.ok||(await r.json()).ads!==true||!allowed()||active||window.fbq)return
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
  b.style.cssText='background:#17232d;color:white;padding:0 14px;min-height:44px;border:1px solid #647282;border-radius:6px;cursor:pointer'
  b.onclick=()=>{try{localStorage.setItem(ads,i?'no':'yes')}catch{state.textContent='偏好無法儲存';return}updateAds()}
 })
 for(const t of ['click','auxclick'])document.addEventListener(t,e=>{
  if(active&&allowed()&&e.isTrusted&&e.button===(t==='click'?0:1)&&slot(e.target.closest?.('a')))try{window.fbq('track','Lead')}catch{}
 },true)
 if(location.pathname==='/')document.addEventListener('qm:quiz-complete',e=>{
  if(active&&allowed()&&['追星','回本','跟單','貪串','手癢'].includes(e.detail))
   try{window.fbq('trackCustom','QuizComplete',{type:e.detail})}catch{}
 })
 window.addEventListener('storage',updateAds)
 window.addEventListener('pageshow',updateAds)
 updateAds()
})()
