/* ============================================
   COMMAND PALETTE
   Ctrl/Cmd + K to open. Raycast-inspired.
   Search sections, projects, actions.
   Full keyboard navigation.
   ============================================ */

import { $, $$, isMac } from './utils.js';
import { toggleTheme, getCurrentTheme } from './theme.js';

const COMMANDS = [
  // Navigation
  { group: 'Navigation', icon: 'nav', title: 'Go to About', desc: 'Learn about me', action: () => scrollTo('#about') },
  { group: 'Navigation', icon: 'nav', title: 'Go to Projects', desc: 'View my work', action: () => scrollTo('#projects') },
  { group: 'Navigation', icon: 'nav', title: 'Go to Experience', desc: 'Professional timeline', action: () => scrollTo('#experience') },
  { group: 'Navigation', icon: 'nav', title: 'Go to Tech Stack', desc: 'Technologies I use', action: () => scrollTo('#tech-stack') },
  { group: 'Navigation', icon: 'nav', title: 'Go to Contact', desc: 'Get in touch', action: () => scrollTo('#contact') },

  // Actions
  { group: 'Actions', icon: 'theme', title: 'Toggle Theme', desc: 'Switch light/dark mode', action: () => toggleTheme(), shortcut: ['T'] },
  { group: 'Actions', icon: 'top', title: 'Back to Top', desc: 'Scroll to the top', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },

  // External
  { group: 'Links', icon: 'github', title: 'GitHub', desc: 'View my repositories', action: () => window.open('https://github.com', '_blank') },
  { group: 'Links', icon: 'linkedin', title: 'LinkedIn', desc: 'Connect with me', action: () => window.open('https://linkedin.com', '_blank') },
  { group: 'Links', icon: 'email', title: 'Send Email', desc: 'hello@example.com', action: () => window.open('mailto:hello@example.com') },
];

function scrollTo(selector) {
  const el = $(selector);
  if (!el) return;
  const nav = $('.nav');
  const offset = (nav?.offsetHeight || 64) + 20;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

const ICONS = {
  nav: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  theme: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  top: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
};

let isOpen = false;
let activeIndex = 0;
let filteredCommands = [...COMMANDS];

function render() {
  const results = $('.command-palette-results');
  if (!results) return;

  if (filteredCommands.length === 0) {
    results.innerHTML = `<div class="command-palette-empty">No results found</div>`;
    return;
  }

  // Group commands
  const groups = {};
  filteredCommands.forEach((cmd) => {
    if (!groups[cmd.group]) groups[cmd.group] = [];
    groups[cmd.group].push(cmd);
  });

  let html = '';
  let globalIndex = 0;

  Object.entries(groups).forEach(([groupName, items]) => {
    html += `<div class="command-palette-group">
      <div class="command-palette-group-label">${groupName}</div>`;

    items.forEach((cmd) => {
      const isActive = globalIndex === activeIndex;
      html += `
        <div class="command-palette-item${isActive ? ' active' : ''}" data-index="${globalIndex}" role="option" aria-selected="${isActive}">
          <div class="command-palette-item-icon">${ICONS[cmd.icon] || ICONS.nav}</div>
          <div class="command-palette-item-text">
            <div class="command-palette-item-title">${cmd.title}</div>
            <div class="command-palette-item-desc">${cmd.desc}</div>
          </div>
          ${cmd.shortcut ? `<div class="command-palette-item-shortcut">${cmd.shortcut.map((k) => `<kbd>${k}</kbd>`).join('')}</div>` : ''}
        </div>`;
      globalIndex++;
    });

    html += `</div>`;
  });

  results.innerHTML = html;
}

function open() {
  const overlay = $('.command-palette-overlay');
  if (!overlay) return;
  isOpen = true;
  activeIndex = 0;
  filteredCommands = [...COMMANDS];

  const input = $('.command-palette-input');
  if (input) input.value = '';

  render();
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus input
  setTimeout(() => input?.focus(), 100);
}

function close() {
  const overlay = $('.command-palette-overlay');
  if (!overlay) return;
  isOpen = false;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function execute(index) {
  const cmd = filteredCommands[index];
  if (cmd) {
    close();
    // Small delay so the palette closes visually first
    setTimeout(() => cmd.action(), 150);
  }
}

function filterCommands(query) {
  const q = query.toLowerCase().trim();
  if (!q) {
    filteredCommands = [...COMMANDS];
  } else {
    filteredCommands = COMMANDS.filter((cmd) =>
      cmd.title.toLowerCase().includes(q) ||
      cmd.desc.toLowerCase().includes(q) ||
      cmd.group.toLowerCase().includes(q)
    );
  }
  activeIndex = 0;
  render();
}

export function initCommandPalette() {
  const overlay = $('.command-palette-overlay');
  if (!overlay) return;

  const input = $('.command-palette-input');
  const modKey = isMac() ? '⌘' : 'Ctrl';

  // Update Cmd+K hint in nav
  const hintEl = $('.cmd-k-hint kbd');
  if (hintEl) hintEl.textContent = `${modKey}+K`;

  // Keyboard shortcut
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      isOpen ? close() : open();
    }

    if (!isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % filteredCommands.length;
      render();
      scrollActiveIntoView();
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + filteredCommands.length) % filteredCommands.length;
      render();
      scrollActiveIntoView();
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      execute(activeIndex);
    }
  });

  // Search input
  if (input) {
    input.addEventListener('input', (e) => filterCommands(e.target.value));
  }

  // Click on item
  overlay.addEventListener('click', (e) => {
    const item = e.target.closest('.command-palette-item');
    if (item) {
      execute(parseInt(item.dataset.index, 10));
      return;
    }
    // Click on backdrop to close
    if (e.target === overlay) close();
  });

  // Cmd+K hint button in nav
  const hintBtn = $('.cmd-k-hint');
  if (hintBtn) hintBtn.addEventListener('click', open);
}

function scrollActiveIntoView() {
  const active = $('.command-palette-item.active');
  if (active) active.scrollIntoView({ block: 'nearest' });
}
