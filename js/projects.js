
import { $, $$, debounce, createRipple } from './utils.js';

/* ---- Project data ---- */
const PROJECTS = [
  {
    id: 'economist-bot',
    title: 'Economist-Bot',
    image: 'assets/images/projects/economist-bot.png',
    label: 'AI / Macroeconomic Research Desk',
    category: 'ai',
    description: 'An autonomous AI Macroeconomic Research Desk that scrapes real-time financial data, analyzes institutional Smart Money flows, and publishes predictive market reports directly to Telegram.',
    problem: 'Institutional smart money data and macroeconomic shifts are hard for retail traders to track in real time.',
    solution: 'Engineered an automated pipeline that ingests macro data, applies predictive analysis models, and generates instant reports to Telegram channels.',
    tech: ['Python', 'AI Analytics', 'Telegram API', 'Financial Data Scraping'],
    github: '#',
    live: 'https://economist-agents.onrender.com',
  },
  {
    id: 'cloudy-bot',
    title: 'Cloudy-Bot',
    image: 'assets/images/projects/cloudy-bot.png',
    label: 'Backend Automation / Telegram Bot',
    category: 'backend',
    description: 'A lightweight Telegram bot that automatically downloads and converts TikTok and Facebook video links into high-quality, data-saving media inside group chats.',
    problem: 'Sharing social media clips in messaging groups often results in broken previews or high mobile data consumption.',
    solution: 'Developed an automated media parser and converter bot that processes links on-the-fly and sends optimized media payloads.',
    tech: ['Python', 'Telegram Bot API', 'Media Conversion', 'Video Processing'],
    github: '#',
    live: 'https://github.com/nXuuuu/Cloudy-Bot',
  },
  {
    id: 'synctypekh',
    title: 'SyncTypeKH',
    image: 'assets/images/projects/synctypekh.png',
    label: 'AI / Machine Learning Transliteration',
    category: 'ai',
    description: 'An AI-based Khmer transliteration system that accurately converts Romanized Khmer text into native Khmer script using machine learning models.',
    problem: 'Romanized Khmer typing (phonetic English script) lacks standardized, high-accuracy conversion tools to native Khmer text.',
    solution: 'Trained a machine learning transliteration model optimized for natural Khmer phonetic patterns and script rules.',
    tech: ['Python', 'Machine Learning', 'NLP', 'Khmer Script Engine'],
    github: '#',
    live: 'https://synctype-translator.vercel.app',
  },
  {
    id: 'finhubkh',
    title: 'FinhubKH Journal',
    image: 'assets/images/projects/finhubkh.png',
    label: 'Full-Stack Trading Analytics',
    category: 'fullstack',
    description: 'A full-stack journal web application with user authentication, trade logging, and performance analytics with real-time data sync across devices.',
    problem: 'Traders struggle to evaluate execution consistency and track strategy win-rates without structured logging.',
    solution: 'Designed a real-time trade journal featuring execution metrics, win/loss analytics, and instant multi-device syncing.',
    tech: ['React', 'Supabase', 'Node.js', 'Chart Analytics', 'JavaScript'],
    github: '#',
    live: 'https://finhubjournal.vercel.app',
  },
  {
    id: 'financify',
    title: 'Financify',
    image: 'assets/images/projects/financify.PNG',
    label: 'Full-Stack Application',
    category: 'fullstack',
    description: 'A React + Vite + Supabase personal finance tracker allowing users to manage wallets, transactions, budgets, and savings goals with dynamic analytics.',
    problem: 'Users needed a fast, lightweight, privacy-focused dashboard to monitor budgets and multi-wallet transactions across devices.',
    solution: 'Built a responsive web dashboard with Supabase real-time database, interactive budget progress visualizers, and dark mode.',
    tech: ['React', 'Vite', 'Supabase', 'Tailwind/CSS', 'JavaScript'],
    github: '#',
    live: 'https://financify-lilac.vercel.app',
  },
  {
    id: 'marathon',
    title: 'marathon',
    image: 'assets/images/projects/marathon.PNG',
    label: 'Frontend',
    category: 'frontend',
    description: 'A fully responsive event website for a marathon event. Built with HTML5, CSS3, and JavaScript.',
    problem: 'Users needed a fast, lightweight, privacy-focused dashboard to monitor budgets and multi-wallet transactions across devices.',
    solution: 'Built a responsive web dashboard with Supabase real-time database, interactive budget progress visualizers, and dark mode.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    live: 'https://piesauce13.github.io/marathon-website/',
  }
];

const CATEGORIES = [
  { key: 'all', label: 'All Projects' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'backend', label: 'Backend / Automation' }
];

let activeFilter = 'all';
let searchQuery = '';

/* ---- Render ---- */

function renderFilters() {
  const container = $('.projects-filters');
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) =>
    `<button class="project-filter-btn${cat.key === activeFilter ? ' active' : ''}" data-filter="${cat.key}">${cat.label}</button>`
  ).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.project-filter-btn');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    $$('.project-filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === activeFilter));
    renderCards();
  });
}

function getFilteredProjects() {
  return PROJECTS.filter((p) => {
    const matchesFilter = activeFilter === 'all' || p.category === activeFilter;
    const matchesSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery) ||
      p.tech.some((t) => t.toLowerCase().includes(searchQuery));
    return matchesFilter && matchesSearch;
  });
}

function renderCards() {
  const grid = $('.projects-grid');
  if (!grid) return;

  const filtered = getFilteredProjects();

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="projects-empty">No projects match your search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <article class="project-card reveal stagger-${i + 1}" data-project="${p.id}" tabindex="0" role="button" aria-label="View ${p.title} case study">
      <div class="project-card-image">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />` : `
          <div class="project-card-placeholder">
            <span class="placeholder-emoji">${p.emoji}</span>
            <span class="placeholder-label">Project Image Placeholder</span>
          </div>
        `}
      </div>
      <div class="project-card-body">
        <span class="project-card-label">${p.label}</span>
        <h3 class="project-card-title">${p.title}</h3>
        <p class="project-card-desc">${p.description}</p>
        <div class="project-card-tags">
          ${p.tech.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('')}
          ${p.tech.length > 4 ? `<span class="tag">+${p.tech.length - 4}</span>` : ''}
        </div>
      </div>
      <div class="project-card-footer">
        <div class="project-card-links">
          ${p.github ? `<a href="${p.github}" class="project-card-link" target="_blank" rel="noopener" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            Code
          </a>` : ''}
          ${p.live ? `<a href="${p.live}" class="project-card-link" target="_blank" rel="noopener" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Live
          </a>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  // Re-trigger reveal for newly rendered cards
  if (window.__revealNewCards) window.__revealNewCards();
}

function openModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const overlay = $('.project-modal-overlay');
  if (!overlay) return;

  // Populate modal
  const modal = overlay.querySelector('.project-modal');
  const body = overlay.querySelector('.project-modal-body');

  overlay.querySelector('.project-modal-title').textContent = project.title;

  body.innerHTML = `
    <div class="project-modal-image">
      ${project.image ? `<img src="${project.image}" alt="${project.title}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg);" />` : `
        <div class="project-card-placeholder">
          ${project.emoji ? `<span class="placeholder-emoji">${project.emoji}</span>` : ''}
          <span class="placeholder-label">${project.title} Image Placeholder</span>
        </div>
      `}
    </div>

    <div class="project-modal-section">
      <h3>Overview</h3>
      <p>${project.description}</p>
      <div class="project-modal-tech">
        ${project.tech.map((t) => `<span class="tag tag-accent">${t}</span>`).join('')}
      </div>
    </div>

    <div class="project-modal-section">
      <h3>The Problem</h3>
      <p>${project.problem}</p>
    </div>

    <div class="project-modal-section">
      <h3>The Solution</h3>
      <p>${project.solution}</p>
    </div>

    <div class="project-modal-links">
      ${project.github ? `<a href="${project.github}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        View Code
      </a>` : ''}
      ${project.live ? `<a href="${project.live}" class="btn btn-primary btn-sm" target="_blank" rel="noopener">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        Live Demo
      </a>` : ''}
    </div>
  `;

  // Open
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus trap
  const firstFocusable = overlay.querySelector('.project-modal-close');
  if (firstFocusable) firstFocusable.focus();
}

function closeModal() {
  const overlay = $('.project-modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---- Init ---- */

export function initProjects() {
  renderFilters();
  renderCards();

  // Search
  const searchInput = $('.projects-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderCards();
    }, 250));
  }

  // Card click -> open modal
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (card && !e.target.closest('a')) {
      openModal(card.dataset.project);
    }
  });

  // Keyboard support for cards
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const card = e.target.closest('.project-card');
      if (card) openModal(card.dataset.project);
    }
  });

  // Close modal
  const closeBtn = $('.project-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  const overlay = $('.project-modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) {
      closeModal();
    }
  });

  // Expose for animation re-trigger
  window.__revealNewCards = () => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '-30px 0px' }
    );

    $$('.project-card.reveal:not(.revealed)').forEach((el) => observer.observe(el));
  };
}
