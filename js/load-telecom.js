// The deck contains its own fonts and illustrations. Fetch it on first use.
(() => {
  const detail = document.getElementById('detail');
  const watch = new MutationObserver(loadDeck);
  function loadDeck() {
    if (!detail.querySelector('.v88-slide')) return;
    watch.disconnect();
    const script = document.createElement('script');
    script.src = 'js/37-v88-original-deck.js';
    script.onerror = () => {
      script.remove();
      for (const panel of detail.querySelectorAll('.v88-slide')) {
        const retry = document.createElement('button');
        retry.textContent = 'Reload slides';
        retry.onclick = () => {
          detail.querySelectorAll('.v88-slide button').forEach(button => button.remove());
          loadDeck();
        };
        panel.prepend(retry);
      }
      watch.observe(detail, {childList:true, subtree:true});
    };
    document.head.append(script);
  }
  watch.observe(detail, {childList:true, subtree:true});
  loadDeck();
})();
