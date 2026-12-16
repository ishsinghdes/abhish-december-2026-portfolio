
(function(){
function luminance(rgb){return rgb.slice(0,3).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0)}
function rgb(s){return (s.match(/[\d.]+/g)||[]).map(Number)}
function updateContrast(){const page=$('#detail .casePage');if(!page)return;
for(const n of page.querySelectorAll('.v36panel,section[data-chapter],.v32intro,.v30summary')){if(n.matches('.v36section'))continue;const c=rgb(getComputedStyle(n).backgroundColor);if(c.length<3||(c.length===4&&c[3]===0))continue;const l=luminance(c);n.classList.add('v43surface');n.style.setProperty('--v43ink',l>.179?'#101010':'#ffffff');}
const end=page.querySelector('.endLinks');if(detailProject?.id==='arena'&&end&&!end.querySelector('.v43arenaWebsite')){const url=caseData.arena.links.find(x=>x.label==='Live website')?.url;if(url){const a=document.createElement('a');a.className='v33website v43arenaWebsite';a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Show website';end.append(a)}}
const top=page.querySelector('.caseTop');if(top)top.textContent=desktop()?'Back to front':'Back to top';
}
const previous=enhanceDetail;enhanceDetail=function(p){previous(p);updateContrast();};window.addEventListener('resize',()=>setTimeout(updateContrast,160));
})();
