/* ==========================================================================
   HỘ THÀNH SƯƠNG THU (1932) — KHÍ CHẤT DÂN QUỐC & ÁN VĂN TƯƠNG TÁC SỐ 42
   Tối giản, tĩnh tại, không emoji đại trà · Tương thích Android / iOS / PC
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PREF_KEY = "htst_arch_prefs_v3";
  const NOTE_KEY = "htst_ledger_notes";
  const PIN_KEY = "htst_pinned_cast_v3";

  let prefs = {
    rain: !reducedMotion,
    petals: !reducedMotion,
    lamp: false,
    ripples: !reducedMotion
  };

  try {
    Object.assign(prefs, JSON.parse(localStorage.getItem(PREF_KEY) || "{}"));
  } catch (e) {}

  let pinnedNames = [];
  try {
    pinnedNames = JSON.parse(localStorage.getItem(PIN_KEY) || "[]");
  } catch (e) {}

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  /* -------------------- TƯ LIỆU ÁN VĂN (TURN-1 SAFE · THUẦN 1932) -------------------- */
  const COIN_NOTES = {
    da: [
      "Mặt chữ “Dã” ngửa. Gió Bến tàu số 4 đổi chiều, trước khi mở lời hãy giữ vững tâm thế.",
      "Chữ “Dã” hằn vết đao. Khách gửi danh thiếp quá đúng lễ chưa chắc đã mang thiện ý.",
      "Mặt “Dã”. Trước họng súng hay văn tự pháp lý, người không run tay mới định đoạt cục diện."
    ],
    yuan: [
      "Mặt “Nhất Viên”. Đèn vàng đường Hà Phi sắp lên sáng lúc 17:00, nên đối chiếu lại mục hẹn trong !thutin.",
      "Mặt “Nhất Viên”. Giữa chén trà và câu hỏi bỏ ngỏ, khoảng lặng thường mang sức nặng hơn lời giải thích.",
      "Mặt “Nhất Viên”. Điều chưa muốn người thứ ba biết, tuyệt đối đừng đặt vào trong ngoặc kép."
    ]
  };

  const DISPATCH_NOTES = [
    {
      text: "“Đoàn kiểm toán Bộ Tài chính tiếp tục siết chặt sổ sách các nhà băng Hoa thương; sức ép thanh khoản đồng bạc Đại dương cuối chiều chưa có dấu hiệu hạ nhiệt.”",
      src: "Tin vắn Thân Báo · 03/11/1932"
    },
    {
      text: "“Máy điện thoại bàn nơi tiền sảnh tầng 1 đi qua tổng đài chung. Những việc hệ trọng cần giữ kín không nên trao đổi qua đường dây ấy.”",
      src: "Ghi chép nếp nhà đường Hà Phi"
    },
    {
      text: "“Đêm tiệc Từ thiện mùa thu tại Câu lạc bộ Pháp kiều khai mạc đúng 20:00 Chủ Nhật ngày 06/11. Tấm thiệp mời chỉ là bước qua cổng.”",
      src: "Sổ xã giao Tô giới Pháp"
    },
    {
      text: "“Mọi vị khách đến Dương lâu số 42 đều phải trình danh thiếp qua hộ vệ ngoài hàng rào sắt để quản gia bẩm báo chủ nhà.”",
      src: "Lệ thường Bùi phủ"
    },
    {
      text: "“Tàu khách tuyến Marseille của hãng Messageries Maritimes vẫn giữ nguyên lịch trình cập Bến Thượng Hải bất chấp mưa bụi đầu đông.”",
      src: "Thông báo cảng vụ · Le Journal de Shanghai"
    },
    {
      text: "“Mười thỏi vàng Đại hoàng ngư đủ mua đứt một ngôi nhà phố lớn, cũng đủ làm lung lay một mối giao hảo lâu năm nơi thương giới.”",
      src: "Thước đo giá trị · Dân Quốc 21"
    }
  ];

  /* -------------------- ÂM THANH TỔNG HỢP (MƯA, QUẢ LẮC, BẠC, SÁP) -------------------- */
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
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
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
          data[i] = (lastOut + 0.035 * white) / 1.035;
          lastOut = data[i];
          data[i] *= 1.8;
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 880;
        filter.Q.value = 0.72;

        rainGain = ctx.createGain();
        rainGain.gain.value = 0.001;
        source.connect(filter);
        filter.connect(rainGain);
        rainGain.connect(ctx.destination);
        source.start();
        rainNode = source;
      }
      rainGain.gain.setTargetAtTime(0.075, ctx.currentTime, 0.3);
      rainAudioOn = true;
    } else if (rainGain) {
      rainGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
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
    osc.frequency.setValueAtTime(clockFlip ? 740 : 600, now);
    clockFlip = !clockFlip;
    g.gain.setValueAtTime(0.038, now);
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
      [2120, 3180].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + 0.38);
        g.gain.setValueAtTime(i === 0 ? 0.07 : 0.035, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.44);
      });
    } catch (e) {}
  }

  function playSealSound() {
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.08);
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {}
  }

  /* -------------------- ĐÓNG DẤU TRIỆN CHU SA -------------------- */
  let stampTimer = null;
  function triggerSealStamp(mainHtml = "护城<br>已核", subText = "SỐ 42 · 1932") {
    const el = document.getElementById("sealStampFlash");
    if (!el) return;
    el.innerHTML = `<strong>${mainHtml}</strong><small>${subText}</small>`;
    el.classList.remove("is-stamping");
    void el.offsetWidth;
    el.classList.add("is-stamping");
    clearTimeout(stampTimer);
    stampTimer = setTimeout(() => el.classList.remove("is-stamping"), 1220);
  }

  /* -------------------- GẮN PHẦN TỬ KIẾN TRÚC & NGĂN KÉO ÁN VĂN -------------------- */
  function mountDOM() {
    // 1. Canvas mưa bụi & cánh hoa phong lan mảnh
    const canvas = document.createElement("canvas");
    canvas.id = "ambientRainCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    // 2. Lớp sáng đèn đường Hà Phi 17:00
    const lampLayer = document.createElement("div");
    lampLayer.className = "lamp-glow-layer";
    lampLayer.setAttribute("aria-hidden", "true");
    document.body.prepend(lampLayer);

    // 3. Bốn góc khung hồi văn mảnh
    ["tl", "tr", "bl", "br"].forEach((pos) => {
      const c = document.createElement("div");
      c.className = `arch-corner ${pos}`;
      c.setAttribute("aria-hidden", "true");
      document.body.appendChild(c);
    });

    // 4. Đường tiến trình đọc mảnh 2px
    const barTrack = document.createElement("div");
    barTrack.className = "read-progress-track";
    barTrack.innerHTML = `<div class="read-progress-bar" id="readProgressBar"></div>`;
    document.body.appendChild(barTrack);

    // 5. Dấu triện chu sa đóng giữa màn hình
    const stamp = document.createElement("div");
    stamp.className = "seal-stamp-flash";
    stamp.id = "sealStampFlash";
    stamp.setAttribute("aria-hidden", "true");
    stamp.innerHTML = `<strong>护城<br>已核</strong><small>SỐ 42 · 1932</small>`;
    document.body.appendChild(stamp);

    // 6. Nút mở ngăn kéo Án Văn Số 42
    const dockBtn = document.createElement("button");
    dockBtn.type = "button";
    dockBtn.className = "desk-dock-btn";
    dockBtn.id = "btnDeskDock";
    dockBtn.setAttribute("aria-expanded", "false");
    dockBtn.innerHTML = `<span class="hanzi-mark">案</span><span>Án Văn Số 42</span>`;
    document.body.appendChild(dockBtn);

    // 7. Ngăn kéo Án Văn Số 42 (tinh gọn, không chắn văn bản)
    const drawer = document.createElement("aside");
    drawer.className = "desk-drawer is-closed";
    drawer.id = "deskDrawer";
    drawer.setAttribute("aria-label", "Ngăn kéo Án Văn Số 42");
    drawer.innerHTML = `
      <div class="desk-head">
        <div>
          <small>护城霜秋 · 民国二十一年</small>
          <strong>Án Văn Số 42</strong>
        </div>
        <button type="button" class="close-mini" id="btnCloseDesk" aria-label="Đóng Án Văn">×</button>
      </div>

      <div class="desk-tabs">
        <button type="button" class="desk-tab active" data-dview="dview-ambience">Bầu khí</button>
        <button type="button" class="desk-tab" data-dview="dview-coin">Tín vật</button>
        <button type="button" class="desk-tab" data-dview="dview-wax">Tin vắn</button>
        <button type="button" class="desk-tab" data-dview="dview-note">Bút ký</button>
      </div>

      <div class="desk-view active" id="dview-ambience">
        <div class="arch-clock">
          <div class="arch-clock-time" id="shanghaiClock">16:40:00</div>
          <div class="arch-clock-date">THỨ NĂM · 03 / 11 / 1932 · ĐƯỜNG HÀ PHI</div>
        </div>
        <div class="setting-row">
          <span>Vũ · Mưa bụi cuối thu</span>
          <button type="button" class="setting-toggle" id="swRain">TẮT</button>
        </div>
        <div class="setting-row">
          <span>Lan · Cánh phong lan rơi nhẹ</span>
          <button type="button" class="setting-toggle" id="swPetals">TẮT</button>
        </div>
        <div class="setting-row">
          <span>Đăng · Đèn đường lúc 17:00</span>
          <button type="button" class="setting-toggle" id="swLamp">TẮT</button>
        </div>
        <div class="setting-row">
          <span>Âm · Tiếng mưa mái kính</span>
          <button type="button" class="setting-toggle" id="swRainAudio">TẮT</button>
        </div>
        <div class="setting-row">
          <span>Chung · Nhịp quả lắc sảnh</span>
          <button type="button" class="setting-toggle" id="swClockAudio">TẮT</button>
        </div>
      </div>

      <div class="desk-view" id="dview-coin">
        <div class="coin-stage">
          <button type="button" class="etched-coin" id="btnFlipCoin" aria-label="Tung đồng bạc Đại dương">
            <span id="coinFaceChar">野</span>
            <small id="coinFaceSub">THỦY VẬN</small>
          </button>
          <p class="coin-caption" id="coinResult">Chạm đồng bạc khắc chữ “Dã” để gieo quẻ lặng.</p>
          <button type="button" class="secondary-btn full-width" id="btnFlipCoinSub">Lật lại đồng bạc</button>
        </div>
      </div>

      <div class="desk-view" id="dview-wax">
        <div class="dispatch-card">
          <button type="button" class="wax-seal-btn" id="btnBreakWax" title="Nhấn để khui ấn sáp">封</button>
          <p class="dispatch-text" id="waxNoteText">
            Nhấn dấu triện chu sa để mở một mẩu tin vắn Thân Báo hoặc lệ thường trong Bùi phủ.
          </p>
          <cite class="dispatch-src" id="waxNoteSrc">— Lưu trữ công khai · Số 42</cite>
        </div>
        <button type="button" class="secondary-btn full-width" id="btnNextWax">Rút mẩu tin khác</button>
      </div>

      <div class="desk-view" id="dview-note">
        <textarea class="ledger-note" id="clueNotebook" placeholder="Ghi chép manh mối, mốc giờ, chứng từ hoặc tên nhân vật... Lưu trữ cục bộ trên thiết bị."></textarea>
        <div class="ledger-meta">
          <span id="noteStatus">Sẵn sàng lưu cục bộ</span>
          <button type="button" class="text-link" id="btnClearNote">Xóa bút ký</button>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);
  }

  /* -------------------- KÝ HIỆU LƯU HỒ SƠ NHÂN VẬT (存 / 已藏) -------------------- */
  function decorateCastCards() {
    document.querySelectorAll("#castGrid .cast-card").forEach((card) => {
      if (card.querySelector(".archive-pin-btn")) return;
      const key = card.dataset.castName || (card.querySelector(".cast-name")?.textContent || "").trim();
      if (!key) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "archive-pin-btn";
      const pinned = pinnedNames.includes(key);
      btn.classList.toggle("is-pinned", pinned);
      btn.textContent = pinned ? "已藏" : "存";
      btn.title = pinned ? "Gỡ đánh dấu lưu" : "Đánh dấu hồ sơ này";

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (pinnedNames.includes(key)) {
          pinnedNames = pinnedNames.filter((x) => x !== key);
          btn.classList.remove("is-pinned");
          btn.textContent = "存";
        } else {
          pinnedNames.push(key);
          btn.classList.add("is-pinned");
          btn.textContent = "已藏";
          playSealSound();
        }
        saveJSON(PIN_KEY, pinnedNames);
      });
      card.appendChild(btn);
    });
  }

  /* -------------------- CANVAS MƯA MẢNH & CÁNH LAN MỜ -------------------- */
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

    const drops = Array.from({ length: w < 640 ? 28 : 54 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 14 + Math.random() * 20,
      spd: 4.2 + Math.random() * 4.5,
      op: 0.1 + Math.random() * 0.2
    }));

    const petals = Array.from({ length: w < 640 ? 5 : 9 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 3.2 + Math.random() * 3.8,
      vx: -0.25 + Math.random() * 0.5,
      vy: 0.35 + Math.random() * 0.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.015,
      sway: Math.random() * Math.PI * 2
    }));

    function drawFrame() {
      if (!document.hidden) {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        ctx.clearRect(0, 0, w, h);

        if (prefs.rain) {
          ctx.lineWidth = 0.85;
          ctx.strokeStyle = isDark ? "rgba(188, 212, 231, 0.36)" : "rgba(84, 118, 137, 0.26)";
          for (const d of drops) {
            ctx.globalAlpha = d.op;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d.x - 2.4, d.y + d.len);
            ctx.stroke();
            d.x -= 0.55;
            d.y += d.spd;
            if (d.y > h + 24) {
              d.y = -24;
              d.x = Math.random() * (w + 60);
            }
          }
        }

        if (prefs.petals) {
          for (const p of petals) {
            p.sway += 0.014;
            p.x += p.vx + Math.sin(p.sway) * 0.3;
            p.y += p.vy;
            p.rot += p.vrot;
            if (p.y > h + 18) { p.y = -18; p.x = Math.random() * w; }
            if (p.x < -18) p.x = w + 18;
            if (p.x > w + 18) p.x = -18;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = isDark ? 0.28 : 0.45;
            ctx.fillStyle = isDark ? "#D4E5EF" : "#FFFFFF";
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 1.5, p.r * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }

  /* -------------------- GẮN SỰ KIỆN -------------------- */
  function bindEvents() {
    const syncSwitches = () => {
      const setSw = (id, on) => {
        const b = document.getElementById(id);
        if (!b) return;
        b.classList.toggle("on", Boolean(on));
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

    const bindClick = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", fn);
    };
    const togglePref = (key) => {
      prefs[key] = !prefs[key];
      saveJSON(PREF_KEY, prefs);
      syncSwitches();
    };

    // Đóng / mở Án Văn
    const drawer = document.getElementById("deskDrawer");
    const dockBtn = document.getElementById("btnDeskDock");
    const toggleDesk = (forceState) => {
      if (!drawer || !dockBtn) return;
      const shouldOpen = typeof forceState === "boolean" ? forceState : drawer.classList.contains("is-closed");
      drawer.classList.toggle("is-closed", !shouldOpen);
      dockBtn.setAttribute("aria-expanded", String(shouldOpen));
    };

    bindClick("btnDeskDock", () => toggleDesk());
    bindClick("btnCloseDesk", () => toggleDesk(false));

    document.querySelectorAll(".desk-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".desk-tab").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".desk-view").forEach((v) => v.classList.toggle("active", v.id === btn.dataset.dview));
      });
    });

    bindClick("swRain", () => togglePref("rain"));
    bindClick("swPetals", () => togglePref("petals"));
    bindClick("swLamp", () => togglePref("lamp"));
    bindClick("swRainAudio", () => { setRainAudio(!rainAudioOn); syncSwitches(); });
    bindClick("swClockAudio", () => { setClockAudio(!clockAudioOn); syncSwitches(); });

    // Đồng hồ mốc 16:40:00 đường Hà Phi
    let baseSec = 16 * 3600 + 40 * 60;
    const clockEl = document.getElementById("shanghaiClock");
    const renderClock = () => {
      if (!clockEl) return;
      const hh = Math.floor(baseSec / 3600) % 24;
      const mm = Math.floor((baseSec % 3600) / 60);
      const ss = baseSec % 60;
      const pad = (n) => (n < 10 ? "0" : "") + n;
      clockEl.textContent = `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
    };
    renderClock();
    setInterval(() => { baseSec += 1; renderClock(); }, 1000);

    // Lật đồng bạc khắc chữ Dã / Nhất Viên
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
        if (ch) ch.textContent = isDa ? "野" : "壹圓";
        if (sub) sub.textContent = isDa ? "THỦY VẬN" : "ĐẠI DƯƠNG";
        const pool = isDa ? COIN_NOTES.da : COIN_NOTES.yuan;
        res.textContent = pool[Math.floor(Math.random() * pool.length)];
        flipping = false;
      }, 480);
    };
    bindClick("btnFlipCoin", flipCoin);
    bindClick("btnFlipCoinSub", flipCoin);

    // Khui triện sáp tin vắn
    let lastIdx = -1;
    const openDispatch = () => {
      playSealSound();
      let idx = Math.floor(Math.random() * DISPATCH_NOTES.length);
      if (DISPATCH_NOTES.length > 1 && idx === lastIdx) idx = (idx + 1) % DISPATCH_NOTES.length;
      lastIdx = idx;
      const item = DISPATCH_NOTES[idx];
      const txt = document.getElementById("waxNoteText");
      const src = document.getElementById("waxNoteSrc");
      const seal = document.getElementById("btnBreakWax");
      if (seal) seal.textContent = "启";
      if (txt) txt.textContent = item.text;
      if (src) src.textContent = `— ${item.src}`;
      triggerSealStamp("秘信<br>已启", "TIN VẮN 1932");
    };
    bindClick("btnBreakWax", openDispatch);
    bindClick("btnNextWax", openDispatch);

    // Bút ký kẻ ô mực tàu (localStorage)
    const nb = document.getElementById("clueNotebook");
    const status = document.getElementById("noteStatus");
    if (nb) {
      try { nb.value = localStorage.getItem(NOTE_KEY) || ""; } catch (e) {}
      nb.addEventListener("input", () => {
        try {
          localStorage.setItem(NOTE_KEY, nb.value);
          if (status) status.textContent = `Đã lưu (${nb.value.length} ký tự)`;
        } catch (e) {}
      });
    }
    bindClick("btnClearNote", () => {
      if (!nb) return;
      nb.value = "";
      try { localStorage.removeItem(NOTE_KEY); } catch (e) {}
      if (status) status.textContent = "Đã xóa bút ký";
    });

    // Đóng triện chu sa khi sao chép Hồ sơ Danh tịch
    bindClick("btnCopyProfile", () => triggerSealStamp("护城<br>已核", "ĐÃ SAO CHÉP"));

    // Thanh tiến trình đọc
    const bar = document.getElementById("readProgressBar");
    window.addEventListener(
      "scroll",
      () => {
        if (!bar) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
      },
      { passive: true }
    );

    // Vòng sóng mực mảnh khi chạm
    if (!reducedMotion) {
      document.addEventListener("pointerdown", (e) => {
        if (!prefs.ripples) return;
        const tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        const rip = document.createElement("span");
        rip.className = "ink-ripple";
        rip.style.left = `${e.clientX}px`;
        rip.style.top = `${e.clientY}px`;
        document.body.appendChild(rip);
        setTimeout(() => rip.remove(), 780);
      });
    }

    // Theo dõi render lại thẻ nhân vật để gắn ký hiệu 存 / 已藏
    const castGrid = document.getElementById("castGrid");
    if (castGrid && window.MutationObserver) {
      new MutationObserver(decorateCastCards).observe(castGrid, { childList: true });
    }
    decorateCastCards();

    // Hiệu ứng hiện nhẹ theo thứ tự khi chuyển mục
    document.addEventListener("click", (e) => {
      if (e.target.closest(".tab-btn, .drawer-tab-btn, .jump-tab-btn")) {
        setTimeout(() => {
          document.querySelectorAll(".tab-panel.active .cast-card, .tab-panel.active .wardrobe-card, .tab-panel.active .loc-card, .tab-panel.active .pillar-card, .tab-panel.active .voice-card").forEach((c, idx) => {
            c.classList.remove("stagger-enter");
            c.style.animationDelay = `${Math.min(idx * 48, 300)}ms`;
            void c.offsetWidth;
            c.classList.add("stagger-enter");
          });
          decorateCastCards();
        }, 30);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleDesk(false);
    });
  }

  /* -------------------- KHỞI CHẠY -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountDOM();
    startAmbientCanvas();
    bindEvents();
  });
})();