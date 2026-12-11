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
  aeration: {
    title: 'Aeration Tips & Tool Guide',
    content: `
      <h3 style="font-family: 'Playfair Display', serif; color: #1E4334; margin-bottom: 0.75rem; font-size: 1.5rem;">Why Soil Aeration Is Vital for Plant Health</h3>
      <p style="margin-bottom: 1rem; color: #556B62; line-height: 1.65;">Just like leaves need air above ground, <strong>plant roots need oxygen below ground</strong> to breathe, absorb water, and take up nutrients. Compacted soil blocks airflow, starves roots of oxygen, slows beneficial soil microbes, and leads to waterlogging and root rot.</p>

      <h4 style="color: #1E4334; font-size: 1rem; margin-bottom: 0.5rem;">How Often Should You Aerate with Gardening Tools?</h4>
      <ul style="margin-bottom: 1rem; padding-left: 1.25rem; color: #334155; line-height: 1.7;">
        <li><strong>Potted & Balcony Plants:</strong> Gently loosen the top 1–2 inches of soil <strong>once every 7–10 days</strong> using a hand cultivator or fork.</li>
        <li><strong>Garden & Raised Beds:</strong> Aerate <strong>every 2 weeks (14 days)</strong>, and after heavy rain or watering once the surface feels slightly dry (never aerate soggy, muddy soil).</li>
        <li><strong>Heavy Clay or Compacted Soil:</strong> Aerate deeply <strong>every 2–3 weeks</strong> during active growth and mix in organic compost or coco peat for lasting porosity.</li>
      </ul>

      <h4 style="color: #1E4334; font-size: 1rem; margin-bottom: 0.5rem;">Best Practices & Signs Your Soil Needs Air</h4>
      <ul style="margin-bottom: 1.25rem; padding-left: 1.25rem; color: #334155; line-height: 1.7;">
        <li><strong>Watch for warning signs:</strong> Water pooling on the surface, hard soil crusting, soil shrinking from pot edges, or yellowing leaves despite regular watering.</li>
        <li><strong>Protect roots:</strong> Work 2–3 inches away from the main stem with rust-resistant hand tools so you boost oxygen flow without damaging anchor roots.</li>
      </ul>

      <div class="modal-product-box">
        <div>
          <strong>Recommended Tool:</strong> GnB Ergonomic Gardening Tools Set
          <div style="font-size: 0.85rem; color: #556B62;">Stainless steel & wooden hand tools built for effortless weekly soil aeration.</div>
        </div>
        <a href="https://amzn.in/d/020gAHyi" target="_blank" rel="noopener" class="modal-product-link">View Tools <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      </div>

      <a href="https://amzn.in/d/020gAHyi" target="_blank" rel="noopener" class="btn btn-amazon w-100" style="display: flex; justify-content: center; text-align: center;"><i class="fa-solid fa-cart-shopping"></i> Shop GnB Gardening Tools on Amazon</a>
    `
  },
  seaweed: {
    title: 'Liquid Seaweed Foliar Spray Guide',
    content: `
      <h3 style="font-family: 'Playfair Display', serif; color: #1E4334; margin-bottom: 1rem; font-size: 1.5rem;">Maximizing Yield with Seaweed Extract</h3>
      <p style="margin-bottom: 1rem; color: #556B62;">GnB Cold-Processed Seaweed Extract contains natural cytokinins, auxins, and over 60 trace minerals essential for rapid cell division.</p>
      <ul style="margin-bottom: 1.5rem; padding-left: 1.25rem; color: #334155; line-height: 1.7;">
        <li><strong>Dilution Ratio:</strong> Mix <strong>10 ml</strong> of seaweed liquid in <strong>1 Litre</strong> of clean water.</li>
        <li><strong>Application Timing:</strong> Spray during early morning (6 AM - 8 AM) or late evening to prevent solar evaporation.</li>
        <li><strong>Frequency:</strong> Apply every <strong>7–10 days</strong> for regular growth — every <strong>7 days in summer</strong>, and every <strong>15 days in extreme winter</strong>.</li>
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
        <li><strong>Seaweed Extract Liquid Spray:</strong> Mix <strong>10 ml</strong> of GnB Seaweed Extract liquid in <strong>1 Litre</strong> of water and spray onto foliage — when sprayed regularly, it boosts natural plant defense and acts as effective natural pest management.</li>
        <li><strong>Companion Planting:</strong> Grow marigolds near tomatoes to deter harmful root nematodes and aphids.</li>
        <li><strong>Good Insects:</strong> Encourage ladybugs and lacewings which naturally feed on whiteflies and spider mites.</li>
      </ul>
      <a href="https://amzn.in/d/01C9aNj6" target="_blank" rel="noopener" class="btn btn-amazon w-100" style="display: flex; justify-content: center; text-align: center;"><i class="fa-solid fa-cart-shopping"></i> Shop Seaweed Extract Liquid on Amazon</a>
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
