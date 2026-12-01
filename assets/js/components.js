(function initLayout() {
  const active = document.body.dataset.page || '';

  const links = [
    ['index.html', 'Home', 'home'],
    ['camp.html', 'Camp', 'camp'],
    ['ministries.html', 'Ministries', 'ministries'],
    ['resources.html', 'Resources & Calendar', 'resources'],
    ['about.html', 'About & Contact', 'about']
  ];

  const headerSlot = document.getElementById('site-header-slot');
  if (headerSlot) {
    const navHtml = links
      .map(([href, text, key]) => {
        const cls = key === active ? 'nav-link active' : 'nav-link';
        return `<a href="${href}" class="${cls}">${text}</a>`;
      })
      .join('');

    const drawerLinks = [
      ['index.html', 'Home', 'home'],
      ['churches.html', 'Find a Church', 'churches'],
      ['camp.html', 'ARVBA Church Camp', 'camp'],
      ['ministries.html', 'Ministries & Training', 'ministries'],
      ['resources.html', 'Resources & Calendar', 'resources'],
      ['about.html', 'About & Contact', 'about']
    ]
      .map(([href, text, key]) => {
        const cls = key === active ? 'mobile-nav-link active' : 'mobile-nav-link';
        return `<a href="${href}" class="${cls}">${text}</a>`;
      })
      .join('');

    headerSlot.innerHTML = [
      '<header class="site-header"><div class="container header-inner">',
      '<a href="index.html" class="brand-link" aria-label="The ARVBA — Arkansas River Valley Baptist Association">',
      '<img src="assets/images/arvba-logo-original.png" alt="The ARVBA — Arkansas River Valley Baptist Association" class="brand-logo-img" height="56"></a>',
      `<nav class="nav-desktop" aria-label="Primary">${navHtml}</nav>`,
      '<div class="nav-actions">',
      '<a href="churches.html" class="btn btn-primary btn-sm btn-desktop-cta">Find a Church</a>',
      '<button type="button" class="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-drawer" aria-label="Menu">☰</button>',
      '</div></div></header>',
      `<div id="mobile-drawer" class="mobile-drawer" data-mobile-drawer><nav class="mobile-nav-list">${drawerLinks}</nav>`,
      '<a href="about.html#contact" class="btn btn-primary" style="width:100%">Contact Office</a></div>'
    ].join('');
  }

  const footerSlot = document.getElementById('site-footer-slot');
  if (footerSlot) {
    footerSlot.innerHTML = [
      '<footer class="site-footer"><div class="container"><div class="footer-grid">',
      '<div class="footer-brand">',
      '<a href="index.html" class="brand-link footer-logo-badge" aria-label="The ARVBA Home">',
      '<img src="assets/images/arvba-logo-original.png" alt="The ARVBA — Arkansas River Valley Baptist Association" class="brand-logo-img" height="52"></a>',
      '<p class="footer-desc">Cooperative fellowship of 36 congregations and 2 mission churches across five River Valley counties.</p>',
      '<a href="https://www.facebook.com/ARVBA" target="_blank" rel="noopener noreferrer" class="social-link">Facebook Page</a>',
      '</div>',
      '<div><div class="footer-heading">Pages</div><ul class="footer-links">',
      '<li><a href="churches.html">Find a Church</a></li>',
      '<li><a href="camp.html">Church Camp</a></li>',
      '<li><a href="ministries.html">Ministries</a></li>',
      '<li><a href="resources.html">Resources &amp; Calendar</a></li>',
      '<li><a href="about.html">About &amp; Contact</a></li>',
      '</ul></div>',
      '<div><div class="footer-heading">Partners</div><ul class="footer-links">',
      '<li><a href="https://www.absc.org/" target="_blank" rel="noopener noreferrer">ABSC</a></li>',
      '<li><a href="https://www.sbc.net/" target="_blank" rel="noopener noreferrer">Southern Baptist Convention</a></li>',
      '<li><a href="https://www.imb.org/" target="_blank" rel="noopener noreferrer">IMB</a></li>',
      '<li><a href="https://www.namb.net/" target="_blank" rel="noopener noreferrer">NAMB</a></li>',
      '</ul></div>',
      '<div><div class="footer-heading">Office</div>',
      '<div class="footer-contact-item"><span>801 Williamson Way, Russellville, AR 72801</span></div>',
      '<div class="footer-contact-item"><a href="tel:4792801739" style="color:inherit">479-280-1739</a></div>',
      '<div class="footer-contact-item"><a href="mailto:arvba@suddenlink.net" style="color:inherit">arvba@suddenlink.net</a></div>',
      '<div class="footer-contact-item"><span>Mon–Thu 8:30–4:30 · Fri 8:30–12:00</span></div>',
      '</div></div>',
      '<div class="footer-bottom"><span>© 2026 The Arkansas River Valley Baptist Association</span><span>Churches Doing More Together</span></div>',
      '</div></footer>'
    ].join('');
  }
})();
