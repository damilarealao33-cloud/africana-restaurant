/**
 * AFRICANA — Menu Category Filtering
 * Filters menu sections dynamically without reloading the page.
 */

(function () {
  'use strict';

  function initMenuFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categories = document.querySelectorAll('.menu-category');
    const statusEl = document.getElementById('menu-filter-status');

    if (!filterButtons.length || !categories.length) {
      return;
    }

    function applyFilter(selectedCategory, activeLabel) {
      filterButtons.forEach(function (button) {
        const isMatch = button.getAttribute('data-category') === selectedCategory;
        button.classList.toggle('is-active', isMatch);
        button.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      categories.forEach(function (section) {
        const sectionCategory = section.getAttribute('data-category');
        const shouldShow = selectedCategory === 'all' || sectionCategory === selectedCategory;
        section.hidden = !shouldShow;
      });

      if (statusEl) {
        statusEl.textContent =
          selectedCategory === 'all'
            ? 'Showing all menu categories.'
            : 'Showing ' + activeLabel + ' menu items.';
      }
    }

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const category = button.getAttribute('data-category') || 'all';
        const label = button.textContent.trim();
        applyFilter(category, label);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initMenuFilters);
})();
