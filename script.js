// ===== AOS INIT =====
AOS.init({
  duration: 800,
  offset: 80,
  once: true,
  easing: "ease-out-cubic",
});

// ===== NAVBAR STICKY + SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  if (window.scrollY > 400) {
    backTop.classList.add("visible");
  } else {
    backTop.classList.remove("visible");
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ===== BACK TO TOP =====
backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
  const target = parseFloat(counter.getAttribute("data-target"));
  const isFloat = target % 1 !== 0;
  const duration = 2000;
  const stepTime = 16;
  const steps = duration / stepTime;
  let current = 0;
  const increment = target / steps;

  const updateCounter = () => {
    current += increment;
    if (current >= target) {
      counter.textContent = isFloat ? target.toFixed(1) : Math.floor(target);
      return;
    }
    counter.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
    requestAnimationFrame(updateCounter);
  };

  updateCounter();
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        if (!counter.dataset.animated) {
          counter.dataset.animated = "true";
          animateCounter(counter);
        }
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((counter) => counterObserver.observe(counter));

// ===== FAQ ACCORDION =====
const accordionBtns = document.querySelectorAll(".accordion-btn");

accordionBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".accordion-item").forEach((el) => {
      el.classList.remove("active");
    });

    if (!isActive) {
      item.classList.add("active");
    }
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 10;
      const top =
        targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});
