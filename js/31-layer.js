(()=>{
 const detail=document.querySelector('#detail'),header=document.querySelector('#home>header');
 const mobile=matchMedia('(max-width:799px), (max-height:539px)');
 let bar=null,page=null,timer=0,drag=null,activeProject=null;
 const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
 function project(){return !detail.hidden&&document.body.classList.contains('case-open')&&detail.dataset.v41project?detail.dataset.v41project:null}
 function start(){const hero=page?.querySelector('.detailHero');return hero?Math.max(0,hero.getBoundingClientRect().bottom-detail.getBoundingClientRect().top+detail.scrollTop):0}
 function bounds(){const max=Math.max(0,detail.scrollHeight-detail.clientHeight);return {max,from:Math.min(max,start())}}
 function hide(){clearTimeout(timer);if(bar&&!drag&&!bar.matches(':focus-visible'))bar.classList.remove('awake')}
 function wake(){if(!bar||!bar.classList.contains('eligible'))return;bar.classList.add('awake');clearTimeout(timer);if(!drag)timer=setTimeout(hide,1250)}
 function seek(f){const {max,from}=bounds();detail.scrollTop=from+clamp(f,0,1)*(max-from);refresh(true)}
 function bind(){
  bar=document.createElement('div');bar.className='v80-scrub';bar.tabIndex=-1;bar.setAttribute('role','slider');bar.setAttribute('aria-orientation','vertical');bar.setAttribute('aria-label','Scroll through '+activeProject.toUpperCase()+' case study');bar.setAttribute('aria-valuemin','5');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow','5');bar.setAttribute('aria-hidden','true');bar.innerHTML='<span class="v80-scrub-track"><i></i><b></b></span>';page.prepend(bar); const progress=document.createElement('div');progress.className='v85-desktop-progress';progress.setAttribute('role','progressbar');progress.setAttribute('aria-label','Case study progress');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','100');progress.innerHTML='<i></i>';page.prepend(progress);
  const target=bar;
  function move(e){const r=target.querySelector('.v80-scrub-track').getBoundingClientRect();seek(((e.clientY-r.top)/Math.max(1,r.height)-.05)/.95)}
  target.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;e.preventDefault();drag=e.pointerId;target.setPointerCapture(e.pointerId);target.classList.add('dragging');wake();move(e)});
  target.addEventListener('pointermove',e=>{if(e.pointerId===drag)move(e)});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(name,e=>{if(e.pointerId!==drag)return;drag=null;target.classList.remove('dragging');wake()});
  target.addEventListener('focus',wake);target.addEventListener('blur',()=>{if(!drag){clearTimeout(timer);timer=setTimeout(hide,1250)}});
  target.addEventListener('keydown',e=>{let v=(Number(target.getAttribute('aria-valuenow'))-5)/95;let delta={ArrowDown:.035,ArrowRight:.035,ArrowUp:-.035,ArrowLeft:-.035,PageDown:.12,PageUp:-.12}[e.key];if(delta!==undefined){e.preventDefault();seek(v+delta)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();seek(e.key==='End'?1:0)}});
 }
 function refresh(activity=false){
  const p=project(),next=detail.querySelector('.casePage');
  if(!p||!next){if(activeProject){clearTimeout(timer);drag=null;bar?.remove();bar=page=null;activeProject=null;if(typeof updateControls==='function')updateControls();else header.classList.remove('scrolled')}return}
  const fresh=next!==page||p!==activeProject||!bar?.isConnected;
  if(fresh){clearTimeout(timer);drag=null;bar?.remove();page=next;activeProject=p;bind()}
  // Use the same header state as My Works / Gallery, not a second shrinking animation.
  header.classList.toggle('scrolled',(mobile.matches?detail.scrollTop:detail.scrollLeft)>35);const h=page.querySelector('.v85-desktop-progress');if(h){const max=detail.scrollWidth-detail.clientWidth,pct=max>0?100*clamp(detail.scrollLeft/max,0,1):0;h.style.setProperty('--read',pct+'%');h.setAttribute('aria-valuenow',String(Math.round(pct)))}
  const {max,from}=bounds(),eligible=mobile.matches&&max>from&&detail.scrollTop>=from-1;
  bar.classList.toggle('eligible',eligible);bar.setAttribute('aria-hidden',String(!eligible));bar.tabIndex=eligible?0:-1;
  const val=5+95*clamp((detail.scrollTop-from)/Math.max(1,max-from),0,1);
  bar.style.setProperty('--read',val+'%');bar.setAttribute('aria-valuenow',String(Math.round(val)));bar.setAttribute('aria-valuetext',Math.round(val)+'% read');
  if(!eligible){clearTimeout(timer);bar.classList.remove('awake');return}
  if(activity)wake();
 }
 detail.addEventListener('scroll',()=>refresh(true),{passive:true});
 detail.addEventListener('pointerdown',e=>{if(!e.target.closest('.nx76-demo-tabs,.ar81-tabs,.nx75-canvas,.ar81-ia,.nx78-journey,.ar81-time'))refresh(true)},{passive:true});
 detail.addEventListener('touchstart',e=>{if(!e.target.closest('.nx76-demo-tabs,.ar81-tabs,.nx75-canvas,.ar81-ia,.nx78-journey,.ar81-time'))refresh(true)},{passive:true});
 mobile.addEventListener('change',()=>requestAnimationFrame(()=>refresh()));
 window.addEventListener('resize',()=>requestAnimationFrame(()=>refresh()));
 // Detect opening/closing and project switches. Avoid observing the scrubber's own updates.
 new MutationObserver(()=>requestAnimationFrame(()=>refresh())).observe(detail,{attributes:true,attributeFilter:['hidden','data-v41project'],childList:true});
 new MutationObserver(()=>requestAnimationFrame(()=>refresh())).observe(document.body,{attributes:true,attributeFilter:['class']});
 refresh();
})();
