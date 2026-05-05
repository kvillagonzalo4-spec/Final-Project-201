// ===========================
// ANIMATIONS — animations.js
// Handles: fade-in sections on scroll using IntersectionObserver
// ===========================

const fadeElements = document.querySelectorAll('.fade-in');

// If IntersectionObserver is not supported, just show everything
if (!('IntersectionObserver' in window)) {
  fadeElements.forEach(el => el.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px 0px 0px'
  });

  fadeElements.forEach(el => observer.observe(el));
}

// Fallback: also check on scroll manually for local file compatibility
function checkVisibility() {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= windowHeight * 0.95) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('resize', checkVisibility);

// Run once immediately on load
checkVisibility();