
function v98Research(page){
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(const panel of page.querySelectorAll('.nx77-research-group>.nx75-panel, [data-nx-panel="architecture"]')){
  if(panel.querySelector('.v98-research-open'))continue;
  const title=panel.querySelector('h3').textContent;
  const body=document.createElement('div');body.className='v98-research-body';body.id='v98-study-'+panel.dataset.nxPanel;
  body.append(...panel.childNodes);body.hidden=true;
  const open=document.createElement('button');open.className='v98-research-open';open.type='button';open.setAttribute('aria-expanded','false');open.setAttribute('aria-controls',body.id);
  const heading=document.createElement('strong');heading.textContent=title;open.append(heading);const chip=document.createElement('span');chip.className='v105-chevron';chip.setAttribute('aria-hidden','true');open.setAttribute('aria-label','Expand '+title);open.append(chip);
  const close=document.createElement('button');close.type='button';close.className='v98-research-close';close.setAttribute('aria-label','Collapse '+title);close.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg>';close.hidden=true;
  panel.append(open,body,close);
  function toggle(on,e){open.hidden=on;body.hidden=!on;close.hidden=!on;open.setAttribute('aria-expanded',String(on));if(motion)(on?body:open).animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});if(e?.detail===0)(on?close:open).focus({preventScroll:true})}
  open.onclick=e=>toggle(true,e);close.onclick=e=>toggle(false,e);
 }
 const arche=page.querySelector('[data-nx-panel="archetypes"]');if(!arche)return;
 const detail=arche.querySelector('.nx75-buyer-detail'),tabs=arche.querySelector('.nx79-portrait-tabs');
 if(!detail||detail.dataset.v98Ready)return;detail.dataset.v98Ready='1';
 function setup(){detail.classList.remove('v98-more-open');detail.style.setProperty('--v98-selected',tabs.style.getPropertyValue('--selected')||'1');if(detail.querySelector('.v98-buyer-more'))return;const b=document.createElement('button');b.type='button';b.className='v98-buyer-more';b.innerHTML='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>';b.setAttribute('aria-label','Expand archetype details');b.setAttribute('aria-expanded','false');b.onclick=()=>{const open=detail.classList.toggle('v98-more-open');b.setAttribute('aria-label',open?'Collapse archetype details':'Expand archetype details');b.setAttribute('aria-expanded',String(open));if(motion&&open)for(const e of detail.querySelectorAll('blockquote,small,b'))e.animate([{opacity:0},{opacity:1}],{duration:220})};detail.append(b)}
 setup();new MutationObserver(()=>{if(!detail.querySelector('.v98-buyer-more'))setup()}).observe(detail,{childList:true});
}
let v99ContactBusy=false;
async function v98Contact(card){
 if(v99ContactBusy)return;
 hideTip();
 const hero=document.querySelector('#meDashboard .meHero'),dashboard=document.querySelector('#meDashboard'),tab=document.querySelector('#aboutTab'),dest=document.querySelector('#aboutDestination');
 if(!hero||!tab)return;
 const art=card.querySelector('.cardArt'),r=art?.getBoundingClientRect();
 const go=()=>{dashboard.classList.add('v100-contact-stable');if(hero.getAttribute('aria-expanded')==='true')hero.click();tab.click();dest.scrollTop=0;window.scrollTo(0,0);tab.focus({preventScroll:true})};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!art||!r.width||!r.height||r.bottom<=0||r.right<=0||r.top>=innerHeight||r.left>=innerWidth){go();return}
 v99ContactBusy=true;
 const shell=document.createElement('div');shell.className='v99-contact-transition';shell.setAttribute('aria-hidden','true');
 const shade=document.createElement('div');shade.className='v99-contact-shade';
 const copy=document.createElement('div');copy.className='v99-contact-copy';
 const image=document.createElement('img');image.src=art.src;image.alt='';
 const white=document.createElement('div');white.className='v99-contact-white';
 copy.append(image,white);shell.append(shade,copy);document.body.append(shell);
 const place=(node,box)=>Object.assign(node.style,{left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px'});
 place(copy,r);
 const animate=(node,frames,duration,easing='ease-in-out')=>node.animate(frames,{duration,easing,fill:'forwards'}).finished.catch(()=>{});
 const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 const reveal=[];
 try{
  await animate(shade,[{opacity:0},{opacity:1}],200);
  await animate(white,[{opacity:0},{opacity:1}],170);
  await animate(copy,[{opacity:1},{opacity:0}],160);
  copy.remove();go();await nextFrame();
  await hero.querySelector('.meHeroFront img').decode().catch(()=>{});
  const target=hero.getBoundingClientRect();
  const arrival=document.createElement('div');arrival.className='v99-contact-arrival-white';place(arrival,target);shell.append(arrival);
  const rest=Array.from(dashboard.children).filter(el=>el!==hero);
  rest.forEach(el=>{reveal.push([el,el.style.opacity]);el.style.opacity='0'});
  await animate(arrival,[{opacity:0},{opacity:1}],150);
  await animate(shade,[{opacity:1},{opacity:0}],160);
  await animate(arrival,[{opacity:1},{opacity:0}],300);
  await Promise.all(reveal.map(([el],i)=>{const a=el.animate([{opacity:0},{opacity:1}],{duration:320,delay:Math.min(i,6)*45,fill:'forwards',easing:'ease-in-out'});return a.finished.catch(()=>{}).then(()=>{el.style.opacity='';a.cancel()})}));
 }finally{
  reveal.forEach(([el,prior])=>el.style.opacity=prior);shell.remove();v99ContactBusy=false;
 }
}
(()=>{const dest=document.querySelector('#aboutDestination'),root=document.querySelector('#meDashboard');new MutationObserver(()=>{if(dest.hidden)root.classList.remove('v100-contact-stable')}).observe(dest,{attributes:true,attributeFilter:['hidden']})})();

