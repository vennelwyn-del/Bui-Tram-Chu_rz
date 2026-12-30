/* ==========================================================================
   HỘ THÀNH SƯƠNG THU (1932) — DECOR, ANIMATION & ĐỒ CHƠI TƯƠNG TÁC
   Không cần thư viện ngoài hay file mp3 phụ — chạy mượt PC / Android / iOS
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHoverFine =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* -------------------- TRẠNG THÁI DECOR (LƯU TRONG LOCALSTORAGE) -------------------- */
  const STATE_KEY = "htst_decor_prefs";
  const NOTE_KEY = "htst_clue_notes";

  let prefs = {
    rain: !reducedMotion,
    petals: !reducedMotion,
    lamp: false,
    ripples: true
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
    if (typeof saved === "object" && saved !== null) {
      prefs = Object.assign(prefs, saved);
    }
  } catch (e) {}

  function savePrefs() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  /* -------------------- DỮ LIỆU TƯƠNG TÁC (TURN-1 SAFE — KHÔNG SPOILER) -------------------- */
  const COIN_LINES = {
    da: [
      "Mặt chữ “Dã” ngửa lên — ngoài Bến tàu số 4 có gió đổi hướng, giữ cái đầu lạnh trước khi mở lời.",
      "Chữ “Dã” hằn vết đao — tối nay không nên tin người gửi danh thiếp quá lịch sự.",
      "Mặt “Dã” — khi đứng trước họng súng hay tờ giấy pháp lý, người không run tay mới nắm phần thắng.",
      "Đồng bạc xoay gọn về chữ “Dã” — luật của Tô giới Pháp đôi khi sắc hơn cả dao găm."
    ],
    flower: [
      "Mặt Quốc Hoa — đèn vàng đường Hà Phi sắp sáng lúc 17:00, hãy kiểm tra lại các mốc hẹn trong !thutin.",
      "Mặt Quốc Hoa — giữa phòng khách đầy trà và bánh hạt dẻ, câu hỏi nào bỏ ngỏ mới đáng giá.",
      "Mặt Quốc Hoa — giữ kín những gì chưa cần nói ra khỏi dấu ngoặc kép.",
      "Mặt Quốc Hoa — cơ hội đôi khi nằm ở góc trang sách hoặc mép tờ Thân Báo ít ai lật tới."
    ]
  };

  const WAX_NOTES = [
    {
      text: "“Đoàn kiểm toán Bộ Tài chính vừa đẩy mạnh rà soát tín dụng Hoa giới; tỷ giá bạc Đại dương cuối chiều tiếp tục căng thẳng.”",
      src: "Tin vắn Thân Báo · 03/11/1932"
    },
    {
      text: "“Máy điện thoại bàn tiền sảnh đi qua tổng đài chung. Những lời không muốn người thứ ba nghe, hãy giữ cho riêng thư phòng hoặc ngoài phố.”",
      src: "Lưu ý tập quán đường Hà Phi"
    },
    {
      text: "“Đêm tiệc Từ thiện mùa thu khai mạc đúng 20:00 Chủ Nhật 06/11 tại Câu lạc bộ Pháp kiều. Giấy mời là một chuyện, chỗ đứng lại là chuyện khác.”",
      src: "Sổ ghi chú xã giao Tô giới Pháp"
    },
    {
      text: "“Lịch khám định kỳ chiều Thứ Năm của bác sĩ Trịnh Thanh Hoài đặt tại phòng khách; Phòng khám số 18 ngay sát vách hậu viện.”",
      src: "Ghi chép gia sự số 42"
    },
    {
      text: "“Ngoài cổng sắt số 42, mọi vị khách đều phải đưa danh thiếp qua hộ vệ để quản gia Phùng trình chủ nhà.”",
      src: "Nếp cũ Bùi phủ"
    },
    {
      text: "“Ở Thượng Hải 1932, mười thỏi vàng Đại hoàng ngư đủ mua đứt một ngôi nhà phố lớn — và đủ làm rạn nứt cả một liên minh thương hội.”",
      src: "Thước đo thương giới 1932"
    }
  ];

  /* -------------------- WEB AUDIO API (TIẾNG MƯA, TÍCH TẮC, BÚNG BẠC, BẺ SÁP) -------------------- */
  let audioCtx = null;
  let rainNode = null;
  let rainGain = null;
  let rainAudioOn = false;
  let clockAudioOn = false;
  let clockTimer = null;
  let clockFlip = false;

  function ensureAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function setRainAudio(enable) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    if (enable) {
      if (!rainNode) {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          // Lọc nhiễu nâu dịu mô phỏng mưa bụi trên mái kính nhà kính
          data[i] = (lastOut + 0.04 * white) / 1.04;
          lastOut = data[i];
          data[i] *= 1.9;
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 920;
        filter.Q.value = 0.7;

        rainGain = ctx.createGain();
        rainGain.gain.value = 0.001;

        source.connect(filter);
        filter.connect(rainGain);
        rainGain.connect(ctx.destination);
        source.start();
        rainNode = source;
      }
      rainGain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.25);
      rainAudioOn = true;
    } else if (rainGain) {
      rainGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      rainAudioOn = false;
    }
  }

  function playClockTick() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(clockFlip ? 760 : 620, now);
    clockFlip = !clockFlip;
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function setClockAudio(enable) {
    clockAudioOn = enable;
    clearInterval(clockTimer);
    if (enable) {
      playClockTick();
      clockTimer = setInterval(() => {
        if (!document.hidden && clockAudioOn) playClockTick();
      }, 1000);
    }
  }

  function playCoinChime() {
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [2160, 3290].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + 0.38);
        g.gain.setValueAtTime(i === 0 ? 0.08 : 0.04, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.44);
      });
    } catch (e) {}
  }

  function playWaxCrack() {
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.09);
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.1);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch (e) {}
  }

  /* -------------------- TẠO PHẦN TỬ DECOR & BÀN TRÀ 42 -------------------- */
  function mountDecorDOM() {
    // 1. Canvas mưa bụi & cánh hoa phong lan
    const canvas = document.createElement("canvas");
    canvas.id = "ambientRainCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    // 2. Lớp đèn vàng đường Hà Phi 17:00
    const lampLayer = document.createElement("div");
    lampLayer.className = "lamp-glow-layer";
    lampLayer.setAttribute("aria-hidden", "true");
    document.body.prepend(lampLayer);

    // 3. Bốn góc khung cổ điển
    ["tl", "tr", "bl", "br"].forEach((pos) => {
      const corner = document.createElement("div");
      corner.className = `vintage-frame-corner ${pos}`;
      corner.setAttribute("aria-hidden", "true");
      document.body.appendChild(corner);
    });

    // 4. Thanh tiến trình đọc trên đỉnh màn hình
    const track = document.createElement("div");
    track.className = "read-progress-track";
    track.innerHTML = `<div class="read-progress-bar" id="readProgressBar"></div>`;
    document.body.appendChild(track);

    // 5. Con dấu đỏ đóng giữa màn hình
    const stamp = document.createElement("div");
    stamp.className = "seal-stamp-flash";
    stamp.id = "sealStampFlash";
    stamp.setAttribute("aria-hidden", "true");
    stamp.innerHTML = `<strong>护城<br>已核</strong><small>SỐ 42 · 1932</small>`;
    document.body.appendChild(stamp);

    // 6. Nút nổi Bàn Trà 42
    const dockBtn = document.createElement("button");
    dockBtn.type = "button";
    dockBtn.className = "salon-dock-btn";
    dockBtn.id = "btnSalonDock";
    dockBtn.setAttribute("aria-expanded", "false");
    dockBtn.innerHTML = `<span class="salon-pulse" aria-hidden="true"></span><span>✦ Bàn Trà 42</span>`;
    document.body.appendChild(dockBtn);

    // 7. Ngăn kéo nổi tương tác
    const panel = document.createElement("aside");
    panel.className = "salon-panel is-closed";
    panel.id = "salonPanel";
    panel.setAttribute("aria-label", "Bảng tương tác Bàn Trà Số 42");
    panel.innerHTML = `
      <div class="salon-head">
        <div>
          <small>护城霜秋 · GÓC NHỎ SỐ 42</small>
          <strong>Bàn Trà Đường Hà Phi</strong>
        </div>
        <button type="button" class="close-mini" id="btnCloseSalon" aria-label="Đóng Bàn Trà">✕</button>
      </div>

      <div class="salon-tabs">
        <button type="button" class="salon-mini-tab active" data-sview="sview-ambience">Không khí</button>
        <button type="button" class="salon-mini-tab" data-sview="sview-coin">Đồng bạc</button>
        <button type="button" class="salon-mini-tab" data-sview="sview-wax">Mật thư</button>
        <button type="button" class="salon-mini-tab" data-sview="sview-note">Sổ tay</button>
      </div>

      <!-- TAB 1: KHÔNG KHÍ & ĐỒNG HỒ -->
      <div class="salon-view active" id="sview-ambience">
        <div class="clock-card">
          <div class="clock-readout" id="shanghaiClock">16:40:00</div>
          <div class="clock-sub">Mốc đồng hồ đường Hà Phi · 03/11/1932</div>
        </div>

        <div class="decor-toggle-row">
          <span>Mưa bụi tháng Mười Một</span>
          <button type="button" class="decor-switch" id="swRain">BẬT</button>
        </div>
        <div class="decor-toggle-row">
          <span>Cánh phong lan trắng rơi</span>
          <button type="button" class="decor-switch" id="swPetals">BẬT</button>
        </div>
        <div class="decor-toggle-row">
          <span>Ánh đèn đường Hà Phi 17:00</span>
          <button type="button" class="decor-switch" id="swLamp">TẮT</button>
        </div>
        <div class="decor-toggle-row">
          <span>Tiếng mưa mái kính (Web Audio)</span>
          <button type="button" class="decor-switch" id="swRainAudio">TẮT</button>
        </div>
        <div class="decor-toggle-row">
          <span>Tiếng đồng hồ quả lắc tích tắc</span>
          <button type="button" class="decor-switch" id="swClockAudio">TẮT</button>
        </div>
      </div>

      <!-- TAB 2: TUNG ĐỒNG BẠC ĐẠI DƯƠNG CHỮ DÃ -->
      <div class="salon-view" id="sview-coin">
        <div class="coin-stage">
          <button type="button" class="silver-coin" id="btnFlipCoin" aria-label="Búng đồng bạc Đại dương">
            <span id="coinFaceChar">野</span>
            <small id="coinFaceSub">ĐẠI DƯƠNG</small>
          </button>
          <div class="coin-result" id="coinResult">
            Chạm vào đồng bạc khắc chữ “Dã” để tung xoay 3D.
          </div>
          <button type="button" class="secondary-btn full-width" id="btnFlipCoinSub">✦ Búng lại đồng bạc</button>
        </div>
      </div>

      <!-- TAB 3: BẺ SÁP ĐỎ MỞ TIN VẮN -->
      <div class="salon-view" id="sview-wax">
        <div class="wax-envelope">
          <button type="button" class="wax-seal-btn" id="btnBreakWax" title="Chạm để bẻ sáp đỏ">封</button>
          <p class="wax-note-text" id="waxNoteText">
            Chạm con dấu sáp đỏ để mở một mẩu tin vắn Thân Báo hoặc lời dặn trong Bùi phủ (không tiết lộ bí mật GM).
          </p>
          <cite class="wax-note-src" id="waxNoteSrc">— Niêm phong số 42</cite>
        </div>
        <button type="button" class="secondary-btn full-width" id="btnNextWax">✦ Mở phong thư khác</button>
      </div>

      <!-- TAB 4: SỔ TAY MANH MỐI (LƯU TRÊN MÁY) -->
      <div class="salon-view" id="sview-note">
        <textarea class="mini-notebook" id="clueNotebook" placeholder="Ghi nhanh manh mối, mốc giờ, tên nhân vật hoặc mật mã... Tự động lưu trên máy của bạn."></textarea>
        <div class="note-meta">
          <span id="noteStatus">Đã sẵn sàng lưu cục bộ</span>
          <button type="button" class="text-link" id="btnClearNote">Xóa ghi chú</button>
        </div>
      </div>
    `;
    document.body.appendChild(panel);
  }

  /* -------------------- CANVAS MƯA & HOA PHONG LAN TRẮNG -------------------- */
  function startAmbientCanvas() {
    const canvas = document.getElementById("ambientRainCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const dropCount = w < 640 ? 38 : 68;
    const petalCount = w < 640 ? 9 : 16;

    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 12 + Math.random() * 18,
      spd: 4 + Math.random() * 4.5,
      op: 0.14 + Math.random() * 0.24
    }));

    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 3.5 + Math.random() * 4.5,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.5 + Math.random() * 0.75,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2
    }));

    function drawFrame() {
      if (!document.hidden) {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        ctx.clearRect(0, 0, w, h);

        // Vẽ mưa bụi cuối thu
        if (prefs.rain) {
          ctx.lineWidth = 1;
          ctx.strokeStyle = isDark ? "rgba(188, 212, 231, 0.42)" : "rgba(84, 118, 137, 0.32)";
          for (let i = 0; i < drops.length; i++) {
            const d = drops[i];
            ctx.globalAlpha = d.op;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d.x - 2.6, d.y + d.len);
            ctx.stroke();

            d.x -= 0.7;
            d.y += d.spd;
            if (d.y > h + 20) {
              d.y = -20;
              d.x = Math.random() * (w + 60);
            }
          }
        }

        // Vẽ cánh hoa phong lan trắng trôi chậm
        if (prefs.petals) {
          for (let j = 0; j < petals.length; j++) {
            const p = petals[j];
            p.sway += 0.018;
            p.x += p.vx + Math.sin(p.sway) * 0.38;
            p.y += p.vy;
            p.rot += p.vrot;

            if (p.y > h + 18) {
              p.y = -18;
              p.x = Math.random() * w;
            }
            if (p.x < -18) p.x = w + 18;
            if (p.x > w + 18) p.x = -18;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = isDark ? 0.45 : 0.65;
            ctx.fillStyle = isDark ? "#D4E5EF" : "#ffffff";
            ctx.strokeStyle = isDark ? "rgba(188,212,231,0.35)" : "rgba(139,163,177,0.4)";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 1.45, p.r * 0.72, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        }
        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }

  /* -------------------- HIỆU ỨNG ĐÓNG DẤU ĐỎ -------------------- */
  let stampTimeout = null;
  function triggerSealStamp(mainText = "护城<br>已核", subText = "SỐ 42 · 1932") {
    const el = document.getElementById("sealStampFlash");
    if (!el) return;
    el.innerHTML = `<strong>${mainText}</strong><small>${subText}</small>`;
    el.classList.remove("is-stamping");
    void el.offsetWidth; // Force reflow để animation chạy lại
    el.classList.add("is-stamping");
    clearTimeout(stampTimeout);
    stampTimeout = setTimeout(() => el.classList.remove("is-stamping"), 1200);
  }

  /* -------------------- 3D TILT CHO THẺ (CHỈ TRÊN PC/CHUỘT) -------------------- */
  function initDesktopTilt() {
    if (!canHoverFine || reducedMotion) return;
    const selector = ".cast-card, .wardrobe-card, .loc-card, .pillar-card, .polaroid-frame";

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(selector);
      document.querySelectorAll(selector).forEach((el) => {
        if (el !== card && el.dataset.tilted) {
          el.style.transform = "";
          delete el.dataset.tilted;
        }
      });
      if (!card) return;

      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-py * 6).toFixed(2);
      const ry = (px * 6).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      card.dataset.tilted = "1";
    });
  }

  /* -------------------- STAGGER KHI ĐỔI TAB / BỘ LỌC -------------------- */
  function replayStagger(containerSelector) {
    if (reducedMotion) return;
    const cards = document.querySelectorAll(containerSelector);
    cards.forEach((card, idx) => {
      card.classList.remove("stagger-enter");
      card.style.animationDelay = `${Math.min(idx * 55, 360)}ms`;
      void card.offsetWidth;
      card.classList.add("stagger-enter");
    });
  }

  /* -------------------- CLICK RIPPLE & HẠT ÁNH TRĂNG -------------------- */
  function initClickSparkles() {
    if (reducedMotion) return;
    document.addEventListener("pointerdown", (e) => {
      if (!prefs.ripples) return;
      // Không tạo hạt khi đang kéo thanh trượt hoặc gõ text
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      const rip = document.createElement("span");
      rip.className = "click-ripple";
      rip.style.left = `${e.clientX}px`;
      rip.style.top = `${e.clientY}px`;
      document.body.appendChild(rip);
      setTimeout(() => rip.remove(), 680);

      for (let i = 0; i < 4; i++) {
        const sp = document.createElement("span");
        sp.className = "click-spark";
        const angle = (Math.PI * 2 * i) / 4 + Math.random() * 0.6;
        const dist = 18 + Math.random() * 22;
        sp.style.left = `${e.clientX}px`;
        sp.style.top = `${e.clientY}px`;
        sp.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        sp.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 750);
      }
    });
  }

  /* -------------------- GẮN SỰ KIỆN CHO BÀN TRÀ 42 -------------------- */
  function bindDecorEvents() {
    const syncSwitches = () => {
      const setSw = (id, on) => {
        const b = document.getElementById(id);
        if (!b) return;
        b.classList.toggle("on", on);
        b.textContent = on ? "BẬT" : "TẮT";
      };
      setSw("swRain", prefs.rain);
      setSw("swPetals", prefs.petals);
      setSw("swLamp", prefs.lamp);
      setSw("swRainAudio", rainAudioOn);
      setSw("swClockAudio", clockAudioOn);

      document.body.classList.toggle("lamp-1700", prefs.lamp);
      const canvas = document.getElementById("ambientRainCanvas");
      if (canvas) canvas.classList.toggle("is-off", !prefs.rain && !prefs.petals);
    };

    syncSwitches();

    // Đóng / mở Bàn Trà 42
    const dockBtn = document.getElementById("btnSalonDock");
    const panel = document.getElementById("salonPanel");
    const closeBtn = document.getElementById("btnCloseSalon");
    const toggleSalon = (forceOpen) => {
      if (!panel || !dockBtn) return;
      const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : panel.classList.contains("is-closed");
      panel.classList.toggle("is-closed", !shouldOpen);
      dockBtn.setAttribute("aria-expanded", String(shouldOpen));
    };

    if (dockBtn) dockBtn.addEventListener("click", () => toggleSalon());
    if (closeBtn) closeBtn.addEventListener("click", () => toggleSalon(false));

    // Chuyển tab nhỏ trong Bàn Trà
    document.querySelectorAll(".salon-mini-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.sview;
        document.querySelectorAll(".salon-mini-tab").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".salon-view").forEach((v) => v.classList.toggle("active", v.id === target));
      });
    });

    // Các công tắc
    const bindSw = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => { fn(); syncSwitches(); });
    };
    bindSw("swRain", () => { prefs.rain = !prefs.rain; savePrefs(); });
    bindSw("swPetals", () => { prefs.petals = !prefs.petals; savePrefs(); });
    bindSw("swLamp", () => { prefs.lamp = !prefs.lamp; savePrefs(); });
    bindSw("swRainAudio", () => setRainAudio(!rainAudioOn));
    bindSw("swClockAudio", () => setClockAudio(!clockAudioOn));

    // Đồng hồ Thượng Hải 1932 (mốc chạy live từ 16:40:00)
    const clockEl = document.getElementById("shanghaiClock");
    if (clockEl) {
      let baseSeconds = 16 * 3600 + 40 * 60;
      const renderClock = () => {
        const hh = Math.floor(baseSeconds / 3600) % 24;
        const mm = Math.floor((baseSeconds % 3600) / 60);
        const ss = baseSeconds % 60;
        clockEl.textContent = `${hh < 10 ? "0" : ""}${hh}:${mm < 10 ? "0" : ""}${mm}:${ss < 10 ? "0" : ""}${ss}`;
      };
      renderClock();
      setInterval(() => {
        baseSeconds += 1;
        renderClock();
      }, 1000);
    }

    // Tung đồng bạc Đại dương chữ "Dã"
    let flipping = false;
    const flipCoin = () => {
      if (flipping) return;
      const coin = document.getElementById("btnFlipCoin");
      const ch = document.getElementById("coinFaceChar");
      const sub = document.getElementById("coinFaceSub");
      const res = document.getElementById("coinResult");
      if (!coin || !res) return;

      flipping = true;
      playCoinChime();
      coin.classList.remove("is-flipping");
      void coin.offsetWidth;
      coin.classList.add("is-flipping");

      setTimeout(() => {
        const isDa = Math.random() < 0.5;
        if (ch) ch.textContent = isDa ? "野" : "圓";
        if (sub) sub.textContent = isDa ? "CHỮ DÃ" : "QUỐC HOA";
        const pool = isDa ? COIN_LINES.da : COIN_LINES.flower;
        res.textContent = pool[Math.floor(Math.random() * pool.length)];
        flipping = false;
      }, 520);
    };
    const coinBtn = document.getElementById("btnFlipCoin");
    const coinSub = document.getElementById("btnFlipCoinSub");
    if (coinBtn) coinBtn.addEventListener("click", flipCoin);
    if (coinSub) coinSub.addEventListener("click", flipCoin);

    // Bẻ sáp đỏ mật thư
    let lastWaxIdx = -1;
    const openWax = () => {
      playWaxCrack();
      let idx = Math.floor(Math.random() * WAX_NOTES.length);
      if (WAX_NOTES.length > 1 && idx === lastWaxIdx) idx = (idx + 1) % WAX_NOTES.length;
      lastWaxIdx = idx;

      const note = WAX_NOTES[idx];
      const txt = document.getElementById("waxNoteText");
      const src = document.getElementById("waxNoteSrc");
      const seal = document.getElementById("btnBreakWax");
      if (seal) seal.textContent = "拆";
      if (txt) txt.textContent = note.text;
      if (src) src.textContent = `— ${note.src}`;
      triggerSealStamp("秘信<br>已启", "TIN VẮN 1932");
    };
    const waxBtn = document.getElementById("btnBreakWax");
    const waxNext = document.getElementById("btnNextWax");
    if (waxBtn) waxBtn.addEventListener("click", openWax);
    if (waxNext) waxNext.addEventListener("click", openWax);

    // Sổ tay manh mối (localStorage)
    const nb = document.getElementById("clueNotebook");
    const noteStatus = document.getElementById("noteStatus");
    const clearBtn = document.getElementById("btnClearNote");
    if (nb) {
      try {
        nb.value = localStorage.getItem(NOTE_KEY) || "";
      } catch (e) {}
      nb.addEventListener("input", () => {
        try {
          localStorage.setItem(NOTE_KEY, nb.value);
          if (noteStatus) noteStatus.textContent = `Đã lưu (${nb.value.length} ký tự)`;
        } catch (e) {}
      });
    }
    if (clearBtn && nb) {
      clearBtn.addEventListener("click", () => {
        nb.value = "";
        try {
          localStorage.removeItem(NOTE_KEY);
        } catch (e) {}
        if (noteStatus) noteStatus.textContent = "Đã xóa ghi chú";
      });
    }

    // Đóng dấu đỏ khi bấm Sao chép Hồ Sơ Turn 0
    const copyBtn = document.getElementById("btnCopyProfile");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => triggerSealStamp("护城<br>已核", "ĐÃ SAO CHÉP"));
    }

    // Thanh tiến trình đọc
    const bar = document.getElementById("readProgressBar");
    window.addEventListener(
      "scroll",
      () => {
        if (!bar) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );

    // Replay hiệu ứng hiện dần mỗi lần chuyển tab hoặc lọc
    document.addEventListener("click", (e) => {
      if (e.target.closest(".tab-btn, .drawer-tab-btn, .jump-tab-btn")) {
        setTimeout(() => {
          replayStagger(".tab-panel.active .cast-card, .tab-panel.active .wardrobe-card, .tab-panel.active .loc-card, .tab-panel.active .pillar-card, .tab-panel.active .voice-card");
        }, 30);
      }
      if (e.target.closest("#castFilterBar .filter-pill")) {
        setTimeout(() => replayStagger("#castGrid .cast-card"), 25);
      }
      if (e.target.closest("#wardrobeFilterBar .filter-pill")) {
        setTimeout(() => replayStagger("#wardrobeGrid .wardrobe-card"), 25);
      }
    });

    // ESC đóng Bàn Trà 42
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleSalon(false);
    });
  }

  /* -------------------- KHỞI ĐỘNG -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountDecorDOM();
    startAmbientCanvas();
    initDesktopTilt();
    initClickSparkles();
    bindDecorEvents();
    replayStagger(".tab-panel.active .frosted-panel");
  });
})();