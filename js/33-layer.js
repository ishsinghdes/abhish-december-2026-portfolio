(()=> {
 const detail=document.querySelector('#detail'),supported=()=>!!detail.querySelector('.casePage')&&!detail.hidden;
 const isDesk=()=>detail.querySelector('.casePage')?.classList.contains('v36desktop');
 const sections=()=>[...detail.querySelectorAll('[data-chapter]')];
 function select(i){detail.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-current',String(Number(b.dataset.part)===i)))}
 function anchor(){return isDesk()?48:70}
 let requested=null,requestedPage=null;
 function update(){
  if(!supported())return;
  const list=sections();if(!list.length)return;
  const horizontal=isDesk(),r=detail.getBoundingClientRect(),point=(horizontal?r.left:r.top)+anchor()+5;
  const pos=horizontal?detail.scrollLeft:detail.scrollTop,max=horizontal?detail.scrollWidth-detail.clientWidth:detail.scrollHeight-detail.clientHeight;
  if(requestedPage!==detail.querySelector('.casePage'))requested=null;if(requested!==null){select(requested);return}
  let i=0;list.forEach((s,n)=>{const a=s.getBoundingClientRect();if((horizontal?a.left:a.top)<=point)i=n});
  if(max>5&&pos>=max-5)i=list.length-1;
  select(i);
 }
 function jump(i,instant=false){
  const target=sections()[i];if(!target)return;const r=target.getBoundingClientRect(),d=detail.getBoundingClientRect();
  const h=isDesk(),pos=h?detail.scrollLeft+r.left-d.left-anchor():detail.scrollTop+r.top-d.top-anchor();
  const max=h?detail.scrollWidth-detail.clientWidth:detail.scrollHeight-detail.clientHeight;
  const goal=Math.max(0,Math.min(max,pos));const behavior=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
  window.v87CancelSettle?.();requested=i;requestedPage=detail.querySelector('.casePage');select(i);
  detail.scrollTo(h?{left:goal,top:0,behavior}:{top:goal,left:0,behavior});

 }
 const originalUpdate=updateChapter;updateChapter=function(){if(supported())update();else originalUpdate()};
 detail.addEventListener('click',e=>{const b=e.target.closest('[data-part]');if(!b||!supported())return;e.preventDefault();e.stopImmediatePropagation();jump(Number(b.dataset.part));},{capture:true});
 detail.addEventListener('scroll',update,{passive:true});
 for(const ev of ['wheel','touchstart','pointerdown','keydown'])detail.addEventListener(ev,e=>{if(e.target.closest('[data-part]')||e.type==='keydown'&&!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageDown','PageUp','Home','End',' '].includes(e.key))return;if(e.type==='pointerdown'&&e.target.closest('button,a,input,select,summary')&&!e.target.closest('.caseTop'))return;requested=null;},{passive:true,capture:true});
 // Preserve current chapter when rotating or crossing the mobile/desktop breakpoint.
 window.v82ResizeCase=p=>{
  if(!supported()||!['arena','nexa'].includes(p?.id))return false;
  const before=isDesk(),after=desktop(),active=Number(detail.querySelector('[data-part][aria-current="true"]')?.dataset.part||0);
  v36Render(p);if(before!==after)requestAnimationFrame(()=>jump(active,true));else requestAnimationFrame(update);
  return true
 };
 function impact(page){
  if(detail.dataset.v41project!=='arena')return;
  const d=page.querySelector('[data-chapter="outcome"]'),dest=d?.querySelector(isDesk()?'.v36row':'.chapterContent');if(!dest||dest.querySelector('.ar82-impact'))return;
  // Keep the original outcome claims; consolidate them into four equal-grid items.
  const box=document.createElement('article');box.className='ar82-impact'+(isDesk()?' v36panel':'');
  box.innerHTML='<h3>Improved outcomes</h3><div class="ar82-impact-grid"><div><strong>10–15M</strong><small>Approximate monthly visitors</small></div><div><strong>~27%</strong><small>Traffic increase after launch</small></div><div><h4>Deliverable</h4><p>Redesigned ARENA website nationwide, across mobile, desktop web and tablet. Easier access to vehicle information and configuration.</p></div><div><h4>Dealership visibility</h4><p>Soon after launch, dealerships began receiving calls about the new site and the car configurator.</p></div></div>';
  dest.replaceChildren(box);
 }
 const initialized=new WeakSet();
 function fade(t){const max=Math.max(0,t.scrollWidth-t.clientWidth);t.style.setProperty('--fade-left',t.scrollLeft>2?'16px':'0px');t.style.setProperty('--fade-right',t.scrollLeft<max-2?'18px':'0px')}
 function patch(){
  if(!supported())return;const page=detail.querySelector('.casePage');if(!page)return;
  impact(page);
  for(const t of page.querySelectorAll('.nx76-demo-tabs,.nx78-journey,.ar81-time')){if(!initialized.has(t)){initialized.add(t);t.addEventListener('scroll',()=>fade(t),{passive:true});if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(()=>fade(t));ro.observe(t)} t.addEventListener('click',e=>{if(!t.classList.contains('nx76-demo-tabs')&&!matchMedia('(max-width:799px)').matches)return;const b=e.target.closest('button');if(!b)return;const br=b.getBoundingClientRect(),tr=t.getBoundingClientRect();if(br.right>tr.right-15)t.scrollBy({left:br.right-tr.right+18,behavior:'smooth'});else if(br.left<tr.left+15)t.scrollBy({left:br.left-tr.left-18,behavior:'smooth'})})}fade(t)}
  update();
 }
 const old=enhanceDetail;enhanceDetail=function(p){old(p);patch()};
 const render=v36Render;v36Render=function(p){render(p);patch()};
 // Existing deep-link initialization can run before this layer.
 patch();window.addEventListener('resize',()=>requestAnimationFrame(patch));
})();
