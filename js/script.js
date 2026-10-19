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
    mobileDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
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
    const screenPos = window.innerHeight / 1.3;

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
  animateStats(); // check on load

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert(`Thank you, ${name}! Your inquiry has been sent. Our organic gardening specialist will reach out shortly.`);
      contactForm.reset();
    });
  }
});

// Tip Modal Data
const tipData = {
  soil: {
    title: 'Soil Preparation & Aeration Guide',
    content: `
      <h3 style="font-family: 'Playfair Display', serif; color: #1E4334; margin-bottom: 1rem; font-size: 1.5rem;">Building Superior Organic Soil</h3>
      <p style="margin-bottom: 1rem; color: #556B62;">Healthy soil is the foundation of any thriving organic garden. Here is the step-by-step ratio recommended by GnB agronomists:</p>
      <ul style="margin-bottom: 1.5rem; padding-left: 1.25rem; color: #334155; line-height: 1.7;">
        <li><strong>40% GnB Organic Potting Soil Base</strong></li>
        <li><strong>30% Enriched Vermicompost / Earthworm Castings</strong></li>
        <li><strong>20% Coco Peat for aeration & moisture preservation</strong></li>
        <li><strong>10% Bio-Fertiliser & Neem Cake Powder</strong></li>
      </ul>
      <p style="margin-bottom: 1.5rem; color: #556B62;">Ensure containers have proper drainage holes and top up with GnB Growth Booster every 15 days.</p>
      <a href="https://www.amazon.in/stores/GnBGrowBloom/page/3918E25A-149A-4313-91D2-152F856A124C" target="_blank" class="btn btn-amazon w-100" style="display: flex; justify-content: center; text-align: center;"><i class="fa-solid fa-cart-shopping"></i> Get Potting Mix on Amazon</a>
    `
  },
  seaweed: {
    title: 'Liquid Seaweed Foliar Spray Guide',
    content: `
      <h3 style="font-family: 'Playfair Display', serif; color: #1E4334; margin-bottom: 1rem; font-size: 1.5rem;">Maximizing Yield with Seaweed Extract</h3>
      <p style="margin-bottom: 1rem; color: #556B62;">GnB Cold-Processed Seaweed Extract contains natural cytokinins, auxins, and over 60 trace minerals essential for rapid cell division.</p>
      <ul style="margin-bottom: 1.5rem; padding-left: 1.25rem; color: #334155; line-height: 1.7;">
        <li><strong>Dilution Ratio:</strong> Mix 3ml - 5ml of seaweed liquid per 1 Litre of clean water.</li>
        <li><strong>Application Timing:</strong> Spray during early morning (6 AM - 8 AM) or late evening to prevent solar evaporation.</li>
        <li><strong>Frequency:</strong> Apply once every 10–14 days during active growth and flowering stages.</li>
      </ul>
      <a href="https://www.amazon.in/stores/GnBGrowBloom/page/3918E25A-149A-4313-91D2-152F856A124C" target="_blank" class="btn btn-amazon w-100" style="display: flex; justify-content: center; text-align: center;"><i class="fa-solid fa-cart-shopping"></i> Shop Seaweed Extract on Amazon</a>
    `
  },
  pest: {
    title: 'Natural Organic Pest Control',
    content: `
      <h3 style="font-family: 'Playfair Display', serif; color: #1E4334; margin-bottom: 1rem; font-size: 1.5rem;">Protecting Plants Without Synthetic Pesticides</h3>
      <p style="margin-bottom: 1rem; color: #556B62;">Protect your home-grown vegetables, herbs, and flowers safely without harming bees, pets, or family members.</p>
      <ul style="margin-bottom: 1.5rem; padding-left: 1.25rem; color: #334155; line-height: 1.7;">
        <li><strong>Neem Oil Spray:</strong> Emulsify 5ml organic neem oil with a drop of mild liquid soap in 1L water.</li>
        <li><strong>Companion Planting:</strong> Grow marigolds near tomatoes to deter harmful root nematodes and aphids.</li>
        <li><strong>Good Insects:</strong> Encourage ladybugs and lacewings which naturally feed on whiteflies and spider mites.</li>
      </ul>
      <a href="https://www.amazon.in/stores/GnBGrowBloom/page/3918E25A-149A-4313-91D2-152F856A124C" target="_blank" class="btn btn-amazon w-100" style="display: flex; justify-content: center; text-align: center;"><i class="fa-solid fa-cart-shopping"></i> Shop Organic Care on Amazon</a>
    `
  }
};

function openTipModal(type) {
  const modal = document.getElementById('tipModal');
  const modalBody = document.getElementById('modalBody');
  if (modal && modalBody && tipData[type]) {
    modalBody.innerHTML = tipData[type].content;
    modal.classList.add('active');
  }
}

function closeTipModal() {
  const modal = document.getElementById('tipModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// Close modal on clicking outside content
document.addEventListener('click', (e) => {
  const modal = document.getElementById('tipModal');
  if (e.target === modal) {
    closeTipModal();
  }
});
