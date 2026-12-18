"use strict";

class ModalController {
  constructor(dialog) {
    if (!(dialog instanceof HTMLDialogElement)) {
      throw new TypeError("ModalController requires a dialog element.");
    }

    this.dialog = dialog;

    this.dialog.querySelectorAll("[data-modal-close]").forEach((button) => {
      button.addEventListener("click", () => this.close());
    });

    this.dialog.addEventListener("click", (event) => {
      if (event.target === this.dialog) {
        this.close();
      }
    });
  }

  open() {
    this.dialog.showModal();
  }

  close() {
    this.dialog.close();
  }
}

function getRequiredElement(selector, root = document) {
  const element = root.querySelector(selector);

  if (!element) {
    throw new Error(`Required modal element not found: ${selector}`);
  }

  return element;
}

const projectModalElement = getRequiredElement("#project-modal");
const projectModal = new ModalController(projectModalElement);
const projectDetails = {
  "quizhell": {
    description: "QuizHell is a web platform for creating and sharing quizzes that fight back with playful visual and audio Rage System pranks—such as moving buttons, fake countdowns, and trap questions—without altering real answers, scores, or timers.",
    highlights: [
      "Rage System with three difficulty levels (Mild, Annoying, Hell) and anti-repeat prank rules.",
      "Server-authoritative quiz engine handling timing, scoring, deadlines, resumable attempts, and hidden answer keys.",
      "Creator dashboard with MC/True-False builder, publish controls, filters, analytics, and zero-dependency .xlsx export.",
      "Security basics including password hashing, CSRF protection, rate limiting, prepared statements, and output escaping.",
      "Tools: PHP 8.1 (native), MySQL, JavaScript (ES modules), custom CSS, and PDO.",
    ],
    url: "https://github.com/nuggg13/QuizHell",
    linkLabel: "VIEW ON GITHUB",
    
  },
  "escape-from-budi": {
    description: "Game project published on itch.io (2025).",
    highlights: [
      "Published on itch.io in 2025.",
    ],
    url: "https://nugraha-abi-santana.itch.io/escape-from-budi",
    linkLabel: "VIEW ON ITCH.IO",
    displayUrl: "itch.io",
  },
  "bubble-soul": {
    description: "Bubble Soul is a platformer created for Global Game Jam 2025 around the theme \"Bubble\", where players guide a bubble searching for its true identity. Served as Game Designer in a team of five.",
    highlights: [
      "Concept & Theme Interpretation: Turned the \"Bubble\" theme into an identity-discovery story.",
      "Gameplay Design: Jump-based platforming with progression supporting the identity journey.",
      "Jam Collaboration: Delivered a playable game in ~5–7 days with a team of five.",
      "Tools: Godot Engine, Figma, and FigJam.",
    ],
    url: "https://globalgamejam.org/games/2025/bubble-soul-1",
    linkLabel: "VIEW ON GITHUB",
    
  },
  "umkmbid": {
    description: "UMKMBid is a dynamic investment marketplace built with Laravel and Tailwind CSS featuring an equity-based auction system connecting UMKM with competitive investors.",
    highlights: [
      "Equity Auction Engine: Real-time bidding system for funding requests, equity percentages, and minimum thresholds.",
      "Modern UI/UX Architecture: Responsive, mobile-first interface built with Tailwind CSS.",
      "Tools: Laravel (PHP), Tailwind CSS, MySQL, Eloquent ORM, and MVC Architecture.",
    ],
    url: "https://github.com/nuggg13/UMKMbid",
    linkLabel: "VIEW ON GITHUB",
    
  },
  "klinik-serbabisa": {
    description: "Klinik Serba Bisa is a web-based clinic management system built with Laravel 10 and MVC architecture to streamline patient care, medical staffing, and clinical records.",
    highlights: [
      "Role-Based Access Control (RBAC): Dedicated dashboards for Patients, Doctors, and Administrators.",
      "Automated Clinical Management: Real-time appointment scheduling, doctor availability tracking, and digital medical records.",
      "Optimized Data Architecture: Eloquent ORM and relational database for fast queries and data integrity.",
      "Reporting & Documentation: PDF generation (TCPDF/DomPDF) for digital prescriptions, patient reports, and invoices.",
      "Tools: Laravel 10 (PHP), MySQL, Tailwind CSS, Blade Templating, and TCPDF/DomPDF.",
    ],
    url: "https://github.com/nuggg13/Klinik-serbaBisa",
    linkLabel: "VIEW ON GITHUB",
    
  },
  "valter-2025": {
    description: "VALTER 2025 is a responsive, interactive web design competition website for HMJ Teknik Komputer Polsri that reached the finals. Worked as Front End Developer with a teammate.",
    highlights: [
      "Front End Development: Built with HTML, CSS, and JavaScript.",
      "Responsive Layout: Adapts cleanly from desktop to mobile.",
      "Interactive Navigation & Trailer Integration: Clear browsing and embedded competition trailer video.",
      "Finalist: Reached the finals in the Web Design category.",
      "Tools: HTML5, CSS3, JavaScript, Tailwind CSS, and Git & GitHub.",
    ],
    url: "https://github.com/ZAWARUNO/VALTER-2025",
    linkLabel: "VIEW ON GITHUB",
    
  },
  "the-last-seed": {
    description: "The Last Seed is a post-apocalyptic visual novel made for GameSeed 2024 following Timun Mas (\"Timas\") and Raya searching for the \"Seed of Life\" in AcT-0 with branching moral choices.",
    highlights: [
      "Team Leadership: Coordinated story, art, and programming from concept to submission under deadline.",
      "Game Design: Branching narrative and survival elements with consequences for characters and endings.",
      "Game Programming: Implemented story flow and choice logic in Ren'Py.",
      "Narrative Theme: Survival, moral dilemmas, and ecological themes.",
      "Tools: Ren'Py (Python).",
    ],
    url: "https://rpl-smkn4plg-neet.itch.io/the-last-seed",
    linkLabel: "VIEW ON GITHUB",
    
  },
  "watav": {
    description: "WatAV is an AI-powered smartwatch UI/UX concept designed for hands-free navigation, real-time map data, and place discovery on wearable screens.",
    highlights: [
      "AI-Driven Search: Personalized, context-aware location recommendations.",
      "Optimized Wearable Navigation: Compact map interface tailored for small smartwatch displays.",
      "Instant Place Insights: Ratings, operating hours, and venue details at a glance.",
      "Accessibility & Mobility: Hands-free interactions and responsive wearable design.",
      "Tools: Figma.",
    ],
    linkLabel: "VIEW ON GITHUB",
    
  },
  "sakamichi-oshi-generator": {
    description: "Web-based generator project hosted on GitHub Pages (2023).",
    highlights: [
      "Hosted on GitHub Pages (2023).",
    ],
    url: "https://nuggg13.github.io/oshi-generator/",
    linkLabel: "VIEW LIVE SITE",
    
  },
  "simple-finance-tracker": {
    description: "Simple finance tracking web app hosted on GitHub Pages (2023).",
    highlights: [
      "Hosted on GitHub Pages (2023).",
    ],
    url: "https://nuggg13.github.io/tempat-catat-keuangan-paling-simpel/",
    linkLabel: "VIEW LIVE SITE",
    
  },
  "it-festival-2023": {
    description: "Project created for the IT Festival MI Polsri event in 2023, hosted on GitHub Pages.",
    highlights: [
      "Hosted on GitHub Pages (2023).",
    ],
    url: "https://zawaruno.github.io/RPL-SMKN-4-PLG/",
    linkLabel: "VIEW LIVE SITE",
    
  },
};

const projectNumber = getRequiredElement("[data-project-number]", projectModalElement);
const projectTitle = getRequiredElement("[data-project-title]", projectModalElement);
const projectDescription = getRequiredElement("[data-project-description]", projectModalElement);
const projectHighlightsSection = getRequiredElement(
  "[data-project-highlights-section]",
  projectModalElement
);
const projectHighlights = getRequiredElement("[data-project-highlights]", projectModalElement);
const projectAction = getRequiredElement("[data-project-action]", projectModalElement);
const projectLink = getRequiredElement("[data-project-link]", projectModalElement);
const projectUrl = getRequiredElement("[data-project-url]", projectModalElement);

function populateProjectModal(trigger) {
  const card = trigger.closest(".project-card");

  if (!card) {
    throw new Error("Project view button must be inside a project card.");
  }

  projectNumber.textContent = getRequiredElement(".project-card__index", card).textContent.trim();
  projectTitle.textContent = getRequiredElement(".project-card__title", card).textContent.trim();

  const details = projectDetails[trigger.dataset.project] ?? {};
  const description = details.description?.trim() ?? "";
  projectDescription.textContent = description;
  projectDescription.hidden = description.length === 0;

  const highlights = details.highlights ?? [];

  if (!Array.isArray(highlights) || highlights.some((item) => typeof item !== "string")) {
    throw new TypeError(`Project highlights must be an array of strings: ${trigger.dataset.project}`);
  }

  const visibleHighlights = highlights.map((item) => item.trim()).filter(Boolean);
  projectHighlights.replaceChildren(
    ...visibleHighlights.map((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    })
  );
  projectHighlightsSection.hidden = visibleHighlights.length === 0;

  const url = details.url?.trim() ?? "";

  if (url) {
    let parsedUrl;

    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error(`Project URL must be an absolute HTTP or HTTPS URL: ${url}`);
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      throw new Error(`Project URL must use HTTP or HTTPS: ${url}`);
    }

    projectLink.href = parsedUrl.href;
    projectLink.textContent = details.linkLabel?.trim() || "VIEW PROJECT";
    projectUrl.textContent = details.displayUrl?.trim() || parsedUrl.host + parsedUrl.pathname;
    projectAction.hidden = false;
  } else {
    projectLink.removeAttribute("href");
    projectLink.textContent = "";
    projectUrl.textContent = "";
    projectAction.hidden = true;
  }
}

document.querySelectorAll(".project-card__btn[data-project]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    populateProjectModal(trigger);
    projectModal.open();
  });
});

const certificationModalElement = getRequiredElement("#certification-modal");
const certificationModal = new ModalController(certificationModalElement);
const certificationNumber = getRequiredElement(
  "[data-certification-number]",
  certificationModalElement
);
const certificationTitle = getRequiredElement(
  "[data-certification-title]",
  certificationModalElement
);
const certificationIssuer = getRequiredElement(
  "[data-certification-issuer]",
  certificationModalElement
);
const certificationImage = getRequiredElement(
  "[data-certification-image]",
  certificationModalElement
);

document.querySelectorAll(".cert-item__trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".cert-item");

    if (!item) {
      throw new Error("Certificate image button must be inside a certificate item.");
    }

    const thumbnail = getRequiredElement("img", trigger);

    certificationNumber.textContent = getRequiredElement(
      ".cert-item__index",
      item
    ).textContent.trim();
    certificationTitle.textContent = getRequiredElement(
      ".cert-item__title",
      item
    ).textContent.trim();
    certificationIssuer.textContent = getRequiredElement(
      ".cert-item__issuer",
      item
    ).textContent.trim();
    certificationImage.src = thumbnail.currentSrc || thumbnail.src;
    certificationImage.alt = thumbnail.alt;
    certificationModal.open();
  });
});
