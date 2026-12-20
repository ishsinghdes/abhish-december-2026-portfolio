
(()=>{const detail=document.querySelector('#detail');const ids=new Set(['money','aspatal','car','bharat']);const info={bharat:['Bharat Crypto','https://ishsinghdes.github.io/cryptodesign/'],money:['Money.me','https://ishsinghdes.github.io/money.me/'],aspatal:['Aspatal','https://ishsinghdes.github.io/hospital-management-system/'],car:['Car Analytics','https://ishsinghdes.github.io/car-dashboard/']};
const active=()=>detail.hidden?null:detail.dataset.v41project;
function polish(){if(!ids.has(active()))return;for(const content of detail.querySelectorAll('.chapterContent')){const panels=[...content.querySelectorAll('.v92-panel')];if(panels.length&&panels.some(n=>n.parentElement!==content))content.replaceChildren(...panels)}
 for(const group of detail.querySelectorAll('.v92-features')){
  for(const row of group.querySelectorAll(':scope > div')){
   const title=row.querySelector('h4');
   if(!title)continue;
   const item=document.createElement('details'),summary=document.createElement('summary');
   item.open=row===group.firstElementChild;
   summary.textContent=title.textContent;
   summary.style.cssText='cursor:pointer;min-height:44px;line-height:24px;padding:10px 0;box-sizing:border-box;color:var(--v92-accent);font-size:15px;font-weight:500;border-top:1px solid #ffffff20';
   title.remove();item.append(summary,...row.childNodes);row.replaceWith(item);
   if(item.lastElementChild!==summary)item.lastElementChild.style.paddingBottom='14px';
  }
 }
}
let req=0;const schedule=()=>{cancelAnimationFrame(req);req=requestAnimationFrame(polish)};new MutationObserver(schedule).observe(detail,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','data-v41project']});window.addEventListener('resize',schedule);schedule();
let dlg=null,previous=null;
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const afterPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function close(){
 if(!dlg||dlg.dataset.motion==='closing')return;
 const old=dlg;
 if(old.dataset.motion==='ready')old.classList.add('v95-was-ready');
 old.dataset.motion='closing';
 const finish=()=>{
  if(dlg!==old)return;dlg=null;try{old.close()}catch{}old.remove();
  if(previous){const {top,left,focus,id}=previous;previous=null;if(active()===id){detail.scrollTop=top;detail.scrollLeft=left;focus?.focus?.({preventScroll:true});}}
 };
 if(reducedMotion())finish();else setTimeout(finish,340);
}
// Aspatal uses hash routing on its original site. A srcdoc frame inherits the
// portfolio URL as its base, so a hash link can leave the embedded app entirely.
// Keep routing inside its existing workspace renderer in embedded previews.
function v106PreviewHTML(id,html){
 if(id!=='aspatal')return html;
 const routeListener="window.addEventListener('hashchange', () => navigateWorkspace(location.hash.slice(1)));";
 if(!html.includes(routeListener)||!html.includes('location.hash=b.dataset.go;')||!html.includes("history.replaceState(null,'','#overview');"))throw new Error('Aspatal preview router changed');
 return html.replace('location.hash=b.dataset.go;','navigateWorkspace(b.dataset.go);')
 .replace("history.replaceState(null,'','#overview');",'/* embedded preview: the workspace is already reset to overview */')
 .replace(routeListener,`document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');if(!link)return;
  const route=link.getAttribute('href').slice(1);
  if(routes.includes(route)){e.preventDefault();navigateWorkspace(route);}
  else if(route==='main'){e.preventDefault();const main=document.getElementById('main');main.focus({preventScroll:true});main.scrollIntoView({block:'start'});}
 },true);`);
}
async function launch(trigger){
 const id=active();if(!ids.has(id)||dlg)return;const [name,url]=info[id];
 previous={top:detail.scrollTop,left:detail.scrollLeft,focus:trigger,id};
 const modal=document.createElement('dialog');dlg=modal;modal.id='v92-live-dialog';modal.dataset.product=id;modal.dataset.motion='opening';modal.setAttribute('aria-label',name+' live preview');
 const shell=document.createElement('div');shell.className='v93-app-shell';
 const status=document.createElement('div');status.className='v93-app-status';status.setAttribute('role','status');status.innerHTML='<span class="v95-loading-label">Opening preview</span>';shell.append(status);
 const controls=document.createElement('div');controls.className='v92-live-controls';
 controls.innerHTML='<span class="v92-live-label"></span><button type="button" aria-label="Close live preview"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><a hidden target="_blank" rel="noopener noreferrer">Open website ↗</a>';
 controls.querySelector('span').textContent=name;controls.querySelector('a').href=url;controls.querySelector('button').onclick=close;
 modal.addEventListener('cancel',e=>e.preventDefault());modal.append(shell,controls);document.body.append(modal);
 if(modal.showModal)modal.showModal();else modal.setAttribute('open','');
 if(trigger.matches(':focus-visible'))controls.querySelector('button').focus({preventScroll:true});else controls.querySelector('button').blur();
 try{
  await afterPaint();
  if(dlg!==modal||modal.dataset.motion==='closing')return;
  modal.dataset.motion='loading';
  const started=performance.now();
  // Let the loading surface paint before decoding the selected product.
  await afterPaint();
  if(dlg!==modal||modal.dataset.motion==='closing')return;
  let html; if(id!=='bharat'){const response=await fetch(document.getElementById('v93-app-'+id).dataset.src);
  if(!response.ok)throw new Error('Preview fetch '+response.status);
  const bytes=await response.arrayBuffer();
  html=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();}
  if(dlg!==modal||modal.dataset.motion==='closing')return;
  const frame=document.createElement('iframe');frame.title=name+' interactive product';frame.referrerPolicy='no-referrer';frame.allow='fullscreen';
  frame.addEventListener('load',async()=>{
   if(!reducedMotion())await delay(Math.max(0,1000-(performance.now()-started)));
   if(dlg!==modal||modal.dataset.motion==='closing')return;
   modal.dataset.motion='ready';
   // Hide the status only after its opacity transition, for assistive technology.
   await delay(reducedMotion()?0:270);
   if(dlg===modal&&modal.dataset.motion==='ready')status.hidden=true;
  },{once:true});
  if(id==='bharat')frame.src='crypto/index.html';else frame.srcdoc=v106PreviewHTML(id,html);shell.prepend(frame);
 }catch(err){if(dlg===modal&&modal.dataset.motion!=='closing'){modal.dataset.motion='error';status.textContent='The local preview could not open. Use Open website to view the product.';controls.querySelector('a').hidden=false;}console.warn('Product preview:',err);}
}
document.addEventListener('click',e=>{if(!ids.has(active())||!e.target.closest('#detail'))return;const trigger=e.target.closest('.v92-launch,.caseDock [data-part="2"]');if(!trigger)return;e.preventDefault();e.stopImmediatePropagation();launch(trigger)},true);
})();
