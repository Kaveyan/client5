/* ==========================================================================
   GOOD VIBES - YOGA WITH DHIVYA
   Interactive JavaScript Architecture
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initHeaderScroll();
  initSplitText();
  initReviewsTicker();
  initTiltCards();
  initMagneticButtons();
  initStatCounters();
  initLazyBlurUp();
  initScrollReveals();
  initGalleryFilter();
  initBookingModal();
});

/* 1. HEADER SCROLLED STATE */
function initHeaderScroll() {
  const header = document.querySelector('.header-nav');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* 2. SPLIT SPECIAL CHARACTERS EFFECT (.split-text) */
function initSplitText() {
  const splitElements = document.querySelectorAll('.split-text');
  const specialCharRegex = /[.,!?*+%/★-]/;

  splitElements.forEach((el) => {
    const text = el.textContent.trim();
    el.innerHTML = '';
    
    // Split into individual characters
    let charIndex = 0;
    const words = text.split(' ');

    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';
      wordSpan.style.whiteSpace = 'nowrap';

      for (let i = 0; i < word.length; i++) {
        const char = word[i];
        const charSpan = document.createElement('span');
        charSpan.classList.add('char');
        charSpan.textContent = char;

        // Check if special character
        if (specialCharRegex.test(char)) {
          charSpan.classList.add('special-char');
        }

        // Staggered entry delay (28ms per character)
        charSpan.style.transitionDelay = `${charIndex * 28}ms`;
        wordSpan.appendChild(charSpan);
        charIndex++;
      }

      el.appendChild(wordSpan);

      // Add space between words
      if (wIdx < words.length - 1) {
        const space = document.createTextNode(' ');
        el.appendChild(space);
      }
    });

    // Animate on scroll or immediate
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.classList.add('animated');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(el);
  });
}

/* 3. SLOW-MOTION ROTATING REVIEWS TICKER */
function initReviewsTicker() {
  const tickerTrack = document.querySelector('.reviews-ticker-track');
  if (!tickerTrack) return;

  // Seamless dynamic cloning of review cards
  const originalCards = Array.from(tickerTrack.children);
  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    tickerTrack.appendChild(clone);
  });

  // Pause on hover or touch
  tickerTrack.addEventListener('mouseenter', () => {
    tickerTrack.style.animationPlayState = 'paused';
  });

  tickerTrack.addEventListener('mouseleave', () => {
    tickerTrack.style.animationPlayState = 'running';
  });

  tickerTrack.addEventListener('touchstart', () => {
    tickerTrack.style.animationPlayState = 'paused';
  }, { passive: true });

  tickerTrack.addEventListener('touchend', () => {
    tickerTrack.style.animationPlayState = 'running';
  }, { passive: true });
}

/* 4. 3D CARD DEPTH TILT (.tilt-card) */
function initTiltCards() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (max tilt ~12deg)
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.15s ease-out';
    });
  });
}

/* 5. MAGNETIC CTA HOVER BUTTONS (.magnetic-btn) */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  magneticBtns.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Subtle pull effect
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* 6. ANIMATED STAT COUNTERS (.counter) */
function initStatCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetValue = parseFloat(target.getAttribute('data-target'));
        const decimals = parseInt(target.getAttribute('data-decimals') || '0', 10);
        const suffix = target.getAttribute('data-suffix') || '';
        
        let startTimestamp = null;
        const duration = 2000; // 2 seconds

        const step = (timestamp) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min((timestamp - startTimestamp) / duration, 1);
          
          // Ease-out quadratic function
          const easeProgress = 1 - (1 - progress) * (1 - progress);
          const currentValue = easeProgress * targetValue;

          target.textContent = currentValue.toFixed(decimals) + suffix;

          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            target.textContent = targetValue.toFixed(decimals) + suffix;
          }
        };

        window.requestAnimationFrame(step);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach((c) => observer.observe(c));
}

/* 7. LAZY LOADING PROGRESSIVE BLUR-UP (.lazy-img-fade) */
function initLazyBlurUp() {
  const lazyImages = document.querySelectorAll('.lazy-img-fade');

  lazyImages.forEach((img) => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
    }
  });
}

/* 8. INTERSECTION OBSERVER SCROLL REVEALS (.reveal) */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((el) => observer.observe(el));
}

/* 9. KIDS & LADIES GALLERY FILTER */
function initGalleryFilter() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const galleryItems = document.querySelectorAll('.gallery-grid .tilt-card');

  if (!filterTabs.length || !galleryItems.length) return;

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');

        if (filterValue === 'all' || (itemCategory && itemCategory.includes(filterValue))) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* 10. INTERACTIVE BOOKING MODAL */
function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const openBtns = document.querySelectorAll('.trigger-booking');
  const closeBtn = document.querySelector('.modal-close');

  if (!modal) return;

  openBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value;
      const phone = document.getElementById('clientPhone').value;
      const classType = document.getElementById('classSelect').value;

      const message = `Hello Dhivya! My name is ${name}. I would like to enquire about ${classType} yoga classes. My phone number is ${phone}.`;
      const whatsappUrl = `https://wa.me/918903421608?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, '_blank');
      closeModal();
    });
  }
}
