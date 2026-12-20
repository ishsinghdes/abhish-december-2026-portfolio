// Independent desktop renderer: no inherited casePanel or vertical timeline layout.
const v36base=enhanceDetail;
let v36mobile=null,v36project=null;
function v36Render(p){document.querySelector('#detail').dataset.v41project=p.id;
 const el=$('#detail'),page=el.querySelector('.casePage'),chap=el.querySelector('.caseChapters');if(!page||!chap)return;
 if(!desktop()){if(v36mobile&&page.classList.contains('v36desktop')){chap.replaceChildren(...v36mobile);for(const btn of el.querySelectorAll('[data-part]'))btn.style.display='';page.classList.remove('v36desktop');el.scrollLeft=0;el.scrollTop=0;}return;}
 if(page.classList.contains('v36desktop'))return;
 v36mobile=[...chap.children];page.classList.add('v36desktop');
 const d=caseData[p.id];const fragment=document.createDocumentFragment();
 const sections=d.sections;
 for(const btn of el.querySelectorAll('[data-part]'))btn.style.display='';

 function panel(cls=''){const box=document.createElement('div');box.className='v36panel '+cls;return box;}
 function raw(h){const box=document.createElement('div');box.innerHTML=h.replace(/asset:(assets\/[^"']+)/g,(_,k)=>localMedia[k]||'');return box;}
 function media(n){const f=n.tagName==='FIGURE'?n:document.createElement('figure');if(f!==n){f.append(n);if(n.alt){const c=document.createElement('figcaption');c.textContent=n.alt;f.append(c)}}f.classList.add('v36figure');const im=f.querySelector('img');if(im){im.addEventListener('click',()=>{const overlay=document.createElement('div');overlay.className='v36light';const pic=new Image();pic.src=im.src;pic.alt=im.alt;if(p.id==='nexa'){const content=document.createElement('figure');content.className='v41viewerContent';const cap=document.createElement('figcaption');cap.textContent=f.querySelector('figcaption')?.textContent||im.alt||'NEXA design exploration';content.append(pic,cap);overlay.append(content);overlay.classList.add('v41context');overlay.setAttribute('role','dialog');overlay.setAttribute('aria-label','Expanded project image');const dismiss=e=>{if(e.key==='Escape'){overlay.remove();document.removeEventListener('keydown',dismiss)}};document.addEventListener('keydown',dismiss);overlay.onclick=()=>{overlay.remove();document.removeEventListener('keydown',dismiss)}}else{overlay.append(pic);overlay.onclick=()=>overlay.remove()}document.body.append(overlay)});}return f;}
 sections.forEach(([id,title,html],i)=>{
 const sec=document.createElement('section');sec.dataset.chapter=id;sec.id='part'+i;sec.className='v36section';const head=document.createElement('div');head.className='chapterHead';head.innerHTML=`<span>0${i+1}</span><h2>${id==='outcome'?'Impact':title}</h2>`;sec.append(head);const row=document.createElement('div');row.className='v36row';sec.append(row);const src=raw(html);let nodes=[...src.children];
 if(['bajaj','money','aspatal','car','bharat'].includes(p.id)){for(const n of nodes){const b=panel('v92-product-panel');b.append(n);row.append(b)}fragment.append(sec);return;}
 if(p.id==='crisis'&&id==='brief')nodes=nodes.filter(n=>!n.matches("img,figure"));
 if(p.id==='money'&&id==='design')nodes=nodes.filter(n=>!(/^From recognition to a spending decision$/i.test(n.textContent.trim())&&n.matches('h3')));
 if(p.id==='aspatal'&&id==='brief'){const tags=document.createElement('div');tags.className='v46tags';tags.innerHTML='<h4>Project type</h4><div><span>Enterprise</span><span>UI/UX</span><span>B2B</span><span>AI-driven</span></div><h4>Tools used</h4><div><span>Codex</span><span>Astra 6.3</span><span>Figma</span></div><div><span>Open source on GitHub</span></div>';nodes.splice(1,0,tags);}
 if(p.id==='aspatal'&&id==='design'){nodes=nodes.filter(n=>!(n.matches('h3')&&/From floor overview/.test(n.textContent)));const h=nodes.find(n=>n.matches('h4'));if(h)h.textContent='The idea was to view all floors';}
 if(p.id==='car'&&id==='design'){const h=nodes.find(n=>n.matches('h4'));if(h)nodes=nodes.filter(n=>n!==h);}
 if(p.id==='mr'&&id==='brief'){
 const copy=panel('v46mrCopy');const art=panel('v46mrArt v41dark');const rail=document.createElement('div');rail.className='v46mrRail';const seen=new Set();let tile=null;
 for(const n of nodes){if(n.matches('figure,img,video')){const key=n.querySelector('img')?.src||n.src;if(seen.has(key))continue;seen.add(key);rail.append(media(n));}else{if(n.matches('h4,h3')||!tile){tile=document.createElement('div');tile.className='v46mrText';copy.append(tile);}tile.append(n);}}
 art.append(rail);row.append(copy,art);fragment.append(sec);return;
 }
 if(p.id==='nexa'&&id==='research'){
 const lead=panel('v36lead');lead.append(nodes[0],nodes[1]);row.append(lead);const wide=panel('v36timeline');const stages=['Discovery','Immersion','Foundation'];const figs=nodes.filter(n=>n.tagName==='FIGURE');stages.forEach((label,j)=>{const h=nodes.find(n=>n.tagName==='H4'&&n.textContent===label);const col=document.createElement('div');col.className='v36stage';const marker=document.createElement('div');marker.className='v36marker';marker.textContent='0'+(j+1);col.append(marker,h); // original node sibling may change after append; corrected below
 const desc=nodes[nodes.indexOf(h)+1];if(desc&&!col.contains(desc))col.append(desc);if(figs[j])col.append(media(figs[j]));wide.append(col)});row.append(wide);
 const overview=raw(d.sections.find(s=>s[0]==='brief')[2]).querySelector('img');if(overview){const b=panel('v36media');b.append(media(overview));row.append(b)}
 const rest=nodes.slice(nodes.findIndex(n=>n.tagName==='H4'&&n.textContent==='Buyer interviews and dealership visits'));const group=panel('v39interviews');const pair=document.createElement('div');pair.className='v39pair';group.append(rest[0],rest[1]);for(const f of rest.slice(2,4))if(f?.matches('figure,img,video'))pair.append(media(f));group.append(pair);row.append(group);pack(rest.slice(4),row);
 }else if(p.id==='nexa'&&id==='design'){const lead=panel('v39designlead');lead.append(...nodes.slice(0,2));row.append(lead);pack(nodes.slice(2).filter(n=>!(n.matches('h3,h4')&&n.textContent.trim()==='Visual direction')),row);}else{pack(nodes.filter(n=>!(p.id==='nexa'&&id==='brief'&&n.tagName==='IMG')),row)}fragment.append(sec);
 });
 function pack(nodes,row){let pending=[];function flush(){if(!pending.length)return;const b=panel('v36copy');b.append(...pending);row.append(b);pending=[];}for(const n of nodes){if(n.matches('figure,img,video')){flush();const b=panel('v36media');b.append(media(n));row.append(b)}else if(n.tagName==='DL'){const grid=document.createElement('div');grid.className='v36metrics';const ds=[...n.children];for(let i=0;i<ds.length;i+=2){const t=document.createElement('div');t.append(ds[i],ds[i+1]);grid.append(t)}pending.push(grid);flush()}else if(n.matches('h3,h4')&&pending.length){flush();pending.push(n)}else pending.push(n)}flush();}
 if(p.id==='nexa'||p.id==='arena'){
 for(const sec of fragment.querySelectorAll('.v36section')){
 const id=sec.dataset.chapter;const panels=[...sec.querySelectorAll('.v36row > .v36panel')];
 panels.forEach((b,i)=>{let dark=false;const heading=b.querySelector('h3,h4')?.textContent.trim()||'';
 if(p.id==='nexa'&&id==='design')dark=i>0;
 if(p.id==='arena'){
 if(id==='brief')dark=b.classList.contains('v36media');
 if(id==='research')dark=i>0&&!/Audit scope/i.test(heading);
 if(id==='design')dark=i>0&&!/^(Iconography|Vehicle details and configuration|Comparing options and taking the next step)$/i.test(heading);
 }
 b.classList.toggle('v41dark',dark);
 });}
 }
 if(['money','aspatal','car','bharat','audio','crisis','bajaj'].includes(p.id))for(const box of fragment.querySelectorAll('.v36media'))box.classList.add('v41dark');
 chap.replaceChildren(fragment);el.scrollLeft=0;el.scrollTop=0;requestAnimationFrame(updateChapter);
}
enhanceDetail=function(p){v36base(p);v36project=p;v36mobile=null;v36Render(p);};
let v36resize;window.addEventListener('resize',()=>{clearTimeout(v36resize);v36resize=setTimeout(()=>{if(detailOpen&&v36project&&!window.v82ResizeCase?.(v36project))v36Render(v36project)},120)});
// Pull down at the beginning of the mobile deck, then tap or release to replay.
const refresh=document.createElement('button');refresh.id='v36refresh';refresh.type='button';refresh.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/></svg><span>Pull to refresh</span>';refresh.hidden=true;$('#home').append(refresh);
let pullStart=null,pullDistance=0,ready=false;
function eligible(){return !desktop()&&entered&&!detailOpen&&!opening&&!animating&&!switching&&dock.dataset.destination==='works'&&stack.scrollTop<=1&&$('#menu').hidden;}
function pull(d){pullDistance=Math.max(0,Math.min(165,d*.31));ready=pullDistance>=115;refresh.hidden=pullDistance<78;refresh.classList.toggle('ready',ready);refresh.style.setProperty('--pull',pullDistance+'px');stack.style.translate=`0 ${pullDistance}px`;}
function resetPull(){clearTimeout(wheelPull);pullStart=null;pullDistance=0;refresh.classList.remove('ready');refresh.style.removeProperty('--pull');stack.animate([{translate:stack.style.translate||'0 0'},{translate:'0 0'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'});stack.style.translate='';refresh.hidden=true;ready=false;}
async function replay(){if(refresh.dataset.busy||!eligible())return;refresh.dataset.busy='1';resetPull();cancelEntrance();const cover=document.createElement('div');cover.className='v69RefreshBeat';document.body.append(cover);try{if(!reduced){await cover.animate([{opacity:0},{opacity:1}],{duration:160,fill:'forwards',easing:'ease-in'}).finished.catch(()=>{});}stack.scrollTop=0;lastScroll=0;wave=waveSpeed=stretchTarget=0;if(!reduced)await pause(85);reveal();cover.remove();}finally{cover.remove();delete refresh.dataset.busy;}}
refresh.onclick=replay;
stack.addEventListener('touchstart',e=>{if(eligible()){pullStart=e.touches[0].clientY;pullDistance=0;}},{passive:true});
stack.addEventListener('touchmove',e=>{if(pullStart===null)return;const d=e.touches[0].clientY-pullStart;if(d>0&&stack.scrollTop<=1){if(e.cancelable)e.preventDefault();pull(d)}else if(d<0)resetPull()},{passive:false});
stack.addEventListener('touchend',()=>{if(pullStart===null)return;if(ready)replay();else resetPull()},{passive:true});stack.addEventListener('touchcancel',resetPull,{passive:true});
let wheelPull=0;stack.addEventListener('wheel',e=>{if(!eligible()||e.deltaY>=0){if(pullDistance)resetPull();return;}e.preventDefault();pull(pullDistance/.31+Math.abs(e.deltaY)*1.2);clearTimeout(wheelPull);wheelPull=setTimeout(()=>{if(ready&&eligible())replay();else resetPull()},220)},{passive:false});
