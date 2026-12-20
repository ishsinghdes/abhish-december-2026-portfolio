(()=>{
 const root=document.getElementById('detail');
 function align(){
 if(desktop())return;
 for(const chapter of root.querySelectorAll('.chapterContent:has(.bj-slide)')){
 const slides=[...chapter.querySelectorAll('.bj-slide')];
 if(slides.some(s=>s.parentNode!==chapter))chapter.replaceChildren(...slides);
 }}
 new MutationObserver(align).observe(root,{childList:true,subtree:true});align();
})();
