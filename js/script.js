/* ════════════════════════════════════════════════
   GM Motors — Premium Interactions v2
   Sidebar, typing, counters, lightbox, lazy load,
   page transitions, back-to-top, carousel, parallax
   ════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", function () {

  // ─── Page Loader ───
  const loader = document.querySelector('.page-loader');
  if (loader) {
    const dismissLoader = () => setTimeout(() => loader.classList.add('loaded'), 500);
    window.addEventListener('load', dismissLoader);
    if (document.readyState === 'complete') dismissLoader();
  }

  // ─── Progress Bar (scroll-based) ───
  const progressBar = document.querySelector('.progress-bar-top');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const percent = total > 0 ? (scrolled / total) * 100 : 0;
      progressBar.style.width = percent + '%';
    }, { passive: true });
  }

  // ─── Navbar Shrink ───
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleNavScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }

  // ─── Active Nav Link ───
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (currentPage === href || (currentPage === '' && href === 'index.html'))) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });

  // Also set sidebar active link
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
  sidebarLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (currentPage === href || (currentPage === '' && href === 'index.html'))) {
      link.classList.add('active');
    }
  });

  // ─── Sidebar — Auto Open/Close on Hover ───
  const sidebar = document.querySelector('.sidebar');
  const sidebarTrigger = document.querySelector('.sidebar-trigger');

  if (sidebar && sidebarTrigger) {
    let closeTimeout;

    const openSidebar = () => {
      clearTimeout(closeTimeout);
      sidebar.classList.add('open');
    };

    const closeSidebar = () => {
      closeTimeout = setTimeout(() => {
        sidebar.classList.remove('open');
      }, 300); // slight delay to prevent flicker
    };

    sidebarTrigger.addEventListener('mouseenter', openSidebar);
    sidebar.addEventListener('mouseenter', openSidebar);
    sidebar.addEventListener('mouseleave', closeSidebar);
    sidebarTrigger.addEventListener('mouseleave', closeSidebar);

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') sidebar.classList.remove('open');
    });
  }

  // ─── Page Transitions ───
  const pageTransition = document.querySelector('.page-transition');
  if (pageTransition) {
    const internalLinks = document.querySelectorAll('a[href$=".html"]:not([target="_blank"])');
    internalLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          e.preventDefault();
          pageTransition.classList.add('active');
          setTimeout(() => {
            window.location.href = href;
          }, 350);
        }
      });
    });
  }

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => revealObs.observe(el));
  }

  // ─── Legacy Scroll Reveal ───
  const legacyEls = document.querySelectorAll('.feature-box, .product-card, .tip-card, .brand-card, .value-card, .testimonial-card, .contact-info-card');
  if (legacyEls.length > 0 && 'IntersectionObserver' in window) {
    const legacyObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          legacyObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
    legacyEls.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`;
      legacyObs.observe(el);
    });
  }

  // ─── Animated Counters ───
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObs.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const duration = 2000;
    const start = Date.now();

    function update() {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(target * eased);
      el.textContent = prefix + current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = prefix + target.toLocaleString() + suffix;
    }
    requestAnimationFrame(update);
  }

  // ─── Typing Effect ───
  const typingEl = document.querySelector('.typing-text');
  if (typingEl) {
    const words = (typingEl.getAttribute('data-words') || '').split(',').map(w => w.trim());
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
      if (words.length === 0) return;
      const current = words[wordIndex];

      if (isDeleting) {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === current.length) {
        typingSpeed = 2000; // pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 400; // pause before next word
      }

      setTimeout(typeEffect, typingSpeed);
    }
    setTimeout(typeEffect, 1000);
  }

  // ─── Product Filter ───
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productItems = document.querySelectorAll('.product-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        productItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95) translateY(10px)';
            item.style.display = '';
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                item.style.transition = 'opacity 0.4s cubic-bezier(0.16,1,0.3,1), transform 0.4s cubic-bezier(0.16,1,0.3,1)';
                item.style.opacity = '1';
                item.style.transform = 'scale(1) translateY(0)';
              });
            });
          } else {
            item.style.transition = 'opacity 0.2s, transform 0.2s';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => { item.style.display = 'none'; }, 200);
          }
        });
      });
    });
  }

  // ─── Image Lightbox ───
  const lightbox = document.querySelector('.lightbox-overlay');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (lightbox && lightboxImg) {
    // Attach to all product card images
    document.querySelectorAll('.card-img-wrapper img').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ─── Lazy Loading Images ───
  const lazyImages = document.querySelectorAll('img.lazy');
  if (lazyImages.length > 0 && 'IntersectionObserver' in window) {
    const lazyObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.getAttribute('data-src');
          if (src) {
            img.src = src;
            img.addEventListener('load', () => img.classList.add('loaded'));
            img.removeAttribute('data-src');
          }
          lazyObs.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });
    lazyImages.forEach(img => lazyObs.observe(img));
  }

  // ─── Back to Top Button ───
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── Testimonials Carousel ───
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.carousel-dot');
  if (track && dots.length > 0) {
    let currentSlide = 0;
    const totalSlides = dots.length;
    let autoPlayInterval;

    function goToSlide(index) {
      currentSlide = index;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoPlay();
      });
    });

    function nextSlide() {
      goToSlide((currentSlide + 1) % totalSlides);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    resetAutoPlay();
  }

  // ─── Contact Form → WhatsApp ───
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const waText = `*New Inquiry – GM Motors Website*\n\n*Name:* ${name}\n*Phone / WhatsApp:* ${phone}\n*Subject:* ${subject}\n\n*Message:*\n${message}`;
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.innerHTML = '<i class="fab fa-whatsapp me-2"></i>Opening WhatsApp...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      window.open("https://wa.me/94775699694?text=" + encodeURIComponent(waText), "_blank");

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fab fa-whatsapp me-2"></i>Send via WhatsApp';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        contactForm.reset();
      }, 3000);
    });
  }

  // ─── Smooth Scroll for Anchors ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── 3D Tilt on Product Cards (Desktop) ───
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        card.style.transform = `perspective(800px) rotateX(${(y - 0.5) * 6}deg) rotateY(${(x - 0.5) * -6}deg) translateY(-10px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      });
      card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
    });
  }

  // ─── Parallax Hero ───
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        const content = heroSection.querySelector('.container');
        if (content) {
          content.style.transform = `translateY(${scrolled * 0.15}px)`;
          content.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
        }
      }
    }, { passive: true });
  }

  // ─── Scroll Indicator Hide ───
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      scrollIndicator.style.opacity = window.scrollY > 100 ? '0' : '0.6';
      scrollIndicator.style.transform = window.scrollY > 100 ? 'translateX(-50%) translateY(20px)' : 'translateX(-50%) translateY(0)';
    }, { passive: true });
  }

});
