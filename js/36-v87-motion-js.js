(()=>{
const detail=document.querySelector('#detail');if(!detail)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:800px) and (min-height:540px)');
const page=()=>detail.querySelector('.casePage'),isDesk=()=>!detail.hidden&&desktop.matches&&page()?.classList.contains('v36desktop');
const max=()=>Math.max(0,detail.scrollWidth-detail.clientWidth),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
window.v87ScrollIntent=()=>{};window.v87CancelSettle=()=>{};
function edges(){detail.classList.toggle('v87-has-next',isDesk()&&detail.scrollLeft<max()-8)}
detail.addEventListener('scroll',edges,{passive:true});
window.addEventListener('resize',()=>requestAnimationFrame(edges),{passive:true});
const seen=new WeakSet(),watched=new WeakSet();
const selector='.chapterHead,.v36row > *, .chapterContent > h3,.chapterContent > h4,.chapterContent > p,.chapterContent > figure,.chapterContent > div,.chapterContent > article,.metricTile,.v36metrics > div,.v86-research-group > section,.nx75-stage,.ar81-bar,.nx75-bigline > strong,.ar81-stat,.ar82-impact-grid > div,.v85-matrix-scroll, [data-telecom-meter]';
const countSelector='.metricTile strong,.nx75-bigline > strong,.ar81-stat,.ar82-impact-grid > div > strong';
function count(n){
 if(!n||seen.has(n)||reduce.matches)return;seen.add(n);const orig=n.textContent.trim(),m=orig.match(/^([+~−-]?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?([%LMK+]*)$/);if(!m)return;
 const value=Number(m[2].replaceAll(',','')+(m[3]||''));if(value<=0||value>10000000)return;
 const start=performance.now();let previous=orig;const decimals=(m[3]||'').length-((m[3]||'').length>0?1:0);
 function tick(now){if(!n.isConnected||n.textContent.trim()!==previous)return;const t=clamp((now-start)/580,0,1),v=value*(1-(1-t)**3);previous=t===1?orig:m[1]+(m[2].includes(',')?Math.round(v).toLocaleString('en-US'):v.toFixed(decimals))+m[4];n.textContent=previous;if(t<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)
}
function animate(n,delay=0){if(reduce.matches||!n.animate)return;n.animate([{opacity:.55,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:330,delay,easing:'cubic-bezier(.22,.75,.28,1)',fill:'none'})}
const io=new IntersectionObserver(entries=>{
 for(const e of entries){if(!e.isIntersecting)continue;const n=e.target;io.unobserve(n);if(seen.has(n)||!n.isConnected)continue;
 if(n.matches(countSelector)){count(n);continue}
 seen.add(n);if(reduce.matches)continue;
 if(n.matches('.ar81-bar')){n.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:430,easing:'cubic-bezier(.22,.75,.28,1)'});continue}
 if(n.matches('.nx75-stage'))n.classList.add('v87-line-reveal');
 // Animate content rather than the panel geometry or sticky chapter wrapper.
 if(n.matches('.v36row > *, .chapterContent > article,.chapterContent > div')&&!n.matches('.metricTile,.v86-research-group')){
   const children=[...n.children].filter(x=>x.matches('h3,h4,p,figure,.nx75-figure,.ar81-figure,.tc84-lead,.v36figure'));
   children.slice(0,5).forEach((x,i)=>animate(x,Math.min(i*45,135)));if(!children.length&&!n.querySelector('input,button,svg,canvas'))animate(n)
 }else if(n.matches('.chapterHead')){animate(n.querySelector('span')||n)}
 else animate(n);
 if(n.matches('.metricTile,.ar82-impact-grid > div'))count(n.querySelector('strong'))
 }
},{root:detail,rootMargin:'0px 0px -35px 0px',threshold:.08});
function scan(){if(detail.hidden)return;detail.querySelectorAll(selector+','+countSelector).forEach(n=>{if(!watched.has(n)){watched.add(n);io.observe(n)}});edges();initTelecom()}
let scanId=0;const mo=new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1))){cancelAnimationFrame(scanId);scanId=requestAnimationFrame(scan)}});mo.observe(detail,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','data-v41project']});
function initTelecom(){detail.querySelectorAll('[data-telecom-meter]').forEach(n=>{if(n.dataset.ready)return;n.dataset.ready='1';
 const slider=n.querySelector('input'), cells=n.querySelector('.v87-budget-cells'), result=n.querySelector('output');cells.innerHTML=Array.from({length:25},()=>'<i></i>').join('');
 const draw=()=>{let v=Number(slider.value);cells.querySelectorAll('i').forEach((c,i)=>c.classList.toggle('used',i<v));result.textContent=((25-v)/10).toFixed(1)+' GB left';slider.setAttribute('aria-valuetext',v*100+' MB used')};slider.addEventListener('input',draw);draw()
 });
 detail.querySelectorAll('[data-telecom-footprint]').forEach(n=>{if(n.dataset.ready)return;n.dataset.ready='1';
 const palettes=['#e90025','#ec9a98','#f9c159','#5bb3d0'], labels=['Video','Social','Browsing','Other'],samples=[[40,30,20,10],[30,35,20,15],[32,28,25,15]];let period=0,active=-1;
 function draw(){let a=samples[period],groups=[];a.forEach((v,i)=>{for(let j=0;j<v;j++)groups.push(i)});const dots=[];[6,7,8,9,10,10,10,10,9,8,7,6].forEach((len,row)=>{for(let j=0;j<len;j++){const x=90+(j-(len-1)/2)*16+(row%2&&len===10?4:0),y=10+row*14;dots.push({x,y,a:Math.atan2(y-87,x-90)})}});dots.sort((a,b)=>a.a-b.a);n.querySelector('.v87-hex').innerHTML='<svg viewBox="0 0 180 176" width="100%" aria-hidden="true">'+dots.map(({x,y},j)=>{const i=groups[j],pts=Array.from({length:6},(_,k)=>{let t=(k*60-90)*Math.PI/180;return (x+8.6*Math.cos(t)).toFixed(2)+','+(y+8.6*Math.sin(t)).toFixed(2)}).join(' ');return '<polygon points="'+pts+'" fill="'+palettes[i]+'" stroke="#17171a" stroke-width="1" opacity="'+(active<0||active===i?1:.18)+'"/>'}).join('')+'</svg>';n.querySelector('.v87-apps').innerHTML=a.map((v,i)=>'<button type="button" data-app="'+i+'" aria-pressed="'+(active===i)+'"><span style="background:'+palettes[i]+'"></span>'+labels[i]+' <b>'+v+'%</b></button>').join('');n.querySelectorAll('[data-period]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.period===period))}
 n.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.period!==undefined){period=+b.dataset.period;active=-1;draw()}else if(b.dataset.app!==undefined){active=active===+b.dataset.app?-1:+b.dataset.app;draw()}});draw()
 })}
scan();
})();
