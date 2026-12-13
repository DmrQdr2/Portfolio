(function () {
  'use strict';

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  var stored = localStorage.getItem('theme');

  if (stored === 'light' || stored === 'dark') {
    root.setAttribute('data-theme', stored);
  }

  function updateToggleLabel() {
    var current = root.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  }
  updateToggleLabel();

  themeToggle.addEventListener('click', function () {
    var current = root.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateToggleLabel();
  });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById('navToggle');
  var navRight = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    var isOpen = navRight.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navRight.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      navRight.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById('copyEmail');
  var copyLabel = document.getElementById('copyEmailLabel');

  if (copyBtn) {
    var originalText = copyLabel.textContent;
    var email = copyBtn.getAttribute('data-email');

    copyBtn.addEventListener('click', function () {
      function showCopied() {
        copyLabel.textContent = 'Copied — ' + email;
        setTimeout(function () {
          copyLabel.textContent = originalText;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(function () {
          window.location.href = 'mailto:' + email;
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  }
})();
