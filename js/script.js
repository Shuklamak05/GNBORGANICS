// GnB Organics - Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Drawer Elements
  const mobileToggle = document.getElementById('mobileToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  // Toggle Mobile Menu
  const openDrawer = () => {
    if (!mobileDrawer || !drawerOverlay) return;
    mobileDrawer.classList.add('active');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileDrawer.removeAttribute('inert');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !drawerOverlay) return;
    const wasOpen = mobileDrawer.classList.contains('active');
    mobileDrawer.classList.remove('active');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawer.setAttribute('inert', '');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (wasOpen && mobileToggle) mobileToggle.focus();
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Active Nav Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Stats Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const animateStats = () => {
    const aboutSection = document.querySelector('.about-section');
    if (!aboutSection) return;

    const sectionPos = aboutSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.25;

    if (sectionPos < screenPos && !animated) {
      animated = true;
      statNumbers.forEach(stat => {
        const countTo = parseInt(stat.getAttribute('data-count'), 10);
        if (isNaN(countTo) || countTo === 0) return;

        let currentCount = 0;
        const increment = Math.ceil(countTo / 40);
        const timer = setInterval(() => {
          currentCount += increment;
          if (currentCount >= countTo) {
            currentCount = countTo;
            clearInterval(timer);
          }
          if (countTo === 10000) {
            stat.innerText = currentCount.toLocaleString() + '+';
          } else if (countTo === 100) {
            stat.innerText = currentCount + '%';
          } else if (countTo === 50) {
            stat.innerText = currentCount + '+';
          } else {
            stat.innerText = currentCount;
          }
        }, 30);
      });
    }
  };

  window.addEventListener('scroll', animateStats);
  animateStats();

  // Escape key closes open modal or mobile drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTipModal();
      closeDrawer();
    }
  });
});

// Tip Modal Data
const tipData = {
  aeration: {
    title: 'Aeration Tips & Tool Guide',
    content: `
      <span class="modal-eyebrow">Field Note 01 &middot; Every 7&ndash;14 Days</span>
      <h3 class="modal-heading">Why Soil Aeration Is Vital for Plant Health</h3>
      <p class="modal-lead">Just like leaves need air above ground, <strong>plant roots need oxygen below ground</strong> to breathe, absorb water, and take up nutrients. Compacted soil blocks airflow, starves roots of oxygen, slows beneficial soil microbes, and leads to waterlogging and root rot.</p>

      <h4 class="modal-subheading">How Often to Aerate with Gardening Tools</h4>
      <ul class="modal-list">
        <li><strong>Potted &amp; Balcony Plants:</strong> Gently loosen the top 1&ndash;2 inches of soil <strong>once every 7&ndash;10 days</strong> using a hand cultivator or fork.</li>
        <li><strong>Garden &amp; Raised Beds:</strong> Aerate <strong>every 2 weeks (14 days)</strong>, and after heavy rain or watering once the surface feels slightly dry (never aerate soggy, muddy soil).</li>
        <li><strong>Heavy Clay or Compacted Soil:</strong> Aerate deeply <strong>every 2&ndash;3 weeks</strong> during active growth and mix in organic compost or coco peat for lasting porosity.</li>
      </ul>

      <h4 class="modal-subheading">Best Practices &amp; Signs Soil Needs Air</h4>
      <ul class="modal-list">
        <li><strong>Warning signs:</strong> Water pooling on the surface, hard soil crusting, soil shrinking from pot edges, or yellowing leaves despite regular watering.</li>
        <li><strong>Protect roots:</strong> Work 2&ndash;3 inches away from the main stem with rust-resistant hand tools so you boost oxygen flow without disturbing anchor roots.</li>
      </ul>

      <div class="modal-product-box">
        <div>
          <strong>Recommended Tool:</strong> GnB Ergonomic Gardening Tools Set
          <div class="modal-product-sub">Stainless steel &amp; wooden hand tools built for effortless weekly soil aeration.</div>
        </div>
        <a href="https://amzn.in/d/020gAHyi" target="_blank" rel="noopener" class="modal-product-link">View Tools <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      </div>

      <a href="https://amzn.in/d/020gAHyi" target="_blank" rel="noopener" class="btn btn-primary w-100">
        Shop GnB Gardening Tools on Amazon <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `
  },
  seaweed: {
    title: 'Liquid Seaweed Foliar Spray Guide',
    content: `
      <span class="modal-eyebrow">Field Note 02 &middot; Foliar Nutrition</span>
      <h3 class="modal-heading">Maximizing Yield with Seaweed Extract</h3>
      <p class="modal-lead">GnB Cold-Processed Seaweed Extract contains natural cytokinins, auxins, and over 60 trace minerals essential for rapid cell division and vibrant foliage.</p>

      <h4 class="modal-subheading">Dosage &amp; Seasonal Schedule</h4>
      <ul class="modal-list">
        <li><strong>Dilution Ratio:</strong> Mix <strong>10 ml</strong> of seaweed liquid in <strong>1 Litre</strong> of clean water.</li>
        <li><strong>Application Timing:</strong> Spray during early morning (6 AM &ndash; 8 AM) or late evening to prevent solar evaporation.</li>
        <li><strong>Frequency:</strong> Apply every <strong>7&ndash;10 days</strong> for regular growth &mdash; every <strong>7 days in summer</strong>, and every <strong>15 days in extreme winter</strong>.</li>
      </ul>

      <a href="https://amzn.in/d/01C9aNj6" target="_blank" rel="noopener" class="btn btn-primary w-100">
        Shop Seaweed Extract on Amazon <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `
  },
  pest: {
    title: 'Natural Organic Pest Control',
    content: `
      <span class="modal-eyebrow">Field Note 03 &middot; Natural Defense</span>
      <h3 class="modal-heading">Protecting Plants Without Synthetic Pesticides</h3>
      <p class="modal-lead">Protect your home-grown vegetables, herbs, and flowers safely without harming bees, pets, or family members.</p>

      <h4 class="modal-subheading">Organic Protection Routine</h4>
      <ul class="modal-list">
        <li><strong>Seaweed Extract Liquid Spray:</strong> Mix <strong>10 ml</strong> of GnB Seaweed Extract liquid in <strong>1 Litre</strong> of water and spray onto foliage &mdash; when sprayed regularly, it boosts natural plant defense and acts as effective natural pest management.</li>
        <li><strong>Companion Planting:</strong> Grow marigolds near tomatoes to deter harmful root nematodes and aphids.</li>
        <li><strong>Beneficial Insects:</strong> Encourage ladybugs and lacewings which naturally feed on whiteflies and spider mites.</li>
      </ul>

      <a href="https://amzn.in/d/01C9aNj6" target="_blank" rel="noopener" class="btn btn-primary w-100">
        Shop Seaweed Extract Liquid on Amazon <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `
  }
};

let lastTipTrigger = null;

function openTipModal(type) {
  const modal = document.getElementById('tipModal');
  const modalBody = document.getElementById('modalBody');
  if (modal && modalBody && tipData[type]) {
    lastTipTrigger = document.activeElement;
    modalBody.innerHTML = tipData[type].content;
    const heading = modalBody.querySelector('.modal-heading');
    if (heading) {
      heading.id = 'modalTitle';
      modal.setAttribute('aria-labelledby', 'modalTitle');
    }
    modal.inert = false;
    modal.removeAttribute('inert');
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      requestAnimationFrame(() => closeBtn.focus());
    }
  }
}

function closeTipModal() {
  const modal = document.getElementById('tipModal');
  if (modal && modal.classList.contains('active')) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    modal.setAttribute('inert', '');
    document.body.style.overflow = '';
    if (lastTipTrigger && typeof lastTipTrigger.focus === 'function') {
      lastTipTrigger.focus();
      lastTipTrigger = null;
    }
  }
}

// Support direct agentic/deep-link opening via ?guide=aeration|seaweed|pest
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const guide = params.get('guide');
  if (guide && tipData[guide]) {
    openTipModal(guide);
  }
});

// Close modal on clicking backdrop
document.addEventListener('click', (e) => {
  const modal = document.getElementById('tipModal');
  if (e.target === modal) {
    closeTipModal();
  }
});
