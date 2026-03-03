/**
 * Iron Forge Fitness – script.js
 *
 * Features:
 *  1. Sticky navbar: add "scrolled" class after 60px scroll
 *  2. Active nav link highlight based on scroll position
 *  3. Mobile nav toggle (hamburger)
 *  4. Close mobile nav on link click
 *  5. Fade-in scroll animations via IntersectionObserver
 *  6. Contact form submission handler (client-side only)
 */

(function () {
  'use strict';

  /* ------------------------------------------------
     1. STICKY NAVBAR – add .scrolled after 60px
  ------------------------------------------------ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* ------------------------------------------------
     2. ACTIVE NAV LINK – highlight current section
  ------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    // Get the vertical midpoint of the viewport
    const scrollMid = window.scrollY + window.innerHeight / 2;

    let currentId = '';

    sections.forEach(function (section) {
      const sectionTop    = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollMid >= sectionTop && scrollMid < sectionBottom) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  // Run once on load so the first section is highlighted
  setActiveLink();


  /* ------------------------------------------------
     3. MOBILE NAV TOGGLE
  ------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });


  /* ------------------------------------------------
     4. CLOSE MOBILE NAV ON LINK CLICK
  ------------------------------------------------ */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });


  /* ------------------------------------------------
     5. FADE-IN SCROLL ANIMATIONS
        Uses IntersectionObserver to add .visible
        to any element with class .fade-in
  ------------------------------------------------ */
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once animated – one-shot
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,    // trigger when 12% of element is visible
        rootMargin: '0px 0px -40px 0px'  // slight bottom offset
      }
    );

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });

  } else {
    // Fallback for browsers without IntersectionObserver
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* ------------------------------------------------
     6. CONTACT FORM – client-side handler
        Simulates submission; replace with your
        actual backend / email service as needed.
  ------------------------------------------------ */
  const contactForm  = document.getElementById('contactForm');
  const formSuccess  = document.getElementById('formSuccess');
  const submitBtn    = contactForm ? contactForm.querySelector('[type="submit"]') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      // Basic HTML5 validation check
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      // Show loading state
      if (submitBtn) {
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
      }

      // Simulate async send (replace setTimeout with real fetch/XHR)
      setTimeout(function () {
        // Reset button
        if (submitBtn) {
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
        }

        // Show success message
        if (formSuccess) {
          formSuccess.classList.add('visible');
        }

        // Reset form fields
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(function () {
          if (formSuccess) {
            formSuccess.classList.remove('visible');
          }
        }, 5000);

      }, 1000);
    });
  }

})();
