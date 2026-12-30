/* ==========================================================================
   HỘ THÀNH SƯƠNG THU (1932) — ĐIỀU KHIỂN LÕI, VIDEO NỀN & ÂM THANH ĐA NỀN
   Tương thích Android, iOS Safari & Laptop/PC
   ========================================================================== */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  /* -------------------- BIẾN TRẠNG THÁI -------------------- */
  let currentTrackIndex = 0;
  let isBgmPlaying = false;
  let isBgmLoop = true;
  let activeVoiceBtn = null;
  let voiceQueueActive = false;
  let voiceQueueIndex = 0;
  let focusedNodeId = null;
  let toastTimer = null;
  let isVideoEnabled = true;

  try {
    const savedVid = localStorage.getItem("htst_video_on");
    if (savedVid === "0") isVideoEnabled = false;
  } catch (e) {}

  /* -------------------- TIỆN ÍCH CHUNG -------------------- */
  function showToast(msg) {
    const el = $("toastMsg");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function isVideoPath(path) {
    return typeof path === "string" && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(path.trim());
  }

  function setSafeLink(el, url, fallbackMsg) {
    if (!el) return;
    const valid = url && url !== "#";
    el.href = valid ? url : "#";
    if (!valid) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(fallbackMsg || "Chưa gắn đường dẫn tại js/config.js.");
      });
    }
  }

  /* -------------------- SẮC ĐỘ SÁNG / TỐI -------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("htst_theme", theme);
    } catch (e) {}

    const isDark = theme === "dark";
    const meta = $("metaThemeColor");
    if (meta) meta.setAttribute("content", isDark ? "#0d171f" : "#D4E5EF");

    const label = isDark ? "Nhật sắc" : "Dạ sắc";
    if ($("btnTheme")) $("btnTheme").textContent = label;
    if ($("gateThemeBtn")) $("gateThemeBtn").textContent = label;
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  /* -------------------- VIDEO NỀN CHO GATE & TRANG CHÍNH -------------------- */
  function mountBgLayer(videoId, imgId, videoPath, fallbackImgPath) {
    const videoEl = $(videoId);
    const imgEl = $(imgId);

    let finalVideo = videoPath || "";
    let finalImg = fallbackImgPath || "";
    if (!finalVideo && isVideoPath(finalImg)) {
      finalVideo = finalImg;
      finalImg = "";
    } else if (isVideoPath(finalImg)) {
      finalImg = "";
    }

    if (imgEl && finalImg) {
      imgEl.src = finalImg;
      imgEl.onload = () => imgEl.classList.add("loaded");
      imgEl.onerror = () => imgEl.classList.remove("loaded");
    }

    if (videoEl && finalVideo) {
      if (finalImg) videoEl.setAttribute("poster", finalImg);
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      videoEl.loop = true;
      videoEl.playsInline = true;
      videoEl.setAttribute("muted", "");
      videoEl.setAttribute("loop", "");
      videoEl.setAttribute("playsinline", "");
      videoEl.setAttribute("webkit-playsinline", "");
      videoEl.src = finalVideo;

      const markLoaded = () => {
        videoEl.classList.add("loaded");
      };

      ["loadedmetadata", "loadeddata", "canplay", "playing"].forEach((ev) => {
        videoEl.addEventListener(ev, () => {
          markLoaded();
          syncVideoPlayback();
        });
      });

      videoEl.addEventListener("error", () => {
        videoEl.classList.remove("loaded");
      });

      videoEl.load();
      if (videoEl.readyState >= 1) markLoaded();
    }
  }

  function syncVideoPlayback() {
    const gateOverlay = $("gateOverlay");
    const gateOpen = gateOverlay && !gateOverlay.classList.contains("is-hidden");
    const gateVid = $("gateBgVideo");
    const pageVid = $("pageBgVideo");

    const playSafe = (v) => {
      if (!v || !v.getAttribute("src")) return;
      v.muted = true;
      v.defaultMuted = true;
      v.classList.remove("is-paused");
      v.classList.add("loaded");
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    const pauseSafe = (v) => {
      if (!v) return;
      v.pause();
      if (!isVideoEnabled) v.classList.add("is-paused");
    };

    if (!isVideoEnabled) {
      pauseSafe(gateVid);
      pauseSafe(pageVid);
    } else if (gateOpen) {
      // Trên Android/iOS chỉ cho 1 bộ giải mã video chạy tại một thời điểm để không bị đứng hình
      pauseSafe(pageVid);
      playSafe(gateVid);
    } else {
      pauseSafe(gateVid);
      playSafe(pageVid);
    }

    if ($("btnVideoToggle")) $("btnVideoToggle").textContent = isVideoEnabled ? "Cảnh nền" : "Nền tĩnh";
    if ($("gateVideoBtn")) $("gateVideoBtn").textContent = isVideoEnabled ? "Cảnh động" : "Nền tĩnh";
  }

  function toggleBgVideo() {
    isVideoEnabled = !isVideoEnabled;
    try {
      localStorage.setItem("htst_video_on", isVideoEnabled ? "1" : "0");
    } catch (e) {}
    syncVideoPlayback();
    showToast(isVideoEnabled ? "Đã mở chuyển động cảnh nền." : "Đã giữ cảnh nền tĩnh.");
  }

  /* -------------------- CHUYỂN MỤC (TAB NAVIGATION) -------------------- */
  function switchTab(tabId) {
    const panels = document.querySelectorAll(".tab-panel");
    const btns = document.querySelectorAll(".tab-btn, .drawer-tab-btn");
    let found = false;

    panels.forEach((p) => {
      const match = p.id === tabId;
      p.classList.toggle("active", match);
      if (match) found = true;
    });

    if (!found) return;

    btns.forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });

    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (tabId === "tab-board") {
      requestAnimationFrame(() => drawBoardWires(focusedNodeId));
    }

    closeMobileDrawer();
  }

  /* -------------------- NGĂN KÉO MỤC LỤC (DI ĐỘNG) -------------------- */
  function openMobileDrawer() {
    const d = $("mobileDrawer");
    if (!d) return;
    d.classList.add("open");
    d.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeMobileDrawer() {
    const d = $("mobileDrawer");
    if (!d) return;
    d.classList.remove("open");
    d.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  /* -------------------- HỘP PHÓNG TO TƯ LIỆU ẢNH -------------------- */
  function openLightbox(src, caption) {
    if (!src) return;
    const modal = $("lightboxModal");
    const img = $("lightboxImg");
    const cap = $("lightboxCaption");
    if (!modal || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    const modal = $("lightboxModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  /* -------------------- ĐÀI PHÁT THANH TÔ GIỚI (BGM) -------------------- */
  function getTrack(index) {
    const list = CHAR_CONFIG.bgmPlaylist || [];
    if (!list.length) return { title: "Chưa có âm nền", artist: "Cấu hình tại js/config.js", url: "" };
    const safeIdx = ((index % list.length) + list.length) % list.length;
    currentTrackIndex = safeIdx;
    return list[safeIdx];
  }

  function updateRadioUI() {
    const track = getTrack(currentTrackIndex);
    if ($("radioTrackTitle")) $("radioTrackTitle").textContent = track.title;
    if ($("radioTrackArtist")) $("radioTrackArtist").textContent = track.artist;
    if ($("miniTrackName")) $("miniTrackName").textContent = track.title;

    const playTxt = isBgmPlaying ? "❚❚" : "▶";
    if ($("btnPlayPauseBgm")) $("btnPlayPauseBgm").textContent = playTxt;
    if ($("btnMiniBgm")) $("btnMiniBgm").textContent = playTxt;
    if ($("btnRadioToggle")) $("btnRadioToggle").classList.toggle("is-playing", isBgmPlaying);
    if ($("radioBtnLabel")) $("radioBtnLabel").textContent = isBgmPlaying ? "Đang phát" : "Đài FM";
  }

  function preloadFirstTrack() {
    const audio = $("bgmAudio");
    const track = getTrack(0);
    if (!audio || !track.url) return;
    audio.src = track.url;
    audio.dataset.src = track.url;
    audio.loop = isBgmLoop;
    audio.preload = "auto";
    audio.load();
  }

  function handleBgmError(err, trackUrl) {
    isBgmPlaying = false;
    updateRadioUI();
    const audio = $("bgmAudio");

    if (audio && audio.error) {
      showToast(`Không tìm thấy hoặc không đọc được tệp "${trackUrl}" (kiểm tra tên file HOA/thường).`);
      return;
    }

    const name = (err && err.name) || "";
    if (name === "NotAllowedError") {
      showToast("Trình duyệt hoặc cuộc gọi thoại đang chặn phát âm thanh — hãy chạm lại nút Đài FM.");
    } else if (name === "NotSupportedError") {
      showToast(`Không tải được tệp nhạc "${trackUrl}".`);
    } else if (name !== "AbortError") {
      showToast("Chưa phát được nhạc nền — hãy chạm nút ▶ trong Đài FM.");
    }
  }

  function loadAndPlayBgm(index, shouldPlay) {
    const audio = $("bgmAudio");
    const track = getTrack(index);
    updateRadioUI();

    if (!audio) return;
    if (!track.url) {
      if (shouldPlay) showToast("Chưa khai báo đường dẫn nhạc nền tại js/config.js.");
      isBgmPlaying = false;
      updateRadioUI();
      return;
    }

    if (audio.dataset.src !== track.url) {
      audio.src = track.url;
      audio.dataset.src = track.url;
      audio.load();
    }
    audio.loop = isBgmLoop;

    if (shouldPlay) {
      stopVoicePlayback();
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => {
            isBgmPlaying = true;
            updateRadioUI();
          })
          .catch((err) => handleBgmError(err, track.url));
      } else {
        isBgmPlaying = true;
        updateRadioUI();
      }
    } else {
      audio.pause();
      isBgmPlaying = false;
      updateRadioUI();
    }
  }

  function toggleBgm() {
    loadAndPlayBgm(currentTrackIndex, !isBgmPlaying);
  }

  /* -------------------- KHO ÂM LỤC (VOICE ARCHIVE) -------------------- */
  function stopVoicePlayback() {
    const vAudio = $("voiceAudio");
    voiceQueueActive = false;
    if (vAudio) {
      vAudio.pause();
      vAudio.currentTime = 0;
    }
    document.querySelectorAll(".voice-card").forEach((c) => c.classList.remove("is-playing"));
    activeVoiceBtn = null;
  }

  function playVoiceByIndex(idx) {
    const voices = CHAR_CONFIG.voices || [];
    const item = voices[idx];
    const vAudio = $("voiceAudio");
    if (!item || !vAudio) return;

    if (!item.url) {
      stopVoicePlayback();
      showToast(`Chưa gắn tệp âm lục cho mục "${item.title}" trong js/config.js.`);
      return;
    }

    if (isBgmPlaying) loadAndPlayBgm(currentTrackIndex, false);

    document.querySelectorAll(".voice-card").forEach((c) => c.classList.remove("is-playing"));
    const card = document.querySelector(`.voice-card[data-vindex="${idx}"]`);
    if (card) card.classList.add("is-playing");
    activeVoiceBtn = idx;

    vAudio.src = item.url;
    vAudio.load();
    const p = vAudio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        stopVoicePlayback();
        showToast("Không phát được tệp âm lục. Kiểm tra đường dẫn tại js/config.js.");
      });
    }
  }

  /* -------------------- KHỞI TẠO TƯ LIỆU & LIÊN KẾT -------------------- */
  function initMediaAndLinks() {
    setSafeLink($("gateMainSite"), CHAR_CONFIG.mainSiteUrl, "Chưa cấu hình mainSiteUrl tại js/config.js.");
    setSafeLink($("mainSiteTop"), CHAR_CONFIG.mainSiteUrl, "Chưa cấu hình mainSiteUrl tại js/config.js.");
    setSafeLink($("mainSiteBottom"), CHAR_CONFIG.mainSiteUrl, "Chưa cấu hình mainSiteUrl tại js/config.js.");

    setSafeLink($("playLink"), CHAR_CONFIG.playUrl, "Hãy dán đường dẫn Google AI Studio vào playUrl tại js/config.js.");
    setSafeLink($("drawerPlayLink"), CHAR_CONFIG.playUrl, "Hãy dán đường dẫn Google AI Studio vào playUrl tại js/config.js.");
    setSafeLink($("guidePlayLink"), CHAR_CONFIG.playUrl, "Hãy dán đường dẫn Google AI Studio vào playUrl tại js/config.js.");
    setSafeLink($("sourceLink"), CHAR_CONFIG.avatarSourceUrl, "Chưa gắn nguồn tư liệu ảnh tại js/config.js.");

    mountBgLayer(
      "gateBgVideo",
      "gateBgImg",
      CHAR_CONFIG.gateVideoBg || CHAR_CONFIG.mainVideoBg,
      CHAR_CONFIG.gateBgPoster || CHAR_CONFIG.pageBg
    );
    mountBgLayer(
      "pageBgVideo",
      "pageBgImg",
      CHAR_CONFIG.mainVideoBg || CHAR_CONFIG.pageBg,
      CHAR_CONFIG.pageBg
    );

    if (CHAR_CONFIG.blockBg && !isVideoPath(CHAR_CONFIG.blockBg)) {
      document.querySelectorAll(".block-bg-layer").forEach((el) => {
        el.style.backgroundImage = `url("${CHAR_CONFIG.blockBg}")`;
        el.classList.add("has-img");
      });
    }

    const portrait = CHAR_CONFIG.heroPortrait;
    const setupImg = (imgEl, fallbackEl) => {
      if (!imgEl || !fallbackEl) return;
      if (!portrait) {
        imgEl.style.display = "none";
        fallbackEl.style.display = "flex";
        return;
      }
      imgEl.src = portrait;
      imgEl.onload = () => {
        imgEl.style.display = "block";
        fallbackEl.style.display = "none";
      };
      imgEl.onerror = () => {
        imgEl.style.display = "none";
        fallbackEl.style.display = "flex";
      };
    };
    setupImg($("gateImg"), $("gateFallback"));
    setupImg($("charImg"), $("portraitFallback"));

    const heroPhotoBtn = $("heroPhotoBtn");
    if (heroPhotoBtn) {
      heroPhotoBtn.addEventListener("click", () => {
        if (portrait) {
          openLightbox(portrait, "Bùi Trầm Chu · Dương lâu số 42 đường Hà Phi (1932)");
        } else {
          showToast("Chưa gắn liên kết chân dung tại heroPortrait trong js/config.js.");
        }
      });
    }
  }

  /* -------------------- KẾT XUẤT CÁC MỤC HỒ SƠ -------------------- */
  function renderCast(filter = "all") {
    const grid = $("castGrid");
    if (!grid) return;
    const list = (CHAR_CONFIG.cast || []).filter((c) => filter === "all" || c.group === filter);

    grid.innerHTML = list
      .map(
        (c) => `
      <article class="cast-card deco-frame" data-cast-name="${c.name}">
        <div class="cast-top">
          <div class="cast-avatar-box" data-zoom="${c.img || ""}" data-cap="${c.name} — ${c.role}">
            ${
              c.img
                ? `<img src="${c.img}" alt="${c.name}" loading="lazy" />`
                : `<div class="cast-fallback">${c.hanzi}</div>`
            }
          </div>
          <div>
            <h3 class="cast-name">${c.name}</h3>
            <p class="cast-role">${c.role}</p>
            <div class="cast-meta">${c.meta} · Đại từ: <strong>${c.pronoun}</strong></div>
          </div>
        </div>
        <p class="cast-desc">${c.desc}</p>
        <div class="cast-tags">
          ${c.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderWardrobe(filter = "all") {
    const grid = $("wardrobeGrid");
    if (!grid) return;
    const list = (CHAR_CONFIG.wardrobe || []).filter((w) => filter === "all" || w.owner === filter);

    grid.innerHTML = list
      .map(
        (w) => `
      <article class="wardrobe-card deco-frame">
        <div class="wardrobe-img-box" data-zoom="${w.img || ""}" data-cap="${w.ownerName} · ${w.title}">
          ${
            w.img
              ? `<img src="${w.img}" alt="${w.title}" loading="lazy" />`
              : `<div class="portrait-fallback"><span class="hanzi-big">衣</span><small>${w.ownerName}</small></div>`
          }
        </div>
        <span class="voice-tag">${w.ownerName}</span>
        <h4>${w.title}</h4>
        <p>${w.desc}</p>
        <div class="cast-tags"><span class="mini-tag">Hương khí: ${w.scent}</span></div>
      </article>`
      )
      .join("");
  }

  function renderLocations() {
    const grid = $("locationGrid");
    if (!grid) return;
    grid.innerHTML = (CHAR_CONFIG.locations || [])
      .map(
        (loc) => `
      <article class="loc-card deco-frame">
        <div class="loc-img-box" data-zoom="${loc.img || ""}" data-cap="${loc.title} (${loc.zone})">
          ${
            loc.img
              ? `<img src="${loc.img}" alt="${loc.title}" loading="lazy" />`
              : `<div class="portrait-fallback"><span class="hanzi-big">沪</span><small>${loc.zone}</small></div>`
          }
        </div>
        <span class="voice-tag">${loc.zone}</span>
        <h4>${loc.title}</h4>
        <p>${loc.desc}</p>
      </article>`
      )
      .join("");
  }

  function renderQuotes(charKey = "bui") {
    const stage = $("quoteStage");
    if (!stage) return;
    const items = (CHAR_CONFIG.quotes && CHAR_CONFIG.quotes[charKey]) || [];
    stage.innerHTML = items
      .map(
        (q) => `
      <div style="margin-bottom:14px;">
        <blockquote>${q.line}</blockquote>
        <cite>— ${q.context}</cite>
      </div>`
      )
      .join("");
  }

  function renderVoices() {
    const grid = $("voiceGrid");
    if (!grid) return;
    const voices = CHAR_CONFIG.voices || [];
    grid.innerHTML = voices
      .map(
        (v, idx) => `
      <div class="voice-card" data-vindex="${idx}">
        <div class="voice-top">
          <div>
            <span class="voice-tag">${v.tag}</span>
            <div class="voice-title">${v.title}</div>
          </div>
          <button type="button" class="voice-play-btn" data-playvoice="${idx}">
            <span class="voice-wave" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
            <span>Nghe</span>
          </button>
        </div>
        <p class="voice-line">${v.line}</p>
      </div>`
      )
      .join("");
  }

  /* -------------------- ĐỒ BIỂU LIÊN KẾT SVG -------------------- */
  function initBoardNodeThumbs() {
    const thumbs = CHAR_CONFIG.boardNodes || {};
    document.querySelectorAll(".node-thumb[data-thumb]").forEach((el) => {
      const key = el.dataset.thumb;
      const src = thumbs[key];
      const fallbackChar = el.textContent.trim();
      if (!src) return;
      const img = document.createElement("img");
      img.src = src;
      img.alt = key;
      img.onerror = () => {
        el.textContent = fallbackChar;
      };
      el.textContent = "";
      el.appendChild(img);
    });
  }

  function getNodeName(id) {
    const el = $(`node-${id}`);
    const strong = el ? el.querySelector("strong") : null;
    return strong ? strong.textContent.trim() : id;
  }

  function drawBoardWires(focusId = null) {
    const canvas = $("boardCanvas");
    const svg = $("wiresSvg");
    const labelsWrap = $("wireLabels");
    const infoBox = $("boardFocusInfo");
    if (!canvas || !svg || !labelsWrap) return;

    const cRect = canvas.getBoundingClientRect();
    if (!cRect.width || !cRect.height) return;

    svg.setAttribute("viewBox", `0 0 ${cRect.width} ${cRect.height}`);
    svg.innerHTML = "";
    labelsWrap.innerHTML = "";

    const edges = CHAR_CONFIG.boardEdges || [];
    const connectedSet = new Set();
    const activeLines = [];
    if (focusId) connectedSet.add(focusId);

    const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#547689";

    edges.forEach((edge, i) => {
      const fromEl = $(`node-${edge.from}`);
      const toEl = $(`node-${edge.to}`);
      if (!fromEl || !toEl) return;

      const r1 = fromEl.getBoundingClientRect();
      const r2 = toEl.getBoundingClientRect();
      const x1 = r1.left - cRect.left + r1.width / 2;
      const y1 = r1.top - cRect.top + r1.height / 2;
      const x2 = r2.left - cRect.left + r2.width / 2;
      const y2 = r2.top - cRect.top + r2.height / 2;

      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2 + (i % 2 === 0 ? -16 : 16);

      const isRelevant = !focusId || edge.from === focusId || edge.to === focusId;
      if (focusId && isRelevant) {
        connectedSet.add(edge.from);
        connectedSet.add(edge.to);
        const otherId = edge.from === focusId ? edge.to : edge.from;
        activeLines.push(`<li><strong>${getNodeName(otherId)}:</strong> ${edge.label}</li>`);
      }

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`);
      path.setAttribute("stroke", accentColor);
      path.classList.add("wire-path");
      if (edge.dashed) path.classList.add("dashed");
      if (focusId) path.classList.add(isRelevant ? "active" : "dimmed");
      svg.appendChild(path);

      const tag = document.createElement("span");
      tag.className = "wire-tag";
      if (focusId && !isRelevant) tag.classList.add("dimmed");
      tag.style.left = `${(x1 + 2 * cx + x2) / 4}px`;
      tag.style.top = `${(y1 + 2 * cy + y2) / 4}px`;
      tag.textContent = edge.label;
      labelsWrap.appendChild(tag);
    });

    document.querySelectorAll(".board-node").forEach((node) => {
      const id = node.id.replace("node-", "");
      node.classList.toggle("focused", id === focusId);
      node.classList.toggle("dimmed", Boolean(focusId) && !connectedSet.has(id));
    });

    if (infoBox) {
      if (focusId && activeLines.length) {
        infoBox.innerHTML = `<strong>Liên kết bề mặt của ${getNodeName(focusId)}</strong><ul>${activeLines.join("")}</ul>`;
        infoBox.hidden = false;
      } else {
        infoBox.hidden = true;
      }
    }
  }

  /* -------------------- HỒ SƠ DANH TỊCH (TURN 0) -------------------- */
  function buildDossierText() {
    const val = (id, def = "[Tự động]") => {
      const el = $(id);
      return el && el.value.trim() ? el.value.trim() : def;
    };

    return `,˚˙✧˖° I. ĐỊNH DANH & NGOẠI HÌNH 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Họ và tên đầy đủ (Họ sẽ tự động đồng bộ sang gia tộc ngân hàng nhà ngoại): ${val("fFullName")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi (Bắt buộc từ 18 tuổi trở lên — cố định giới tính Nữ): ${val("fAge", "23")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Đại từ ngôi thứ 3 dùng trong lời dẫn & HUD (Chọn "cô" hoặc "nàng" — mặc định "cô"): ${val("fPronoun", "cô")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Cách bạn xưng hô / gọi Bùi Trầm Chu lúc đầu (VD: "Em – Tiên sinh", "Tôi – Bùi tiên sinh"): ${val("fAddress", "Tôi – Bùi tiên sinh")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình, Phong cách ăn mặc & Mùi hương đặc trưng: ${val("fAppearance")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thể trạng & Vật dụng mang theo (Mặc định có [Chìa khóa đồng nhỏ di vật của mẹ]; khỏe mạnh hay có bệnh nền, mang thêm đồ gì tùy chọn): ${val("fHealthItems", "Khỏe mạnh, mang [Chìa khóa đồng nhỏ di vật của mẹ]")}

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. CHIỀU SÂU, CHẾ ĐỘ 18+ & KHỞI ĐẦU ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách bề ngoài & Thái độ thực sự với Bùi Trầm Chu / Nhà ngoại: ${val("fPersonality")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Năng lực ẩn, Bí mật cá nhân hoặc Điểm yếu (Khóa kín — không ai biết cho tới khi lộ trong truyện; VD: bắn súng, giỏi mật mã/tài chính, ngoại ngữ, y thuật...): ${val("fSecret")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Chế độ Thân mật / 18+ (Chọn 1 trong 2): ${val("fIntimacyMode", "[1] Kiềm chế")}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tùy chỉnh nhỏ bối cảnh mở màn hoặc NPC nhà ngoại tự đặt (Để trống sẽ mở màn mặc định chiều mưa 03/11/1932 tại Nhà kính số 42 đường Hà Phi): ${val("fCustomStart")}`;
  }

  function validateAgeIfFilled() {
    const rawAge = $("fAge") ? $("fAge").value.trim() : "";
    if (!rawAge) return true;
    const ageNum = Number(rawAge);
    if (!Number.isFinite(ageNum) || ageNum < 18) {
      showToast("Nhân vật bắt buộc từ 18 tuổi trở lên.");
      return false;
    }
    return true;
  }

  async function copyProfileText() {
    if (!validateAgeIfFilled()) return;
    const txt = buildDossierText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
      } else {
        const ta = document.createElement("textarea");
        ta.value = txt;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast("Đã sao chép Hồ sơ Danh tịch chuẩn.");
    } catch (e) {
      if ($("rawBox") && $("rawOutput")) {
        $("rawOutput").textContent = txt;
        $("rawBox").hidden = false;
      }
      showToast("Trình duyệt hạn chế tự sao chép — bản văn đã được mở bên dưới.");
    }
  }

  /* -------------------- GẮN SỰ KIỆN -------------------- */
  function bindEvents() {
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    if ($("btnTheme")) $("btnTheme").addEventListener("click", toggleTheme);
    if ($("gateThemeBtn")) $("gateThemeBtn").addEventListener("click", toggleTheme);
    if ($("btnVideoToggle")) $("btnVideoToggle").addEventListener("click", toggleBgVideo);
    if ($("gateVideoBtn")) $("gateVideoBtn").addEventListener("click", toggleBgVideo);

    const closeGate = (playMusic) => {
      if ($("gateOverlay")) $("gateOverlay").classList.add("is-hidden");
      syncVideoPlayback();
      if (playMusic) loadAndPlayBgm(currentTrackIndex, true);
    };
    if ($("btnEnterMusic")) $("btnEnterMusic").addEventListener("click", () => closeGate(true));
    if ($("btnEnterSilent")) $("btnEnterSilent").addEventListener("click", () => closeGate(false));
    if ($("btnReopenGate")) {
      $("btnReopenGate").addEventListener("click", () => {
        if ($("gateOverlay")) $("gateOverlay").classList.remove("is-hidden");
        syncVideoPlayback();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) syncVideoPlayback();
    });

    document.querySelectorAll(".tab-btn, .drawer-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll(".jump-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jump));
    });

    if ($("btnDrawerOpen")) $("btnDrawerOpen").addEventListener("click", openMobileDrawer);
    if ($("btnDrawerClose")) $("btnDrawerClose").addEventListener("click", closeMobileDrawer);
    if ($("drawerBackdrop")) $("drawerBackdrop").addEventListener("click", closeMobileDrawer);

    const toggleRadioPop = (forceState) => {
      const pop = $("radioPopover");
      const btn = $("btnRadioToggle");
      if (!pop || !btn) return;
      const nextHidden = typeof forceState === "boolean" ? forceState : !pop.hidden;
      pop.hidden = nextHidden;
      btn.setAttribute("aria-expanded", String(!nextHidden));
    };

    if ($("btnRadioToggle")) $("btnRadioToggle").addEventListener("click", () => toggleRadioPop());
    if ($("btnCloseRadio")) $("btnCloseRadio").addEventListener("click", () => toggleRadioPop(true));
    if ($("btnPlayPauseBgm")) $("btnPlayPauseBgm").addEventListener("click", toggleBgm);
    if ($("btnMiniBgm")) $("btnMiniBgm").addEventListener("click", toggleBgm);
    if ($("btnPrevTrack")) $("btnPrevTrack").addEventListener("click", () => loadAndPlayBgm(currentTrackIndex - 1, true));
    if ($("btnNextTrack")) $("btnNextTrack").addEventListener("click", () => loadAndPlayBgm(currentTrackIndex + 1, true));
    if ($("btnLoopBgm")) {
      $("btnLoopBgm").addEventListener("click", () => {
        isBgmLoop = !isBgmLoop;
        $("btnLoopBgm").setAttribute("aria-pressed", String(isBgmLoop));
        if ($("bgmAudio")) $("bgmAudio").loop = isBgmLoop;
      });
    }

    const bgmAudio = $("bgmAudio");
    if (bgmAudio) {
      bgmAudio.addEventListener("timeupdate", () => {
        if ($("radioCurrent")) $("radioCurrent").textContent = formatTime(bgmAudio.currentTime);
        if ($("radioDuration")) $("radioDuration").textContent = formatTime(bgmAudio.duration);
        if ($("radioSeek") && bgmAudio.duration) {
          $("radioSeek").value = String(Math.floor((bgmAudio.currentTime / bgmAudio.duration) * 100));
        }
      });
      bgmAudio.addEventListener("ended", () => {
        if (!isBgmLoop) loadAndPlayBgm(currentTrackIndex + 1, true);
      });
    }

    if ($("radioSeek")) {
      $("radioSeek").addEventListener("input", (e) => {
        if (bgmAudio && bgmAudio.duration) {
          bgmAudio.currentTime = (Number(e.target.value) / 100) * bgmAudio.duration;
        }
      });
    }

    if ($("castFilterBar")) {
      $("castFilterBar").addEventListener("click", (e) => {
        const pill = e.target.closest(".filter-pill");
        if (!pill) return;
        $("castFilterBar").querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderCast(pill.dataset.filter);
      });
    }

    if ($("wardrobeFilterBar")) {
      $("wardrobeFilterBar").addEventListener("click", (e) => {
        const pill = e.target.closest(".filter-pill");
        if (!pill) return;
        $("wardrobeFilterBar").querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderWardrobe(pill.dataset.wfilter);
      });
    }

    document.body.addEventListener("click", (e) => {
      const box = e.target.closest("[data-zoom]");
      if (!box) return;
      const src = box.dataset.zoom;
      if (src) {
        openLightbox(src, box.dataset.cap || "");
      } else {
        showToast("Mục này chưa gắn đường dẫn ảnh tại js/config.js.");
      }
    });

    if ($("btnCloseLightbox")) $("btnCloseLightbox").addEventListener("click", closeLightbox);
    if ($("lightboxModal")) {
      $("lightboxModal").addEventListener("click", (e) => {
        if (e.target === $("lightboxModal")) closeLightbox();
      });
    }

    document.querySelectorAll(".board-node").forEach((node) => {
      node.addEventListener("click", () => {
        const id = node.id.replace("node-", "");
        focusedNodeId = focusedNodeId === id ? null : id;
        drawBoardWires(focusedNodeId);
      });
    });

    if ($("btnResetBoard")) {
      $("btnResetBoard").addEventListener("click", () => {
        focusedNodeId = null;
        drawBoardWires(null);
      });
    }

    window.addEventListener("resize", () => {
      if ($("tab-board") && $("tab-board").classList.contains("active")) {
        drawBoardWires(focusedNodeId);
      }
    });

    if ($("quoteFilterBar")) {
      $("quoteFilterBar").addEventListener("click", (e) => {
        const pill = e.target.closest(".filter-pill");
        if (!pill) return;
        $("quoteFilterBar").querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderQuotes(pill.dataset.qchar);
      });
    }

    if ($("voiceGrid")) {
      $("voiceGrid").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-playvoice]");
        if (!btn) return;
        const idx = Number(btn.dataset.playvoice);
        if (activeVoiceBtn === idx) {
          stopVoicePlayback();
        } else {
          voiceQueueActive = false;
          playVoiceByIndex(idx);
        }
      });
    }

    if ($("btnPlayAllVoice")) {
      $("btnPlayAllVoice").addEventListener("click", () => {
        voiceQueueActive = true;
        voiceQueueIndex = 0;
        playVoiceByIndex(0);
      });
    }

    if ($("btnStopVoice")) $("btnStopVoice").addEventListener("click", stopVoicePlayback);

    const vAudio = $("voiceAudio");
    if (vAudio) {
      vAudio.addEventListener("ended", () => {
        const list = CHAR_CONFIG.voices || [];
        if (voiceQueueActive && voiceQueueIndex + 1 < list.length) {
          voiceQueueIndex += 1;
          playVoiceByIndex(voiceQueueIndex);
        } else {
          stopVoicePlayback();
        }
      });
    }

    if ($("cmdTabs")) {
      $("cmdTabs").addEventListener("click", (e) => {
        const pill = e.target.closest(".filter-pill");
        if (!pill) return;
        $("cmdTabs").querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const key = pill.dataset.cmd;
        if ($("cmdPreview")) {
          $("cmdPreview").textContent = (CHAR_CONFIG.commandSamples && CHAR_CONFIG.commandSamples[key]) || "";
        }
      });
    }

    if ($("btnPreviewRaw")) {
      $("btnPreviewRaw").addEventListener("click", () => {
        if (!validateAgeIfFilled()) return;
        if ($("rawBox") && $("rawOutput")) {
          $("rawOutput").textContent = buildDossierText();
          $("rawBox").hidden = false;
        }
      });
    }

    if ($("btnCloseRaw")) {
      $("btnCloseRaw").addEventListener("click", () => {
        if ($("rawBox")) $("rawBox").hidden = true;
      });
    }

    if ($("btnResetForm")) {
      $("btnResetForm").addEventListener("click", () => {
        if ($("dossierForm")) $("dossierForm").reset();
        if ($("rawBox")) $("rawBox").hidden = true;
        showToast("Đã đặt lại biểu mẫu Danh tịch.");
      });
    }

    if ($("btnCopyProfile")) $("btnCopyProfile").addEventListener("click", copyProfileText);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        closeMobileDrawer();
        toggleRadioPop(true);
      }
    });
  }

  /* -------------------- KHỞI CHẠY -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initMediaAndLinks();
    preloadFirstTrack();
    updateRadioUI();
    renderCast("all");
    renderWardrobe("all");
    renderLocations();
    initBoardNodeThumbs();
    renderQuotes("bui");
    renderVoices();

    if ($("cmdPreview") && CHAR_CONFIG.commandSamples) {
      $("cmdPreview").textContent = CHAR_CONFIG.commandSamples.thanbao || "";
    }

    bindEvents();
    syncVideoPlayback();
  });
})();