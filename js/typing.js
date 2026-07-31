/* ============================================
   TYPING ANIMATION
   Types and deletes through a list of roles
   in the hero subtitle. Natural-feeling
   cadence with variable character timing.
   ============================================ */

import { $ } from './utils.js';

const ROLES = [
  'Software Developer',
  'AI Enthusiast',
  'Student Leader',
  'Continuous Learner',
  'Problem Solver'
];

const TYPE_SPEED   = 70;   // ms per character
const DELETE_SPEED = 40;   // ms per character (faster delete)
const PAUSE_AFTER  = 2200; // ms to hold completed word
const PAUSE_BEFORE = 400;  // ms before typing next word

export function initTyping() {
  const el = $('#typing-text');
  if (!el) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentRole = ROLES[roleIndex];

    if (!isDeleting) {
      // Typing forward
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        // Word complete — pause, then delete
        isDeleting = true;
        setTimeout(tick, PAUSE_AFTER);
        return;
      }

      // Slight randomness for natural feel
      const jitter = Math.random() * 40 - 20;
      setTimeout(tick, TYPE_SPEED + jitter);
    } else {
      // Deleting
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        // Move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        setTimeout(tick, PAUSE_BEFORE);
        return;
      }

      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Start after a brief initial delay
  setTimeout(tick, 1200);
}
