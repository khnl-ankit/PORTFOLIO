(() => {
  "use strict";

  const CASE_STUDIES = {
    vespera: {
      meta: "2026 — UI/UX Design & Frontend",
      title: "Vespera — Wealth & Portfolio Analytics",
      subtitle:
        "Transforming dense multi-currency treasury spreadsheets into an approachable, keyboard-driven dark workspace.",
      stats: [
        { value: "-38%", label: "Task completion time" },
        { value: "4.9/5", label: "User clarity score" },
        { value: "60fps", label: "Canvas chart rendering" },
      ],
      challenge:
        "Portfolio managers had to switch between four disconnected tools to monitor asset allocation, FX exposure, and daily cashflow. Dense tables caused visual fatigue during long market sessions.",
      solution:
        "Conducted contextual interviews with 14 analysts, then designed a calm obsidian color palette with semantic contrast ratios (WCAG AA) and a progressive-disclosure layout. Built custom interactive SVG/Canvas sparklines and a Cmd+K command palette in vanilla TypeScript.",
      deliverables: [
        "User Research",
        "Information Architecture",
        "Figma Prototype",
        "Responsive UI",
        "Keyboard Navigation",
      ],
    },
    kinetix: {
      meta: "2025 — Design System & Engineering",
      title: "Kinetix UI — Modular Design System",
      subtitle:
        "A unified token architecture and 42 accessible UI primitives bridging design and engineering teams.",
      stats: [
        { value: "42", label: "Production primitives" },
        { value: "52%", label: "Faster UI handoff" },
        { value: "100%", label: "WCAG 2.1 AA audited" },
      ],
      challenge:
        "Three product squads were maintaining inconsistent buttons, modals, and spacing scales, leading to visual drift and duplicated CSS across repositories.",
      solution:
        "Defined a three-tier semantic token structure (core, semantic, component) synchronized between Figma Variables and CSS custom properties. Documented interactive states, focus rings, and reduced-motion variants for every component.",
      deliverables: [
        "Design Tokens",
        "Component Library",
        "Accessibility Audit",
        "Figma Variables",
        "Documentation",
      ],
    },
    monolith: {
      meta: "2025 — Editorial Web & Art Direction",
      title: "Monolith — Architectural Journal",
      subtitle:
        "A digital reading publication pairing classic editorial typography with modern responsive CSS grids.",
      stats: [
        { value: "3m 40s", label: "Avg. article read time" },
        { value: "99", label: "Lighthouse performance" },
        { value: "+64%", label: "Issue completion rate" },
      ],
      challenge:
        "Longform architecture essays often lose their print-like pacing on mobile and desktop screens, becoming cramped or visually noisy.",
      solution:
        "Crafted a 12-column Swiss grid with fluid typographic scales (clamp), subtle chapter progress markers, and image-caption pairing that adapts gracefully from 360px phones to 4K monitors.",
      deliverables: [
        "Art Direction",
        "Editorial Typography",
        "CSS Subgrid Layout",
        "Scroll Choreography",
      ],
    },
    aura: {
      meta: "2024 — Interactive UI & Motion",
      title: "Aura — Spatial Audio Web Studio",
      subtitle:
        "A hardware-inspired browser synthesizer engineered around tactile pointer interactions and real-time audio.",
      stats: [
        { value: "<12ms", label: "Input-to-audio latency" },
        { value: "60fps", label: "Waveform visualizer" },
        { value: "0 deps", label: "Pure Web APIs" },
      ],
      challenge:
        "Web audio tools frequently feel clinical and unintuitive, with tiny sliders that are difficult to control accurately using a trackpad or touch screen.",
      solution:
        "Designed oversized skeuomorphic-minimalist rotary dials supporting vertical drag gestures, fine-tune Shift modifiers, and real-time Web Audio API oscillators visualized on an animated HTML5 canvas.",
      deliverables: [
        "Interaction Design",
        "Web Audio API",
        "HTML5 Canvas",
        "Micro-Interactions",
      ],
    },
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Current Year */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Dark / Light Theme Switcher */
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const mockupThemeBtn = document.getElementById("mockupThemeBtn");
  const mockupVariantLabel = document.getElementById("mockupVariantLabel");

  const getActiveTheme = () =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

  const applyTheme = (theme, persist = false) => {
    const isLight = theme === "light";
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
    if (themeLabel) {
      themeLabel.textContent = isLight ? "Dark" : "Light";
    }
    if (mockupVariantLabel) {
      mockupVariantLabel.textContent = isLight ? "Variant / Light" : "Variant / Dark";
    }
    if (persist) {
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch {
        /* ignore storage restrictions */
      }
    }
  };

  applyTheme(getActiveTheme(), false);

  const toggleTheme = () => {
    const nextTheme = getActiveTheme() === "light" ? "dark" : "light";
    applyTheme(nextTheme, true);
    showToast(nextTheme === "light" ? "White theme enabled" : "Dark theme enabled");
  };

  themeToggle?.addEventListener("click", toggleTheme);
  mockupThemeBtn?.addEventListener("click", toggleTheme);

  /* Scroll Progress Bar */
  const scrollProgress = document.getElementById("scrollProgress");
  const updateScrollProgress = () => {
    if (!scrollProgress) return;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
    scrollProgress.style.width = `${(ratio * 100).toFixed(2)}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* Ambient Cursor Glow */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && !prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") {
          cursorGlow.style.opacity = "0";
          return;
        }
        cursorGlow.style.opacity = "1";
        cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }

  /* Scroll Reveal Observer */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute("data-delay") || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Mobile Navigation Drawer */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const setMobileMenu = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNav.setAttribute("aria-hidden", String(!open));
    mobileNav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  /* Project Category Filtering */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* Case Study Modal Drawer */
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalStats = document.getElementById("modalStats");
  const modalChallenge = document.getElementById("modalChallenge");
  const modalSolution = document.getElementById("modalSolution");
  const modalDeliverables = document.getElementById("modalDeliverables");

  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const data = CASE_STUDIES[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;

    modalStats.replaceChildren(
      ...data.stats.map((item) => {
        const statDiv = document.createElement("div");
        const val = document.createElement("span");
        val.className = "modal-stat-value";
        val.textContent = item.value;

        const lbl = document.createElement("span");
        lbl.className = "modal-stat-label";
        lbl.textContent = item.label;

        statDiv.append(val, lbl);
        return statDiv;
      })
    );

    modalDeliverables.replaceChildren(
      ...data.deliverables.map((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        return span;
      })
    );

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl instanceof HTMLElement) {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.getAttribute("data-open-project"));
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setMobileMenu(false);
    }
  });

  /* Toast Helper */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  };

  /* Copy Email Button */
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyBtnText = document.getElementById("copyBtnText");
  const emailText = document.getElementById("emailText");

  copyBtn?.addEventListener("click", async () => {
    const email = emailText?.textContent?.trim() || "hello@ankitkhanal.dev";
    try {
      await navigator.clipboard.writeText(email);
      if (copyBtnText) copyBtnText.textContent = "Copied!";
      showToast("Email copied to clipboard");
      window.setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = "Copy Email";
      }, 2000);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  /* Contact Form Validation & Formspree Submission */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const messageInput = document.getElementById("messageInput");
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";

    if (!name || !email || !message) {
      if (formStatus) {
        formStatus.textContent = "Please fill in your name, email, and project brief.";
        formStatus.classList.add("error");
      }
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      if (formStatus) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("error");
      }
      emailInput?.focus();
      return;
    }

    const originalLabel = submitBtn?.textContent || "Send Inquiry";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }
    if (formStatus) {
      formStatus.classList.remove("error");
      formStatus.textContent = "";
    }

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method || "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.classList.remove("error");
          formStatus.textContent = `Thanks, ${name}! Your message has been sent.`;
        }
        showToast("Message sent!");
        contactForm.reset();
      } else {
        const data = await response.json().catch(() => null);
        const apiError = data?.errors?.map((err) => err.message).join(", ");
        if (formStatus) {
          formStatus.classList.add("error");
          formStatus.textContent =
            apiError || "Something went wrong while sending. Please try again.";
        }
        showToast("Failed to send message");
      }
    } catch {
      if (formStatus) {
        formStatus.classList.add("error");
        formStatus.textContent =
          "Network error. Please check your connection or email ankiya91@gmail.com directly.";
      }
      showToast("Network error");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
})();
