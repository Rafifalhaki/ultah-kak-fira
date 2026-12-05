/**
 * ============================================================
 * MAIN INTERACTIVE ENGINE — Birthday Gift for Zhafirah (kaka)
 * Pure Vanilla JS, 100% Static & GitHub Pages Ready
 * ============================================================
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ============================================================
     1. STARFIELD & SHOOTING STARS CANVAS
     ============================================================ */
  class Starfield {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.stars = [];
      this.shootingStars = [];
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.lastShootingTime = 0;

      this.resize();
      window.addEventListener("resize", () => this.resize());
      this.animate(0);
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      const count = Math.min(
        Math.max(Math.floor((this.width * this.height) / 9500), 70),
        190
      );
      const colors = ["#faf5ef", "#f6d5c3", "#d8cbff", "#ffe9dc"];

      this.stars = Array.from({ length: count }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.55 + 0.35,
        baseAlpha: Math.random() * 0.65 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0018 + 0.0006,
        color: colors[Math.floor(Math.random() * colors.length)],
        isCross: Math.random() > 0.88
      }));
    }

    spawnShootingStar() {
      const startX = Math.random() * this.width * 0.75 + this.width * 0.1;
      const startY = Math.random() * this.height * 0.35;
      const angle = (Math.PI / 180) * (24 + Math.random() * 18);
      const speed = 7 + Math.random() * 4.5;

      this.shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 75 + Math.random() * 65,
        life: 0,
        maxLife: 45 + Math.random() * 25
      });
    }

    animate(ts) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Draw twinkling stars
      for (const s of this.stars) {
        const twinkle = prefersReducedMotion
          ? 1
          : 0.52 + 0.48 * Math.sin(ts * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;

        if (s.isCross && s.radius > 1.15) {
          // Delicate 4-point star sparkle
          const r = s.radius * 2.5;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - r);
          ctx.quadraticCurveTo(s.x, s.y, s.x + r, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
          ctx.quadraticCurveTo(s.x, s.y, s.x - r, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Occasional shooting star
      if (!prefersReducedMotion) {
        if (ts - this.lastShootingTime > 6500 && Math.random() < 0.015) {
          this.spawnShootingStar();
          this.lastShootingTime = ts;
        }

        for (let i = this.shootingStars.length - 1; i >= 0; i--) {
          const st = this.shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life++;

          const progress = st.life / st.maxLife;
          const opacity = Math.sin(progress * Math.PI) * 0.82;
          const tailX = st.x - (st.vx / 8) * (st.length * 0.45);
          const tailY = st.y - (st.vy / 8) * (st.length * 0.45);

          const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 245, 238, ${opacity})`);
          grad.addColorStop(0.45, `rgba(242, 198, 182, ${opacity * 0.55})`);
          grad.addColorStop(1, "rgba(242, 198, 182, 0)");

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          ctx.restore();

          if (st.life >= st.maxLife) {
            this.shootingStars.splice(i, 1);
          }
        }
      }

      requestAnimationFrame((t) => this.animate(t));
    }
  }

  /* ============================================================
     2. CONFETTI PARTICLE ENGINE (Bursts & Gentle Rain)
     ============================================================ */
  class ConfettiEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.particles = [];
      this.running = false;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.colors = [
        "#f7d7c8", // champagne rose gold
        "#e8a898", // rose gold
        "#faf5ef", // warm cream
        "#cbb8f5", // soft lavender
        "#e9b8d8", // pastel orchid
        "#ffe3b3", // soft starlight gold
        "#a894e6" // twilight violet
      ];

      this.resize();
      window.addEventListener("resize", () => this.resize());
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    burst({
      x = this.width * 0.5,
      y = this.height * 0.45,
      count = 75,
      spread = Math.PI * 2,
      baseAngle = -Math.PI / 2,
      speedMin = 4,
      speedMax = 12
    } = {}) {
      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spread;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const shapes = ["rect", "circle", "star"];

        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          gravity: 0.22 + Math.random() * 0.1,
          drag: 0.985,
          size: 5 + Math.random() * 6,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI,
          tiltSpeed: Math.random() * 0.12 + 0.05,
          alpha: 1,
          decay: 0.0065 + Math.random() * 0.0055
        });
      }
      this.startLoop();
    }

    sideCannons(countPerSide = 65) {
      this.burst({
        x: this.width * 0.1,
        y: this.height * 0.72,
        count: countPerSide,
        baseAngle: -Math.PI / 3.2,
        spread: 0.9,
        speedMin: 8,
        speedMax: 16
      });
      this.burst({
        x: this.width * 0.9,
        y: this.height * 0.72,
        count: countPerSide,
        baseAngle: -Math.PI + Math.PI / 3.2,
        spread: 0.9,
        speedMin: 8,
        speedMax: 16
      });
    }

    rain(durationMs = 2600, intensity = 6) {
      const start = performance.now();
      const emit = (now) => {
        for (let i = 0; i < intensity; i++) {
          this.particles.push({
            x: Math.random() * this.width,
            y: -15 - Math.random() * 40,
            vx: (Math.random() - 0.5) * 2.4,
            vy: 2.2 + Math.random() * 3.4,
            gravity: 0.055,
            drag: 0.995,
            size: 5 + Math.random() * 6.5,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            shape: Math.random() > 0.72 ? "star" : "rect",
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.14,
            tilt: Math.random() * Math.PI,
            tiltSpeed: Math.random() * 0.1 + 0.04,
            alpha: 1,
            decay: 0.0038 + Math.random() * 0.003
          });
        }
        this.startLoop();
        if (now - start < durationMs) {
          requestAnimationFrame(emit);
        }
      };
      requestAnimationFrame(emit);
    }

    startLoop() {
      if (this.running) return;
      this.running = true;
      const tick = () => {
        this.ctx.clearRect(0, 0, this.width, this.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
          const p = this.particles[i];
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.rotSpeed;
          p.tilt += p.tiltSpeed;
          p.alpha -= p.decay;

          if (p.alpha <= 0 || p.y > this.height + 40) {
            this.particles.splice(i, 1);
            continue;
          }

          this.ctx.save();
          this.ctx.globalAlpha = Math.max(p.alpha, 0);
          this.ctx.translate(p.x, p.y);
          this.ctx.rotate(p.rotation);
          this.ctx.fillStyle = p.color;

          if (p.shape === "circle") {
            this.ctx.beginPath();
            this.ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            this.ctx.fill();
          } else if (p.shape === "star") {
            const r = p.size * 0.72;
            this.ctx.beginPath();
            this.ctx.moveTo(0, -r);
            this.ctx.quadraticCurveTo(0, 0, r, 0);
            this.ctx.quadraticCurveTo(0, 0, 0, r);
            this.ctx.quadraticCurveTo(0, 0, -r, 0);
            this.ctx.quadraticCurveTo(0, 0, 0, -r);
            this.ctx.fill();
          } else {
            const wobble = Math.cos(p.tilt);
            this.ctx.fillRect(
              -p.size * 0.5,
              -p.size * 0.3 * wobble,
              p.size,
              Math.max(2, Math.abs(p.size * 0.58 * wobble))
            );
          }
          this.ctx.restore();
        }

        if (this.particles.length > 0) {
          requestAnimationFrame(tick);
        } else {
          this.running = false;
          this.ctx.clearRect(0, 0, this.width, this.height);
        }
      };
      requestAnimationFrame(tick);
    }
  }

  /* ============================================================
     3. FLOATING PASTEL BALLOONS GENERATOR
     ============================================================ */
  function createFloatingBalloons(container) {
    if (!container || prefersReducedMotion) return;

    const palettes = [
      { top: "#f9ddd0", bottom: "#d78f82", knot: "#c97d72" }, // Rose Gold Pastel
      { top: "#e6ddff", bottom: "#9b87db", knot: "#8872cc" }, // Dreamy Lavender
      { top: "#f8d8ea", bottom: "#bf88b8", knot: "#ad74a6" }, // Orchid Blush
      { top: "#fff8f0", bottom: "#dfc8bc", knot: "#cdb1a3" }  // Warm Cream
    ];

    const balloonCount = window.innerWidth < 640 ? 6 : 10;

    for (let i = 0; i < balloonCount; i++) {
      const p = palettes[i % palettes.length];
      const gradId = `skyBalGrad_${i}`;
      const size = 44 + Math.random() * 34;
      const left = 4 + (i / balloonCount) * 90 + (Math.random() * 6 - 3);
      const duration = 22 + Math.random() * 18;
      const delay = -(Math.random() * duration);
      const swayDur = 3.8 + Math.random() * 2.8;
      const opacity = (0.34 + Math.random() * 0.32).toFixed(2);

      const wrapper = document.createElement("div");
      wrapper.className = "sky-balloon";
      wrapper.style.left = `${left}%`;
      wrapper.style.width = `${size}px`;
      wrapper.style.animationDuration = `${duration}s`;
      wrapper.style.animationDelay = `${delay}s`;
      wrapper.style.setProperty("--balloon-opacity", opacity);

      wrapper.innerHTML = `
        <svg viewBox="0 0 64 108" fill="none" style="animation-duration:${swayDur}s">
          <defs>
            <radialGradient id="${gradId}" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stop-color="${p.top}" />
              <stop offset="100%" stop-color="${p.bottom}" />
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="35" rx="24" ry="30" fill="url(#${gradId})" />
          <ellipse cx="23" cy="24" rx="5.5" ry="10" fill="rgba(255,255,255,0.28)" transform="rotate(-18 23 24)" />
          <path d="M32 65 L28 70 L36 70 Z" fill="${p.knot}" />
          <path d="M32 70 Q25 84 34 95 Q39 101 31 107" stroke="rgba(250,245,239,0.34)" stroke-width="1.2" fill="none" />
        </svg>
      `;

      container.appendChild(wrapper);
    }
  }

  /* ============================================================
     4. WISH CARD BESPOKE SVG ICONS
     ============================================================ */
  function getWishIconSvg(name) {
    const icons = {
      "sparkle-smile": `
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="14" cy="14" r="9.5" />
          <path d="M10.2 15.8c.9 1.8 2.3 2.7 3.8 2.7s2.9-.9 3.8-2.7" />
          <circle cx="10.8" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="17.2" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M23 4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" fill="currentColor" stroke="none" />
        </svg>`,
      "heart-shield": `
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 23.5S5 17.8 5 11.2C5 8.1 7.4 5.8 10.3 5.8c1.8 0 3.3.9 3.7 2.3.4-1.4 1.9-2.3 3.7-2.3 2.9 0 5.3 2.3 5.3 5.4 0 6.6-9 12.3-9 12.3Z" />
          <path d="M10.5 13.5h2.2l1.2-2.4 1.5 4.4 1.1-2h1.9" />
        </svg>`,
      "shooting-star": `
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18.5 5.5l1.6 3.5 3.8.5-2.8 2.6.7 3.8-3.3-1.8-3.3 1.8.7-3.8-2.8-2.6 3.8-.5 1.6-3.5Z" />
          <path d="M11.5 16.5 4.5 23.5" />
          <path d="M14.5 19.5 9.5 24.5" />
          <path d="M9 13.5 5.5 17" />
        </svg>`,
      "clover-star": `
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 4.5l2.1 6.3 6.4 2.2-6.4 2.2L14 21.5l-2.1-6.3-6.4-2.2 6.4-2.2L14 4.5Z" />
          <path d="M22 19l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8.9-2.2Z" fill="currentColor" stroke="none" />
          <circle cx="6.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>`,
      constellation: `
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="6.5" cy="18.5" r="2.2" />
          <circle cx="13.5" cy="8.5" r="2.5" />
          <circle cx="22" cy="14.5" r="2.2" />
          <circle cx="16.5" cy="21.5" r="1.8" />
          <path d="M8 16.6 12 10.6" />
          <path d="M15.6 10 20 13.1" />
          <path d="M8.6 19.2 14.7 21" />
          <path d="M20.5 16.2 17.8 19.9" />
        </svg>`,
      "crescent-calm": `
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17.5 6.2a8.4 8.4 0 1 0 5.3 13.4 6.6 6.6 0 1 1-5.3-13.4Z" />
          <path d="M19.8 7.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" fill="currentColor" stroke="none" />
        </svg>`
    };
    return icons[name] || icons["clover-star"];
  }

  /* ============================================================
     5. INITIALIZE APPLICATION
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    const starfield = new Starfield(document.getElementById("starfield-canvas"));
    const confetti = new ConfettiEngine(
      document.getElementById("confetti-canvas")
    );
    const musicBox = new BirthdayMusicBox(CONFIG.music);

    // Keep reference to avoid unused lint warnings
    void starfield;

    createFloatingBalloons(document.getElementById("floating-balloons"));
    hydrateTextsFromConfig();

    /* ------------------------------------------------------------
       DOM References
       ------------------------------------------------------------ */
    const preloader = document.getElementById("preloader");
    const openingScreen = document.getElementById("opening-screen");
    const giftBoxTrigger = document.getElementById("gift-box-trigger");
    const openSurpriseBtn = document.getElementById("open-surprise-btn");
    const mainExperience = document.getElementById("main-experience");
    const musicToggleBtn = document.getElementById("music-toggle-btn");
    const musicFabLabel = document.getElementById("music-fab-label");

    const typedHeroEl = document.getElementById("typed-hero-title");
    const typingCursorEl = document.getElementById("typing-cursor");
    const heroSubtitleEl = document.getElementById("hero-subtitle");
    const heroRecipientTag = document.querySelector(".hero-recipient-tag");

    /* ------------------------------------------------------------
       STAGE 1 -> STAGE 2: Preloader dismissal
       ------------------------------------------------------------ */
    const preloaderDuration = prefersReducedMotion ? 450 : 1950;
    window.setTimeout(() => {
      preloader.classList.add("is-hidden");
    }, preloaderDuration);

    /* ------------------------------------------------------------
       STAGE 2 -> STAGE 3: Open 3D Gift Box & Start Music
       ------------------------------------------------------------ */
    let hasOpenedGift = false;
    let typingTimer = null;

    function openSurprise() {
      if (hasOpenedGift) return;
      hasOpenedGift = true;

      giftBoxTrigger.classList.add("is-opening");
      openSurpriseBtn.disabled = true;

      // Play sparkling chime & start gentle music box melody
      musicBox.playGiftOpenChime();
      window.setTimeout(() => {
        musicBox.startMelody();
      }, 520);

      // Show floating music toggle button
      musicToggleBtn.hidden = false;
      updateMusicButtonUI();

      // Multi-wave confetti burst from center of gift box
      const rect = giftBoxTrigger.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      confetti.burst({
        x: cx,
        y: cy,
        count: 95,
        spread: Math.PI * 1.65,
        baseAngle: -Math.PI / 2,
        speedMin: 5,
        speedMax: 15
      });

      window.setTimeout(() => {
        confetti.sideCannons(45);
      }, 360);

      // Reveal Main Experience
      window.setTimeout(() => {
        openingScreen.classList.add("is-leaving");
        document.body.classList.remove("is-locked");
        mainExperience.hidden = false;
        window.scrollTo({ top: 0, behavior: "instant" });

        // Start Hero typing effect & scroll observers
        startHeroTyping();
        initScrollObservers();
      }, 880);
    }

    giftBoxTrigger.addEventListener("click", openSurprise);
    openSurpriseBtn.addEventListener("click", openSurprise);

    /* ------------------------------------------------------------
       Floating Music Toggle
       ------------------------------------------------------------ */
    function updateMusicButtonUI() {
      const muted = musicBox.isMuted;
      musicToggleBtn.classList.toggle("is-muted", muted);
      musicToggleBtn.setAttribute("aria-pressed", String(muted));
      musicToggleBtn.setAttribute(
        "aria-label",
        muted ? "Nyalakan musik" : "Matikan musik"
      );
      musicFabLabel.textContent = muted ? "Mati" : "Musik";
    }

    musicToggleBtn.addEventListener("click", () => {
      musicBox.toggleMute();
      updateMusicButtonUI();
    });

    /* ------------------------------------------------------------
       STAGE 3: Hero Typing Effect (Unicode-safe for emoji)
       ------------------------------------------------------------ */
    function startHeroTyping() {
      if (typingTimer) clearTimeout(typingTimer);

      const chars = Array.from(CONFIG.heroTitle);
      typedHeroEl.textContent = "";
      typingCursorEl.classList.remove("is-done");
      heroSubtitleEl.classList.remove("is-shown");
      heroRecipientTag.classList.remove("is-shown");

      if (prefersReducedMotion) {
        typedHeroEl.textContent = CONFIG.heroTitle;
        typingCursorEl.classList.add("is-done");
        heroSubtitleEl.classList.add("is-shown");
        heroRecipientTag.classList.add("is-shown");
        return;
      }

      let index = 0;
      function typeNext() {
        if (index < chars.length) {
          typedHeroEl.textContent += chars[index];
          index++;
          const ch = chars[index - 1];
          const delay = ch === "," || ch === "!" ? 210 : 62 + Math.random() * 32;
          typingTimer = window.setTimeout(typeNext, delay);
        } else {
          typingCursorEl.classList.add("is-done");
          heroSubtitleEl.classList.add("is-shown");
          heroRecipientTag.classList.add("is-shown");
        }
      }

      typingTimer = window.setTimeout(typeNext, 260);
    }

    /* ------------------------------------------------------------
       STAGE 4: Interactive Birthday Cake + Candles + Mic Blowing
       ------------------------------------------------------------ */
    const candlesRow = document.getElementById("candles-row");
    const remainingBadge = document.getElementById("candles-remaining-badge");
    const remainingText = document.getElementById("candles-remaining-text");
    const cakeGlow = document.getElementById("cake-glow");
    const wishCelebration = document.getElementById("wish-celebration");
    const relightBtn = document.getElementById("relight-candles-btn");

    const micBtn = document.getElementById("mic-blow-btn");
    const micBtnLabel = document.getElementById("mic-btn-label");
    const micMeterWrap = document.getElementById("mic-meter-wrap");
    const micMeterFill = document.getElementById("mic-meter-fill");
    const micFeedback = document.getElementById("mic-feedback");

    let candles = [];
    let allCandlesCelebrated = false;

    // Microphone blow detection state
    let micStream = null;
    let micAudioCtx = null;
    let micAnalyser = null;
    let micRafId = null;
    let isMicActive = false;
    let lastBlowExtinguishAt = 0;

    function buildCandles() {
      const count = Math.max(1, Math.min(12, Number(CONFIG.candleCount) || 5));
      candlesRow.innerHTML = "";
      candles = [];
      allCandlesCelebrated = false;
      wishCelebration.hidden = true;
      remainingBadge.classList.remove("is-complete");

      for (let i = 0; i < count; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "candle-btn";
        btn.setAttribute("aria-label", `Tiup lilin ke-${i + 1}`);
        btn.innerHTML = `
          <span class="candle-flame-wrap" aria-hidden="true">
            <span class="candle-flame"></span>
            <span class="candle-smoke"></span>
          </span>
          <span class="candle-wick" aria-hidden="true"></span>
          <span class="candle-body" aria-hidden="true"></span>
        `;

        const candleObj = { index: i, lit: true, el: btn };
        btn.addEventListener("click", () => extinguishCandle(candleObj));
        candles.push(candleObj);
        candlesRow.appendChild(btn);
      }

      updateCakeStatus();
    }

    function extinguishCandle(candleObj) {
      if (!candleObj || !candleObj.lit) return;

      candleObj.lit = false;
      candleObj.el.classList.add("is-out", "just-blown");
      candleObj.el.setAttribute(
        "aria-label",
        `Lilin ke-${candleObj.index + 1} sudah padam`
      );
      musicBox.playCandlePuff();

      // Tiny localized sparkle on extinguish
      const rect = candleObj.el.getBoundingClientRect();
      confetti.burst({
        x: rect.left + rect.width / 2,
        y: rect.top + 10,
        count: 10,
        spread: Math.PI,
        baseAngle: -Math.PI / 2,
        speedMin: 1.8,
        speedMax: 4.5
      });

      updateCakeStatus();
    }

    function updateCakeStatus() {
      const total = candles.length;
      const litCount = candles.filter((c) => c.lit).length;
      const ratio = total > 0 ? litCount / total : 0;

      // Dim the warm candle aura proportionally as candles go out
      cakeGlow.style.opacity = String(0.12 + ratio * 0.88);
      cakeGlow.style.transform = `translateX(-50%) scale(${0.78 + ratio * 0.25})`;

      if (litCount > 0) {
        remainingText.textContent = `${litCount} lilin menyala — klik lilin atau tiup 💨`;
      } else {
        remainingText.textContent = "Semua lilin padam ✨";
        remainingBadge.classList.add("is-complete");

        if (!allCandlesCelebrated) {
          allCandlesCelebrated = true;
          stopMicrophone();
          micFeedback.textContent = "";
          wishCelebration.hidden = false;

          musicBox.playAllCandlesWishChime();
          confetti.sideCannons(75);
          window.setTimeout(() => confetti.rain(1800, 4), 350);
        }
      }
    }

    relightBtn.addEventListener("click", () => {
      buildCandles();
      micFeedback.textContent = "Lilin dinyalakan lagi — siap buat permohonan baru 🕯️";
    });

    /* Microphone Blow Detection (Web Audio API with graceful click fallback) */
    async function startMicrophone() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        micFeedback.textContent =
          "Mikrofon tidak tersedia di browser ini. Tidak apa-apa, klik langsung lilinnya saja ya ✨";
        return;
      }

      if (candles.every((c) => !c.lit)) {
        micFeedback.textContent = "Semua lilin sudah padam! Klik 'Nyalakan Lilin Lagi' kalau mau tiup ulang ✨";
        return;
      }

      try {
        micFeedback.textContent = "Meminta izin mikrofon…";
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false
          }
        });

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        micAudioCtx = new AudioCtx();
        const source = micAudioCtx.createMediaStreamSource(micStream);
        micAnalyser = micAudioCtx.createAnalyser();
        micAnalyser.fftSize = 512;
        micAnalyser.smoothingTimeConstant = 0.45;
        source.connect(micAnalyser);

        isMicActive = true;
        micBtn.classList.add("is-active");
        micBtnLabel.textContent = "Matikan Mikrofon";
        micMeterWrap.hidden = false;
        micFeedback.textContent =
          "Mikrofon aktif! Dekatkan sedikit lalu tiup pelan ke arah mikrofon 💨";

        const timeData = new Uint8Array(micAnalyser.fftSize);
        const freqData = new Uint8Array(micAnalyser.frequencyBinCount);

        const listenLoop = (now) => {
          if (!isMicActive || !micAnalyser) return;

          micAnalyser.getByteTimeDomainData(timeData);
          micAnalyser.getByteFrequencyData(freqData);

          // Calculate RMS loudness
          let sumSq = 0;
          for (let i = 0; i < timeData.length; i++) {
            const norm = (timeData[i] - 128) / 128;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / timeData.length);

          // Low-band air rush energy (typical for blowing into a mic)
          let lowSum = 0;
          const lowBins = Math.min(28, freqData.length);
          for (let i = 1; i < lowBins; i++) {
            lowSum += freqData[i];
          }
          const lowAvg = lowSum / lowBins / 255;

          const blowStrength = Math.min(1, rms * 3.4 + lowAvg * 0.55);
          micMeterFill.style.width = `${Math.round(blowStrength * 100)}%`;

          // Tilt flames gently when wind/sound is detected
          candlesRow.classList.toggle("is-blowing", blowStrength > 0.24);

          // Trigger extinguish when sustained blow threshold is crossed
          if (blowStrength > 0.42 && now - lastBlowExtinguishAt > 240) {
            const litCandles = candles.filter((c) => c.lit);
            if (litCandles.length > 0) {
              // Extinguish from center-ish or random lit candle for natural feel
              const target =
                litCandles[Math.floor(Math.random() * litCandles.length)];
              extinguishCandle(target);
              lastBlowExtinguishAt = now;
            }
          }

          micRafId = requestAnimationFrame(listenLoop);
        };

        micRafId = requestAnimationFrame(listenLoop);
      } catch (err) {
        stopMicrophone();
        micFeedback.textContent =
          "Izin mikrofon belum aktif — santai, klik langsung tiap lilin di kue untuk meniupnya ya 🕯️";
      }
    }

    function stopMicrophone() {
      isMicActive = false;
      candlesRow.classList.remove("is-blowing");
      if (micRafId) {
        cancelAnimationFrame(micRafId);
        micRafId = null;
      }
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
      if (micAudioCtx) {
        micAudioCtx.close().catch(() => {});
        micAudioCtx = null;
      }
      micAnalyser = null;
      micBtn.classList.remove("is-active");
      micBtnLabel.textContent = "Tiup lewat Mikrofon";
      micMeterWrap.hidden = true;
      micMeterFill.style.width = "0%";
    }

    micBtn.addEventListener("click", () => {
      if (isMicActive) {
        stopMicrophone();
        micFeedback.textContent = "Mikrofon dimatikan. Kamu tetap bisa klik lilin kapan saja.";
      } else {
        startMicrophone();
      }
    });

    buildCandles();

    /* ------------------------------------------------------------
       STAGE 5: Envelope & Scroll-Revealed Letter from Nawaf
       ------------------------------------------------------------ */
    const envelopeWrapper = document.getElementById("envelope-wrapper");
    const envelopeToggle = document.getElementById("envelope-toggle");
    const envelopeHint = document.getElementById("envelope-hint");

    function setEnvelopeOpen(open) {
      envelopeWrapper.classList.toggle("is-open", open);
      envelopeToggle.setAttribute("aria-expanded", String(open));
      envelopeHint.textContent = open
        ? "Amplop terbuka — selamat membaca 💌"
        : "Ketuk untuk membuka amplop";

      if (open) {
        revealLetterParagraphs();
      }
    }

    envelopeToggle.addEventListener("click", () => {
      const willOpen = !envelopeWrapper.classList.contains("is-open");
      if (willOpen) musicBox.playCardFlipTick();
      setEnvelopeOpen(willOpen);
    });

    let letterObserver = null;
    function revealLetterParagraphs() {
      const paras = document.querySelectorAll(".letter-para");
      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        paras.forEach((p) => p.classList.add("is-shown"));
        return;
      }

      if (letterObserver) letterObserver.disconnect();
      letterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              const idx = Number(el.dataset.paraIndex || 0);
              window.setTimeout(() => {
                el.classList.add("is-shown");
              }, Math.min(idx * 130, 520));
              letterObserver.unobserve(el);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
      );

      paras.forEach((p) => letterObserver.observe(p));
    }

    /* ------------------------------------------------------------
       STAGE 6: 6 Flip Cards "Doa untukmu"
       ------------------------------------------------------------ */
    const wishesGrid = document.getElementById("wishes-grid");
    const wishesProgress = document.getElementById("wishes-progress");
    const openedWishes = new Set();
    let allWishesCelebrated = false;

    function buildWishesCards() {
      wishesGrid.innerHTML = "";
      const total = CONFIG.wishes.length;
      wishesProgress.textContent = `0 dari ${total} doa dibuka`;

      CONFIG.wishes.forEach((wish, idx) => {
        const card = document.createElement("div");
        card.className = "wish-card reveal-up";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-pressed", "false");
        card.setAttribute("aria-label", `Kartu doa ${wish.title}. Ketuk untuk membuka.`);
        card.style.transitionDelay = `${idx * 70}ms`;

        card.innerHTML = `
          <div class="wish-card-inner">
            <div class="wish-card-face wish-card-front">
              <div class="wish-icon-wrap" aria-hidden="true">
                ${getWishIconSvg(wish.icon)}
              </div>
              <h3 class="wish-card-title">${wish.title}</h3>
              <span class="wish-tap-hint">Ketuk untuk buka ✦</span>
            </div>
            <div class="wish-card-face wish-card-back">
              <span class="wish-back-label">${wish.title}</span>
              <p class="wish-back-text">“${wish.message}”</p>
              <span class="wish-back-spark" aria-hidden="true">✦</span>
            </div>
          </div>
        `;

        const toggleFlip = () => {
          const flipped = card.classList.toggle("is-flipped");
          card.setAttribute("aria-pressed", String(flipped));
          musicBox.playCardFlipTick();

          if (flipped) {
            openedWishes.add(wish.id);
            updateWishesProgress();
          }
        };

        card.addEventListener("click", toggleFlip);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
          }
        });

        wishesGrid.appendChild(card);
      });
    }

    function updateWishesProgress() {
      const total = CONFIG.wishes.length;
      const count = openedWishes.size;
      if (count < total) {
        wishesProgress.textContent = `${count} dari ${total} doa dibuka`;
      } else {
        wishesProgress.textContent =
          "Semua doa sudah dibuka — semoga semuanya melingkupimu tahun ini ✨";
        wishesProgress.classList.add("all-opened");
        if (!allWishesCelebrated) {
          allWishesCelebrated = true;
          confetti.burst({
            x: window.innerWidth * 0.5,
            y: window.innerHeight * 0.45,
            count: 55
          });
        }
      }
    }

    buildWishesCards();

    /* ------------------------------------------------------------
       STAGE 7: Closing Controls & 5x Heart Easter Egg
       ------------------------------------------------------------ */
    const easterHeartBtn = document.getElementById("easter-heart-btn");
    const heartDotsEl = document.getElementById("heart-dots");
    const easterModal = document.getElementById("easter-egg-modal");
    const easterBackdrop = document.getElementById("easter-modal-backdrop");
    const easterCloseBtn = document.getElementById("easter-close-btn");

    const celebrateMoreBtn = document.getElementById("celebrate-more-btn");
    const replayGiftBtn = document.getElementById("replay-gift-btn");
    const scrollTopBtn = document.getElementById("scroll-top-btn");

    const requiredClicks = Math.max(1, Number(CONFIG.easterEggClicks) || 5);
    let heartClicks = 0;

    // Render subtle progress dots under heart icon
    heartDotsEl.innerHTML = Array.from({ length: requiredClicks })
      .map(() => `<span class="heart-dot"></span>`)
      .join("");
    const dotNodes = Array.from(heartDotsEl.querySelectorAll(".heart-dot"));

    function openEasterModal() {
      easterModal.hidden = false;
      musicBox.playEasterEggChime();
      confetti.rain(3000, 7);
      confetti.sideCannons(55);
      easterCloseBtn.focus();
    }

    function closeEasterModal() {
      easterModal.hidden = true;
      heartClicks = 0;
      heartDotsEl.classList.remove("is-active");
      dotNodes.forEach((d) => d.classList.remove("is-filled"));
    }

    easterHeartBtn.addEventListener("click", () => {
      heartClicks++;
      easterHeartBtn.classList.remove("is-popping");
      void easterHeartBtn.offsetWidth;
      easterHeartBtn.classList.add("is-popping");

      heartDotsEl.classList.add("is-active");
      dotNodes.forEach((dot, i) => {
        dot.classList.toggle("is-filled", i < heartClicks);
      });

      musicBox.playCardFlipTick();

      const rect = easterHeartBtn.getBoundingClientRect();
      confetti.burst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        count: 14,
        speedMin: 2.5,
        speedMax: 6.5
      });

      if (heartClicks >= requiredClicks) {
        window.setTimeout(openEasterModal, 180);
      }
    });

    easterBackdrop.addEventListener("click", closeEasterModal);
    easterCloseBtn.addEventListener("click", closeEasterModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !easterModal.hidden) {
        closeEasterModal();
      }
    });

    celebrateMoreBtn.addEventListener("click", () => {
      musicBox.playAllCandlesWishChime();
      confetti.sideCannons(75);
      confetti.rain(2200, 5);
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    replayGiftBtn.addEventListener("click", () => {
      stopMicrophone();
      hasOpenedGift = false;
      openSurpriseBtn.disabled = false;
      giftBoxTrigger.classList.remove("is-opening");
      openingScreen.classList.remove("is-leaving");
      document.body.classList.add("is-locked");
      mainExperience.hidden = true;
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    /* ------------------------------------------------------------
       Scroll Reveal Observers (Sections + Auto-open Envelope)
       ------------------------------------------------------------ */
    let observersInitialized = false;
    function initScrollObservers() {
      if (observersInitialized) return;
      observersInitialized = true;

      const revealEls = document.querySelectorAll(".reveal-up");
      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach((el) => el.classList.add("is-visible"));
        setEnvelopeOpen(true);
        return;
      }

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              sectionObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );

      revealEls.forEach((el) => sectionObserver.observe(el));

      // Auto-open envelope gently when user scrolls to the letter section
      let autoOpenedEnvelope = false;
      const envelopeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !autoOpenedEnvelope) {
              autoOpenedEnvelope = true;
              window.setTimeout(() => setEnvelopeOpen(true), 320);
              envelopeObserver.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );
      envelopeObserver.observe(envelopeWrapper);
    }

    /* ------------------------------------------------------------
       Hydrate Static Text Nodes From CONFIG
       ------------------------------------------------------------ */
    function hydrateTextsFromConfig() {
      document.getElementById("preloader-date").textContent =
        CONFIG.birthDateLabel;
      document.getElementById("opening-eyebrow").textContent =
        CONFIG.openingEyebrow;
      document.getElementById("opening-title").textContent =
        CONFIG.openingTitle;
      document.getElementById("opening-subtitle").textContent =
        CONFIG.openingSubtitle;
      document.getElementById("open-surprise-label").textContent =
        CONFIG.openingButtonText;

      document.querySelector("#hero-date-pill span:last-child").textContent =
        CONFIG.birthDateLabel;
      document.getElementById("hero-subtitle").textContent =
        CONFIG.heroSubtitle;
      document.getElementById("hero-recipient-name").textContent =
        CONFIG.recipientFullName;

      document.getElementById("cake-heading").textContent = CONFIG.cakeHeading;
      document.getElementById("cake-subheading").textContent =
        CONFIG.cakeSubheading;
      document.getElementById("wish-celebration-title").textContent =
        CONFIG.allCandlesOutText;
      document.getElementById("wish-celebration-subtext").textContent =
        CONFIG.allCandlesOutSubtext;

      document.getElementById("letter-eyebrow").textContent =
        CONFIG.letterSectionLabel;
      document.getElementById("letter-heading").textContent =
        CONFIG.letterHeading;
      document.querySelector(".envelope-to").textContent =
        `Untuk: ${CONFIG.recipientFullName}`;

      const greetingEl = document.getElementById("letter-greeting");
      greetingEl.textContent = CONFIG.letterGreeting;
      greetingEl.dataset.paraIndex = "0";

      const letterBody = document.getElementById("letter-body");
      letterBody.innerHTML = "";
      CONFIG.letterParagraphs.forEach((text, i) => {
        const p = document.createElement("p");
        p.className = "letter-para";
        p.dataset.paraIndex = String(i + 1);
        p.textContent = text;
        letterBody.appendChild(p);
      });

      const signOffBlock = document.querySelector(".letter-signoff-block");
      signOffBlock.dataset.paraIndex = String(
        CONFIG.letterParagraphs.length + 1
      );
      document.getElementById("letter-signoff").textContent =
        CONFIG.letterSignOff;
      document.getElementById("letter-signature").textContent =
        CONFIG.letterSignature;

      document.getElementById("wishes-eyebrow").textContent =
        CONFIG.wishesSectionLabel;
      document.getElementById("wishes-heading").textContent =
        CONFIG.wishesHeading;
      document.getElementById("wishes-subheading").textContent =
        CONFIG.wishesSubheading;

      document.getElementById("closing-message").textContent =
        CONFIG.closingMessage;
      document.getElementById("closing-signature").textContent =
        CONFIG.closingSignature;

      document.getElementById("easter-modal-title").textContent =
        CONFIG.easterEggMessage;
      document.getElementById("easter-modal-subtext").textContent =
        CONFIG.easterEggSubtext;
    }
  });
})();
