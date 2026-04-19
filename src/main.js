import ScrollReveal from "scrollreveal";

/* ===========================
   ScrollReveal Configuration
=========================== */

const sr = ScrollReveal({
  origin: "bottom",
  distance: "40px",
  duration: 700,
  easing: "ease-out",
  reset: false
});

/* ===========================
   ScrollReveal Animations
=========================== */

// Header
sr.reveal("header", {
  origin: "top"
});

// Profile
sr.reveal(".profile-container", {
  origin: "right"
});

// Group Section (datas + profiles/projects wrapper)
sr.reveal(".group-sec-container", {
  origin: "left"
});

// Datas section
sr.reveal(".datas-container", {
  origin: "top"
});

sr.reveal(".datas-card", {
  interval: 150,
  scale: 0.9
});

// Profiles section → RIGHT
sr.reveal(".profiles-sec-container", {
  origin: "right"
});

// Projects section → LEFT
sr.reveal(".projects-sec-container", {
  origin: "left"
});

// Frameworks section → RIGHT
sr.reveal(".frameworks-sec-container", {
  origin: "right"
});

// Framework icons
sr.reveal(".frameworks-sec-image img", {
  interval: 80,
  scale: 0.85
});

// Contact section → LEFT
sr.reveal(".contactme-sec-container", {
  origin: "left"
});

// Social icons
sr.reveal(".profiles-sec-icon", {
  interval: 100,
  scale: 0.8
});

const counters = document.querySelectorAll('.counter');

const animateCounter = (counter) => {
  const target = +counter.dataset.target;
  const hasPlus = counter.dataset.plus === "true";
  let current = 0;

  const duration = 1500;
  const stepTime = Math.max(Math.floor(duration / target), 20);

  const timer = setInterval(() => {
    current++;

    counter.textContent = hasPlus ? `+${current}` : current;

    if (current >= target) {
      counter.textContent = hasPlus ? `+${target}` : target;
      clearInterval(timer);
    }
  }, stepTime);
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach(counter => observer.observe(counter));


