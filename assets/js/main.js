/**
 * Treak Community Centre — Main Navigation, Theme Toggle & Form Script
 */
(function () {
  // Theme Toggle (Light / Dark Mode — matching Demo1)
  const THEME_KEY = 'tcc-theme';
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', 'true');
        themeBtn.setAttribute('aria-label', 'Switch to light mode');
      }
    } else {
      root.removeAttribute('data-theme');
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', 'false');
        themeBtn.setAttribute('aria-label', 'Toggle dark mode');
      }
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch (e) {}

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  }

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
