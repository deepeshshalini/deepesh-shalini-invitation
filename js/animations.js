/* Decorative motion: petals, particles, scroll reveals, and a light parallax. */
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  function spawnPetals(container, count) {
    if (!container || reduced) return;
    for (let index = 0; index < count; index += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--s", `${8 + Math.random() * 11}px`);
      petal.style.setProperty("--d", `${10 + Math.random() * 9}s`);
      petal.style.setProperty("--delay", `${-Math.random() * 14}s`);
      petal.style.setProperty("--drift", `${-50 + Math.random() * 100}px`);
      petal.style.setProperty("--spin", `${160 + Math.random() * 260}deg`);
      container.appendChild(petal);
    }
  }

  function spawnParticles(container, count) {
    if (!container || reduced) return;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.setProperty("--s", `${2 + Math.random() * 3}px`);
      particle.style.setProperty("--d", `${2.4 + Math.random() * 3.2}s`);
      particle.style.setProperty("--delay", `${Math.random() * 3}s`);
      container.appendChild(particle);
    }
  }

  function revealHero() {
    document.querySelectorAll('[data-reveal="hero"]').forEach((element, index) => {
      element.style.transitionDelay = reduced ? "0ms" : `${index * 90}ms`;
      element.classList.add("is-in");
    });
  }

  let scrollStarted = false;

  function startScrollEffects() {
    if (scrollStarted) return;
    scrollStarted = true;

    const nodes = document.querySelectorAll('[data-reveal="scroll"]');
    if (reduced || !("IntersectionObserver" in window)) {
      nodes.forEach((element) => element.classList.add("is-in"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
      );
      nodes.forEach((element) => observer.observe(element));
    }

    const bar = document.getElementById("scroll-progress");
    const couple = document.getElementById("couple");
    let frame = 0;

    function paint() {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (bar) {
        const progress = max > 0 ? (doc.scrollTop / max) * 100 : 0;
        bar.style.width = `${progress}%`;
      }
      if (!reduced && finePointer && couple) {
        const shift = Math.round(doc.scrollTop * 0.08);
        couple.style.backgroundPosition = `center ${shift}px`;
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (frame) return;
        frame = window.requestAnimationFrame(paint);
      },
      { passive: true }
    );
    paint();
  }

  window.WeddingAnimations = {
    initDecor() {
      spawnPetals(document.getElementById("welcome-petals"), 16);
      spawnParticles(document.getElementById("welcome-particles"), 18);
      spawnPetals(document.getElementById("event-petals"), 12);
      spawnPetals(document.getElementById("thanks-petals"), 14);
      spawnParticles(document.getElementById("thanks-particles"), 16);
      document.addEventListener("pointerdown", (event) => {
        const petal = event.target.closest && event.target.closest(".petal");
        if (!petal || reduced) return;
        petal.classList.add("is-spark");
        window.setTimeout(() => petal.classList.remove("is-spark"), 480);
      });
    },
    revealHero,
    startScrollEffects,
    reduced,
  };
})();
