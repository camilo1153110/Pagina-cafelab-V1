/* ==========================================================================
   CAFELAB COLOMBIA - MAIN APPLICATION LOGIC & CAROUSELS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroBgCarousel();
  initFloatingHeaderCarousel();
  initExperienceCarousel();
  initProjectTabs();
  initStatsCounters();
});

/* --- NAVBAR & MOBILE DRAWER LOGIC --- */
function initNavbar() {
  const hamburgerBtn = document.getElementById('hamburgerToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburgerBtn && mobileDrawer) {
    function toggleDrawer() {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      hamburgerBtn.classList.toggle('is-active');
      if (drawerBackdrop) {
        drawerBackdrop.classList.toggle('is-visible', isOpen);
      }
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    function closeDrawer() {
      mobileDrawer.classList.remove('is-open');
      hamburgerBtn.classList.remove('is-active');
      if (drawerBackdrop) {
        drawerBackdrop.classList.remove('is-visible');
      }
      document.body.style.overflow = '';
    }

    hamburgerBtn.addEventListener('click', toggleDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }
}

/* --- HERO BACKGROUND SLIDESHOW --- */
function initHeroBgCarousel() {
  const bgSlides = document.querySelectorAll('.hero-bg-slide');
  if (bgSlides.length === 0) return;

  let currentBg = 0;
  setInterval(() => {
    bgSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentBg);
    });
    currentBg = (currentBg + 1) % bgSlides.length;
  }, 6000);
}

/* --- FLOATING HEADER CAROUSEL OVERLAY WITH AUTOMATIC SLIDE ANIMATION --- */
function initFloatingHeaderCarousel() {
  const pills = document.querySelectorAll('.hero-header-pill');
  const cards = document.querySelectorAll('.floating-header-card');

  if (cards.length === 0) return;

  let currentCategoryIndex = 0;
  let categoryAutoplayTimer = null;
  let innerImageTimers = {};

  function activateInnerImageCarousel(cardElement) {
    Object.values(innerImageTimers).forEach(t => clearInterval(t));
    innerImageTimers = {};

    const innerSlides = cardElement.querySelectorAll('.inner-img-slide');
    if (innerSlides.length <= 1) return;

    let currentInner = 0;
    const cardId = cardElement.getAttribute('data-header-id');

    innerImageTimers[cardId] = setInterval(() => {
      currentInner = (currentInner + 1) % innerSlides.length;
      innerSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentInner);
      });
    }, 2800);
  }

  function showCategoryCard(index) {
    cards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });
    pills.forEach((pill, i) => {
      pill.classList.toggle('active', i === index);
    });

    if (pills[index]) {
      pills[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    currentCategoryIndex = index;

    if (cards[index]) {
      activateInnerImageCarousel(cards[index]);
    }
  }

  function nextCategory() {
    let nextIdx = (currentCategoryIndex + 1) % cards.length;
    showCategoryCard(nextIdx);
  }

  function startCategoryAutoplay() {
    stopCategoryAutoplay();
    categoryAutoplayTimer = setInterval(nextCategory, 6500);
  }

  function stopCategoryAutoplay() {
    if (categoryAutoplayTimer) clearInterval(categoryAutoplayTimer);
  }

  pills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      showCategoryCard(idx);
      startCategoryAutoplay();
    });
  });

  // Sync main header navigation menu links
  const topNavLinks = document.querySelectorAll('.nav-menu .nav-link, .mobile-nav-link');
  topNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      const headerName = link.getAttribute('data-header');
      if (headerName) {
        pills.forEach((pill, idx) => {
          if (pill.getAttribute('data-header') === headerName) {
            showCategoryCard(idx);
            startCategoryAutoplay();
          }
        });
      }
    });
  });

  const cardContainer = document.querySelector('.floating-hero-container');
  if (cardContainer) {
    cardContainer.addEventListener('mouseenter', stopCategoryAutoplay);
    cardContainer.addEventListener('mouseleave', startCategoryAutoplay);
  }

  showCategoryCard(0);
  startCategoryAutoplay();
}

/* --- EXPERIENCE CAROUSEL LOGIC (LOWER YELLOW AREA) --- */
function initExperienceCarousel() {
  const expSlides = document.querySelectorAll('.exp-slide');
  const expDots = document.querySelectorAll('.exp-dot');
  const prevBtn = document.getElementById('expPrev');
  const nextBtn = document.getElementById('expNext');

  if (expSlides.length === 0) return;

  let currentExp = 0;
  let expTimer = null;

  function showExpSlide(index) {
    expSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    expDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentExp = index;
  }

  function nextExp() {
    let nextIdx = (currentExp + 1) % expSlides.length;
    showExpSlide(nextIdx);
  }

  function prevExp() {
    let prevIdx = (currentExp - 1 + expSlides.length) % expSlides.length;
    showExpSlide(prevIdx);
  }

  function startExpAutoplay() {
    if (expTimer) clearInterval(expTimer);
    expTimer = setInterval(nextExp, 6000);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextExp();
      startExpAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevExp();
      startExpAutoplay();
    });
  }

  expDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showExpSlide(idx);
      startExpAutoplay();
    });
  });

  startExpAutoplay();
}

/* --- PROJECT TABS LOGIC --- */
function initProjectTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(targetTab);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

/* --- ANIMATED COUNTERS --- */
function initStatsCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let animated = false;

  function checkScroll() {
    const statsSection = document.querySelector('.stats-banner');
    if (!statsSection || animated) return;

    const position = statsSection.getBoundingClientRect();
    if (position.top < window.innerHeight && position.bottom >= 0) {
      animated = true;
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.innerText = target + (counter.getAttribute('data-suffix') || '');
            clearInterval(timer);
          } else {
            counter.innerText = Math.ceil(current) + (counter.getAttribute('data-suffix') || '');
          }
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', checkScroll);
  checkScroll();
}
