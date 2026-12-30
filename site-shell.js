(()=>{
  const page=document.body.dataset.page||'home';
  const header=document.querySelector('[data-site-header]');
  const footer=document.querySelector('[data-site-footer]');
  const navItems=[
    ['products','/road-click','Road Click'],
    ['learn','/road-click#tutorials','Learn'],
    ['docs','/road-click#manuals','Documentation'],
    ['support','/support','Support']
  ];
  if(header){
    header.innerHTML='<header class="site-nav"><div class="wrap site-nav-inner navin">'+
      '<a class="site-brand" href="/"><img src="/assets/structura-logo-final.png" alt="Structura Tools"><span>STRUCTURA<br>TOOLS</span></a>'+
      '<nav class="site-links" aria-label="Primary">'+navItems.map(([id,href,label])=>'<a href="'+href+'"'+(page===id?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>'+
      '<a class="site-cta nav-launch rc-sale-nav" data-sale-nav href="https://structuratools.gumroad.com/l/uncfkv" target="_blank" rel="noopener">Buy Road Click ↗</a>'+
    '</div></header>';
  }
  if(footer){
    footer.innerHTML='<footer class="site-footer"><div class="wrap">'+
      '<div class="footer-grid">'+
        '<div><a class="footer-brand" href="/"><img src="/assets/structura-logo-final.png" alt=""><span>STRUCTURA TOOLS</span></a></div>'+
        '<div class="footer-col"><h4>Road Click</h4><a href="/road-click">Road Click</a><a href="/road-click#workflow">Workflow</a></div>'+
        '<div class="footer-col"><h4>Resources</h4><a href="/road-click#tutorials">Learn</a><a href="/road-click#manuals">Documentation</a><a href="/changelog">Changelog</a><a href="/support">Support</a></div>'+
        '<div class="footer-col"><h4>Structura</h4><a href="/#about">About</a><a href="/road-click">Road Click</a></div>'+
      '</div>'+
      '<div class="footer-bottom"><span>© 2026 Structura Tools</span><span>Barcelona · Firenze</span></div>'+
    '</div></footer>';
  }
  if(!document.querySelector('script[src="/ecosystem-i18n.js"]')){const i=document.createElement("script");i.src="/ecosystem-i18n.js";i.defer=true;document.head.appendChild(i);} if(!document.querySelector('script[src="/site-metrics.js"]')){const m=document.createElement("script");m.src="/site-metrics.js";m.defer=true;document.head.appendChild(m);}
})();