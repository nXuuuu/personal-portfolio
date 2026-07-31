/* ============================================
   SCROLL ANIMATIONS
   IntersectionObserver-powered scroll reveals,
   parallax, and counter animations.
   All respect prefers-reduced-motion.
   ============================================ */

import { $$, prefersReducedMotion, animateCounter } from './utils.js';

export function initAnimations() {
  if (prefersReducedMotion()) {
    // Still show content, just skip animation
    $$('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      el.classList.add('revealed');
    });
    return;
  }

  // ---- Scroll reveals ----
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target); // One-shot
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '-30px 0px'
    }
  );

  $$('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
    revealObserver.observe(el);
  });

  window.__revealNewCards = () => {
    $$('.project-card.reveal').forEach((el) => {
      revealObserver.observe(el);
    });
  };

  // ---- Counter animations ----
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const end = parseInt(el.dataset.count, 10);
          if (!isNaN(end)) {
            animateCounter(el, end, 1800);
          }
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  $$('[data-count]').forEach((el) => counterObserver.observe(el));

  // ---- Parallax on hero section ----
  const heroAurora = document.querySelector('.hero-aurora');
  if (heroAurora) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const rate = scrollY * 0.3;
          heroAurora.style.transform = `translateY(${rate}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
}
