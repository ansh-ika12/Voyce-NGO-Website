/* =========================================================
   VOYCE — Voice of Youth for Change and Empowerment
   Site scripts
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    /* Close the menu when a link is tapped */
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Sticky header shadow on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 8px 20px rgba(42, 32, 22, 0.08)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }

  /* ---------- Scroll-reveal animation ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: just show everything if IntersectionObserver isn't supported */
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Newsletter form (front-end only, no backend yet) ---------- */
  var newsletterForm = document.getElementById('newsletter-form');
  var formNote = document.getElementById('form-note');

  if (newsletterForm && formNote) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = newsletterForm.querySelector('input[type="email"]');
      var email = emailInput ? emailInput.value.trim() : '';

      if (email) {
        /* TODO: connect this to a real email service (Mailchimp, Google Sheets, etc.) */
        formNote.textContent = 'Thanks for subscribing! We\'ll keep you posted.';
        newsletterForm.reset();
      } else {
        formNote.textContent = 'Please enter a valid email address.';
      }
    });
  }

});