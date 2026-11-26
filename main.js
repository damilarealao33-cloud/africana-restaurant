/**
 * AFRICANA — Shared Site Interactions
 * Handles mobile navigation toggle, gallery lightbox, and dynamic footer copyright year.
 */

(function () {
  'use strict';

  function initNavigation() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('site-nav');

    if (!toggle || !nav) {
      return;
    }

    const closeNav = function () {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      nav.classList.remove('is-open');
    };

    const openNav = function () {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      nav.classList.add('is-open');
    };

    toggle.addEventListener('click', function () {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        nav.classList.contains('is-open') &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && nav.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  function initGalleryLightbox() {
    const gallery = document.querySelector('[data-lightbox-gallery]');
    const lightbox = document.getElementById('gallery-lightbox');

    if (!gallery || !lightbox) {
      return;
    }

    const triggers = Array.from(gallery.querySelectorAll('.gallery-trigger'));
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const backdrop = lightbox.querySelector('[data-lightbox-close]');

    if (!triggers.length || !lightboxImg || !lightboxCaption) {
      return;
    }

    let currentIndex = 0;
    let lastFocusedTrigger = null;

    function showSlide(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const trigger = triggers[currentIndex];
      const img = trigger.querySelector('img');
      lightboxImg.src = trigger.getAttribute('data-lightbox-src') || '';
      lightboxImg.alt = img ? img.alt : '';
      lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';
    }

    function openLightbox(index, triggerEl) {
      lastFocusedTrigger = triggerEl || triggers[index];
      showSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener('click', function () {
        openLightbox(index, trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeLightbox);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showSlide(currentIndex + 1);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) {
        return;
      }

      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        showSlide(currentIndex + 1);
      }
    });
  }

  function setCopyrightYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initGalleryLightbox();
    setCopyrightYear();
  });
})();
