/* ============================================
   APP — Main orchestrator
   Initializes all modules, manages loading
   screen, scroll progress, and back-to-top.
   ============================================ */

import { $, throttle, createRipple } from './utils.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initTyping } from './typing.js';
import { initAnimations } from './animations.js';
import { initParticles } from './particles.js';
import { initCursor } from './cursor.js';
import { initProjects } from './projects.js';
import { initCommandPalette } from './command-palette.js';

/* ---- Loading Screen ---- */
function initLoadingScreen() {
  const loader = $('.loading-screen');
  if (!loader) return;

  function hideLoader() {
    loader.classList.add('loaded');
    setTimeout(() => loader.remove(), 600);
  }

  // Wait for fonts + critical resources, max 3s
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      setTimeout(hideLoader, 300);
    });
  } else {
    setTimeout(hideLoader, 800);
  }

  // Safety fallback
  setTimeout(hideLoader, 3000);
}

/* ---- Scroll Progress Bar ---- */
function initScrollProgress() {
  const bar = $('.scroll-progress');
  if (!bar) return;

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    bar.style.transform = `scaleX(${progress})`;
  }

  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = $('.back-to-top');
  if (!btn) return;

  function update() {
    btn.classList.toggle('visible', window.scrollY > 600);
  }

  window.addEventListener('scroll', throttle(update, 150), { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Ripple on buttons ---- */
function initRipples() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (btn) createRipple(e, btn);
  });
}

/* ---- Contact form (mailto) ---- */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate
    let valid = true;
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');

    [name, email, message].forEach((input) => {
      const error = input.parentElement.querySelector('.form-error');
      if (!input.value.trim()) {
        input.classList.add('error');
        if (error) error.classList.add('visible');
        valid = false;
      } else {
        input.classList.remove('error');
        if (error) error.classList.remove('visible');
      }
    });

    // Email format check
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('error');
      const error = email.parentElement.querySelector('.form-error');
      if (error) {
        error.textContent = 'Please enter a valid email address';
        error.classList.add('visible');
      }
      valid = false;
    }

    if (!valid) return;

    // Build mailto
    const subject = encodeURIComponent(`Portfolio Contact from ${name.value}`);
    const body = encodeURIComponent(`Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`);
    window.open(`mailto:chhoysokunthanou@gmail.com?subject=${subject}&body=${body}`);

    // Show success state
    form.style.display = 'none';
    const success = $('.contact-success');
    if (success) success.classList.add('visible');
  });

  // Clear error on input
  form.querySelectorAll('.form-input, .form-textarea').forEach((input) => {
    input.addEventListener('input', () => {
      input.classList.remove('error');
      const error = input.parentElement.querySelector('.form-error');
      if (error) error.classList.remove('visible');
    });
  });
}

/* ---- Tech Stack Filtering ---- */
function initTechStack() {
  const buttons = document.querySelectorAll('.tech-category-btn');
  const cards = document.querySelectorAll('.tech-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;

      // Update active state
      buttons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn);
      });

      // Filter cards
      cards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

/* ---- Interactive Auto-sliding Carousel ---- */
function initCarousel() {
  const carousel = document.querySelector('.about-carousel');
  const track = document.querySelector('.carousel-track');
  if (!carousel || !track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  if (slides.length <= 1) return;

  let currentIndex = 0;
  let intervalId = null;

  // Build dots container dynamically
  let dotsContainer = carousel.querySelector('.carousel-dots');
  if (!dotsContainer) {
    dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';
    carousel.appendChild(dotsContainer);
  }

  dotsContainer.innerHTML = Array.from(slides).map((_, i) =>
    `<button class="carousel-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>`
  ).join('');

  const dots = dotsContainer.querySelectorAll('.carousel-dot');

  function updateActiveDot(index) {
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const targetSlide = slides[currentIndex];
    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: 'smooth'
    });
    updateActiveDot(currentIndex);
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Setup navigation buttons
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');

  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.preventDefault(); prevSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.preventDefault(); nextSlide(); });

  // Setup dots click
  dotsContainer.addEventListener('click', (e) => {
    const dot = e.target.closest('.carousel-dot');
    if (!dot) return;
    const idx = parseInt(dot.dataset.index, 10);
    if (!isNaN(idx)) goToSlide(idx);
  });

  // Sync dots on scroll
  let scrollTimeout;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const scrollLeft = track.scrollLeft;
      const slideWidth = track.clientWidth;
      const newIndex = Math.round(scrollLeft / slideWidth);
      if (newIndex !== currentIndex && newIndex >= 0 && newIndex < slides.length) {
        currentIndex = newIndex;
        updateActiveDot(currentIndex);
      }
    }, 50);
  }, { passive: true });

  // Auto-slide timer
  function startAutoSlide() {
    stopAutoSlide();
    intervalId = setInterval(nextSlide, 3000);
  }

  function stopAutoSlide() {
    if (intervalId) clearInterval(intervalId);
  }

  carousel.addEventListener('mouseenter', stopAutoSlide);
  carousel.addEventListener('mouseleave', startAutoSlide);
  carousel.addEventListener('touchstart', stopAutoSlide, { passive: true });
  carousel.addEventListener('touchend', startAutoSlide, { passive: true });

  startAutoSlide();
}

/* ---- Boot ---- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLoadingScreen();
  initNavigation();
  initTyping();
  initAnimations();
  initParticles();
  initCursor();
  initProjects();
  initCommandPalette();
  initScrollProgress();
  initBackToTop();
  initRipples();
  initContactForm();
  initTechStack();
  initCarousel();
});
