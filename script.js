// small UX helpers
document.getElementById('year').innerText = new Date().getFullYear();

// copy-to-clipboard (works for account and btc)
document.querySelectorAll('.copy-btn').forEach(btn=>{
  btn.addEventListener('click', async (e)=>{
    const selector = btn.getAttribute('data-copy');
    const el = document.querySelector(selector);
    if(!el) return;
    const text = el.innerText.trim();
    try {
      await navigator.clipboard.writeText(text);
      btn.innerText = "Copied ✓";
      setTimeout(()=> btn.innerText = "Copy", 2200);
    } catch(err){
      alert('Copy failed — manually long-press or select and copy. ' + text);
    }
  });
});

// small analytics hook placeholder (replace with real analytics)
(function pageLoad(){
  console.log('GLE II landing loaded');
})();

