/* Builds the invitation from config.js and wires every interaction. */
(function () {
  const config = window.WEDDING_CONFIG;
  if (!config) return;

  const groom = (config.groom && config.groom.fullName && config.groom.fullName.trim()) || "Deepesh";
  const bride = (config.bride && config.bride.fullName && config.bride.fullName.trim()) || "Shalini";
  const groomFirst = (config.groom && config.groom.firstName && config.groom.firstName.trim()) || groom.split(" ")[0];
  const main = document.getElementById("invitation");
  const welcome = document.getElementById("welcome");
  const openButton = document.getElementById("open-invitation");

  document.title = `${groom} & ${bride} | Wedding Invitation`;
  document.querySelectorAll("[data-groom]").forEach((element) => {
    element.textContent = groom;
  });
  document.querySelectorAll("[data-groom-first]").forEach((element) => {
    element.textContent = groomFirst;
  });
  document.querySelectorAll("[data-bride]").forEach((element) => {
    element.textContent = bride;
  });

  const photo = document.getElementById("couple-photo");
  if (photo && config.coupleImage) {
    photo.src = config.coupleImage;
    photo.alt = config.coupleImageAlt || `${groom} and ${bride}`;
    photo.classList.toggle("is-illustration", /\.svg(?:$|\?)/i.test(config.coupleImage));
  }

  const musicHeading = document.getElementById("music-heading");
  if (musicHeading && config.music && config.music.title) {
    musicHeading.textContent = config.music.title;
  }

  renderEvents();
  renderFamilies();
  renderVenue();
  renderGallery();
  initMusic();
  initShare();

  if (window.WeddingAnimations) window.WeddingAnimations.initDecor();
  if (window.WeddingCountdown) window.WeddingCountdown.init(config);
  if (window.WeddingScratch) window.WeddingScratch.init(config);

  let entered = false;

  function showInvitation() {
    if (entered) return;
    entered = true;
    document.documentElement.classList.add("is-entered");
    if (welcome) welcome.hidden = true;
    if (main) {
      main.inert = false;
      main.removeAttribute("aria-hidden");
    }
    if (window.WeddingAnimations) {
      window.WeddingAnimations.revealHero();
      window.WeddingAnimations.startScrollEffects();
    }
    const heading = document.getElementById("couple-heading");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  if (openButton && welcome) {
    const leftGate = welcome.querySelector(".hinge--left");
    openButton.addEventListener("click", () => {
      if (welcome.classList.contains("is-open") || entered) return;
      if (window.WeddingMusic) window.WeddingMusic.start();
      const reduced = window.WeddingAnimations && window.WeddingAnimations.reduced;
      welcome.classList.add("is-open");
      if (window.WeddingAnimations) window.WeddingAnimations.revealHero();

      if (reduced) {
        window.setTimeout(showInvitation, 280);
        return;
      }

      let finished = false;
      const safety = window.setTimeout(() => finish(), 3400);

      function finish() {
        if (finished) return;
        finished = true;
        window.clearTimeout(safety);
        showInvitation();
      }

      function fadeThenEnter() {
        welcome.classList.add("is-leaving");
        window.setTimeout(finish, 400);
      }

      if (leftGate) {
        leftGate.addEventListener("transitionend", function onEnd(event) {
          if (event.target !== leftGate || event.propertyName !== "transform") return;
          leftGate.removeEventListener("transitionend", onEnd);
          fadeThenEnter();
        });
      } else {
        window.setTimeout(fadeThenEnter, 1500);
      }
    });
  }

  window.addEventListener("beforeprint", () => {
    if (welcome) welcome.hidden = true;
    if (main) {
      main.inert = false;
      main.removeAttribute("aria-hidden");
    }
    document.documentElement.classList.add("is-entered");
  });

  function placeholder(value) {
    return !value || /to be announced|to be added|details to be announced/i.test(String(value));
  }

  function pendingLabel(value) {
    return value && String(value).trim() ? String(value).trim() : "Details to be announced";
  }

  function safeHttpUrl(value) {
    if (!value) return "";
    const source = String(value).trim();
    const embedded = source.match(/src=["']([^"']+)["']/i);
    const raw = embedded ? embedded[1] : source;
    try {
      const url = new URL(raw, window.location.href);
      if (url.protocol !== "http:" && url.protocol !== "https:") return "";
      return url.href;
    } catch (error) {
      return "";
    }
  }

  function icon(name) {
    const paths = {
      calendar:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
      clock:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 8v4.5L15 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
      pin:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    };
    return paths[name] || "";
  }

  function metaRow(parent, kind, label) {
    const item = document.createElement("li");
    item.insertAdjacentHTML("afterbegin", icon(kind));
    const text = document.createElement("span");
    const value = label && String(label).trim() ? String(label).trim() : "To be announced";
    text.textContent = value;
    if (placeholder(value)) text.classList.add("is-pending");
    item.appendChild(text);
    parent.appendChild(item);
  }

  function calendarHref(event) {
    const iso = String(event.iso || "").trim();
    const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return "";
    const start = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    const end = new Date(start.getTime() + 86400000);
    const stamp = (date) => {
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${date.getFullYear()}${month}${day}`;
    };
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${event.name || "Wedding celebration"} — ${groom} & ${bride}`,
      dates: `${stamp(start)}/${stamp(end)}`,
      details: event.description || "",
      location: event.venue || "",
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function renderEvents() {
    const list = document.getElementById("event-list");
    if (!list || !Array.isArray(config.events)) return;
    config.events.forEach((event, index) => {
      const item = document.createElement("li");
      item.className = `festivity festivity--${event.id || "event"}`;
      item.dataset.reveal = "scroll";
      item.style.transitionDelay = `${index * 80}ms`;

      const mark = document.createElement("span");
      mark.className = "festivity__mark";
      mark.setAttribute("aria-hidden", "true");

      const card = document.createElement("article");
      card.className = "festivity__card";

      const fx = document.createElement("span");
      fx.className = "festivity__fx";
      fx.setAttribute("aria-hidden", "true");

      const titleText = event.name || "Celebration";
      const timeText = pendingLabel(event.time);
      const venueText = pendingLabel(event.venue);
      const panelId = `event-panel-${event.id || index}`;

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "festivity__toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", panelId);

      const date = document.createElement("p");
      date.className = "festivity__date";
      date.textContent = pendingLabel(event.date);

      const title = document.createElement("h3");
      title.textContent = titleText;

      const summary = document.createElement("p");
      summary.className = "festivity__summary";
      summary.textContent = `${timeText} · ${venueText}`;

      toggle.append(date, title, summary);

      if (event.dressCode && String(event.dressCode).trim()) {
        const dress = document.createElement("p");
        dress.className = "festivity__dress";
        const label = document.createElement("span");
        label.className = "festivity__dress-label";
        label.textContent = "Dress code";
        const swatches = document.createElement("span");
        swatches.className = "festivity__swatches";
        swatches.setAttribute("aria-hidden", "true");
        (Array.isArray(event.dressColors) ? event.dressColors : []).forEach((color) => {
          const swatch = document.createElement("span");
          swatch.className = "festivity__swatch";
          swatch.style.background = String(color);
          swatches.appendChild(swatch);
        });
        const name = document.createElement("span");
        name.textContent = String(event.dressCode).trim();
        dress.append(label, swatches, name);
        toggle.appendChild(dress);
      }

      const panel = document.createElement("div");
      panel.className = "festivity__panel";
      panel.id = panelId;
      panel.hidden = true;

      const description = document.createElement("p");
      description.textContent = event.description || "";
      panel.appendChild(description);

      if (Array.isArray(event.rituals) && event.rituals.length) {
        const badges = document.createElement("div");
        badges.className = "rituals";
        event.rituals.forEach((ritual) => {
          const badge = document.createElement("button");
          badge.type = "button";
          badge.className = "ritual";
          badge.textContent = ritual;
          badge.addEventListener("click", () => {
            badge.classList.remove("is-spark");
            window.requestAnimationFrame(() => badge.classList.add("is-spark"));
          });
          badges.appendChild(badge);
        });
        panel.appendChild(badges);
      }

      const actions = document.createElement("div");
      actions.className = "festivity__actions";
      const mapLink = safeHttpUrl(event.mapUrl);
      if (mapLink) {
        const directions = document.createElement("a");
        directions.className = "btn btn--ink";
        directions.href = mapLink;
        directions.target = "_blank";
        directions.rel = "noopener noreferrer";
        directions.textContent = "Directions";
        directions.setAttribute("aria-label", `Get directions for ${titleText} (opens in a new tab)`);
        actions.appendChild(directions);
      }
      const calendarLink = calendarHref(event);
      if (calendarLink) {
        const calendar = document.createElement("a");
        calendar.className = "btn btn--ink";
        calendar.href = calendarLink;
        calendar.target = "_blank";
        calendar.rel = "noopener noreferrer";
        calendar.textContent = "Add to Calendar";
        calendar.setAttribute("aria-label", `Add ${titleText} to your calendar (opens in a new tab)`);
        actions.appendChild(calendar);
      }
      if (actions.childElementCount) panel.appendChild(actions);

      let tapLock = false;
      toggle.addEventListener("click", () => {
        if (tapLock) return;
        tapLock = true;
        window.setTimeout(() => {
          tapLock = false;
        }, 320);
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
        card.classList.toggle("is-open", !open);
      });

      card.append(fx, toggle, panel);
      item.append(mark, card);
      list.appendChild(item);
    });
  }

  function renderFamilies() {
    const groomParents = [config.groom && config.groom.father, config.groom && config.groom.mother].filter((name) => name && String(name).trim());
    const brideParents = Array.isArray(config.bride && config.bride.parents) ? config.bride.parents.filter((name) => name && String(name).trim()) : [];
    const groomMembers = groomParents.slice();
    if (config.groom && config.groom.grandparents && String(config.groom.grandparents).trim()) {
      groomMembers.push(String(config.groom.grandparents).trim());
    }
    const brideMembers = brideParents.slice();
    if (config.bride && config.bride.grandparents && String(config.bride.grandparents).trim()) {
      brideMembers.push(String(config.bride.grandparents).trim());
    }
    if (config.bride && config.bride.place && String(config.bride.place).trim()) {
      brideMembers.push(String(config.bride.place).trim());
    }
    fillFamily("groom", {
      role: "Groom",
      person: groom,
      relation: groomParents.length ? "Son of" : "",
      members: groomMembers,
    });
    fillFamily("bride", {
      role: "Bride",
      person: bride,
      relation: brideParents.length ? "Daughter of" : "",
      members: brideMembers,
    });
  }

  function fillFamily(side, family) {
    const role = document.getElementById(`family-${side}-role`);
    const title = document.getElementById(`family-${side}-title`);
    const kin = document.getElementById(`family-${side}-kin`);
    const list = document.getElementById(`family-${side}-list`);
    if (!title || !list || !family) return;
    if (role) role.textContent = family.role || "";
    title.textContent = family.person || "";
    if (kin) {
      kin.textContent = family.relation || "";
      kin.hidden = !family.relation;
    }
    list.replaceChildren();
    const members = Array.isArray(family.members) && family.members.length ? family.members : ["Parents' names to be added"];
    members.forEach((member) => {
      const item = document.createElement("li");
      item.textContent = member;
      if (placeholder(member)) item.classList.add("is-pending");
      list.appendChild(item);
    });
  }

  function renderVenue() {
    const venue = config.venue || {};
    const name = document.getElementById("venue-name");
    const address = document.getElementById("venue-address");
    const image = document.getElementById("venue-image");
    const map = document.getElementById("venue-map");
    const directions = document.getElementById("venue-directions");
    const note = document.getElementById("venue-directions-note");

    if (name) {
      const label = venue.name && String(venue.name).trim() ? venue.name.trim() : "Venue to be announced";
      name.textContent = label;
      name.classList.toggle("is-pending", placeholder(label));
    }

    if (address) {
      address.replaceChildren();
      const lines = Array.isArray(venue.addressLines) && venue.addressLines.length
        ? venue.addressLines
        : ["Full address to be announced"];
      lines.forEach((line) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        if (placeholder(line)) paragraph.classList.add("is-pending");
        address.appendChild(paragraph);
      });
    }

    if (image) {
      if (venue.image) image.src = venue.image;
      image.alt = venue.imageAlt || "Wedding venue";
    }

    if (map) {
      map.replaceChildren();
      const embed = safeHttpUrl(venue.mapEmbed);
      if (embed) {
        const iframe = document.createElement("iframe");
        iframe.src = embed;
        iframe.title = "Map of the wedding venue";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.allowFullscreen = true;
        map.appendChild(iframe);
      } else {
        const placeholderCard = document.createElement("div");
        placeholderCard.className = "map-placeholder";
        placeholderCard.innerHTML = '<span class="map-pin" aria-hidden="true"></span><p class="is-pending">Map to be announced</p>';
        map.appendChild(placeholderCard);
      }
    }

    const link = safeHttpUrl(venue.mapLink);
    if (directions) {
      if (link) {
        directions.hidden = false;
        directions.href = link;
      } else {
        directions.hidden = true;
      }
    }
    if (note) note.hidden = Boolean(link);
    renderPlace(document.getElementById("home-venue"), config.home, "Map of the home in Jawahar Nagar");
  }

  function renderPlace(container, place, mapTitle) {
    if (!container || !place) return;
    container.hidden = false;
    container.replaceChildren();
    const copy = document.createElement("div");
    copy.className = "home-block__copy";
    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = (place && place.label && String(place.label).trim()) || "Residence";
    const heading = document.createElement("h3");
    heading.textContent = place.name || "Home";
    const address = document.createElement("div");
    address.className = "venue-address";
    (place.addressLines || []).forEach((line) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = line;
      address.appendChild(paragraph);
    });
    copy.append(eyebrow, heading, address);

    const map = document.createElement("div");
    map.className = "venue-map";
    const embed = safeHttpUrl(place.mapEmbed);
    if (embed) {
      const iframe = document.createElement("iframe");
      iframe.src = embed;
      iframe.title = mapTitle;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      map.appendChild(iframe);
    }
    const link = safeHttpUrl(place.mapLink);
    if (link) {
      const directions = document.createElement("a");
      directions.className = "btn btn--ink";
      directions.href = link;
      directions.target = "_blank";
      directions.rel = "noopener noreferrer";
      directions.textContent = "Get Directions";
      copy.appendChild(directions);
    }
    container.append(copy, map);
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    const items = Array.isArray(config.gallery) ? config.gallery : [];
    if (!grid) return;

    items.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery__item";
      button.dataset.index = String(index);
      button.dataset.reveal = "scroll";
      button.style.transitionDelay = `${(index % 3) * 80}ms`;
      const label = item.alt || `Gallery image ${index + 1}`;
      button.setAttribute("aria-label", `View ${label}`);

      const image = document.createElement("img");
      image.src = item.src;
      image.alt = "";
      image.width = 800;
      image.height = 1000;
      image.loading = "lazy";
      image.decoding = "async";

      const zoom = document.createElement("span");
      zoom.className = "gallery__zoom";
      zoom.setAttribute("aria-hidden", "true");
      zoom.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M12 5v14M5 12h14"/></svg>';

      button.append(image, zoom);
      grid.appendChild(button);
    });

    initLightbox(items);
  }

  function initLightbox(items) {
    const dialog = document.getElementById("lightbox");
    const image = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const grid = document.getElementById("gallery-grid");
    if (!dialog || !image || !grid || !items.length) return;

    let current = 0;
    let lastFocus = null;
    const multiple = items.length > 1;
    dialog.querySelectorAll("[data-lightbox-nav]").forEach((button) => {
      button.hidden = !multiple;
    });

    function show(index) {
      current = (index + items.length) % items.length;
      const item = items[current];
      const apply = () => {
        image.alt = item.alt || "Wedding gallery image";
        image.src = item.src;
        if (caption) {
          caption.textContent = item.caption || "";
          caption.hidden = !item.caption;
        }
      };
      const reduced = window.WeddingAnimations && window.WeddingAnimations.reduced;
      if (reduced) {
        apply();
        image.classList.remove("is-fading");
        return;
      }
      image.classList.add("is-fading");
      window.setTimeout(() => {
        image.onload = () => image.classList.remove("is-fading");
        apply();
        if (image.complete) image.classList.remove("is-fading");
      }, 160);
    }

    function open(index) {
      lastFocus = document.activeElement;
      show(index);
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }

    grid.addEventListener("click", (event) => {
      const button = event.target.closest(".gallery__item");
      if (!button) return;
      open(Number(button.dataset.index) || 0);
    });

    dialog.querySelectorAll("[data-lightbox-nav]").forEach((button) => {
      button.addEventListener("click", () => {
        show(current + Number(button.dataset.lightboxNav));
      });
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => {
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });

    dialog.addEventListener("keydown", (event) => {
      if (!multiple) return;
      if (event.key === "ArrowRight") show(current + 1);
      if (event.key === "ArrowLeft") show(current - 1);
    });

    let startX = null;
    dialog.addEventListener(
      "touchstart",
      (event) => {
        startX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    dialog.addEventListener(
      "touchend",
      (event) => {
        if (startX == null || !multiple) return;
        const delta = event.changedTouches[0].clientX - startX;
        if (delta > 48) show(current - 1);
        else if (delta < -48) show(current + 1);
        startX = null;
      },
      { passive: true }
    );
  }

  function initMusic() {
    const audio = document.getElementById("bg-music");
    const note = document.getElementById("music-note");
    const youtube = config.music && String(config.music.youtube || "").trim();
    if (youtube && /^[\w-]{6,}$/.test(youtube)) {
      initYouTubeMusic(youtube);
      return;
    }
    if (!audio) return;
    const source = config.music && config.music.src ? config.music.src : "";
    if (source) audio.src = source;
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.82;

    function paint() {
      const playing = !audio.paused && !audio.ended;
      document.querySelectorAll('[data-audio="toggle"]').forEach((button) => {
        button.setAttribute("aria-pressed", playing ? "true" : "false");
        button.setAttribute("aria-label", playing ? "Pause music" : "Play music");
        const label = button.querySelector("[data-label]");
        if (label) label.textContent = playing ? "Pause" : "Play";
      });
      document.querySelectorAll('[data-audio="mute"]').forEach((button) => {
        button.setAttribute("aria-pressed", audio.muted ? "true" : "false");
        button.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
        const label = button.querySelector("[data-label]");
        if (label) label.textContent = audio.muted ? "Unmute" : "Mute";
      });
    }

    function start() {
      if (!audio.src) return;
      const pending = audio.play();
      if (pending && typeof pending.catch === "function") {
        pending.catch(() => {
          if (note) note.textContent = "Tap play to start the music.";
        });
      }
    }

    function toggle() {
      if (audio.paused) start();
      else audio.pause();
    }

    function mute() {
      audio.muted = !audio.muted;
      paint();
    }

    document.querySelectorAll("[data-audio]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.audio === "toggle") toggle();
        if (button.dataset.audio === "mute") mute();
      });
    });

    audio.addEventListener("play", paint);
    audio.addEventListener("pause", paint);
    audio.addEventListener("error", () => {
      if (note) note.textContent = "Add a music file in config.js to play a soundtrack.";
    });
    paint();

    window.WeddingMusic = { start, toggle, mute };
  }

  function initYouTubeMusic(videoId) {
    const wrap = document.getElementById("bg-player-wrap");
    if (wrap) wrap.setAttribute("aria-label", (config.music && config.music.title) || "Wedding song");
    let player = null;
    let wantPlay = false;
    let muted = false;

    function playing() {
      return !!(player && typeof player.getPlayerState === "function" && player.getPlayerState() === 1);
    }

    function paint() {
      document.querySelectorAll('[data-audio="toggle"]').forEach((button) => {
        button.setAttribute("aria-pressed", playing() ? "true" : "false");
        button.setAttribute("aria-label", playing() ? "Pause music" : "Play music");
      });
      document.querySelectorAll('[data-audio="mute"]').forEach((button) => {
        button.setAttribute("aria-pressed", muted ? "true" : "false");
        button.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
      });
    }

    function start() {
      wantPlay = true;
      if (!player || typeof player.playVideo !== "function") return;
      player.setVolume(80);
      if (muted) player.mute();
      else if (typeof player.unMute === "function") player.unMute();
      player.playVideo();
      paint();
    }

    function toggle() {
      if (playing()) {
        wantPlay = false;
        if (player) player.pauseVideo();
        paint();
        return;
      }
      start();
    }

    function mute() {
      muted = !muted;
      if (player && typeof player.mute === "function") {
        if (muted) player.mute();
        else player.unMute();
      }
      paint();
    }

    document.querySelectorAll("[data-audio]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.audio === "toggle") toggle();
        if (button.dataset.audio === "mute") mute();
      });
    });

    window.WeddingMusic = { start, toggle, mute };

    function createPlayer() {
      if (player || !window.YT || !window.YT.Player) return;
      player = new window.YT.Player("bg-player", {
        videoId,
        width: "200",
        height: "112",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          loop: 1,
          playlist: videoId,
          playsinline: 1,
          modestbranding: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady() {
            if (typeof player.mute === "function") player.mute();
            player.setVolume(80);
            player.playVideo();
            if (wantPlay) start();
            else paint();
          },
          onStateChange(event) {
            if (!player || typeof player.playVideo !== "function") return;
            if (wantPlay && event.data === 0) player.playVideo();
            if (wantPlay && !muted && typeof player.isMuted === "function" && player.isMuted() && (event.data === 1 || event.data === 3)) {
              player.unMute();
              player.setVolume(80);
            }
            paint();
          },
        },
      });
    }

    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof previous === "function") previous();
      createPlayer();
    };

    if (window.YT && window.YT.Player) createPlayer();
    else if (!document.querySelector("script[data-youtube-api]")) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.dataset.youtubeApi = "true";
      document.head.appendChild(script);
    }
    paint();
  }

  function initShare() {
    const link = document.getElementById("share-whatsapp");
    if (!link) return;
    const url = (config.websiteUrl && String(config.websiteUrl).trim()) || window.location.href.split("#")[0];
    let message;
    if (config.shareMessage && String(config.shareMessage).trim()) {
      message = String(config.shareMessage)
        .split("{{groom}}").join(groom)
        .split("{{bride}}").join(bride)
        .split("{{url}}").join(url);
    } else {
      message = [
        `❤️ You are warmly invited to the wedding of ${groom} & ${bride} 💍`,
        "",
        "📅 Tuesday, 09 February 2027",
        "📍 Sangam Shri Palace, Satna",
        "",
        "Your blessings are our greatest gift 🙏",
        "Come celebrate forever with us ✨",
        "",
        "💌 Open the invitation",
        url,
      ].join("\n");
    }
    link.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  }

  document.addEventListener("pointerdown", (event) => {
    const target = event.target.closest && event.target.closest(".btn, .palace__tap, .ritual");
    if (!target || !event.isPrimary) return;
    const rect = target.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.left = `${event.clientX - rect.left}px`;
    dot.style.top = `${event.clientY - rect.top}px`;
    target.appendChild(dot);
    window.setTimeout(() => dot.remove(), 520);
  });
})();
