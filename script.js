"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supportsIntersectionObserver = "IntersectionObserver" in window;

if (!reducedMotion && document.querySelector(".hero")) {
  document.documentElement.classList.add("has-hero-entrance");
}

if (!reducedMotion && supportsIntersectionObserver) {
  const revealTargets = document.querySelectorAll(
    "#home, #about, #skills, #experience, #projects, #certifications, #contact, " +
      ".about-card, .skills-group, .project-card, .cert-item"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");

    const bounds = target.getBoundingClientRect();
    const isInViewport = bounds.top < window.innerHeight && bounds.bottom > 0;

    if (isInViewport) {
      target.classList.add("is-visible");
    } else {
      revealObserver.observe(target);
    }
  });
}

const aboutPhoto = document.querySelector(".about-card__photo");
const aboutCard = aboutPhoto?.closest(".about-card");

if (!reducedMotion && supportsIntersectionObserver && aboutPhoto && aboutCard) {
  aboutPhoto.classList.add("photo-reveal");

  const bounds = aboutCard.getBoundingClientRect();
  const isInViewport = bounds.top < window.innerHeight && bounds.bottom > 0;

  if (isInViewport) {
    aboutPhoto.classList.add("is-photo-visible");
  } else {
    const photoObserver = new IntersectionObserver(
      ([entry], observer) => {
        if (entry.isIntersecting) {
          aboutPhoto.classList.add("is-photo-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    photoObserver.observe(aboutCard);
  }
}

if (supportsIntersectionObserver) {
  const navLinks = document.querySelectorAll(".navbar__link[href^='#']");
  const navSections = ["home", "about", "skills", "experience", "projects", "certifications", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      const currentEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];

      if (!currentEntry) {
        return;
      }

      const currentSection = currentEntry.target.id === "skills" ? "about" : currentEntry.target.id;

      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${currentSection}`;
        link.classList.toggle("navbar__link--active", isCurrent);

        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    }
  );

  navSections.forEach((section) => navObserver.observe(section));
}

const backToTop = document.querySelector(".back-to-top");
const homeSection = document.getElementById("home");

if (supportsIntersectionObserver && backToTop && homeSection) {
  const backToTopObserver = new IntersectionObserver(([entry]) => {
    const isVisible = !entry.isIntersecting;

    backToTop.classList.toggle("is-visible", isVisible);
    backToTop.setAttribute("aria-hidden", String(!isVisible));
    backToTop.tabIndex = isVisible ? 0 : -1;
  });

  backToTopObserver.observe(homeSection);
}
