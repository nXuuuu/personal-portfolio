/* ============================================
   THEME SYSTEM
   Light / Dark toggle with system detection,
   localStorage persistence, and animated swap.
   ============================================ */

import { $ } from './utils.js';

const STORAGE_KEY = 'portfolio-theme';
const TRANSITION_MS = 500;

/**
 * Determine initial theme:
 * 1. Saved preference in localStorage
 * 2. System preference
 * 3. Default to "light"
 */
function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
}

/**
 * Apply theme to DOM.
 */
function applyTheme(theme, animate = false) {
  const html = document.documentElement;

  if (animate) {
    html.classList.add('theme-transitioning');
  }

  html.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEY, theme);

  // Update meta theme-color
  const meta = $('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#09090B' : '#FAFAF8');
  }

  // Update toggle button icon
  updateToggleIcon(theme);

  if (animate) {
    setTimeout(() => html.classList.remove('theme-transitioning'), TRANSITION_MS);
  }
}

/**
 * Swap sun/moon icon in the toggle button.
 */
function updateToggleIcon(theme) {
  const btn = $('#theme-toggle');
  if (!btn) return;

  const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

  const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  btn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
}

/**
 * Toggle between light and dark.
 */
function toggle() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
}

/**
 * Initialize theme system.
 */
export function initTheme() {
  // Apply immediately (no animation on load)
  applyTheme(getInitialTheme(), false);

  // Bind toggle button
  const btn = $('#theme-toggle');
  if (btn) btn.addEventListener('click', toggle);

  // Listen for system changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light', true);
    }
  });
}

/**
 * Get the current theme.
 */
export function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}

/**
 * Programmatic toggle (for command palette).
 */
export { toggle as toggleTheme };
