/* ==========================================================================
   HỘ THÀNH SƯƠNG THU (1932) — DECOR CUTE, PHONG LAN TRẮNG & TƯƠNG TÁC ĐA NỀN
   Tương thích 100% Android, iOS Safari & Laptop/PC (Không cần file mp3 phụ)
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHoverFine =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const PREF_KEY = "htst_decor_v2";
  const NOTE_KEY = "htst_clue_notes";
  const ORCHID_KEY = "htst_orchid_level";
  const STAMP_KEY = "htst_stamps_v2";
  const FAV_KEY = "htst_fav_cast";

  let prefs = {
    rain: !reducedMotion,
    petals: !reducedMotion,
    lamp: false,
    fireflies: !reducedMotion,
    ripples: true
  };

  try {
    Object.assign(prefs, JSON.parse(localStorage.getItem(PREF_KEY) || "{}"));
  } catch (e) {}

  let orchidLevel = 1;
  try {
    orchidLevel = Math.max(1, Math.min(5, Number(localStorage.getItem(ORCHID_KEY) || 1)));
  } catch (e) {}

  let collectedStamps = [];
  try {
    collectedStamps = JSON.parse(localStorage.getItem(STAMP_KEY) || "[]");
  } catch (e) {}

  let favIds = [];
  try {
    favIds = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
  } catch (e) {}

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  /* -------------------- DỮ LIỆU TƯƠNG TÁC (TURN-1 SAFE) -------------------- */
  const ORCHID_STAGES = [
    { icon: "🌱", name: "Mầm Non Đường Hà Phi", desc: "Chậu đất ấm bên ống đồng" },
    { icon: "🌿", name: "Lá Xanh Ướt Sương", desc: "Đã nảy hai nụ nhỏ kín gió" },
    { icon: "🌷", name: "Chớm Nụ Trắng Ngà", desc: "Mưa bụi gõ đều mái kính" },
    { icon: "💮", name: "Phong Lan Hé Cánh", desc: "Thoảng mùi sương sớm rất nhẹ" },
    { icon: "🌸", name: "Mãn Đình Hương 1932", desc: "Nở rộ khắp nhà kính số 42!" }
  ];

  const STAMPS_DEF = [
    { id: "lan", char: "兰", title: "Dấu Nhà Kính Phong Lan" },
    { id: "key", char: "钥", title: "Chìa Khóa Két Số 19" },
    { id: "card", char: "帖", title: "Danh Thiếp Viền Đen" },
    { id: "da", char: "野", title: "Đồng Bạc Chữ Dã" },
    { id: "gala", char: "宴", title: "Thiệp Đêm Tiệc Chủ Nhật" }
  ];

  const TEA_REACTIONS = {
    tea: [
      "Hồng trà Anh còn nóng, hơi nước mỏng bay qua miệng tách sứ.",
      "Nhấp một ngụm trà ấm giữa chiều mưa 12°C đường Hà Phi.",
      "Vị trà chát dịu — nhớ đừng uống trà đặc vào buổi tối theo lời bác sĩ Trịnh."
    ],
    cake: [
      "Bánh hạt dẻ A Niệm vừa mang vào vẫn còn ấm trên đĩa.",
      "Hương hạt dẻ thơm dịu át bớt cái lạnh sau lớp cửa kính.",
      "Cắn một miếng bánh nhỏ, giữ chút bình tĩnh trước khi tiếp khách."
    ],
    letter: [
      "Góc phong thư có dấu sáp đỏ ngay ngắn — nhớ mở mục Mật Thư ở Bàn Trà 42!",
      "Mực đen trên tấm danh thiếp còn sắc nét, không ghi rõ địa chỉ hẹn.",
      "Ở số 42 đường Hà Phi, thư từ đi qua cổng sắt đều được ghi lại trong sổ."
    ]
  };

  const COIN_LINES = {
    da: [
      "Mặt chữ “Dã” ngửa lên — ngoài Bến tàu số 4 gió đổi hướng, giữ cái đầu lạnh trước khi mở lời.",
      "Chữ “Dã” hằn vết đao — tối nay không nên tin người gửi danh thiếp quá lịch sự.",
      "Mặt “Dã” — trước họng súng hay tờ giấy pháp lý, ai không run tay mới nắm phần thắng."
    ],
    flower: [
      "Mặt Quốc Hoa — đèn vàng đường Hà Phi sắp sáng lúc 17:00, nhớ kiểm tra !thutin.",
      "Mặt Quốc Hoa — giữa phòng khách đầy trà và bánh, câu hỏi bỏ ngỏ mới đáng giá.",
      "Mặt Quốc Hoa — giữ kín những gì bạn chưa muốn nói ra khỏi dấu ngoặc kép."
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
      src: "Sổ xã giao Tô giới Pháp"
    },
    {
      text: "“Lịch khám định kỳ chiều Thứ Năm của bác sĩ Trịnh Thanh Hoài đặt tại phòng khách; Phòng khám số 18 ngay sát vách hậu viện.”",
      src: "Ghi chép gia sự số 42"
    },
    {
      text: "“Mười thỏi vàng Đại hoàng ngư đủ mua đứt một ngôi nhà phố lớn — và đủ làm rạn nứt cả một liên minh thương hội.”",
      src: "Thước đo thương giới 1932"
    }
  ];

  /* -------------------- WEB AUDIO API (MƯA, ĐỒNG HỒ, BẠC, SÁP) -------------------- */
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
          data[i] = (lastOut + 0.04 * white) / 1.04;
          lastOut = data[i];
          data[i] *= 1.85;
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 920;
        filter.Q.value = 0.72;

        rainGain = ctx.createGain();
        rainGain.gain.value = 0.001;
        source.connect(filter);
        filter.connect(rainGain);
        rainGain.connect(ctx.destination);
        source.start();
        rainNode = source;
      }
      rainGain.gain.setTargetAtTime(0.085, ctx.currentTime, 0.25);
      rainAudioOn = true;
    } else if (rainGain) {
      rainGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      rainAudioOn = false;
    }

    const vinyl = document.getElementById("btnVinylDisc");
    const vText = document.getElementById("vinylStateText");
    if (vinyl) vinyl.classList.toggle("spinning", rainAudioOn);
    if (vText) vText.textContent = rainAudioOn ? "Đang phát mưa mái kính..." : "Chạm đĩa để nghe mưa nhẹ";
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

  function playSoftPing(freq = 880) {
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.16);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (e) {}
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
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.1);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch (e) {}
  }

  /* -------------------- PHÁO HOA CÁNH HOA PHONG LAN -------------------- */
  function burstPetals(originX, originY, count = 14) {
    if (reducedMotion) return;
    const symbols = ["❀", "✿", "✦", "♡", "·"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "click-spark";
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      const angle = Math.random() * Math.PI * 2;
      const dist = 32 + Math.random() * 80;
      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.fontSize = `${12 + Math.random() * 9}px`;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist - 18}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 820);
    }
  }

  /* -------------------- ĐÓNG DẤU ĐỎ -------------------- */
  let stampTimeout = null;
  function triggerSealStamp(mainText = "护城<br>已核", subText = "SỐ 42 · 1932") {
    const el = document.getElementById("sealStampFlash");
    if (!el) return;
    el.innerHTML = `<strong>${mainText}</strong><small>${subText}</small>`;
    el.classList.remove("is-stamping");
    void el.offsetWidth;
    el.classList.add("is-stamping");
    clearTimeout(stampTimeout);
    stampTimeout = setTimeout(() => el.classList.remove("is-stamping"), 1200);
  }

  /* -------------------- DỰNG TOÀN BỘ DECOR & WIDGET TRÊN TRANG -------------------- */
  function mountDecorDOM() {
    // 1. Canvas mưa, hoa lan & đom đóm bạc
    const canvas = document.createElement("canvas");
    canvas.id = "ambientRainCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    // 2. Lớp đèn vàng đường Hà Phi 17:00
    const lampLayer = document.createElement("div");
    lampLayer.className = "lamp-glow-layer";
    lampLayer.setAttribute("aria-hidden", "true");
    document.body.prepend(lampLayer);

    // 3. Thanh tiến trình đọc
    const track = document.createElement("div");
    track.className = "read-progress-track";
    track.innerHTML = `<div class="read-progress-bar" id="readProgressBar"></div>`;
    document.body.appendChild(track);

    // 4. Hai tua rua đèn lồng treo hai bên (chỉ PC lớn — bấm bật đèn 17:00)
    [
      { side: "left", ch: "兰", title: "Bật / Tắt Đèn Vàng 17:00" },
      { side: "right", ch: "月", title: "Đổi Đèn Vàng Hà Phi" }
    ].forEach((c) => {
      const wrap = document.createElement("div");
      wrap.className = `hanging-charm ${c.side}`;
      wrap.innerHTML = `
        <span class="charm-string"></span>
        <button type="button" class="charm-knot" title="${c.title}" data-toggle-lamp="1">${c.ch}</button>
        <span class="charm-tassel"></span>
      `;
      document.body.appendChild(wrap);
    });

    // 5. Dải chữ chạy & Thanh "Góc Nhỏ Nhà Kính 42" ngay dưới Header
    const mainWrap = document.querySelector(".main-wrap");
    if (mainWrap && mainWrap.parentNode) {
      const tickerWrap = document.createElement("div");
      tickerWrap.className = "news-ticker-wrap";
      tickerWrap.innerHTML = `
        <div class="news-ticker" title="Di chuột để tạm dừng bản tin">
          <span class="ticker-badge">🗞 THÂN BÁO · 1932</span>
          <div class="ticker-viewport">
            <div class="ticker-track">
              <span>✿ Chiều Thứ Năm 03/11/1932 · 12°C · Mưa bụi phủ mái kính đường Hà Phi</span>
              <span>✦ Đèn đường vàng Tô giới Pháp sẽ bật sáng lúc 17:00</span>
              <span>♪ Đêm tiệc Từ thiện Câu lạc bộ Pháp kiều: 20:00 Chủ Nhật 06/11</span>
              <span>❀ Di sản riêng: Két sắt tín thác số 19 · Ngân hàng Đông Dương</span>
              <span>✿ Chiều Thứ Năm 03/11/1932 · 12°C · Mưa bụi phủ mái kính đường Hà Phi</span>
              <span>✦ Đèn đường vàng Tô giới Pháp sẽ bật sáng lúc 17:00</span>
              <span>♪ Đêm tiệc Từ thiện Câu lạc bộ Pháp kiều: 20:00 Chủ Nhật 06/11</span>
              <span>❀ Di sản riêng: Két sắt tín thác số 19 · Ngân hàng Đông Dương</span>
            </div>
          </div>
        </div>
      `;

      const atelierBar = document.createElement("section");
      atelierBar.className = "atelier-bar";
      atelierBar.setAttribute("aria-label", "Góc tương tác Nhà kính số 42");
      atelierBar.innerHTML = `
        <div class="atelier-card">
          <div class="atelier-head">
            <div class="atelier-title-row">
              <span>❀</span>
              <strong>Góc Nhỏ Nhà Kính Số 42</strong>
              <span class="badge-pill" id="liveMiniClock">16:40</span>
            </div>
            <div class="atelier-moods">
              <button type="button" class="mood-chip" id="chipRain">🌧 Mưa bụi</button>
              <button type="button" class="mood-chip" id="chipLamp">🏮 Đèn 17:00</button>
              <button type="button" class="mood-chip" id="chipPetals">🌸 Hoa lan rơi</button>
              <button type="button" class="mood-chip" id="chipFireflies">✨ Đom đóm bạc</button>
            </div>
          </div>

          <div class="atelier-grid">
            <!-- Toy 1: Chậu Phong Lan -->
            <div class="toy-box">
              <span class="toy-label">① Chăm Phong Lan Trắng</span>
              <div class="orchid-row">
                <button type="button" class="orchid-pot-btn" id="btnWaterOrchid" title="Chạm để tưới sương">🌱</button>
                <div class="orchid-info">
                  <strong id="orchidTitle">Mầm Non</strong>
                  <small id="orchidDesc">Chạm chậu để tưới sương</small>
                  <div class="orchid-progress"><i id="orchidFill"></i></div>
                </div>
              </div>
            </div>

            <!-- Toy 2: Khay Trà Chiều -->
            <div class="toy-box">
              <span class="toy-label">② Khay Trà Nhà Kính</span>
              <div class="tea-tray">
                <button type="button" class="tea-item-btn" data-tea="tea">☕<small>Trà Anh</small></button>
                <button type="button" class="tea-item-btn" data-tea="cake">🌰<small>Bánh nóng</small></button>
                <button type="button" class="tea-item-btn" data-tea="letter">💌<small>Sáp đỏ</small></button>
              </div>
              <div class="tea-msg" id="teaMsg">Chạm món bất kỳ trên khay trà chiều nhé.</div>
            </div>

            <!-- Toy 3: Máy Hát Đĩa Than -->
            <div class="toy-box">
              <span class="toy-label">③ Máy Hát Đĩa Than</span>
              <div class="vinyl-row">
                <button type="button" class="vinyl-disc" id="btnVinylDisc" title="Chạm để bật/tắt tiếng mưa">♪</button>
                <div class="vinyl-meta">
                  <strong>Mưa Mái Kính</strong>
                  <small id="vinylStateText">Chạm đĩa để nghe mưa nhẹ</small>
                </div>
              </div>
            </div>

            <!-- Toy 4: Bộ 5 Con Dấu Sưu Tầm -->
            <div class="toy-box">
              <span class="toy-label">④ Bộ 5 Dấu Đường Hà Phi</span>
              <div class="stamp-slots" id="stampSlots">
                ${STAMPS_DEF.map(
                  (s) =>
                    `<button type="button" class="stamp-slot" data-stamp="${s.id}" title="${s.title}">${s.char}</button>`
                ).join("")}
              </div>
              <div class="stamp-caption" id="stampCaption">Chạm từng ô để đóng dấu (0/5)</div>
            </div>
          </div>
        </div>
      `;

      mainWrap.parentNode.insertBefore(tickerWrap, mainWrap);
      mainWrap.parentNode.insertBefore(atelierBar, mainWrap);
    }

    // 6. Băng dính washi lên khung Polaroid Hero
    const polaroid = document.querySelector(".polaroid-frame");
    if (polaroid && !polaroid.querySelector(".washi-tape")) {
      const tape = document.createElement("span");
      tape.className = "washi-tape";
      tape.setAttribute("aria-hidden", "true");
      polaroid.appendChild(tape);
    }

    // 7. Sóng thủy mặc SVG ở Footer
    const footer = document.querySelector(".site-footer");
    if (footer && !footer.querySelector(".footer-wave-svg")) {
      const wave = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      wave.classList.add("footer-wave-svg");
      wave.setAttribute("viewBox", "0 0 1440 80");
      wave.setAttribute("preserveAspectRatio", "none");
      wave.innerHTML = `
        <path fill="#D4E5EF" fill-opacity="0.45" d="M0,48 C240,12 480,76 720,42 C960,8 1200,72 1440,36 L1440,80 L0,80 Z"></path>
        <path fill="#8BA3B1" fill-opacity="0.32" d="M0,60 C280,28 560,80 860,48 C1120,22 1320,68 1440,52 L1440,80 L0,80 Z"></path>
      `;
      footer.prepend(wave);
    }

    // 8. Con dấu đỏ flash
    const stamp = document.createElement("div");
    stamp.className = "seal-stamp-flash";
    stamp.id = "sealStampFlash";
    stamp.setAttribute("aria-hidden", "true");
    stamp.innerHTML = `<strong>护城<br>已核</strong><small>SỐ 42 · 1932</small>`;
    document.body.appendChild(stamp);

    // 9. Nút nổi Bàn Trà 42
    const dockBtn = document.createElement("button");
    dockBtn.type = "button";
    dockBtn.className = "salon-dock-btn";
    dockBtn.id = "btnSalonDock";
    dockBtn.setAttribute("aria-expanded", "false");
    dockBtn.innerHTML = `<span class="salon-pulse" aria-hidden="true"></span><span>✦ Bàn Trà 42</span>`;
    document.body.appendChild(dockBtn);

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
          <span>Tiếng mưa mái kính</span>
          <button type="button" class="decor-switch" id="swRainAudio">TẮT</button>
        </div>
        <div class="decor-toggle-row">
          <span>Tiếng đồng hồ quả lắc</span>
          <button type="button" class="decor-switch" id="swClockAudio">TẮT</button>
        </div>
      </div>

      <div class="salon-view" id="sview-coin">
        <div class="coin-stage">
          <button type="button" class="silver-coin" id="btnFlipCoin" aria-label="Búng đồng bạc Đại dương">
            <span id="coinFaceChar">野</span>
            <small id="coinFaceSub">ĐẠI DƯƠNG</small>
          </button>
          <div class="coin-result" id="coinResult">Chạm vào đồng bạc khắc chữ “Dã” để tung xoay 3D.</div>
          <button type="button" class="secondary-btn full-width" id="btnFlipCoinSub">✦ Búng lại đồng bạc</button>
        </div>
      </div>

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

  /* -------------------- GẮN NÚT TIM YÊU THÍCH LÊN MỖI THẺ NHÂN VẬT -------------------- */
  function decorateCastCards() {
    document.querySelectorAll("#castGrid .cast-card").forEach((card) => {
      if (card.querySelector(".fav-pin-btn")) return;
      const nameEl = card.querySelector(".cast-name");
      const key = nameEl ? nameEl.textContent.trim() : "";
      if (!key) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fav-pin-btn";
      const isFav = favIds.includes(key);
      btn.classList.toggle("is-faved", isFav);
      btn.textContent = isFav ? "♥" : "♡";
      btn.title = isFav ? "Bỏ yêu thích" : "Đánh dấu nhân vật yêu thích";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (favIds.includes(key)) {
          favIds = favIds.filter((x) => x !== key);
          btn.classList.remove("is-faved");
          btn.textContent = "♡";
        } else {
          favIds.push(key);
          btn.classList.add("is-faved");
          btn.textContent = "♥";
          playSoftPing(980);
          const r = btn.getBoundingClientRect();
          burstPetals(r.left + r.width / 2, r.top + r.height / 2, 10);
        }
        saveJSON(FAV_KEY, favIds);
      });
      card.appendChild(btn);
    });
  }

  /* -------------------- CANVAS MƯA, HOA PHONG LAN 5 CÁNH & ĐOM ĐÓM BẠC -------------------- */
  function startAmbientCanvas() {
    const canvas = document.getElementById("ambientRainCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = -999;
    let pointerY = -999;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    }, { passive: true });

    const drops = Array.from({ length: w < 640 ? 38 : 70 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 12 + Math.random() * 18,
      spd: 4 + Math.random() * 4.5,
      op: 0.14 + Math.random() * 0.24
    }));

    const petals = Array.from({ length: w < 640 ? 10 : 18 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 5 + Math.random() * 5,
      vx: -0.3 + Math.random() * 0.6,
      vy: 0.45 + Math.random() * 0.72,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2
    }));

    const fireflies = Array.from({ length: w < 640 ? 12 : 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.8 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      phase: Math.random() * Math.PI * 2
    }));

    function drawOrchidFlower(x, y, size, rot, isDark) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = isDark ? 0.6 : 0.76;
      ctx.fillStyle = isDark ? "#D4E5EF" : "#FFFFFF";
      for (let k = 0; k < 5; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(size * 0.65, 0, size * 0.62, size * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = isDark ? "#8BA3B1" : "#BCD4E7";
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      if (!document.hidden) {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        ctx.clearRect(0, 0, w, h);

        if (prefs.rain) {
          ctx.lineWidth = 1;
          ctx.strokeStyle = isDark ? "rgba(188, 212, 231, 0.44)" : "rgba(84, 118, 137, 0.32)";
          for (const d of drops) {
            ctx.globalAlpha = d.op;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d.x - 2.6, d.y + d.len);
            ctx.stroke();
            d.x -= 0.7;
            d.y += d.spd;
            if (d.y > h + 20) { d.y = -20; d.x = Math.random() * (w + 60); }
          }
        }

        if (prefs.fireflies) {
          for (const f of fireflies) {
            f.phase += 0.032;
            f.x += f.vx;
            f.y += f.vy;
            if (f.x < 0) f.x = w;
            if (f.x > w) f.x = 0;
            if (f.y < 0) f.y = h;
            if (f.y > h) f.y = 0;
            const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(f.phase));
            ctx.globalAlpha = alpha;
            ctx.fillStyle = prefs.lamp ? "#ffe0a3" : (isDark ? "#D4E5EF" : "#547689");
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (prefs.petals) {
          for (const p of petals) {
            p.sway += 0.02;
            // Hoa tránh nhẹ ngón tay / con trỏ
            const dx = p.x - pointerX;
            const dy = p.y - pointerY;
            const dist = Math.hypot(dx, dy);
            if (dist < 75 && dist > 1) {
              p.x += (dx / dist) * 1.4;
              p.y += (dy / dist) * 1.1;
            }
            p.x += p.vx + Math.sin(p.sway) * 0.4;
            p.y += p.vy;
            p.rot += p.vrot;
            if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
            if (p.x < -20) p.x = w + 20;
            if (p.x > w + 20) p.x = -20;
            drawOrchidFlower(p.x, p.y, p.size, p.rot, isDark);
          }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* -------------------- GẮN SỰ KIỆN -------------------- */
  function bindEvents() {
    const syncUI = () => {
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

      const chipMap = {
        chipRain: prefs.rain,
        chipLamp: prefs.lamp,
        chipPetals: prefs.petals,
        chipFireflies: prefs.fireflies
      };
      Object.entries(chipMap).forEach(([id, active]) => {
        const c = document.getElementById(id);
        if (c) c.classList.toggle("active", Boolean(active));
      });

      document.body.classList.toggle("lamp-1700", prefs.lamp);
      const canvas = document.getElementById("ambientRainCanvas");
      if (canvas) canvas.classList.toggle("is-off", !prefs.rain && !prefs.petals && !prefs.fireflies);
    };

    syncUI();

    // 4 Nút mood trên thanh Góc Nhỏ 42
    const togglePref = (key) => { prefs[key] = !prefs[key]; saveJSON(PREF_KEY, prefs); syncUI(); };
    const bindClick = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };

    bindClick("chipRain", () => togglePref("rain"));
    bindClick("chipLamp", () => togglePref("lamp"));
    bindClick("chipPetals", () => togglePref("petals"));
    bindClick("chipFireflies", () => togglePref("fireflies"));

    // Hai đèn lồng treo hai bên
    document.querySelectorAll("[data-toggle-lamp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        togglePref("lamp");
        playSoftPing(prefs.lamp ? 720 : 520);
      });
    });

    // Toy 1: Chăm cây Phong Lan Trắng
    const updateOrchidUI = () => {
      const st = ORCHID_STAGES[orchidLevel - 1] || ORCHID_STAGES[0];
      const btn = document.getElementById("btnWaterOrchid");
      const title = document.getElementById("orchidTitle");
      const desc = document.getElementById("orchidDesc");
      const fill = document.getElementById("orchidFill");
      if (btn) btn.textContent = st.icon;
      if (title) title.textContent = st.name;
      if (desc) desc.textContent = st.desc;
      if (fill) fill.style.width = `${(orchidLevel / 5) * 100}%`;
    };
    updateOrchidUI();

    bindClick("btnWaterOrchid", () => {
      const btn = document.getElementById("btnWaterOrchid");
      orchidLevel = orchidLevel >= 5 ? 1 : orchidLevel + 1;
      try { localStorage.setItem(ORCHID_KEY, String(orchidLevel)); } catch (e) {}
      updateOrchidUI();
      if (btn) {
        btn.classList.remove("pop-bloom");
        void btn.offsetWidth;
        btn.classList.add("pop-bloom");
        const r = btn.getBoundingClientRect();
        burstPetals(r.left + r.width / 2, r.top + r.height / 2, orchidLevel === 5 ? 22 : 10);
      }
      playSoftPing(620 + orchidLevel * 110);
      if (orchidLevel === 5) triggerSealStamp("兰开<br>满庭", "NỞ RỘ 5/5");
    });

    // Toy 2: Khay Trà Chiều
    document.querySelectorAll(".tea-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.tea;
        const pool = TEA_REACTIONS[type] || TEA_REACTIONS.tea;
        const msgEl = document.getElementById("teaMsg");
        if (msgEl) msgEl.textContent = pool[Math.floor(Math.random() * pool.length)];
        const r = btn.getBoundingClientRect();
        burstPetals(r.left + r.width / 2, r.top + r.height / 2, 8);
        playSoftPing(type === "letter" ? 760 : 880);
      });
    });

    // Toy 3: Máy Hát Đĩa Than mini
    bindClick("btnVinylDisc", () => {
      setRainAudio(!rainAudioOn);
      syncUI();
    });

    // Toy 4: Bộ 5 Con Dấu Sưu Tầm
    const renderStamps = () => {
      document.querySelectorAll(".stamp-slot").forEach((el) => {
        el.classList.toggle("collected", collectedStamps.includes(el.dataset.stamp));
      });
      const cap = document.getElementById("stampCaption");
      if (cap) {
        cap.textContent =
          collectedStamps.length === STAMPS_DEF.length
            ? "Đã gom đủ 5/5 dấu đường Hà Phi! ✦"
            : `Chạm từng ô để đóng dấu (${collectedStamps.length}/5)`;
      }
    };
    renderStamps();

    document.querySelectorAll(".stamp-slot").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.dataset.stamp;
        if (!collectedStamps.includes(id)) {
          collectedStamps.push(id);
          saveJSON(STAMP_KEY, collectedStamps);
          renderStamps();
          const r = el.getBoundingClientRect();
          burstPetals(r.left + r.width / 2, r.top + r.height / 2, 12);
          playSoftPing(820);
          if (collectedStamps.length === STAMPS_DEF.length) {
            triggerSealStamp("五印<br>齐集", "ĐỦ 5 CON DẤU");
          }
        }
      });
    });

    // Bàn Trà 42 Floating Dock
    const panel = document.getElementById("salonPanel");
    const dockBtn = document.getElementById("btnSalonDock");
    const toggleSalon = (forceOpen) => {
      if (!panel || !dockBtn) return;
      const open = typeof forceOpen === "boolean" ? forceOpen : panel.classList.contains("is-closed");
      panel.classList.toggle("is-closed", !open);
      dockBtn.setAttribute("aria-expanded", String(open));
    };
    bindClick("btnSalonDock", () => toggleSalon());
    bindClick("btnCloseSalon", () => toggleSalon(false));

    document.querySelectorAll(".salon-mini-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".salon-mini-tab").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".salon-view").forEach((v) => v.classList.toggle("active", v.id === btn.dataset.sview));
      });
    });

    bindClick("swRain", () => togglePref("rain"));
    bindClick("swPetals", () => togglePref("petals"));
    bindClick("swLamp", () => togglePref("lamp"));
    bindClick("swRainAudio", () => { setRainAudio(!rainAudioOn); syncUI(); });
    bindClick("swClockAudio", () => { setClockAudio(!clockAudioOn); syncUI(); });

    // Đồng hồ live 1932 (đồng bộ cả badge ở Góc Nhỏ lẫn Bàn Trà)
    let baseSec = 16 * 3600 + 40 * 60;
    const renderClock = () => {
      const hh = Math.floor(baseSec / 3600) % 24;
      const mm = Math.floor((baseSec % 3600) / 60);
      const ss = baseSec % 60;
      const pad = (n) => (n < 10 ? "0" : "") + n;
      const c1 = document.getElementById("shanghaiClock");
      const c2 = document.getElementById("liveMiniClock");
      if (c1) c1.textContent = `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
      if (c2) c2.textContent = `${pad(hh)}:${pad(mm)}`;
    };
    renderClock();
    setInterval(() => { baseSec += 1; renderClock(); }, 1000);

    // Đồng bạc chữ Dã xoay 3D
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
    bindClick("btnFlipCoin", flipCoin);
    bindClick("btnFlipCoinSub", flipCoin);

    // Bẻ sáp đỏ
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
    bindClick("btnBreakWax", openWax);
    bindClick("btnNextWax", openWax);

    // Sổ tay manh mối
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
      if (status) status.textContent = "Đã xóa ghi chú";
    });

    // Đóng dấu khi Sao chép Hồ Sơ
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

    // Click ripple & ký tự hoa/sao lấp lánh
    if (!reducedMotion) {
      document.addEventListener("pointerdown", (e) => {
        const tag = (e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        const rip = document.createElement("span");
        rip.className = "click-ripple";
        rip.style.left = `${e.clientX}px`;
        rip.style.top = `${e.clientY}px`;
        document.body.appendChild(rip);
        setTimeout(() => rip.remove(), 680);

        const icons = ["✦", "❀", "·", "✿"];
        for (let i = 0; i < 4; i++) {
          const sp = document.createElement("span");
          sp.className = "click-spark";
          sp.textContent = icons[i];
          const ang = (Math.PI * 2 * i) / 4 + Math.random() * 0.6;
          const dist = 18 + Math.random() * 24;
          sp.style.left = `${e.clientX}px`;
          sp.style.top = `${e.clientY}px`;
          sp.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
          sp.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
          document.body.appendChild(sp);
          setTimeout(() => sp.remove(), 820);
        }
      });
    }

    // 3D Tilt nhẹ trên PC
    if (canHoverFine && !reducedMotion) {
      const sel = ".cast-card, .wardrobe-card, .loc-card, .pillar-card, .polaroid-frame";
      document.addEventListener("mousemove", (e) => {
        const card = e.target.closest(sel);
        document.querySelectorAll(sel).forEach((el) => {
          if (el !== card && el.dataset.tilted) { el.style.transform = ""; delete el.dataset.tilted; }
        });
        if (!card) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-3px)`;
        card.dataset.tilted = "1";
      });
    }

    // Stagger animation khi đổi tab hoặc lọc + gắn lại nút tim trên thẻ nhân vật
    const castGrid = document.getElementById("castGrid");
    if (castGrid && window.MutationObserver) {
      new MutationObserver(decorateCastCards).observe(castGrid, { childList: true });
    }
    decorateCastCards();

    document.addEventListener("click", (e) => {
      if (e.target.closest(".tab-btn, .drawer-tab-btn, .jump-tab-btn")) {
        setTimeout(() => {
          document.querySelectorAll(".tab-panel.active .cast-card, .tab-panel.active .wardrobe-card, .tab-panel.active .loc-card, .tab-panel.active .pillar-card, .tab-panel.active .voice-card").forEach((c, idx) => {
            c.classList.remove("stagger-enter");
            c.style.animationDelay = `${Math.min(idx * 55, 360)}ms`;
            void c.offsetWidth;
            c.classList.add("stagger-enter");
          });
          decorateCastCards();
        }, 30);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleSalon(false);
    });
  }

  /* -------------------- KHỞI CHẠY -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountDecorDOM();
    startAmbientCanvas();
    bindEvents();
  });
})();