function addContribution(page,project){
 const arena=project==='arena',desk=page.classList.contains('v36desktop');
 const section=id=>page.querySelector('[data-chapter="'+id+'"] '+(desk?'.v36row':'.chapterContent'));
 const groups=arena?[
 ['Research','Shared buyer interviews and dealership visits informed the NEXA and ARENA research. The ARENA audit covered six priority journeys.'],
 ['Interaction design','Connected vehicle detail pages with finance exploration, configuration and dealer enquiries.'],
 ['Visual design','Applied ARENA blue to key actions and neutral backgrounds to vehicle comparisons.']
 ]:[
 ['Research','Stakeholder interviews and card sorting informed the structure of the Android app.'],
 ['Interaction design','Organised emergency contacts, incident updates and assigned tasks across Home, News, Notifications and Worklist.'],
 ['Design system','Designed reusable Android components for navigation, severity indicators, task states and sharing.']
 ];
 const article=(title,body)=>{
 const element=document.createElement('article');
 element.className='case-contribution '+(desk?'v36panel ':'')+(arena?'ar81-panel':'tc84-panel');
 element.innerHTML='<h3>'+title+'</h3>'+body;return element};
 const roles=article('Responsibilities','<div class="nx-roles">'+groups.map(([label,copy],i)=>'<details name="case-role" '+(i===1?'open':'')+'><summary>'+label+'</summary><p>'+copy+'</p></details>').join('')+'</div>');
 const brief=section('brief');
 brief.append(roles);
 if(arena && desk){
  const panels=[...brief.querySelectorAll('.v36media')];
  const slides=panels.map(el=>el.querySelector('figure'));
  if(slides.length===2 && slides.every(Boolean)){
   const box=panels[0];
   box.before(roles);
   box.classList.add('arena-gallery');
   box.setAttribute('role','region');
   box.setAttribute('aria-label','ARENA project images');
   const nav=document.createElement('div');
   nav.innerHTML='<button type="button" aria-label="Previous image">←</button><span aria-live="polite"></span><button type="button" aria-label="Next image">→</button>';
   box.append(nav);
   panels[1].remove();
   let index=0;
   function show(i){
    index=(i+slides.length)%slides.length;
    box.replaceChildren(slides[index],nav);
    nav.querySelector('span').textContent=(index+1)+' / '+slides.length;
   }
   nav.firstElementChild.onclick=()=>show(index-1);
   nav.lastElementChild.onclick=()=>show(index+1);
   show(0);
  }
 }
 const story=arena?[
 ['What does this car cost each month?','A vehicle price alone leaves buyers to work out how a loan fits their monthly budget.'],
 ['Compare by price or monthly payment','A fixed example is easy to scan. Adjustable terms show how monthly payments and total interest change together.'],
 ['Explore affordability','Show monthly instalments and total interest together. Try changing the tenure in the calculator below.']
 ]:[
 ['Which update needs action?','A nearby incident and an assigned task can both feel urgent. Severity alone cannot tell employees what to do next.'],
 ['One feed or separate views?','A single feed keeps updates together. Separate views make it easier to find assigned work without searching through headlines.'],
 ['Separate alerts from tasks','News shows incident severity. Worklist shows what needs attention and whether a task is in progress.']
 ];
 const spot=article('Decision spotlight','<p>'+(arena?'How can buyers compare loan options?':'How can employees spot urgent work?')+'</p><div class="nx-choice" role="group" aria-label="Decision spotlight">'+['Problem','Options','Decision'].map(t=>'<button type="button">'+t+'</button>').join('')+'</div><div class="case-story" aria-live="polite"></div>');
 section('design').prepend(spot);
 const buttons=spot.querySelectorAll('button'),storyBody=spot.querySelector('.case-story');
 function select(i){
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 const visual=arena?'<div class="loan-bars"><div>Shorter term <i></i></div><div>Longer term <i></i></div><small>Monthly instalment · same loan and rate</small></div>':'<div class="incident"><span>News <b>High</b></span><span>Worklist <b>In Process</b></span></div>';
 storyBody.innerHTML='<strong>'+story[i][0]+'</strong>'+(i===2?visual:'')+'<p>'+story[i][1].replace('calculator below','finance calculator')+'</p>';
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i));select(2);
}
