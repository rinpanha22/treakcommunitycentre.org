/**
 * Treak Community Centre — Main Navigation, Theme Toggle & Form Script
 */
(function () {
  // Theme Toggle (Light / Dark Mode)
  const THEME_KEY = 'tcc-theme';
  const root = document.documentElement;

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  const savedTheme = getSavedTheme();
  const initialTheme = savedTheme || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme);

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-theme-toggle]');
    if (!toggleBtn) return;
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    saveTheme(nextTheme);
    applyTheme(nextTheme);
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
          if (statusEl) {
            statusEl.textContent = 'Thank you! Your message has been sent to Treak Community Centre.';
            statusEl.classList.add('is-visible', 'form-status--success');
          }
        } else {
          throw new Error(result.message || 'Submission failed.');
        }
      } catch (err) {
        if (statusEl) {
          statusEl.textContent = 'Sorry, something went wrong sending your message. Please try again or email salin@concertcambodia.org directly.';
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
