// ===========================
// SKILLS — skills.js
// Handles: animate skill progress bars when skills section is visible
// ===========================

const skillsSection = document.getElementById('skills');
const skillFills    = document.querySelectorAll('.skill-fill');

let animated = false; // Only run once

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !animated) {
      animated = true;
      animateSkillBars();
      skillsObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3
});

skillsObserver.observe(skillsSection);

// Fill each skill bar to its target width
function animateSkillBars() {
  skillFills.forEach((bar, index) => {
    const targetWidth = bar.getAttribute('data-width');

    // Stagger each bar slightly for a nice cascading effect
    setTimeout(() => {
      bar.style.width = targetWidth + '%';
    }, index * 150);
  });
}