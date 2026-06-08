/* ===================================
   MAPLE & BIRCH FAMILY DENTISTRY — Scripts
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Sticky Nav ──────────────────── */
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ── Mobile Nav ─────────────────── */
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
    });
  }

  /* ── FAQ Accordion ──────────────── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(open => {
        open.classList.remove('open');
        open.querySelector('.faq-answer').style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ── Form Submission (demo — no live backend) ─── */
  function wireContactForm(formSelector, successSelector) {
    const form = document.querySelector(formSelector);
    const success = document.querySelector(successSelector);
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

      // Demo site — simulate a successful submission (no live backend wired up)
      setTimeout(() => {
        if (success) {
          success.style.display = 'flex';
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => { success.style.display = 'none'; }, 8000);
        }
        form.reset();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalText; }
      }, 700);
    });
  }

  wireContactForm('#contact-form', '#form-success-msg');
  wireContactForm('#quick-contact-form', '#quick-form-success');

  /* ── Email Capture (demo) ───────── */
  const emailForm = document.querySelector('#email-capture-form');
  if (emailForm) {
    emailForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = emailForm.querySelector('button');
      btn.textContent = '✓ You\'re on the list!';
      btn.style.background = '#34D399';
      emailForm.querySelector('input').value = '';
      setTimeout(() => { btn.textContent = 'Subscribe'; btn.style.background = ''; }, 4000);
    });
  }

  /* ── Scroll Fade Animations ─────── */
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window && fadeEls.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    fadeEls.forEach(el => obs.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('visible'));
  }

});
