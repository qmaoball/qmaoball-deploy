(()=>{
 const mobile=matchMedia('(max-width:767px) and (min-height:480px)')
 let bar,frame
 const current=()=>/^\/(?:articles(?:\/[\w-]+)*|search|record)?$/.test(location.pathname)
 function refresh(){
  frame=0
  const head=document.querySelector('.navLine')
  if(!head||document.querySelector("details[data-consent][open]")||!current()){bar?.remove();bar=null;document.documentElement.classList.remove('hasDock31');return}


  if(!bar){
   bar=document.createElement('a');bar.className='dock31';bar.dataset.lineSlot='mobile_sticky'
   bar.target='_blank';bar.rel='noopener noreferrer';bar.href=head.href;bar.hidden=true
   bar.textContent='加 LINE 好友｜詢問入群資格';document.body.append(bar)
  }
  document.documentElement.classList.toggle('hasDock31',mobile.matches)
  const inline=[...document.querySelectorAll('a[data-line-slot]')]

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
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(refresh)}
 document.addEventListener('visibilitychange',schedule)
 for(const t of ['resize','scroll','focusin','focusout','toggle','pageshow'])window.addEventListener(t,schedule,true)
 new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true})
 schedule()
})()
