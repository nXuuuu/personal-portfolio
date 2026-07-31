/* ============================================
   UTILITIES
   Pure helper functions — no side effects,
   no DOM manipulation at import time.
   ============================================ */

/**
 * Shorthand DOM selectors.
 */
export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/**
 * Throttle — fires at most once every `ms` milliseconds.
 */
export function throttle(fn, ms = 100) {
  let last = 0;
  let timer = null;
  return function (...args) {
    const now = Date.now();
    const remaining = ms - (now - last);
    clearTimeout(timer);
    if (remaining <= 0) {
      last = now;
      fn.apply(this, args);
    } else {
      timer = setTimeout(() => {
        last = Date.now();
        fn.apply(this, args);
      }, remaining);
    }
  };
}

/**
 * Debounce — fires after `ms` of inactivity.
 */
export function debounce(fn, ms = 200) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

/**
 * Linear interpolation.
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Clamp a value between min and max.
 */
export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/**
 * Detect touch-only device (no hover).
 */
export function isTouchDevice() {
  return window.matchMedia('(hover: none)').matches;
}

/**
 * Detect reduced-motion preference.
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Detect OS for keyboard shortcut display (Cmd vs Ctrl).
 */
export function isMac() {
  return /Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
}

/**
 * Animate a number from `start` to `end`.
 */
export function animateCounter(el, end, duration = 1500) {
  const start = 0;
  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const progress = clamp(elapsed / duration, 0, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);
    el.textContent = current + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/**
 * Create ripple effect on an element.
 */
export function createRipple(e, el) {
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  el.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}
