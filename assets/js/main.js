/**
 * Treak Community Centre — Main Navigation, Theme Toggle & Form Script
 */
(function () {
  // Google Analytics: paste the Measurement ID here (looks like 'G-XXXXXXXXXX').
  // While it is empty, nothing is loaded and no banner is shown.
  const GA_ID = 'G-GJSXPE2QRM';
  const CONSENT_KEY = 'tcc-analytics';
  let analyticsOn = false;

  function loadAnalytics() {
    analyticsOn = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(tag);

    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.setAttribute('data-cf-beacon', '{"token": "7ba4bd940c22487ba99f1d9aaad14759"}');
    document.head.appendChild(beacon);
  }

  function track(name, details) {
    if (analyticsOn) window.gtag('event', name, details);
  }

  function showConsentBanner() {
    if (document.querySelector('.consent')) return;
    const box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>May we count your visit with Google Analytics (uses cookies) and Cloudflare? <a href="privacy.html">Privacy page</a></p>' +
      '<div class="consent__buttons"><button type="button" class="btn btn--primary" data-choice="yes">Accept</button>' +
      '<button type="button" class="btn btn--outline" data-choice="no">No thanks</button></div>';
    box.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-choice]');
      if (!btn) return;
      const choice = btn.getAttribute('data-choice');
      try { localStorage.setItem(CONSENT_KEY, choice); } catch (err) {}
      box.remove();
      if (choice === 'yes' && !analyticsOn) loadAnalytics();
      // Turning it off again takes effect on a fresh page load
      if (choice === 'no' && analyticsOn) window.location.reload();
    });
    document.body.appendChild(box);
  }

  if (GA_ID) {
    let choice = null;
    try { choice = localStorage.getItem(CONSENT_KEY); } catch (e) {}
    if (choice === 'yes') loadAnalytics();
    else if (choice !== 'no') showConsentBanner();

    document.querySelectorAll('[data-consent-change]').forEach((btn) => {
      btn.hidden = false;
      btn.addEventListener('click', showConsentBanner);
    });

    // Count clicks on the donation links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href*="justgiving.com"], a[href*="gofundme.com"]');
      if (link) track('donate_click', { link_url: link.href });
    });
  }

  // Thank-you pages: send the event once, only straight after a successful form.
  // The note is removed as it is read, so a reload or a direct visit sends nothing.
  const thanksEvent = document.body.getAttribute('data-thanks-event');
  if (thanksEvent) {
    try {
      if (sessionStorage.getItem('tcc-sent') === thanksEvent) {
        sessionStorage.removeItem('tcc-sent');
        track(thanksEvent, {});
      }
    } catch (e) {}
  }

  // Theme Toggle (Light / Dark Mode)
  const THEME_KEY = 'tcc-theme';
  const root = document.documentElement;
  // There are two theme buttons: one in the header, one inside the mobile menu
  const themeBtns = document.querySelectorAll('.theme-toggle');

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    themeBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Toggle dark mode');
    });
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch (e) {}

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  });

  const navToggle = document.querySelector('[data-nav-toggle]');
  const siteNav = document.querySelector('[data-site-nav]');
  const dropdownItems = document.querySelectorAll('[data-dropdown]');

  // Mobile drawer toggle
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Dropdown toggles (works for click on mobile & keyboard)
  dropdownItems.forEach((item) => {
    const btn = item.querySelector('[data-dropdown-btn]');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const wasOpen = item.classList.contains('is-open');

      dropdownItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('[data-dropdown-btn]');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !wasOpen);
      btn.setAttribute('aria-expanded', String(!wasOpen));
    });
  });

  // Close dropdowns / mobile menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdownItems.forEach((item) => {
        item.classList.remove('is-open');
        const btn = item.querySelector('[data-dropdown-btn]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (siteNav && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-dropdown]')) {
      dropdownItems.forEach((item) => {
        item.classList.remove('is-open');
        const btn = item.querySelector('[data-dropdown-btn]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Web3Forms AJAX submission handler
  const forms = document.querySelectorAll('[data-web3form]');
  forms.forEach((form) => {
    const statusEl = form.querySelector('[data-form-status]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const defaultBtnText = submitBtn ? submitBtn.textContent : 'Send Message';

    // Date fields marked data-from-today cannot be in the past
    form.querySelectorAll('input[type="date"][data-from-today]').forEach((input) => {
      const now = new Date();
      input.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    });

    // Show or hide fields that depend on another answer
    const dependents = form.querySelectorAll('[data-when]');
    function syncFields() {
      const data = new FormData(form);
      dependents.forEach((group) => {
        const value = data.get(group.getAttribute('data-when'));
        const show = group.getAttribute('data-show');
        group.hidden = show ? value !== show : value === group.getAttribute('data-hide');
        group.querySelector('input, select').disabled = group.hidden;
      });
    }
    form.addEventListener('change', syncFields);
    form.addEventListener('reset', () => setTimeout(syncFields));
    syncFields();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        const result = await response.json();

        if (response.ok && result.success) {
          form.reset();
          const eventName = form.getAttribute('data-event');
          const thanksPage = form.getAttribute('data-thanks');
          if (thanksPage) {
            // The thank-you page sends the event (only if analytics was accepted)
            try {
              if (analyticsOn) sessionStorage.setItem('tcc-sent', eventName);
            } catch (e) {}
            window.location.assign(thanksPage);
            return;
          }
          track(eventName, { form_page: window.location.pathname });
          if (statusEl) {
            statusEl.textContent = 'Thank you! Your message has been sent to Treak Community Centre.';
            statusEl.classList.add('is-visible', 'form-status--success');
          }
        } else {
          throw new Error(result.message || 'Submission failed.');
        }
      } catch (err) {
        if (statusEl) {
          statusEl.textContent = 'Sorry, something went wrong sending your message. Please try again or email info@treakcommunitycentre.org. What you typed is still in the form.';
          statusEl.classList.add('is-visible', 'form-status--error');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnText;
        }
      }
    });
  });
})();
