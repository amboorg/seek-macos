/* Seek for macOS — Landing interactivity:
   - Instant EN / RU i18n with localStorage & URL (?lang= / /en/ / /ru/) support
   - GitHub Releases latest fetch with sessionStorage cache & static fallback
   - App Showcase tabs + accessible Lightbox
   - One-click clipboard copy with feedback
*/

(() => {
  "use strict";

  const REPO = "amboorg/seek-macos";
  const RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
  const RELEASE_FALLBACK_URL = `https://github.com/${REPO}/releases/latest`;
  const FALLBACK_VERSION = "v1.1.11";
  const FALLBACK_SIZE = "6.1 MB";
  const FALLBACK_ZIP_NAME = "Seek-1.1.11-universal.zip";
  const STORAGE_LANG_KEY = "seek_lang";
  const CACHE_RELEASE_KEY = "seek_latest_release_v1";
  const CACHE_TTL_MS = 10 * 60 * 1000;

  const root = document.documentElement;
  const assetBase = document.body?.dataset?.assets || "./assets";
  const pageDefaultLang = document.body?.dataset?.defaultLang || "en";

  const I18N = {
    en: {
      pageTitle: "Seek — Native macOS Soulseek Client",
      pageDescription:
        "Native Swift 6 & SwiftUI Soulseek client for macOS with a built-in vDSP spectrogram, Hover Freeze, CDJ-safe AIFF export, and zero telemetry.",
      navFeatures: "Features",
      navInstall: "Install",
      navGithub: "GitHub",
      heroTitle: "Native macOS Soulseek client.",
      heroSubtitle:
        "Built in Swift 6 & SwiftUI with a native vDSP spectrogram analyzer and CDJ-safe AIFF export. Zero Qt, zero Electron, zero telemetry.",
      downloadCta: "Download for macOS",
      githubCta: "GitHub",
      brewLabel: "Install via Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Copy",
      copied: "Copied!",
      quarantineLabel: "First launch (ad-hoc signed):",
      tabSearch: "Search & Hover Freeze",
      tabSpectrogram: "vDSP Spectrogram",
      tabThemes: "Themes & Club Booth",
      expand: "Expand",
      zoomHint: "Click preview to enlarge",
      capSearch:
        "Multi-tab search with Hover Freeze (list pauses under your cursor), lossless priority ranking, and collapsible transfers.",
      capSpectrogram:
        "1-click Accelerate vDSP spectrogram inspector with DR14, True Peak dBTP, fake-lossless audit, and playhead scrubbing.",
      capThemes:
        "Four built-in studio themes — Editorial Light, Editorial Dark, low-light Club Booth, and Classic 2003 — plus custom .seektheme files.",
      featuresEyebrow: "Built for macOS",
      featuresTitle: "Fast, focused, and engineered for audio libraries.",
      featuresLead:
        "Every core feature runs natively on Apple frameworks — no webview bloat, no external runtime dependencies.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Native Swift 6 / SwiftUI",
      f1Desc:
        "Compact Universal Binary for Apple Silicon & Intel (macOS 12+ Monterey). Pure SwiftUI, AppKit, AVFoundation, and Accelerate with zero Rosetta or Electron.",
      f2Pill: "Accelerate FFT",
      f2Title: "Built-in vDSP Spectrogram",
      f2Desc:
        "Verify FLAC and AIFF integrity right inside the client. Spot lossy transcodes and upconverts instantly with DR14, True Peak dBTP, and 1-click Find Clean Copy.",
      f3Pill: "Zero Misclicks",
      f3Title: "Hover Freeze & Shortcuts",
      f3Desc:
        "Incoming search results pause automatically while hovering so rows never jump under your pointer, paired with native macOS keyboard navigation.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ-Safe AIFF Export",
      f4Desc:
        "Pure-Swift conversion from FLAC, WAV, ALAC, and M4A to club-ready AIFF: 44.1/48 kHz, 16/24-bit PCM, baseline JPEG artwork, ID3v2.3 tags, and FAT32-safe names.",
      f5Pill: "NSWorkspace Guard",
      f5Title: "External Drive Guard",
      f5Desc:
        "Watches external SSD/HDD mount events and freezes your cached ShareIndex on disconnect so peers never auto-ban you for temporarily reporting 0 shared files.",
      f6Pill: "Local-Only",
      f6Title: "Zero Telemetry",
      f6Desc:
        "No analytics, no trackers, no third-party servers. Traffic goes strictly to Soulseek peers and GitHub Releases for optional Sparkle updates — verify in Little Snitch or LuLu.",
      installEyebrow: "Quick Install",
      installTitle: "Up and running in 30 seconds.",
      installLead:
        "Install via Homebrew or grab the Universal ZIP directly from GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Recommended",
      brewStep1: "Install the cask from the official tap:",
      brewStep2: "Clear macOS quarantine before first launch:",
      brewStep3: "Update to new releases anytime:",
      zipCardTitle: "Manual ZIP",
      zipCardBadge: "Direct Download",
      zipStep1Prefix: "Download and unzip ",
      zipStep1Suffix: " from GitHub Releases.",
      zipStep2: "Drag Seek.app into your /Applications folder.",
      zipStep3: "Clear the quarantine attribute once:",
      faqTitle: "Gatekeeper & Ad-Hoc Signing FAQ",
      faqQ1: "Why does macOS show a warning on first launch?",
      faqA1:
        "During Public Beta, Seek builds are ad-hoc signed while raising $99/year for an Apple Developer ID. Until Apple Notarization is active, macOS Gatekeeper flags apps downloaded from the internet.",
      faqQ2: "What does the xattr command do?",
      faqA2:
        "Running <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> removes only the browser download quarantine flag from Seek.app. Homebrew 5.0+ removed <code>--no-quarantine</code>, so this one-time step replaces it.",
      footerNote: "Native Soulseek client for macOS 12+",
      close: "Close",
      prev: "Prev",
      next: "Next",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    ru: {
      pageTitle: "Seek — Нативный Soulseek-клиент для macOS",
      pageDescription:
        "Нативный Soulseek-клиент на Swift 6 и SwiftUI для macOS: встроенная vDSP-спектрограмма, Hover Freeze, экспорт AIFF под CDJ и никакой телеметрии.",
      navFeatures: "Возможности",
      navInstall: "Установка",
      navGithub: "GitHub",
      heroTitle: "Нативный Soulseek-клиент для macOS.",
      heroSubtitle:
        "Написан на Swift 6 и SwiftUI со встроенной vDSP-спектрограммой и экспортом AIFF под CDJ. Без Qt, без Electron и без телеметрии.",
      downloadCta: "Скачать для macOS",
      githubCta: "GitHub",
      brewLabel: "Установка через Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Копировать",
      copied: "Скопировано!",
      quarantineLabel: "Первый запуск (ad-hoc подпись):",
      tabSearch: "Поиск и Hover Freeze",
      tabSpectrogram: "vDSP-спектрограмма",
      tabThemes: "Темы и Club Booth",
      expand: "Увеличить",
      zoomHint: "Нажмите на скриншот, чтобы открыть крупнее",
      capSearch:
        "Многовкладочный поиск с Hover Freeze (список замирает под курсором), приоритетом Lossless и сворачиваемыми загрузками.",
      capSpectrogram:
        "Встроенный инспектор спектрограммы на Accelerate vDSP: проверка DR14, True Peak dBTP, отлов апконвертов и предпрослушивание.",
      capThemes:
        "Четыре встроенные темы — Editorial Light, Editorial Dark, приглушённый Club Booth и Classic 2003 — плюс кастомные файлы .seektheme.",
      featuresEyebrow: "Сделано для macOS",
      featuresTitle: "Быстрый, лёгкий и заточенный под аудиотеку.",
      featuresLead:
        "Все ключевые функции работают напрямую на системных фреймворках Apple — без тяжёлых веб-движков и лишних зависимостей.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Нативный Swift 6 / SwiftUI",
      f1Desc:
        "Компактный Universal Binary для Apple Silicon и Intel (macOS 12+ Monterey). Чистый SwiftUI, AppKit, AVFoundation и Accelerate без Electron и Rosetta.",
      f2Pill: "Accelerate FFT",
      f2Title: "Встроенная vDSP-спектрограмма",
      f2Desc:
        "Мгновенная проверка качества FLAC/AIFF и отлов апконвертов прямо внутри клиента. Замер DR14, True Peak dBTP и поиск чистой копии в один клик.",
      f3Pill: "Без промахов",
      f3Title: "Hover Freeze и шорткаты",
      f3Desc:
        "Список результатов автоматически замирает под курсором, чтобы строки не прыгали при клике, плюс полная поддержка нативных шорткатов macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ-Safe AIFF Export",
      f4Desc:
        "Безопасная конвертация FLAC, WAV, ALAC и M4A в клубный AIFF без ffmpeg: 44.1/48 kHz, 16/24-bit PCM, обложки baseline JPEG, теги ID3v2.3 и имена под FAT32.",
      f5Pill: "Защита дисков",
      f5Title: "External Drive Guard",
      f5Desc:
        "Отслеживает отключение внешних SSD/HDD и замораживает кэш ShareIndex, чтобы пиры не банили вас за временные 0 расшаренных файлов.",
      f6Pill: "Без трекеров",
      f6Title: "Zero Telemetry",
      f6Desc:
        "Никакой аналитики, телеметрии и фонового мусора. Трафик идёт только в сеть Soulseek и на GitHub Releases для обновлений Sparkle — проверяется в Little Snitch и LuLu.",
      installEyebrow: "Быстрая установка",
      installTitle: "Готов к работе за 30 секунд.",
      installLead:
        "Установите через Homebrew или скачайте готовый Universal ZIP с GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Рекомендуется",
      brewStep1: "Установите приложение из официального tap:",
      brewStep2: "Снимите карантин macOS перед первым запуском:",
      brewStep3: "Обновление до новых версий одной командой:",
      zipCardTitle: "Ручной ZIP",
      zipCardBadge: "Прямая ссылка",
      zipStep1Prefix: "Скачайте и распакуйте ",
      zipStep1Suffix: " из GitHub Releases.",
      zipStep2: "Перетащите Seek.app в папку /Applications.",
      zipStep3: "Однократно снимите флаг карантина:",
      faqTitle: "Вопросы про Gatekeeper и ad-hoc подпись",
      faqQ1: "Почему macOS показывает предупреждение при первом запуске?",
      faqA1:
        "На этапе Public Beta сборки подписаны ad-hoc, пока идёт сбор на Apple Developer ID ($99/год). До включения Apple Notarization система Gatekeeper предупреждает о приложениях из интернета.",
      faqQ2: "Что делает команда xattr?",
      faqA2:
        "Команда <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> снимает только метку карантина загрузки с Seek.app. В Homebrew 5.0+ флаг <code>--no-quarantine</code> убрали, поэтому этот шаг нужен один раз.",
      footerNote: "Нативный Soulseek-клиент для macOS 12+",
      close: "Закрыть",
      prev: "Назад",
      next: "Вперёд",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
  };

  const SLIDES = [
    {
      id: "search",
      src: `${assetBase}/main-dark.webp`,
      windowTitle: "Seek — Search & Hover Freeze",
      tabKey: "tabSearch",
      captionKey: "capSearch",
    },
    {
      id: "spectrogram",
      src: `${assetBase}/spectrogram.webp`,
      windowTitle: "Seek — Spectrogram Inspector (vDSP)",
      tabKey: "tabSpectrogram",
      captionKey: "capSpectrogram",
    },
    {
      id: "themes",
      src: `${assetBase}/themes.webp`,
      windowTitle: "Seek — Themes & Club Booth",
      tabKey: "tabThemes",
      captionKey: "capThemes",
    },
  ];

  const state = {
    lang: "en",
    slideIndex: 0,
    release: {
      version: FALLBACK_VERSION,
      size: FALLBACK_SIZE,
      zipUrl: RELEASE_FALLBACK_URL,
      zipName: FALLBACK_ZIP_NAME,
    },
  };

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "ru" || queryLang === "en") return queryLang;

    // Dedicated /ru/ or /en/ paths always honor their route language first.
    if (pageDefaultLang === "ru" || window.location.pathname.includes("/ru/")) {
      return "ru";
    }
    if (window.location.pathname.includes("/en/")) {
      return "en";
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }
    return "en";
  }

  function formatVersionBadge(lang) {
    const tpl = I18N[lang].versionTemplate;
    return tpl
      .replace("{ver}", state.release.version)
      .replace("{size}", state.release.size);
  }

  function applyReleaseToDOM() {
    const badgeText = document.getElementById("version-badge-text");
    if (badgeText) {
      badgeText.textContent = formatVersionBadge(state.lang);
    }

    const downloadBtn = document.getElementById("hero-download-btn");
    if (downloadBtn) {
      downloadBtn.setAttribute("href", state.release.zipUrl);
    }

    const zipLink = document.getElementById("manual-zip-link");
    if (zipLink) {
      zipLink.setAttribute("href", state.release.zipUrl);
      zipLink.textContent = state.release.zipName;
    }
  }

  function applySlide(index) {
    state.slideIndex = (index + SLIDES.length) % SLIDES.length;
    const slide = SLIDES[state.slideIndex];
    const dict = I18N[state.lang];

    const img = document.getElementById("showcase-img");
    const winTitle = document.getElementById("showcase-window-title");
    const caption = document.getElementById("showcase-caption");

    if (img) {
      img.src = slide.src;
      img.alt = dict[slide.tabKey];
    }
    if (winTitle) {
      winTitle.textContent = slide.windowTitle;
    }
    if (caption) {
      caption.textContent = dict[slide.captionKey];
    }

    document.querySelectorAll(".showcase-tab").forEach((btn, i) => {
      btn.setAttribute("aria-selected", i === state.slideIndex ? "true" : "false");
    });

    const lb = document.getElementById("lightbox");
    if (lb && lb.classList.contains("open")) {
      syncLightbox();
    }
  }

  function applyLanguage(lang, persist = true) {
    const normalized = lang === "ru" ? "ru" : "en";
    state.lang = normalized;
    const dict = I18N[normalized];

    root.lang = normalized;
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDescription);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === normalized;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    applyReleaseToDOM();
    applySlide(state.slideIndex);

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_LANG_KEY, normalized);
      } catch (_) {
        // Ignore storage errors
      }
    }
  }

  async function copyText(text, triggerBtn) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (_) {
        ok = false;
      }
    }

    if (!ok || !triggerBtn) return;

    const dict = I18N[state.lang];
    triggerBtn.classList.add("copied");
    triggerBtn.textContent = dict.copied;

    clearTimeout(triggerBtn._copyTimer);
    triggerBtn._copyTimer = setTimeout(() => {
      triggerBtn.classList.remove("copied");
      triggerBtn.textContent = I18N[state.lang].copy;
    }, 1800);
  }

  function syncLightbox() {
    const slide = SLIDES[state.slideIndex];
    const dict = I18N[state.lang];
    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");

    if (lbImg) {
      lbImg.src = slide.src;
      lbImg.alt = dict[slide.tabKey];
    }
    if (lbCaption) {
      lbCaption.textContent = `${dict[slide.tabKey]} — ${dict[slide.captionKey]}`;
    }
  }

  function openLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    syncLightbox();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  function parseReleasePayload(data) {
    if (!data || typeof data !== "object") return null;
    const tag = typeof data.tag_name === "string" ? data.tag_name.trim() : "";
    const assets = Array.isArray(data.assets) ? data.assets : [];

    const zipAsset =
      assets.find(
        (a) =>
          typeof a?.name === "string" &&
          /seek-.*universal\.zip$/i.test(a.name)
      ) ||
      assets.find(
        (a) => typeof a?.name === "string" && /\.zip$/i.test(a.name)
      );

    if (!tag && !zipAsset) return null;

    const version = tag || FALLBACK_VERSION;
    const size =
      zipAsset && typeof zipAsset.size === "number" && zipAsset.size > 0
        ? `${(zipAsset.size / (1024 * 1024)).toFixed(1)} MB`
        : FALLBACK_SIZE;
    const zipUrl =
      zipAsset && typeof zipAsset.browser_download_url === "string"
        ? zipAsset.browser_download_url
        : RELEASE_FALLBACK_URL;
    const zipName =
      zipAsset && typeof zipAsset.name === "string"
        ? zipAsset.name
        : FALLBACK_ZIP_NAME;

    return { version, size, zipUrl, zipName };
  }

  async function hydrateLatestRelease() {
    try {
      const cachedRaw = window.sessionStorage.getItem(CACHE_RELEASE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.release) {
          state.release = cached.release;
          applyReleaseToDOM();
          return;
        }
      }
    } catch (_) {
      // Ignore cache read issues
    }

    try {
      const controller =
        typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = controller
        ? setTimeout(() => controller.abort(), 5000)
        : null;

      const res = await fetch(RELEASE_API, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller ? controller.signal : undefined,
      });

      if (timer) clearTimeout(timer);
      if (!res.ok) return;

      const data = await res.json();
      const parsed = parseReleasePayload(data);
      if (!parsed) return;

      state.release = parsed;
      applyReleaseToDOM();

      try {
        window.sessionStorage.setItem(
          CACHE_RELEASE_KEY,
          JSON.stringify({ ts: Date.now(), release: parsed })
        );
      } catch (_) {
        // Ignore cache write issues
      }
    } catch (_) {
      // Keep static fallback silently on network/rate-limit failure
    }
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetLang = btn.getAttribute("data-lang");
        if (targetLang) applyLanguage(targetLang, true);
      });
    });

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy");
        if (text) copyText(text, btn);
      });
    });

    document.querySelectorAll(".showcase-tab").forEach((btn, idx) => {
      btn.addEventListener("click", () => applySlide(idx));
    });

    const stage = document.getElementById("showcase-stage");
    if (stage) {
      stage.addEventListener("click", openLightbox);
      stage.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox();
        }
      });
    }

    const expandBtn = document.getElementById("showcase-expand");
    if (expandBtn) expandBtn.addEventListener("click", openLightbox);

    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    const lbClose = document.getElementById("lightbox-close");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);

    const lbPrev = document.getElementById("lightbox-prev");
    if (lbPrev) lbPrev.addEventListener("click", () => applySlide(state.slideIndex - 1));

    const lbNext = document.getElementById("lightbox-next");
    if (lbNext) lbNext.addEventListener("click", () => applySlide(state.slideIndex + 1));

    document.addEventListener("keydown", (e) => {
      const isOpen = lb && lb.classList.contains("open");
      if (!isOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") applySlide(state.slideIndex - 1);
      if (e.key === "ArrowRight") applySlide(state.slideIndex + 1);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyLanguage(resolveInitialLang(), false);
    hydrateLatestRelease();
  });
})();
