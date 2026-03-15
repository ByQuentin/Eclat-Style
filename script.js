// ══════════════════════════════════════════════════════════════
// ÉCLAT & STYLE - INTERACTIONS & ANIMATIONS
// ══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {

  // ────────────────────────────────────────────────────────────
  // HEADER SCROLL EFFECT
  // ────────────────────────────────────────────────────────────
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });

  // ────────────────────────────────────────────────────────────
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ────────────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ────────────────────────────────────────────────────────────
  // SCROLL REVEAL ANIMATION
  // ────────────────────────────────────────────────────────────
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all animated elements
  const animatedElements = document.querySelectorAll(`
    .welcome-image,
    .welcome-text,
    .service-card,
    .gallery-item,
    .info-card,
    .contact-item,
    .presta-category
  `);

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
  });

  // ────────────────────────────────────────────────────────────
  // FORMULAIRE CONTACT - Validation et feedback
  // ────────────────────────────────────────────────────────────
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      // Optionnel: ajouter une validation custom ici
      const requiredFields = this.querySelectorAll('[required]');
      let isValid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#E8522A';
        } else {
          field.style.borderColor = '';
        }
      });
      
      if (!isValid) {
        e.preventDefault();
        alert('Veuillez remplir tous les champs obligatoires');
        return false;
      }
      
      // Si validation OK, le formulaire s'envoie normalement vers Formspree
      // Optionnel: afficher un message de chargement
      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.innerHTML = 'Envoi en cours...';
      submitBtn.disabled = true;
    });
  }

  // ────────────────────────────────────────────────────────────
  // GALLERY LIGHTBOX (optionnel)
  // ────────────────────────────────────────────────────────────
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      const img = this.querySelector('img');
      if (img) {
        // Simple: ouvrir l'image dans un nouvel onglet
        window.open(img.src, '_blank');
        
        // Alternative: créer un lightbox custom
        // createLightbox(img.src);
      }
    });
  });

  // ────────────────────────────────────────────────────────────
  // FONCTION LIGHTBOX CUSTOM (optionnelle)
  // ────────────────────────────────────────────────────────────
  function createLightbox(imageSrc) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <span class="lightbox-close">&times;</span>
        <img src="${imageSrc}" alt="">
      </div>
    `;
    
    lightbox.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.9);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    `;
    
    const content = lightbox.querySelector('.lightbox-content');
    content.style.cssText = 'position: relative; max-width: 90%; max-height: 90%;';
    
    const img = lightbox.querySelector('img');
    img.style.cssText = 'max-width: 100%; max-height: 90vh; display: block;';
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
      position: absolute;
      top: -40px;
      right: 0;
      color: white;
      font-size: 40px;
      cursor: pointer;
    `;
    
    lightbox.addEventListener('click', () => lightbox.remove());
    document.body.appendChild(lightbox);
  }

  // ────────────────────────────────────────────────────────────
  // ANIMATIONS ON PAGE LOAD
  // ────────────────────────────────────────────────────────────
  // Ajouter une classe "loaded" au body après le chargement complet
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });

});
