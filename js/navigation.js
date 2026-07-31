/* ============================================
   NAVIGATION
   Sticky header with scroll-based behavior:
   - Transparent at top, glass on scroll
   - Hides on scroll down, shows on scroll up
   - Active section highlighting (scroll spy)
   - Mobile hamburger menu
   ============================================ */

import { $, $$, throttle } from './utils.js';

export function initNavigation() {
  const nav = $('.nav');
  if (!nav) return;

  let lastScrollY = 0;
  let ticking = false;

  // ---- Scroll behavior ----
  function onScroll() {
    const currentY = window.scrollY;
    const threshold = 80;

    // Glass background after scroll
    nav.classList.toggle('scrolled', currentY > threshold);

    // Hide/show on scroll direction
    if (currentY > lastScrollY && currentY > 300) {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }

    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  // ---- Scroll spy ----
  const sections = $$('section[id]');
  const links = $$('.nav-link');

  if (sections.length && links.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((link) => {
              link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${id}`
              );
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // ---- Smooth scroll for anchor links ----
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href');
      if (target === '#') return;
      const el = $(target);
      if (!el) return;

      e.preventDefault();
      closeMobileMenu();

      const offset = nav.offsetHeight + 20;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ---- Mobile menu ----
  const mobileToggle = $('.mobile-menu-toggle');
  const mobileMenu = $('.mobile-menu');
  const mobileClose = $('.mobile-menu-close');

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

  // Close on overlay click
  if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) closeMobileMenu();
    });
  }

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // Mobile menu links
  $$('.mobile-menu-link').forEach((link) => {
    link.addEventListener('click', () => closeMobileMenu());
  });

  // Initial state
  onScroll();
}
