/* ============================================
   CUSTOM CURSOR
   Dot + ring following the mouse.
   Magnetic effect on interactive elements.
   Disabled on touch devices.
   ============================================ */

import { $, $$, lerp, isTouchDevice, prefersReducedMotion } from './utils.js';

export function initCursor() {
  if (isTouchDevice() || prefersReducedMotion()) return;

  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let dotX = -100;
  let dotY = -100;
  let ringX = -100;
  let ringY = -100;
  let isHovering = false;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Animation loop — smooth following
  function animate() {
    // Dot follows closely
    dotX = lerp(dotX, mouseX, 0.35);
    dotY = lerp(dotY, mouseY, 0.35);
    dot.style.left = `${dotX}px`;
    dot.style.top = `${dotY}px`;

    // Ring follows with more lag
    ringX = lerp(ringX, mouseX, 0.15);
    ringY = lerp(ringY, mouseY, 0.15);
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;

    requestAnimationFrame(animate);
  }

  animate();

  // ---- Hover detection on interactive elements ----
  const interactiveSelector = 'a, button, input, textarea, select, [role="button"], .project-card, .tech-card, .cert-card, .leadership-card';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
      isHovering = true;
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hover');
      isHovering = false;
    }
  });

  // Hide cursor when it leaves the window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '0.3';
  });

  // ---- Magnetic effect on buttons ----
  $$('.btn, .theme-toggle, .nav-link, .footer-link').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.2;
      const deltaY = (e.clientY - centerY) * 0.2;

      el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // Hide default cursor
  document.body.style.cursor = 'none';
  $$('a, button, input, textarea, select').forEach((el) => {
    el.style.cursor = 'none';
  });
}
