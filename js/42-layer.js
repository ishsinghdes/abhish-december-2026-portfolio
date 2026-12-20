
function v102Disclosure(panel,title,label){
 if(!panel||panel.classList.contains('v102-disclosure'))return;
 panel.classList.add('v102-disclosure');const h=panel.querySelector('h3');if(h)h.textContent=title;
 const body=document.createElement('div');body.className='v98-research-body';body.id='v102-architecture-'+(panel.dataset.ar81?'arena':'crisis');body.append(...panel.childNodes);body.hidden=true;
 const open=document.createElement('button');open.type='button';open.className='v98-research-open';open.setAttribute('aria-controls',body.id);open.setAttribute('aria-expanded','false');open.setAttribute('aria-label','Expand '+title);open.innerHTML='<strong>'+title+'</strong><span class="v105-chevron" aria-hidden="true"></span>';
 const close=document.createElement('button');close.type='button';close.className='v98-research-close';close.setAttribute('aria-label','Collapse '+title);close.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg>';close.hidden=true;panel.append(open,body,close);
 function toggle(on,e){open.hidden=on;body.hidden=!on;close.hidden=!on;open.setAttribute('aria-expanded',String(on));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)(on?body:open).animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-in-out'});if(e?.detail===0)(on?close:open).focus({preventScroll:true})}
 open.onclick=e=>toggle(true,e);close.onclick=e=>toggle(false,e);
}
function v102Icons(area){
 if(!area||area.querySelector('.v102-icon-open'))return;
 const body=document.createElement('div');body.className='v102-icon-body';body.id='v102-icons';body.append(...area.childNodes);body.hidden=true;
 const open=document.createElement('button');open.type='button';open.className='v102-icon-open';open.setAttribute('aria-label','Expand iconography');open.innerHTML='<span class="v105-icon-label">Iconography</span><span class="v105-chevron" aria-hidden="true"></span>';open.setAttribute('aria-controls',body.id);open.setAttribute('aria-expanded','false');
 const close=document.createElement('button');close.type='button';close.className='v98-research-close';close.setAttribute('aria-label','Collapse iconography');close.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg>';body.append(close);area.append(open,body);
 function toggle(on,e){open.hidden=on;body.hidden=!on;open.setAttribute('aria-expanded',String(on));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)(on?body:open).animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-in-out'});if(e?.detail===0)(on?close:open).focus({preventScroll:true})}
 open.onclick=e=>toggle(true,e);close.onclick=e=>toggle(false,e)
}
