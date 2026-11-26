/**
 * AFRICANA — Table Reservation Validation & WhatsApp Message Preparation
 *
 * CONFIGURATION PLACEHOLDER:
 * Replace AFRICANA_WHATSAPP_NUMBER with the restaurant's real WhatsApp number
 * in international format without '+' or spaces (e.g. '2348012345678').
 */

(function () {
  'use strict';

  const AFRICANA_WHATSAPP_NUMBER = '2348000000000'; // TODO: Replace with real restaurant WhatsApp number

  function getTodayIsoDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function formatDisplayDate(isoDate) {
    const parts = isoDate.split('-');
    if (parts.length !== 3) {
      return isoDate;
    }
    const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dateObj.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function initReservationForm() {
    const form = document.getElementById('reservation-form');
    if (!form) {
      return;
    }

    const nameInput = document.getElementById('guest-name');
    const emailInput = document.getElementById('guest-email');
    const phoneInput = document.getElementById('guest-phone');
    const guestsSelect = document.getElementById('guest-count');
    const dateInput = document.getElementById('reservation-date');
    const timeSelect = document.getElementById('reservation-time');
    const requestsInput = document.getElementById('special-requests');

    const feedbackEl = document.getElementById('form-feedback');
    const summaryEl = document.getElementById('whatsapp-summary');
    const previewEl = document.getElementById('whatsapp-message-preview');
    const sendLink = document.getElementById('whatsapp-send-link');
    const copyBtn = document.getElementById('copy-message-btn');

    const todayStr = getTodayIsoDate();
    if (dateInput) {
      dateInput.setAttribute('min', todayStr);
    }

    function setFieldError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (input) {
        input.classList.toggle('is-invalid', Boolean(message));
      }
      if (errorEl) {
        errorEl.textContent = message;
      }
    }

    function clearAllErrors() {
      setFieldError(nameInput, 'error-guest-name', '');
      setFieldError(emailInput, 'error-guest-email', '');
      setFieldError(phoneInput, 'error-guest-phone', '');
      setFieldError(guestsSelect, 'error-guest-count', '');
      setFieldError(dateInput, 'error-reservation-date', '');
      setFieldError(timeSelect, 'error-reservation-time', '');
    }

    function showFeedback(type, message) {
      if (!feedbackEl) {
        return;
      }
      feedbackEl.hidden = false;
      feedbackEl.className = 'form-feedback ' + (type === 'error' ? 'is-error' : 'is-success');
      feedbackEl.textContent = message;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearAllErrors();

      let hasErrors = false;

      const fullName = nameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();
      const guests = guestsSelect.value.trim();
      const dateVal = dateInput.value.trim();
      const timeVal = timeSelect.value.trim();
      const specialRequests = requestsInput.value.trim();

      if (!fullName) {
        setFieldError(nameInput, 'error-guest-name', 'Please enter your full name.');
        hasErrors = true;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        setFieldError(emailInput, 'error-guest-email', 'Please enter your email address.');
        hasErrors = true;
      } else if (!emailPattern.test(email)) {
        setFieldError(emailInput, 'error-guest-email', 'Please enter a valid email address.');
        hasErrors = true;
      }

      const digitsCount = phone.replace(/\D/g, '').length;
      if (!phone) {
        setFieldError(phoneInput, 'error-guest-phone', 'Please enter your phone number.');
        hasErrors = true;
      } else if (digitsCount < 7) {
        setFieldError(phoneInput, 'error-guest-phone', 'Please enter a valid phone number.');
        hasErrors = true;
      }

      if (!guests) {
        setFieldError(guestsSelect, 'error-guest-count', 'Please select the number of guests.');
        hasErrors = true;
      }

      const currentToday = getTodayIsoDate();
      if (!dateVal) {
        setFieldError(dateInput, 'error-reservation-date', 'Please choose a reservation date.');
        hasErrors = true;
      } else if (dateVal < currentToday) {
        setFieldError(dateInput, 'error-reservation-date', 'Please select today or a future date.');
        hasErrors = true;
      }

      if (!timeVal) {
        setFieldError(timeSelect, 'error-reservation-time', 'Please select a preferred time.');
        hasErrors = true;
      }

      if (hasErrors) {
        showFeedback('error', 'Please review the highlighted fields before preparing your reservation request.');
        if (summaryEl) {
          summaryEl.hidden = true;
        }
        return;
      }

      const lines = [
        'Hello Africana, I would like to request a table reservation:',
        '',
        'Name: ' + fullName,
        'Email: ' + email,
        'Phone: ' + phone,
        'Guests: ' + guests,
        'Date: ' + formatDisplayDate(dateVal),
        'Preferred Time: ' + timeVal
      ];

      if (specialRequests) {
        lines.push('Special Requests: ' + specialRequests);
      }

      const messageText = lines.join('\n');
      const whatsappUrl =
        'https://wa.me/' +
        encodeURIComponent(AFRICANA_WHATSAPP_NUMBER) +
        '?text=' +
        encodeURIComponent(messageText);

      if (previewEl) {
        previewEl.textContent = messageText;
      }
      if (sendLink) {
        sendLink.href = whatsappUrl;
      }
      if (summaryEl) {
        summaryEl.hidden = false;
      }

      showFeedback(
        'success',
        'Reservation details prepared. Please send the message on WhatsApp to request confirmation.'
      );
    });

    if (copyBtn && previewEl) {
      copyBtn.addEventListener('click', function () {
        const text = previewEl.textContent || '';
        if (!text || !navigator.clipboard) {
          return;
        }
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = 'Copied';
          setTimeout(function () {
            copyBtn.textContent = 'Copy Message';
          }, 2000);
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initReservationForm);
})();
