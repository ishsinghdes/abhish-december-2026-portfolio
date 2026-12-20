
function v104IsReverse(){return document.querySelector('#intro #enter')?.getAttribute('aria-pressed')==='true'}
function v104StampArt(){return document.querySelector(v104IsReverse()?'#intro .stampReverse img':'#intro .stampFace:not(.stampReverse) img')||document.querySelector('#intro img')}
let v104DotTimer=0;
function v104TintDot(){clearTimeout(v104DotTimer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.body.classList.add('v104-reverse-entry')}
function v104ReleaseDot(){clearTimeout(v104DotTimer);v104DotTimer=setTimeout(()=>document.body.classList.remove('v104-reverse-entry'),220)}
