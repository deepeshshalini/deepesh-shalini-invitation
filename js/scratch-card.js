/* Gold scratch card. Works with mouse, pen, and touch. */
(function () {
  function init(config) {
    const frame = document.getElementById("scratch-card");
    const canvas = document.getElementById("scratch-canvas");
    const dateEl = document.getElementById("scratch-date");
    const timeEl = document.getElementById("scratch-time");
    const button = document.getElementById("reveal-date");
    if (!frame || !canvas || !dateEl || !button) return;

    const copy = window.WeddingDates
      ? window.WeddingDates.revealCopy(config)
      : { date: "To be announced", time: "", pending: true };

    dateEl.textContent = copy.date;
    dateEl.classList.toggle("is-pending", copy.pending);
    if (timeEl) {
      timeEl.textContent = copy.time || "";
      timeEl.hidden = !copy.time;
    }

    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      reveal(false);
      return;
    }

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const brush = coarse ? 28 : 22;
    let revealed = false;
    let drawing = false;
    let last = null;
    let progress = 0;
    let sampleTimer = 0;

    function paint(width, height) {
      context.globalCompositeOperation = "source-over";
      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#f3e2b8");
      gradient.addColorStop(0.45, "#d6b36a");
      gradient.addColorStop(1, "#8c6232");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      context.strokeStyle = "rgba(74, 16, 38, 0.16)";
      context.lineWidth = 1;
      for (let x = -height; x < width; x += 16) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x + height, height);
        context.stroke();
      }

      context.fillStyle = "rgba(74, 16, 38, 0.16)";
      for (let i = 0; i < 18; i += 1) {
        const x = ((i * 97) % Math.max(width, 1));
        const y = ((i * 53) % Math.max(height, 1));
        context.beginPath();
        context.arc(x, y, 1.4, 0, Math.PI * 2);
        context.fill();
      }

      context.save();
      context.translate(width / 2, height / 2 - 16);
      context.scale(1.7, 1.7);
      context.fillStyle = "#4a1026";
      context.beginPath();
      context.moveTo(0, 10);
      context.bezierCurveTo(-14, 2, -14, -8, -6, -8);
      context.bezierCurveTo(-2, -8, 0, -5, 0, -2);
      context.bezierCurveTo(0, -5, 2, -8, 6, -8);
      context.bezierCurveTo(14, -8, 14, 2, 0, 10);
      context.fill();
      context.restore();

      context.fillStyle = "rgba(48, 16, 24, 0.82)";
      context.font = "600 13px Cinzel, Palatino, serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText("SCRATCH", width / 2, height / 2 + 28);
    }

    function fit() {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(rect.width, rect.height);
      progress = 0;
    }

    function pointFrom(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    }

    function scratchTo(point) {
      context.save();
      context.globalCompositeOperation = "destination-out";
      context.strokeStyle = "rgba(0,0,0,1)";
      context.fillStyle = "rgba(0,0,0,1)";
      context.lineWidth = brush;
      context.lineCap = "round";
      context.lineJoin = "round";
      if (last) {
        context.beginPath();
        context.moveTo(last.x, last.y);
        context.lineTo(point.x, point.y);
        context.stroke();
      }
      context.beginPath();
      context.arc(point.x, point.y, brush / 2, 0, Math.PI * 2);
      context.fill();
      context.restore();
      last = point;
    }

    function sample() {
      if (revealed) return;
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      let clear = 0;
      let total = 0;
      const step = 16 * 4;
      for (let index = 3; index < data.length; index += step) {
        total += 1;
        if (data[index] < 28) clear += 1;
      }
      progress = total ? clear / total : 0;
      if (progress > 0.48) reveal(true);
    }

    function scheduleSample() {
      if (sampleTimer) return;
      sampleTimer = window.setTimeout(() => {
        sampleTimer = 0;
        sample();
      }, 180);
    }

    function sparkle() {
      if (window.WeddingAnimations && window.WeddingAnimations.reduced) return;
      for (let index = 0; index < 16; index += 1) {
        const spark = document.createElement("span");
        spark.className = "spark";
        spark.style.left = `${8 + Math.random() * 84}%`;
        spark.style.top = `${8 + Math.random() * 84}%`;
        spark.style.animationDelay = `${Math.random() * 0.2}s`;
        frame.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
      }
    }

    function celebrate() {
      if (window.WeddingAnimations && window.WeddingAnimations.reduced) return;
      const section = document.getElementById("save-the-date");
      if (!section) return;
      sparkle();

      const layer = document.createElement("div");
      layer.className = "date-party";
      layer.setAttribute("aria-hidden", "true");

      for (let index = 0; index < 28; index += 1) {
        const petal = document.createElement("span");
        petal.className = "rose-petal";
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.setProperty("--s", `${10 + Math.random() * 12}px`);
        petal.style.setProperty("--d", `${2.3 + Math.random() * 1.5}s`);
        petal.style.setProperty("--delay", `${Math.random() * 0.4}s`);
        petal.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
        petal.style.setProperty("--spin", `${140 + Math.random() * 280}deg`);
        layer.appendChild(petal);
      }

      const host = section.getBoundingClientRect();
      const card = frame.getBoundingClientRect();
      const centerX = card.left - host.left + card.width / 2;
      const centerY = card.top - host.top + card.height / 2;
      const colors = ["#d6b36a", "#8d1530", "#f4e2b6", "#e48aa0", "#fff8ed", "#c45c6a"];

      ["left", "right"].forEach((side) => {
        const dir = side === "left" ? 1 : -1;
        const originX = centerX + dir * card.width * 0.78;
        const popper = document.createElement("span");
        popper.className = `party-popper party-popper--${side}`;
        popper.style.left = `${originX}px`;
        popper.style.top = `${centerY}px`;
        layer.appendChild(popper);

        for (let index = 0; index < 16; index += 1) {
          const bit = document.createElement("span");
          bit.className = `confetti confetti--${index % 3}`;
          const angle = ((-80 + Math.random() * 70) * Math.PI) / 180;
          const distance = 80 + Math.random() * 140;
          bit.style.left = `${originX}px`;
          bit.style.top = `${centerY - 10}px`;
          bit.style.background = colors[index % colors.length];
          bit.style.setProperty("--x", `${Math.cos(angle) * distance * dir}px`);
          bit.style.setProperty("--y", `${Math.sin(angle) * distance - 36}px`);
          bit.style.setProperty("--spin", `${Math.random() * 420}deg`);
          bit.style.animationDelay = `${Math.random() * 0.08}s`;
          layer.appendChild(bit);
        }
      });

      section.appendChild(layer);
      window.setTimeout(() => layer.remove(), 3800);
    }

    function reveal(withSparkle) {
      if (revealed) return;
      revealed = true;
      frame.classList.add("is-revealed");
      canvas.style.pointerEvents = "none";
      button.disabled = true;
      button.textContent = "Date Revealed";
      if (withSparkle) celebrate();
    }

    canvas.addEventListener("pointerdown", (event) => {
      if (revealed) return;
      drawing = true;
      last = null;
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch (error) {
        /* Pointer capture is optional; the stroke still follows the pointer. */
      }
      scratchTo(pointFrom(event));
    });

    canvas.addEventListener("pointermove", (event) => {
      if (!drawing || revealed) return;
      scratchTo(pointFrom(event));
      scheduleSample();
    });

    function endStroke(event) {
      if (!drawing) return;
      drawing = false;
      last = null;
      if (canvas.hasPointerCapture && event && canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
      sample();
    }

    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);
    button.addEventListener("click", () => reveal(true));

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => {
        if (revealed) return;
        if (progress > 0.16) {
          reveal(true);
          return;
        }
        fit();
      });
      observer.observe(frame);
    } else {
      window.addEventListener("resize", fit);
    }

    fit();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!revealed) fit();
      });
    }
  }

  window.WeddingScratch = { init };
})();
