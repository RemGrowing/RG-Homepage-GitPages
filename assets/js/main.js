/* RG Homepage motion system: GSAP/ScrollTrigger, Atropos and Typed.js. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const initTyped = () => {
    const targets = document.querySelectorAll('[data-typed]');
    if (!targets.length) return;

    // Reduced-motion users keep the original, immediately readable text.
    if (reduceMotion || typeof window.Typed !== 'function') return;

    const startTyping = (element) => {
      if (element.dataset.typedStarted === 'true') return;
      element.dataset.typedStarted = 'true';

      const text = element.getAttribute('data-typed') || element.textContent.trim();
      element.textContent = '';

      new window.Typed(element, {
        strings: [text],
        typeSpeed: element.closest('.hero') ? 34 : 65,
        startDelay: 100,
        showCursor: true,
        cursorChar: '|',
        smartBackspace: false,
        loop: false,
        onComplete: (instance) => {
          window.setTimeout(() => {
            if (instance.cursor) instance.cursor.remove();
          }, 900);
        }
      });
    };

    // ScrollTrigger starts each heading only when its own section enters view.
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      targets.forEach((element) => {
        window.ScrollTrigger.create({
          trigger: element.closest('#home, #about, #works') || element,
          start: 'top 85%',
          once: true,
          onEnter: () => startTyping(element)
        });
      });
      // Recalculate trigger positions after fonts/images/layout settle.
      window.addEventListener('load', () => window.ScrollTrigger.refresh(), { once: true });
      return;
    }

    // Graceful fallback if GSAP/ScrollTrigger could not be loaded.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startTyping(entry.target);
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      targets.forEach((element) => observer.observe(element));
    } else {
      targets.forEach(startTyping);
    }
  };

  const initAtropos = () => {
    if (reduceMotion || !isFinePointer || typeof window.Atropos !== 'function') return;
    document.querySelectorAll('[data-work-atropos]').forEach((element) => {
      window.Atropos({
        el: element,
        activeOffset: 18,
        shadow: false,
        highlight: false,
        rotateXMax: 4,
        rotateYMax: 4,
        alwaysActive: false
      });
    });
  };

  const initPointerGlow = () => {
    if (reduceMotion || !isFinePointer) return;
    document.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
        card.classList.add('is-pointer-active');
      });
      card.addEventListener('pointerleave', () => card.classList.remove('is-pointer-active'));
    });
  };

  const initGsap = () => {
    if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);

    const hero = document.querySelector('.hero');
    if (hero) {
      const heroTitle = hero.querySelector('.hero-title');
      const heroButton = hero.querySelector('.btn');
      if (heroTitle) {
        window.gsap.fromTo(heroTitle, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.12
        });
      }
      if (heroButton) {
        window.gsap.fromTo(heroButton, { y: 16, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', delay: 0.35
        });
      }
      window.gsap.to(hero, {
        backgroundPosition: '50% 70%', ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.7 }
      });
    }

    document.querySelectorAll('.about-header, .works-header').forEach((header) => {
      window.gsap.fromTo(header, { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: header, start: 'top 88%', once: true }
      });
    });

    const aboutCard = document.querySelector('.about-card');
    if (aboutCard) {
      window.gsap.fromTo(aboutCard, { y: 36, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, ease: 'power2.out',
        scrollTrigger: { trigger: aboutCard, start: 'top 88%', once: true }
      });
    }

    window.gsap.utils.toArray('.work-atropos').forEach((card, index) => {
      window.gsap.fromTo(card, { y: 34, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.75, delay: (index % 3) * 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 92%', once: true }
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTyped();
    initAtropos();
    initPointerGlow();
    initGsap();
  });
})();
