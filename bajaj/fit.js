const page=document.querySelector('main');
for(const t of document.querySelectorAll('table')){
 const headers=Array.from(t.querySelectorAll('th'),h=>h.textContent);
 for(const row of t.querySelectorAll('tbody tr')) Array.from(row.cells).forEach((cell,i)=>cell.dataset.label=headers[i]);
}
function fit(){
 const small=parent.matchMedia('(max-width:799px), (max-height:539px)').matches;
 document.documentElement.classList.toggle('vertical',small);
 page.style.zoom=small?1:innerWidth/1600;
 for(const phone of document.querySelectorAll('.device-wrap')){
 if(small)phone.style.setProperty('--s',Math.min(1,(phone.parentElement.clientWidth || page.clientWidth-40)/parseFloat(phone.style.getPropertyValue('--phone-width'))));
 }
 if(frameElement)frameElement.style.height=small?Math.ceil(page.getBoundingClientRect().height)+'px':'100%';
}
fit();new ResizeObserver(fit).observe(page);window.addEventListener('resize',fit)
function summary(selector,rows){
 const block=page.querySelector(selector);
 if(!block)return;
 const list=document.createElement('dl');
 list.className='mobile-summary';
 for(const [label,text] of rows){
 const term=document.createElement('dt'),desc=document.createElement('dd');
 term.textContent=label;desc.textContent=text;list.append(term,desc);
 }
 block.after(list);block.classList.add('full-detail');
}
summary('.testing-layout',[
 ['Week 1 · Compare','Test pairs of screens, alternating which version appears first. Track time, errors and requests for help.'],
 ['Saving a biller','Compare three messages about convenience, time saved and control over future payments.'],
 ['Understanding a bill','Compare a monthly change, a breakdown of charges and an energy-saving tip.'],
 ['Week 2 · Refine','Score efficiency, ease and clarity out of five each. Combine the strongest ideas and retest.']
]);
summary('.ia-layout',[
 ['First payment','Select the electricity provider and enter the account number.'],
 ['Save the biller · Optional','Choose whether to keep the details for next month. Saving does not enable autopay.'],
 ['Review and pay','Confirm the amount and pay. Check the payment status before retrying.'],
 ['Next month','Open the saved account. If the bill is ready, review the amount and due date, then pay. Otherwise, see the last payment and check again later.']
]);
summary('.feature-column',[
 ['Optional consent','Saving the account reduces repeat entry. Automatic payments stay off.'],
 ['A familiar return','The nickname and account number identify the bill. A monthly comparison explains changes before payment.']
]);
summary('.ab-summary',[
 ['50/50 split over two billing cycles','Group A keeps the current flow. Group B sees clearer saving options and a ready-to-pay bill on return. Each customer stays in the same group.']
]);
const rail=page.querySelector('.wire-layout,.audit-v2,.showcase-main,.support-audit');
if(rail){
 const count=rail.children.length;rail.classList.add('swipe-row');
 rail.tabIndex=0;rail.setAttribute('role','region');rail.setAttribute('aria-label',page.querySelector("h2").textContent);
 const hint=document.createElement('div');hint.className='wire-index';
 hint.innerHTML='<span></span>'+'<i></i>'.repeat(count);rail.before(hint);
 const update=()=>{
 const index=Math.min(count-1,Math.round(rail.scrollLeft/(rail.firstElementChild.offsetWidth+12)));
 hint.firstChild.textContent=(index+1)+' / '+count+'  ·  Swipe to explore';
 hint.querySelectorAll('i').forEach((bar,i)=>bar.classList.toggle('active',i===index));
 };
 rail.addEventListener('scroll',update,{passive:true});update();fit();
}
