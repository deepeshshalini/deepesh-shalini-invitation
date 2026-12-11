/* Countdown and shared date formatting. All timing comes from config.js. */
(function () {
  function parseWeddingDate(value) {
    if (!value || !String(value).trim()) return null;
    const raw = String(value).trim();
    const dateOnly = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (dateOnly) {
      const year = Number(dateOnly[1]);
      const month = Number(dateOnly[2]) - 1;
      const day = Number(dateOnly[3]);
      const date = new Date(year, month, day, 0, 0, 0, 0);
      if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
        return null;
      }
      return date;
    }
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatDate(value) {
    const date = parseWeddingDate(value);
    if (!date) return "";
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  }

  function formatTime(config) {
    if (config.weddingTimeLabel && String(config.weddingTimeLabel).trim()) {
      return String(config.weddingTimeLabel).trim();
    }
    const raw = String(config.weddingDate || "");
    if (!raw.includes("T")) return "";
    const date = parseWeddingDate(raw);
    if (!date) return "";
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  }

  function revealCopy(config) {
    if (config.dateLabel && String(config.dateLabel).trim()) {
      return {
        date: String(config.dateLabel).trim(),
        time: config.weddingTimeLabel ? String(config.weddingTimeLabel).trim() : "",
        pending: false,
      };
    }
    const date = formatDate(config.weddingDate);
    if (!date) {
      return { date: "To be announced", time: "", pending: true };
    }
    return { date, time: formatTime(config), pending: false };
  }

  function init(config) {
    const grid = document.getElementById("countdown-grid");
    const heading = document.getElementById("countdown-heading");
    const message = document.getElementById("countdown-message");
    const pending = document.getElementById("countdown-pending");
    if (!grid || !heading || !message || !pending) return;

    const units = {
      days: document.getElementById("count-days"),
      hours: document.getElementById("count-hours"),
      minutes: document.getElementById("count-minutes"),
      seconds: document.getElementById("count-seconds"),
    };

    const target = parseWeddingDate(config.weddingDate);
    let timer = 0;
    let finished = false;

    function setUnit(key, value) {
      const element = units[key];
      if (!element) return;
      const next = String(value);
      if (element.textContent === next) return;
      element.textContent = next;
      element.classList.remove("is-tick");
      window.requestAnimationFrame(() => element.classList.add("is-tick"));
    }

    function showPending() {
      Object.keys(units).forEach((key) => setUnit(key, "—"));
      pending.hidden = false;
      message.hidden = true;
      grid.hidden = false;
    }

    function showToday() {
      if (finished) return;
      finished = true;
      grid.hidden = true;
      pending.hidden = true;
      message.hidden = false;
      if (timer) window.clearInterval(timer);
    }

    function tick() {
      if (!target) {
        showPending();
        return;
      }
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        showToday();
        return;
      }
      pending.hidden = true;
      message.hidden = true;
      grid.hidden = false;
      const total = Math.floor(diff / 1000);
      setUnit("days", Math.floor(total / 86400));
      setUnit("hours", String(Math.floor((total % 86400) / 3600)).padStart(2, "0"));
      setUnit("minutes", String(Math.floor((total % 3600) / 60)).padStart(2, "0"));
      setUnit("seconds", String(total % 60).padStart(2, "0"));
    }

    tick();
    if (target && !finished) timer = window.setInterval(tick, 1000);
  }

  window.WeddingDates = { parseWeddingDate, formatDate, formatTime, revealCopy };
  window.WeddingCountdown = { init };
})();
