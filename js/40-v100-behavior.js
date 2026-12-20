
(()=>{
 const face=document.querySelector('#intro .stampFace:not(.stampReverse)');
 if(face)for(const side of ['left','right']){const eye=document.createElement('i');eye.className='v100-eye '+side;eye.setAttribute('aria-hidden','true');face.append(eye)}
})();
function v100Timeline(page){
 const stages=[...page.querySelectorAll('[data-nx-panel="method"] .nx75-stage')];if(!stages.length||page.classList.contains('v36desktop'))return;
 const root=document.querySelector('#detail');if(stages[0].dataset.v100)return;
 stages.forEach(s=>{s.dataset.v100='1';s.classList.add('v100-pending')});
 let raf=0;const check=()=>{raf=0;if(root.hidden||!stages[0].isConnected)return;const top=root.getBoundingClientRect().top,mid=top+root.clientHeight*.57;if(stages[0].getBoundingClientRect().top>top+root.clientHeight+24||root.scrollTop<40){for(const stage of stages){stage.classList.remove('v100-revealed');stage.classList.add('v100-pending')}return;}for(const s of stages){if(s.classList.contains('v100-pending')&&s.querySelector('.nx75-dot').getBoundingClientRect().top<=mid&&s.getBoundingClientRect().width>0){s.classList.remove('v100-pending');s.classList.add('v100-revealed')}}};
 function schedule(){if(!stages[0].isConnected){root.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);return}if(!raf)raf=requestAnimationFrame(check)}
 root.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);schedule();
}
function v100Matrix(panel,totals,colors){
 const originals=[...panel.children].filter(n=>n.tagName!=='H3');
 const values=[0,0,0];totals.forEach(row=>row.forEach((v,i)=>values[i]+=v));const count=values.reduce((a,b)=>a+b,0);
 const summary=document.createElement('div');summary.className='v100-audit-summary';
 const pie=document.createElement('div');pie.className='v100-audit-pie';pie.setAttribute('role','img');pie.setAttribute('aria-label',values.map((v,i)=>v+' '+['minor','major','severe'][i]+' issues').join(', '));const a=values[0]/count*100,b=(values[0]+values[1])/count*100;pie.style.setProperty('--pie',`conic-gradient(${colors[0]} 0 ${a}%,${colors[1]} ${a}% ${b}%,${colors[2]} ${b}% 100%)`);
 const total=document.createElement('div');total.className='v100-audit-total';total.innerHTML='<strong>'+count+'</strong>Identified issues';
 const legend=document.createElement('div');legend.className='v100-audit-legend';legend.innerHTML=values.map((v,i)=>`<span><i style="--issue:${colors[i]}"></i>${['Minor','Major','Severe'][i]} <b>${v}</b></span>`).join('');
 const view=document.createElement('button');view.type='button';view.className='v100-audit-view';view.innerHTML='<span class="v105-chevron" aria-hidden="true"></span>';view.setAttribute('aria-label','Expand issue overview');view.setAttribute('aria-expanded','false');
 summary.append(pie,total,legend,view);
 const close=document.createElement('button');close.type='button';close.className='v100-audit-close';close.setAttribute('aria-label','Collapse audit details');close.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg>';
 panel.append(summary,close);
 function toggle(open){originals.forEach(n=>n.hidden=!open);summary.hidden=open;close.hidden=!open;view.setAttribute('aria-expanded',String(open));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)(open?originals: [summary]).forEach(n=>n.animate([{opacity:0},{opacity:1}],{duration:230,easing:'ease-in-out'}));}
 view.onclick=e=>{toggle(true);if(e.detail===0)close.focus({preventScroll:true})};close.onclick=e=>{toggle(false);if(e.detail===0)view.focus({preventScroll:true})};toggle(false);
}
// Native chart labels use the same timed, eased tooltip instead of browser popups.
(()=>{
 const detail=document.querySelector('#detail');let active=null,showTimer,expiry;
 const remove=()=>{clearTimeout(showTimer);clearTimeout(expiry);if(active){if(active.isConnected&&active.dataset.v100Title)active.setAttribute('title',active.dataset.v100Title);active=null}navTip.classList.remove('on')};
 detail.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse')return;const el=e.target.closest?.('[title]:not(iframe),[data-v100-title]');if(!el||el===active)return;
  remove();const label=el.getAttribute('title')||el.dataset.v100Title;if(!label)return;active=el;el.dataset.v100Title=label;el.removeAttribute('title');
  showTimer=setTimeout(()=>{if(active!==el)return;hideNavTip();navTip.textContent=label;const bounds=el.getBoundingClientRect();navTip.style.left=Math.max(6,Math.min(innerWidth-navTip.offsetWidth-6,bounds.left+bounds.width/2-navTip.offsetWidth/2))+'px';navTip.style.top=Math.max(6,bounds.top-navTip.offsetHeight-8)+'px';navTip.classList.add('on');expiry=setTimeout(()=>navTip.classList.remove('on'),2600)},350);
 });
 detail.addEventListener('pointerout',e=>{if(active&&active.contains(e.target)&&!active.contains(e.relatedTarget))remove()});
 detail.addEventListener('scroll',remove,{passive:true,capture:true});detail.addEventListener('pointerdown',remove);
})();
