/**
 * Premier Schools Exhibition - Main JavaScript
 * ============================================
 * Features:
 * - Form validation with accessibility
 * - Slider/Carousel functionality
 * - Mobile navigation
 * - Smooth scrolling
 * - Reduced motion support
 */

(function() {
  'use strict';

  // ========================================
  // CONFIGURATION
  // ========================================
  
  const CONFIG = {
    sliderAutoplayInterval: 5000,
    sliderTransitionDuration: 600,
    validationMessages: {
      required: 'This field is required',
      email: 'Please enter a valid email address',
      phone: 'Please enter a valid 10-digit phone number',
      minLength: 'Minimum {min} characters required'
    }
  };

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ========================================
  // UTILITY FUNCTIONS
  // ========================================
  
  /**
   * Debounce function for performance
   */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle function for scroll events
   */
  function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  /**
   * Check if element is in viewport
   */
  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  // ========================================
  // HEADER / NAVIGATION
  // ========================================
  
  const Header = {
    header: null,
    hamburger: null,
    mobileNav: null,
    isMenuOpen: false,

    init() {
      this.header = document.querySelector('.header');
      this.hamburger = document.querySelector('.header__hamburger');
      this.mobileNav = document.querySelector('.header__mobile-nav');

      if (!this.header) return;

      this.bindEvents();
      this.handleScroll();
    },

    bindEvents() {
      // Scroll handler for header styling
      window.addEventListener('scroll', throttle(() => this.handleScroll(), 100));

      // Mobile menu toggle
      if (this.hamburger) {
        this.hamburger.addEventListener('click', () => this.toggleMenu());
        this.hamburger.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.toggleMenu();
          }
        });
      }

      // Close menu on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isMenuOpen) {
          this.closeMenu();
        }
      });

      // Close menu when clicking links
      if (this.mobileNav) {
        this.mobileNav.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => this.closeMenu());
        });
      }
    },

    handleScroll() {
      if (window.scrollY > 50) {
        this.header.classList.add('header--scrolled');
      } else {
        this.header.classList.remove('header--scrolled');
      }
    },

    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
      this.hamburger.classList.toggle('header__hamburger--open', this.isMenuOpen);
      this.mobileNav.classList.toggle('header__mobile-nav--open', this.isMenuOpen);
      this.hamburger.setAttribute('aria-expanded', this.isMenuOpen);
      
      // Prevent body scroll when menu is open
      document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
    },

    closeMenu() {
      this.isMenuOpen = false;
      this.hamburger.classList.remove('header__hamburger--open');
      this.mobileNav.classList.remove('header__mobile-nav--open');
      this.hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  // ========================================
  // FORM VALIDATION
  // ========================================
  
  const FormValidation = {
    form: null,
    submitBtn: null,

    init() {
      this.form = document.getElementById('hero-enquiry-form');
      if (!this.form) return;

      this.submitBtn = this.form.querySelector('.hero__form-submit');
      this.bindEvents();
    },

    bindEvents() {
      // Form submission
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));

      // Real-time validation on blur
      this.form.querySelectorAll('input, select').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('input', () => this.clearError(field));
        field.addEventListener('change', () => this.clearError(field));
      });
    },

    validateField(field) {
      const group = field.closest('.hero__form-group');
      const validationType = group?.dataset.validate;
      const errorElement = group?.querySelector('.hero__form-error');
      
      let isValid = true;
      let errorMessage = '';

      // Required validation
      if (field.required && !field.value.trim()) {
        isValid = false;
        errorMessage = CONFIG.validationMessages.required;
      }
      // Phone validation
      else if (validationType === 'phone' && field.value.trim()) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
          isValid = false;
          errorMessage = CONFIG.validationMessages.phone;
        }
      }
      // Email validation
      else if (validationType === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
          isValid = false;
          errorMessage = CONFIG.validationMessages.email;
        }
      }

      if (!isValid) {
        this.showError(group, errorElement, errorMessage);
      } else {
        this.clearError(field);
      }

      return isValid;
    },

    showError(group, errorElement, message) {
      if (group) {
        group.classList.add('hero__form-group--error');
      }
      if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
      }
    },

    clearError(field) {
      const group = field.closest('.hero__form-group');
      const errorElement = group?.querySelector('.hero__form-error');
      
      if (group) {
        group.classList.remove('hero__form-group--error');
      }
      if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
      }
    },

    validateForm() {
      let isFormValid = true;
      const fields = this.form.querySelectorAll('input, select');
      
      fields.forEach(field => {
        if (!this.validateField(field)) {
          isFormValid = false;
        }
      });

      return isFormValid;
    },

    handleSubmit(e) {
      e.preventDefault();

      if (!this.validateForm()) {
        // Focus first error field
        const firstError = this.form.querySelector('.hero__form-group--error input, .hero__form-group--error select');
        if (firstError) {
          firstError.focus();
        }
        return;
      }

      // Show loading state
      this.submitBtn.disabled = true;
      this.submitBtn.textContent = 'Submitting...';

      // Simulate API call
      setTimeout(() => {
        this.submitBtn.disabled = false;
        this.submitBtn.innerHTML = `
          <span class="hero__form-submit-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </span>
          Submit
        `;
        
        // Show success modal
        Modal.show('success-modal');
        
        // Reset form
        this.form.reset();
      }, 1500);
    }
  };

  // ========================================
  // MODAL
  // ========================================
  
  const Modal = {
    activeModal: null,
    previousActiveElement: null,

    init() {
      // Bind close buttons
      document.querySelectorAll('.modal__close, .modal__overlay').forEach(el => {
        el.addEventListener('click', () => this.hide());
      });

      // Close on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.activeModal) {
          this.hide();
        }
      });
    },

    show(modalId) {
      const modal = document.getElementById(modalId);
      if (!modal) return;

      this.previousActiveElement = document.activeElement;
      this.activeModal = modal;
      
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      
      // Focus first focusable element
      const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable) {
        focusable.focus();
      }

      // Trap focus within modal
      modal.addEventListener('keydown', this.trapFocus);
    },

    hide() {
      if (!this.activeModal) return;

      this.activeModal.hidden = true;
      document.body.style.overflow = '';
      
      // Restore focus
      if (this.previousActiveElement) {
        this.previousActiveElement.focus();
      }
      
      this.activeModal.removeEventListener('keydown', this.trapFocus);
      this.activeModal = null;
    },

    trapFocus(e) {
      if (e.key !== 'Tab') return;

      const modal = e.currentTarget;
      const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  };

  // ========================================
  // SLIDER BASE CLASS
  // ========================================
  
  class Slider {
    constructor(container, options = {}) {
      this.container = container;
      this.track = container.querySelector('[class*="slider-track"]');
      this.slides = container.querySelectorAll('[class*="slider-slide"]');
      this.prevBtn = container.querySelector('[class*="arrow--prev"]');
      this.nextBtn = container.querySelector('[class*="arrow--next"]');
      this.dotsContainer = container.querySelector('[class*="slider-dots"]');
      
      this.options = {
        autoplay: options.autoplay || false,
        autoplayInterval: options.autoplayInterval || CONFIG.sliderAutoplayInterval,
        loop: options.loop !== false,
        slidesToShow: options.slidesToShow || 1,
        responsive: options.responsive || [],
        ...options
      };

      this.currentIndex = 0;
      this.slideCount = this.slides.length;
      this.autoplayTimer = null;
      this.isAnimating = false;
      this.touchStartX = 0;
      this.touchEndX = 0;

      this.init();
    }

    init() {
      if (!this.container || !this.track || this.slideCount === 0) return;

      this.updateSlidesToShow();
      this.bindEvents();
      this.updateSlider();
      
      if (this.options.autoplay && !prefersReducedMotion) {
        this.startAutoplay();
      }

      // Create dots if container exists but empty
      if (this.dotsContainer && this.dotsContainer.children.length === 0) {
        this.createDots();
      }
    }

    bindEvents() {
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.prev());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.next());
      }

      // Dot navigation
      if (this.dotsContainer) {
        this.dotsContainer.querySelectorAll('button').forEach((dot, index) => {
          dot.addEventListener('click', () => this.goTo(index));
        });
      }

      // Touch/Swipe support
      this.track.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
      this.track.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: true });
      this.track.addEventListener('touchend', () => this.handleTouchEnd());

      // Pause autoplay on hover/focus
      this.container.addEventListener('mouseenter', () => this.pauseAutoplay());
      this.container.addEventListener('mouseleave', () => this.resumeAutoplay());
      this.container.addEventListener('focusin', () => this.pauseAutoplay());
      this.container.addEventListener('focusout', () => this.resumeAutoplay());

      // Handle resize
      window.addEventListener('resize', debounce(() => {
        this.updateSlidesToShow();
        this.updateSlider();
      }, 250));

      // Keyboard navigation
      this.container.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.prev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.next();
        }
      });
    }

    updateSlidesToShow() {
      let slidesToShow = this.options.slidesToShow;
      const width = window.innerWidth;

      // Check responsive breakpoints
      this.options.responsive.forEach(bp => {
        if (width <= bp.breakpoint) {
          slidesToShow = bp.slidesToShow;
        }
      });

      this.slidesToShow = slidesToShow;
      this.maxIndex = Math.max(0, this.slideCount - this.slidesToShow);
    }

    createDots() {
      const totalDots = this.maxIndex + 1;
      this.dotsContainer.innerHTML = '';
      
      for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => this.goTo(i));
        this.dotsContainer.appendChild(dot);
      }
    }

    updateSlider() {
      if (this.isAnimating) return;

      const slideWidth = 100 / this.slidesToShow;
      const offset = -this.currentIndex * slideWidth;
      
      if (!prefersReducedMotion) {
        this.track.style.transition = `transform ${CONFIG.sliderTransitionDuration}ms ease`;
      }
      this.track.style.transform = `translateX(${offset}%)`;

      // Update dots
      if (this.dotsContainer) {
        this.dotsContainer.querySelectorAll('button').forEach((dot, index) => {
          const isActive = index === this.currentIndex;
          dot.classList.toggle('choose__slider-dot--active', isActive);
          dot.classList.toggle('exhibition__slider-dot--active', isActive);
          dot.setAttribute('aria-selected', isActive);
        });
      }

      // Update button states
      if (!this.options.loop) {
        if (this.prevBtn) {
          this.prevBtn.disabled = this.currentIndex === 0;
        }
        if (this.nextBtn) {
          this.nextBtn.disabled = this.currentIndex >= this.maxIndex;
        }
      }

      // Update ARIA live region
      this.announceSlide();
    }

    announceSlide() {
      const liveRegion = this.container.querySelector('[aria-live]');
      if (liveRegion) {
        liveRegion.textContent = `Slide ${this.currentIndex + 1} of ${this.slideCount}`;
      }
    }

    next() {
      if (this.isAnimating) return;
      
      if (this.currentIndex < this.maxIndex) {
        this.currentIndex++;
      } else if (this.options.loop) {
        this.currentIndex = 0;
      }
      
      this.updateSlider();
    }

    prev() {
      if (this.isAnimating) return;
      
      if (this.currentIndex > 0) {
        this.currentIndex--;
      } else if (this.options.loop) {
        this.currentIndex = this.maxIndex;
      }
      
      this.updateSlider();
    }

    goTo(index) {
      if (this.isAnimating || index === this.currentIndex) return;
      this.currentIndex = Math.max(0, Math.min(index, this.maxIndex));
      this.updateSlider();
    }

    handleTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
      this.pauseAutoplay();
    }

    handleTouchMove(e) {
      this.touchEndX = e.touches[0].clientX;
    }

    handleTouchEnd() {
      const diff = this.touchStartX - this.touchEndX;
      const threshold = 50;

      if (Math.abs(diff) > threshold) {
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }

      this.resumeAutoplay();
    }

    startAutoplay() {
      if (prefersReducedMotion) return;
      
      this.autoplayTimer = setInterval(() => {
        this.next();
      }, this.options.autoplayInterval);
    }

    pauseAutoplay() {
      if (this.autoplayTimer) {
        clearInterval(this.autoplayTimer);
        this.autoplayTimer = null;
      }
    }

    resumeAutoplay() {
      if (this.options.autoplay && !prefersReducedMotion && !this.autoplayTimer) {
        this.startAutoplay();
      }
    }

    destroy() {
      this.pauseAutoplay();
      // Remove event listeners if needed
    }
  }

  // ========================================
  // SLIDERS INITIALIZATION
  // ========================================
  
  const Sliders = {
    chooseSlider: null,
    exhibitionSlider: null,

    init() {
      // Choose School Slider (mobile only)
      const chooseContainer = document.querySelector('.choose__slider');
      if (chooseContainer) {
        this.chooseSlider = new Slider(chooseContainer, {
          autoplay: false,
          slidesToShow: 1,
          responsive: [
            { breakpoint: 768, slidesToShow: 2 },
            { breakpoint: 480, slidesToShow: 1 }
          ]
        });
      }

      // Exhibition Slider
      const exhibitionContainer = document.querySelector('.exhibition__slider');
      if (exhibitionContainer) {
        this.exhibitionSlider = new Slider(exhibitionContainer, {
          autoplay: true,
          autoplayInterval: 4000,
          slidesToShow: 4,
          responsive: [
            { breakpoint: 1200, slidesToShow: 3 },
            { breakpoint: 1024, slidesToShow: 2 },
            { breakpoint: 768, slidesToShow: 1 }
          ]
        });
      }
    }
  };

  // ========================================
  // HERO SLIDER - DUAL AXIS ANIMATION
  // ========================================
  
  const HeroSlider = {
    slider: null,
    columns: null,
    tracks: null,
    isPaused: false,
    touchStartY: 0,
    touchEndY: 0,

    init() {
      this.slider = document.querySelector('.hero__slider');
      if (!this.slider) return;

      this.columns = this.slider.querySelectorAll('.hero__slider-column');
      this.tracks = this.slider.querySelectorAll('.hero__slider-column-track');

      if (prefersReducedMotion) {
        this.stopAnimations();
        return;
      }

      this.bindEvents();
    },

    bindEvents() {
      // Pause on hover
      this.slider.addEventListener('mouseenter', () => this.pause());
      this.slider.addEventListener('mouseleave', () => this.resume());

      // Pause on focus within (accessibility)
      this.slider.addEventListener('focusin', () => this.pause());
      this.slider.addEventListener('focusout', () => this.resume());

      // Touch/Swipe support for manual control
      this.slider.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
      this.slider.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: true });
      this.slider.addEventListener('touchend', () => this.handleTouchEnd());

      // Keyboard controls
      this.slider.setAttribute('tabindex', '0');
      this.slider.addEventListener('keydown', (e) => this.handleKeyboard(e));
    },

    pause() {
      this.isPaused = true;
      this.tracks.forEach(track => {
        track.style.animationPlayState = 'running';
      });
    },

    resume() {
      if (prefersReducedMotion) return;
      this.isPaused = false;
      this.tracks.forEach(track => {
        track.style.animationPlayState = 'running';
      });
    },

    stopAnimations() {
      this.tracks.forEach(track => {
        track.style.animation = 'none';
      });
    },

    handleTouchStart(e) {
      this.touchStartY = e.touches[0].clientY;
      this.pause();
    },

    handleTouchMove(e) {
      this.touchEndY = e.touches[0].clientY;
      const diff = this.touchStartY - this.touchEndY;
      
      // Apply manual scroll effect during swipe
      this.tracks.forEach((track, index) => {
        const direction = this.columns[index].dataset.direction;
        const multiplier = direction === 'up' ? 1 : -1;
        const currentTransform = getComputedStyle(track).transform;
        track.style.transform = `translateY(${-diff * 0.3 * multiplier}px)`;
      });
    },

    handleTouchEnd() {
      const diff = this.touchStartY - this.touchEndY;
      const threshold = 30;

      if (Math.abs(diff) > threshold) {
        // Swipe detected - give visual feedback
        this.tracks.forEach(track => {
          track.style.transition = 'transform 0.3s ease';
          track.style.transform = '';
          setTimeout(() => {
            track.style.transition = '';
          }, 300);
        });
      } else {
        this.tracks.forEach(track => {
          track.style.transform = '';
        });
      }

      // Resume after brief delay
      setTimeout(() => this.resume(), 500);
    },

    handleKeyboard(e) {
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (this.isPaused) {
          this.resume();
        } else {
          this.pause();
        }
      }
    }
  };

  // ========================================
  // MARQUEE ANIMATION
  // ========================================
  
  const MarqueeAnimation = {
    init() {
      const marquees = document.querySelectorAll('.schools__marquee');
      
      marquees.forEach(marquee => {
        // Pause on hover
        marquee.addEventListener('mouseenter', () => {
          if (!prefersReducedMotion) {
            marquee.style.animationPlayState = 'paused';
          }
        });

        marquee.addEventListener('mouseleave', () => {
          if (!prefersReducedMotion) {
            marquee.style.animationPlayState = 'running';
          }
        });

        // Pause on focus within
        marquee.addEventListener('focusin', () => {
          marquee.style.animationPlayState = 'paused';
        });

        marquee.addEventListener('focusout', () => {
          if (!prefersReducedMotion) {
            marquee.style.animationPlayState = 'running';
          }
        });
      });

      // Stop all animations if reduced motion is preferred
      if (prefersReducedMotion) {
        marquees.forEach(marquee => {
          marquee.style.animation = 'none';
        });
      }
    }
  };

  // ========================================
  // SMOOTH SCROLL
  // ========================================
  
  const SmoothScroll = {
    init() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const targetId = anchor.getAttribute('href');
          if (targetId === '#') return;
          
          const target = document.querySelector(targetId);
          if (!target) return;
          
          e.preventDefault();
          
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          if (prefersReducedMotion) {
            window.scrollTo(0, targetPosition);
          } else {
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }

          // Set focus to target for accessibility
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        });
      });
    }
  };

  // ========================================
  // LAZY LOADING IMAGES
  // ========================================
  
  const LazyLoad = {
    init() {
      if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
          img.src = img.src;
        });
      } else {
        // Fallback for older browsers
        this.observeImages();
      }
    },

    observeImages() {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  };

  // ========================================
  // ACCESSIBILITY ENHANCEMENTS
  // ========================================
  
  const Accessibility = {
    init() {
      // Skip link focus styling
      const skipLink = document.querySelector('.skip-link');
      if (skipLink) {
        skipLink.addEventListener('click', (e) => {
          e.preventDefault();
          const target = document.querySelector(skipLink.getAttribute('href'));
          if (target) {
            target.setAttribute('tabindex', '-1');
            target.focus();
          }
        });
      }

      // Announce page load
      this.announcePageLoad();
    },

    announcePageLoad() {
      const liveRegion = document.createElement('div');
      liveRegion.setAttribute('role', 'status');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);

      setTimeout(() => {
        liveRegion.textContent = 'Page loaded. Premier Schools Exhibition - Discover Gurugram\'s Top 30+ Schools';
      }, 100);
    }
  };

  // ========================================
  // INITIALIZATION
  // ========================================
  
  function init() {
    Header.init();
    FormValidation.init();
    Modal.init();
    HeroSlider.init();
    Sliders.init();
    MarqueeAnimation.init();
    SmoothScroll.init();
    LazyLoad.init();
    Accessibility.init();

    console.log('Premier Schools Exhibition - All modules initialized');
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
