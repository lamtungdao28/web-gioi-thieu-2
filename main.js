// ─── Scroll Reveal ───────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));

(function () {
  const video = document.querySelector('.video-embed video');
  if (!video) return;

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        video.play().catch(() => {
          // Some browsers still block autoplay until the user interacts.
        });
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 });

  videoObserver.observe(video);
})();

(function () {
  // Scope everything inside this section so it never conflicts
  // with other elements on the page
  const section = document.getElementById('sk-event');
  if (!section) return;

  const tabs = section.querySelectorAll('.sk-tab');
  const panels = section.querySelectorAll('.sk-panel');
  const cta = section.querySelector('.sk-cta');
  const registerForm = section.querySelector('#sk-register-form');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      // Remove active from all tabs and panels in THIS section only
      tabs.forEach(function (t) { t.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });

      // Activate the clicked tab
      tab.classList.add('active');

      // Activate the matching panel (scoped to this section)
      const targetId = tab.getAttribute('data-target');
      const panel = section.querySelector('#' + targetId);
      if (panel) panel.classList.add('active');
    });
  });

  if (cta && registerForm) {
    cta.addEventListener('click', function (event) {
      event.preventDefault();
      registerForm.classList.add('active');
    });
  }
})();
(function () {
  // Touch / click support for mobile: toggle active class
  document.querySelectorAll('.tl2-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var isActive = item.classList.contains('active');
      // Close all others
      document.querySelectorAll('.tl2-item').forEach(function (i) {
        i.classList.remove('active');
      });
      // Toggle this one
      if (!isActive) item.classList.add('active');
    });
  });
})();
