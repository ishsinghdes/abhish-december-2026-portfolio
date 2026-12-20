
function v101Audit(panel){
 const originals=[...panel.children].filter(x=>x.tagName!=='H3');
 const summary=document.createElement('div');summary.className='v101-audit-teaser';
 summary.innerHTML='<strong>06</strong><span>Priority user flows evaluated</span><button class="v100-audit-view" type="button" aria-expanded="false" aria-label="Expand evaluation details"><span class="v105-chevron" aria-hidden="true"></span></button>';
 const view=summary.querySelector('button'),close=document.createElement('button');close.className='v100-audit-close';close.type='button';close.setAttribute('aria-label','Collapse evaluation details');close.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg>';panel.append(summary,close);
 function toggle(open){originals.forEach(x=>x.hidden=!open);summary.hidden=open;close.hidden=!open;view.setAttribute('aria-expanded',String(open));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)(open?originals:[summary]).forEach(x=>x.animate([{opacity:0},{opacity:1}],{duration:250,easing:'ease-in-out'}));}
 view.onclick=e=>{toggle(true);if(e.detail===0)close.focus({preventScroll:true})};close.onclick=e=>{toggle(false);if(e.detail===0)view.focus({preventScroll:true})};toggle(false)
}
