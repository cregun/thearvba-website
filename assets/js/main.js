/* ==========================================================================
   The ARVBA — Shared Client-Side Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky header shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile navigation drawer
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  if (menuToggle && mobileDrawer) {
    const setOpen = (isOpen) => {
      mobileDrawer.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => {
      const currentlyOpen = mobileDrawer.classList.contains('open');
      setOpen(!currentlyOpen);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setOpen(false);
        menuToggle.focus();
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  // 3. Subtle scroll reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Church Directory County Filter & Search (churches.html)
  const filterButtons = document.querySelectorAll('[data-county-filter]');
  const churchCards = document.querySelectorAll('[data-county]');
  const searchInput = document.querySelector('[data-church-search]');
  const countDisplay = document.querySelector('[data-church-count]');
  const emptyState = document.querySelector('[data-church-empty]');

  if (filterButtons.length > 0 && churchCards.length > 0) {
    let activeCounty = 'all';
    let query = '';

    const applyFilters = () => {
      let visibleCount = 0;
      churchCards.forEach((card) => {
        const cardCounty = card.getAttribute('data-county') || '';
        const text = card.textContent.toLowerCase();
        const matchesCounty = activeCounty === 'all' || cardCounty === activeCounty;
        const matchesQuery = !query || text.includes(query);
        const show = matchesCounty && matchesQuery;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });

      if (countDisplay) {
        countDisplay.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'listing' : 'listings'}`;
      }
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCounty = btn.getAttribute('data-county-filter') || 'all';
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        applyFilters();
      });
    }
  }

  // 5. Contact Form Friendly Submission Handler (about.html)
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const feedback = contactForm.querySelector('[data-form-feedback]');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (feedback) {
        feedback.classList.add('visible');
      }
      contactForm.reset();
    });
  }

  // 6. Interactive Hero Event Spotlight Switcher (Official ARVBA Graphics)
  const spotlightStage = document.querySelector('[data-spotlight-stage]');
  const spotlightTiles = document.querySelectorAll('[data-spotlight-tile]');
  if (spotlightStage && spotlightTiles.length > 0) {
    const items = {
      econ: {
        img: 'assets/images/promos/banner-econ.jpg',
        alt: 'ECON Evangelism Conference 2027',
        fit: 'cover',
        meta: 'Arkansas Baptist State Convention · 2027',
        desc: 'Statewide evangelism conference for pastors, leaders, and congregations.',
        cta: 'Details →',
        href: 'https://www.absc.org/mp/econ',
        external: true
      },
      newsletter: {
        img: 'assets/images/promos/banner-newsletter.jpg',
        alt: 'The Good Newsletter — ARVBA',
        fit: 'contain',
        meta: 'November 2026 Issue · PDF',
        desc: 'Associational updates, ministry highlights, and upcoming dates.',
        cta: 'Read PDF →',
        href: 'https://thearvba.com/index_htm_files/November2026.pdf',
        external: true
      },
      senior: {
        img: 'assets/images/promos/banner-senior.jpg',
        alt: 'ARVBA Senior Adult Ministry',
        fit: 'contain',
        meta: 'Fellowship & Gatherings',
        desc: 'Seasonal rallies, worship, and fellowship across all five counties.',
        cta: 'View Event →',
        href: 'https://tockify.com/arvba/detail/138/1796758200000',
        external: true
      },
      teach: {
        img: 'assets/images/promos/banner-teach.jpg',
        alt: 'Teach 28:20! Associational Equipping Ministries',
        fit: 'contain',
        meta: 'March 20–21, 2027 · 6-Association Event',
        desc: 'Sunday School & small group training with Ken Braddy & Dr. Mark Dance.',
        cta: 'Learn More →',
        href: 'ministries.html#teach2820',
        external: false
      }
    };

    const mediaLink = spotlightStage.querySelector('[data-sp-media-link]');
    const imgEl = spotlightStage.querySelector('[data-sp-img]');
    const metaEl = spotlightStage.querySelector('[data-sp-meta]');
    const descEl = spotlightStage.querySelector('[data-sp-desc]');
    const linkEl = spotlightStage.querySelector('[data-sp-link]');

    const applyLinkAttrs = (el, data) => {
      if (!el) return;
      el.href = data.href;
      if (data.external) {
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    };

    const renderSpotlight = (key) => {
      const data = items[key];
      if (!data) return;
      if (mediaLink) {
        mediaLink.setAttribute('data-fit', data.fit);
        applyLinkAttrs(mediaLink, data);
      }
      if (imgEl) {
        imgEl.src = data.img;
        imgEl.alt = data.alt;
      }
      if (metaEl) metaEl.textContent = data.meta;
      if (descEl) descEl.textContent = data.desc;
      if (linkEl) {
        linkEl.textContent = data.cta;
        applyLinkAttrs(linkEl, data);
      }
      spotlightTiles.forEach((t) => {
        const isActive = t.getAttribute('data-spotlight-tile') === key;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
    };

    spotlightTiles.forEach((tile) => {
      const selectTile = () => {
        renderSpotlight(tile.getAttribute('data-spotlight-tile'));
      };
      tile.addEventListener('mouseenter', selectTile);
      tile.addEventListener('focus', selectTile);
      tile.addEventListener('click', selectTile);
    });
  }
});
