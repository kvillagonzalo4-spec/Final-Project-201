// ===========================
// NAVBAR — navbar.js
// Handles: sticky shadow, active link on scroll, hamburger toggle
// ===========================

const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');
const allLinks   = document.querySelectorAll('.nav-links a');
const sections   = document.querySelectorAll('section[id]');

// --- Sticky shadow on scroll ---
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightActiveLink();
});

// --- Highlight active nav link based on scroll position ---
function highlightActiveLink() {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  allLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// --- Hamburger toggle ---
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// --- Close mobile menu when a link is clicked ---
allLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Run once on page load
highlightActiveLink();