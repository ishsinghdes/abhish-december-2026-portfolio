(()=>{
const detail=document.querySelector('#detail'), wheelStates=new WeakMap();
const consume=e=>{e.preventDefault();e.stopImmediatePropagation();return true};
const can=(n,d,axis)=>n&&((d>0&&n[axis==='x'?'scrollLeft':'scrollTop']+n[axis==='x'?'clientWidth':'clientHeight']<n[axis==='x'?'scrollWidth':'scrollHeight']-2)||(d<0&&n[axis==='x'?'scrollLeft':'scrollTop']>1));
window.v85NestedWheel=e=>{
 if(detail.hidden||!e.target.closest('#detail')||e.ctrlKey)return false;
 const d=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?detail.clientWidth:1);
 if(!d)return false;
 const im=e.target.closest('.ar81-gallery-image,.nx76-gallery-track,.nx79-interview-track');
 if(im){const host=im.closest('.ar81-gallery,[data-nx-panel]'),dots=host&&[...host.querySelectorAll('[data-slide],[data-dot],[data-interview-dot]')];if(dots?.length>1){let state=wheelStates.get(host)||{acc:0,last:0},now=performance.now();if(now-state.last>300){state.acc+=d;if(Math.abs(state.acc)>=65){let current=dots.findIndex(x=>x.getAttribute('aria-pressed')==='true');let next=Math.max(0,Math.min(dots.length-1,current+Math.sign(state.acc)));if(next!==current)dots[next].click();state.acc=0;state.last=now}}wheelStates.set(host,state);return consume(e)}}
 const mat=e.target.closest('.v85-matrix-scroll');if(mat){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey||mat.scrollWidth>mat.clientWidth+2){mat.scrollLeft+=d;return consume(e)}if(can(mat,d,'y')){mat.scrollTop+=d;return consume(e)}}
 const app=e.target.closest('.tc84-appbody,.tc84-recipients,.tc84-sheet,.tc84-drawer');if(app){app.scrollTop+=d;return consume(e)}
 if(!matchMedia('(min-width:800px) and (min-height:540px)').matches)return false;
 const row=e.target.closest('.ar81-tabs,.nx76-demo-tabs,.tc84-categories');if(row&&can(row,d,'x')&&(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)){row.scrollLeft+=d;return consume(e)}
 if(['arena','crisis'].includes(detail.dataset.v41project)&&Math.abs(e.deltaY)>=Math.abs(e.deltaX)&&!e.shiftKey){const panel=e.target.closest('.ar81-panel,.tc84-panel');if(can(panel,d,'y')){panel.scrollTop+=d;return consume(e)}}
 return false
};
})();
