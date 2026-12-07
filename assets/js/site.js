(() => {
  const body=document.body;
  const btn=document.querySelector('.mobile-menu-toggle');
  const backdrop=document.querySelector('.menu-backdrop');
  const sidebar=document.getElementById('header');
  if (!btn||!backdrop||!sidebar) return;
  const navLinks=sidebar.querySelectorAll('a[href]');
  const open=()=>body.classList.contains('menu-open');
  function setOpen(value){
    body.classList.toggle('menu-open',value);
    btn.setAttribute('aria-expanded',String(value));
    btn.setAttribute('aria-label',value?'Close navigation menu':'Open navigation menu');
    backdrop.hidden=!value;
    if(value){navLinks[0]?.focus();}else{btn.focus();}
  }
  btn.addEventListener('click',()=>setOpen(!open()));
  backdrop.addEventListener('click',()=>setOpen(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open())setOpen(false);});
  sidebar.addEventListener('click',e=>{if(e.target.closest('a')&&open())setOpen(false);});
  window.matchMedia('(min-width: 961px)').addEventListener('change',e=>{if(e.matches&&open())setOpen(false)});
  // Highlight the most specific section represented in the main navigation.
  const current=location.pathname;
  for (const a of navLinks){const url=new URL(a.href);const match=url.pathname==='/'?current==='/':current.startsWith(url.pathname);if(match)a.setAttribute('aria-current','page');}
})();
