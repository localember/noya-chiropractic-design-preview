(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
  }

  document.querySelectorAll('.nav-parent').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var li = btn.parentElement;
      var isDesktop = window.matchMedia('(min-width: 1120px)').matches;
      if (isDesktop) {
        // Keep hover behavior on desktop; click toggles for keyboard users.
        e.preventDefault();
      } else {
        e.preventDefault();
      }
      var open = li.classList.contains('is-open');
      document.querySelectorAll('.nav-list > li.is-open').forEach(function (other) {
        if (other !== li) {
          other.classList.remove('is-open');
          var b = other.querySelector('.nav-parent');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      li.classList.toggle('is-open', !open);
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('.nav, .nav-toggle')) return;
    document.querySelectorAll('.nav-list > li.is-open').forEach(function (li) {
      li.classList.remove('is-open');
      var b = li.querySelector('.nav-parent');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.nav-list > li.is-open').forEach(function (li) {
      li.classList.remove('is-open');
      var b = li.querySelector('.nav-parent');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
    if (toggle && nav) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });
})();
