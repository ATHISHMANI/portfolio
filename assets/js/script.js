// ===============================
// Typing Animation for Hero Text
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const typed = document.getElementById("typed");
  const phrases = [
    "Data Analyst",
    "Business Intelligence Analyst",
    "Data Visualization Specialist"
  ];
  let i = 0, j = 0, isDeleting = false;

  function typeEffect() {
    const current = phrases[i];
    if (isDeleting) {
      typed.textContent = current.substring(0, j--);
    } else {
      typed.textContent = current.substring(0, j++);
    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && j === current.length + 1) {
      isDeleting = true;
      speed = 800; // pause before deleting
    } else if (isDeleting && j === 0) {
      isDeleting = false;
      i = (i + 1) % phrases.length;
      speed = 400; // pause before typing next
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
});

// ===============================
// Scroll Animation (Fade-in Effect)
// ===============================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

// Apply scroll animation to Experience section
const experienceElements = document.querySelectorAll('.experience-card');
experienceElements.forEach(el => observer.observe(el));

// Apply scroll animation to Contact section
const contactElements = document.querySelectorAll('.contact-info, .contact-form');
contactElements.forEach(el => observer.observe(el));

// (Optional) Reuse for future sections like Projects
const projectElements = document.querySelectorAll('.project-card');
projectElements.forEach(el => observer.observe(el));


// Sticky header transparency on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
