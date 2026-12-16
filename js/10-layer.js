
const v33base=enhanceDetail;
enhanceDetail=function(p){v33base(p);const el=$('#detail');if(p.id==='nexa'){
const research=el.querySelector('[data-chapter=research] .chapterContent'),timeline=research?.querySelector('.v32timeline');if(timeline){if(desktop()){const old=timeline.closest('.casePanel'),wide=document.createElement('div');wide.className='casePanel v33wide';const intro=research.querySelector('.v32intro');if(intro)wide.append(intro);wide.append(timeline);if(old){old.before(wide);if(!old.textContent.trim()&&!old.querySelector('img,video'))old.remove()}else research.prepend(wide);for(const a of timeline.querySelectorAll('article')){const f=a.querySelector('figure');if(f){const frame=f.querySelector('.evidenceFrame');if(frame)frame.style.flex='none'}}}const progress=()=>{if(!timeline.isConnected)return;const r=timeline.getBoundingClientRect(),horizontal=desktop();const q=Math.max(0,Math.min(1,horizontal?(innerWidth*.7-r.left)/Math.max(1,r.width):(innerHeight*.7-r.top)/Math.max(1,r.height)));timeline.style.setProperty('--progress',(q*100)+'%');[...timeline.children].forEach((a,i)=>a.classList.toggle('reached',q>=i/Math.max(1,timeline.children.length-1)))};el.addEventListener('scroll',progress,{passive:true});requestAnimationFrame(progress)}
if(desktop()){const design=el.querySelector('[data-chapter=design] .chapterContent');if(design){const heading=[...design.querySelectorAll('h3')].find(n=>/From buyer journeys/i.test(n.textContent));const intro=design.querySelector('.v32intro');if(heading&&intro){const panel=heading.closest('.casePanel');if(panel){panel.classList.add('v33designlead');const wrap=document.createElement('div');wrap.append(heading,intro);panel.replaceChildren(wrap)}}}}
const end=el.querySelector('.endLinks');if(end){const a=document.createElement('a');a.className='v33website';a.href='https://www.nexaexperience.com/';a.target='_blank';a.rel='noopener';a.textContent='Show website';end.append(a)}
}};
// Desktop gestures always advance the outer story, even when over evidence.

const v34base=enhanceDetail;
enhanceDetail=function(p){v34base(p);const el=$('#detail');if(p.id==='nexa'){
 const timeline=el.querySelector('.v32timeline');if(timeline){for(const a of [...timeline.children]){const nested=a.querySelector(':scope > article');if(nested)a.replaceChildren(...nested.childNodes);const num=a.querySelector('small'),h=a.querySelector('h4');if(num&&h){const label=document.createElement('div');label.className='stageLabel';a.prepend(label);label.append(num,h)}}
 if(desktop()){const section=el.querySelector('[data-chapter=research] .chapterContent');const panel=timeline.closest('.casePanel');panel.classList.add('v34research');if(panel.parentElement!==section)section.prepend(panel);const lead=el.querySelector('.v33designlead'),design=el.querySelector('[data-chapter=design] .mediaPanel');if(lead&&design){const wrap=lead.firstElementChild;const heading=wrap?.querySelector('h3');const intro=wrap?.querySelector('.v32intro');if(intro)design.prepend(intro);if(heading)design.prepend(heading);lead.remove();design.classList.add('v34design')}}}
 }
 if(desktop()){const top=el.querySelector('.caseTop');if(top)top.textContent='Back to front';}
};
