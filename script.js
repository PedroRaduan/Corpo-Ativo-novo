document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
  document.documentElement.classList.add("motion-ready");
}

// Edite estes dados quando tiver telefone, WhatsApp e Instagram definitivos.
const CONTACT = {
  phoneDisplay: "(17) 00000-0000",
  phoneHref: "tel:+5517000000000",
  whatsappDisplay: "(17) 00000-0000",
  whatsappNumber: "5517000000000",
  instagramUser: "CorpoAtivoMirassol",
};

const makeWhatsAppLink = (message) => {
  const text = message || "Olá! Quero conhecer a Corpo Ativo.";
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

const showElementsWithoutMotion = (items) => {
  items.forEach((item) => item.classList.add("is-visible"));
};

const setupRevealFallback = (items) => {
  if (!("IntersectionObserver" in window)) {
    showElementsWithoutMotion(items);
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  items.forEach((item) => revealObserver.observe(item));
};

const setupGsapMotion = (items) => {
  if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return false;

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("gsap-ready");

  const batchSelector = ".quick-grid div, .benefit-card, .service-card, .plan-card, .pool-feature-grid div, .contact-card";
  const batchItems = gsap.utils.toArray(batchSelector);
  const singleItems = items.filter((item) => !item.matches(batchSelector));

  gsap.set(singleItems, { autoAlpha: 0, y: 30 });
  singleItems.forEach((item, index) => {
    const isHeroItem = Boolean(item.closest(".hero"));

    gsap.to(item, {
      autoAlpha: 1,
      y: 0,
      duration: isHeroItem ? 0.95 : 0.78,
      delay: isHeroItem ? index * 0.12 : 0,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: isHeroItem ? "top 96%" : "top 86%",
        once: true,
      },
    });
  });

  gsap.set(batchItems, { autoAlpha: 0, y: 24 });
  ScrollTrigger.batch(batchItems, {
    start: "top 88%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.68,
        ease: "power2.out",
        stagger: 0.08,
      });
    },
  });

  gsap.matchMedia().add("(min-width: 901px)", () => {
    gsap.to(".hero-card", {
      y: -34,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    gsap.to(".hero", {
      backgroundPosition: "50% 62%",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    gsap.to(".pool-photo-panel", {
      y: -48,
      ease: "none",
      scrollTrigger: {
        trigger: ".pool-showcase",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.7,
      },
    });

    gsap.to(".photo-slot", {
      backgroundPosition: "50% 36%",
      ease: "none",
      scrollTrigger: {
        trigger: ".about-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.75,
      },
    });
  });

  const featuredPlan = document.querySelector(".plan-card.featured");
  if (featuredPlan) {
    gsap.fromTo(
      featuredPlan,
      { boxShadow: "0 30px 90px rgba(21, 22, 26, 0.22)" },
      {
        boxShadow: "0 36px 110px rgba(240, 234, 31, 0.24)",
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: featuredPlan,
          start: "top 70%",
          toggleActions: "play reverse play reverse",
        },
      }
    );
  }

  if ("IntersectionObserver" in window) {
    const visibilityGuard = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          gsap.to(entry.target, {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            overwrite: "auto",
          });
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach((item) => visibilityGuard.observe(item));
  }

  requestAnimationFrame(() => ScrollTrigger.refresh());
  window.setTimeout(() => ScrollTrigger.refresh(), 450);
  window.addEventListener("load", () => ScrollTrigger.refresh());
  return true;
};

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    menuToggle?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    navMenu?.classList.remove("is-open");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    navMenu?.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeId);
        });
      });
    },
    { rootMargin: "-42% 0px -50% 0px", threshold: 0.01 }
  );

  sections.forEach((section) => activeObserver.observe(section));

  const revealItems = [...document.querySelectorAll(".reveal")];
  if (prefersReducedMotion) {
    showElementsWithoutMotion(revealItems);
  } else if (!setupGsapMotion(revealItems)) {
    setupRevealFallback(revealItems);
  }

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.setAttribute("href", makeWhatsAppLink(link.dataset.message));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.setAttribute("href", CONTACT.phoneHref);
  });

  document.querySelectorAll("[data-phone-text]").forEach((item) => {
    item.textContent = CONTACT.phoneDisplay;
  });

  document.querySelectorAll("[data-whatsapp-text]").forEach((item) => {
    item.textContent = CONTACT.whatsappDisplay;
  });

  const instagramHref = `https://www.instagram.com/${CONTACT.instagramUser}/`;

  document.querySelectorAll("[data-instagram-link]").forEach((link) => {
    link.setAttribute("href", instagramHref);
  });

  document.querySelectorAll("[data-instagram-text]").forEach((item) => {
    item.textContent = `@${CONTACT.instagramUser}`;
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
});
