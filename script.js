(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fallback: show all content when GSAP/ScrollTrigger fail to load from CDN.
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    document.documentElement.classList.add("no-gsap");
    document.querySelectorAll(".bar span").forEach((bar) => {
      bar.style.width = bar.dataset.width || "0%";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling via Lenis, synced with GSAP ScrollTrigger.
  let lenis = null;
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor navigation for the navbar and hero CTA.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      if (link.classList.contains("skip-link")) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ===== Scroll progress bar =====
  gsap.to(".scroll-progress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.2 }
  });

  if (reducedMotion) {
    document.getElementById("typing").textContent = "Web Developer";
    gsap.set(".reveal-left, .reveal-right, .about-title, .about-item", { opacity: 1, x: 0, y: 0 });
    gsap.set(".bar span", { width: (i, el) => el.dataset.width });
    window.addEventListener("load", () => {
      document.body.style.background = "#f8f8f8";
      gsap.set("#loader", { display: "none" });
    });
    return;
  }

  // ===== Loader =====
  window.addEventListener("load", () => {
    document.body.style.background = "#f8f8f8";

    gsap.timeline()
      .to(".line", { width: "100%", duration: 1.5, ease: "power2.inOut" })
      .to("#loader", {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => gsap.set("#loader", { display: "none" })
      });
  });

  // ===== Hero intro =====
  gsap.timeline()
    .from(".nav-box", { y: -50, opacity: 0, duration: 1 })
    .from(".hero-left h1", { y: 80, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=0.5")
    .from("#typing", { y: 50, opacity: 0, duration: 1, onComplete: startTyping }, "-=0.8")
    .from(".hero-left > p", { y: 30, opacity: 0, duration: 1 }, "-=0.8")
    .from(".btn-group", { y: 30, opacity: 0, duration: 1 }, "-=0.7")
    .from(".now-building", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
    .from(".circle", { scale: 0.7, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=1");

  // ===== Typing effect =====
  function startTyping() {
    const el = document.getElementById("typing");
    const texts = ["Web Developer", "Mahasiswa", "Creative Coder"];
    let index = 0;
    let length = 0;
    let deleting = false;

    function tick() {
      const text = texts[index];

      if (!deleting) {
        length += 1;
        el.textContent = text.slice(0, length);
        if (length >= text.length) {
          deleting = true;
          window.setTimeout(tick, 700);
          return;
        }
        window.setTimeout(tick, 100);
      } else {
        length -= 1;
        el.textContent = text.slice(0, length);
        if (length <= 0) {
          deleting = false;
          index = (index + 1) % texts.length;
          window.setTimeout(tick, 300);
          return;
        }
        window.setTimeout(tick, 50);
      }
    }

    tick();
  }

  // ===== Project reveals =====
  gsap.utils.toArray(".reveal-left, .reveal-right").forEach((el) => {
    const fromX = el.classList.contains("reveal-left") ? -80 : 80;
    gsap.fromTo(el,
      { x: fromX, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // ===== Parallax =====
  gsap.to(".hero-left", {
    y: -50,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  gsap.to(".circle", {
    y: 80,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  gsap.to(".about-image", {
    y: -40,
    scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true }
  });

  // ===== Timeline progress line =====
  gsap.fromTo(".timeline-line",
    { scaleY: 0 },
    {
      scaleY: 1,
      transformOrigin: "top",
      ease: "none",
      scrollTrigger: { trigger: ".timeline", start: "top 80%", end: "bottom 20%", scrub: true }
    }
  );

  // ===== Section fade on scroll =====
  gsap.utils.toArray("section").forEach((section) => {
    if (section.classList.contains("about")) return;

    gsap.fromTo(section,
      { opacity: 1, y: 0, scale: 1 },
      {
        opacity: 0.2,
        y: -80,
        scale: 0.96,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true }
      }
    );
  });

  // ===== About entrance =====
  gsap.fromTo(".about-title",
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: { trigger: ".about-title", start: "top 75%", toggleActions: "play none none reverse" }
    }
  );

  gsap.fromTo(".about-item",
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.1,
      stagger: 0.4,
      ease: "power2.out",
      scrollTrigger: { trigger: ".about-content", start: "top 70%", toggleActions: "play none none reverse" }
    }
  );

  // ===== Skill bars =====
  gsap.fromTo(".bar span",
    { width: "0%" },
    {
      width: (i, el) => el.dataset.width,
      duration: 1.5,
      ease: "power2.out",
      stagger: 0.2,
      scrollTrigger: { trigger: ".skills", start: "top 85%", toggleActions: "play reverse play reverse" }
    }
  );

  // ===== Active nav indicator =====
  const navLinks = document.querySelectorAll(".nav-link");
  const indicator = document.querySelector(".nav-indicator");

  function setActive(id) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

      if (isActive && indicator && window.innerWidth > 600) {
        const rect = link.getBoundingClientRect();
        const parentRect = link.closest(".nav-box").getBoundingClientRect();
        indicator.style.width = `${rect.width}px`;
        indicator.style.left = `${rect.left - parentRect.left}px`;
      }
    });
  }

  document.querySelectorAll("section").forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onEnter: () => setActive(section.id),
      onEnterBack: () => setActive(section.id)
    });
  });

  window.addEventListener("resize", () => {
    const active = document.querySelector(".nav-link.active");
    if (active) setActive(active.getAttribute("href").slice(1));
  });
})();
