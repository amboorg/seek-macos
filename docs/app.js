/* Seek for macOS — Landing interactivity:
   - Instant 12-language i18n with localStorage & URL (?lang= / /<code>/) support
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

  const LANGUAGES = [
    { code: "en", htmlLang: "en", ogLocale: "en_US", short: "EN", native: "English" },
    { code: "ru", htmlLang: "ru", ogLocale: "ru_RU", short: "RU", native: "Русский" },
    { code: "uk", htmlLang: "uk", ogLocale: "uk_UA", short: "UK", native: "Українська" },
    { code: "be", htmlLang: "be", ogLocale: "be_BY", short: "BE", native: "Беларуская" },
    { code: "de", htmlLang: "de", ogLocale: "de_DE", short: "DE", native: "Deutsch" },
    { code: "fr", htmlLang: "fr", ogLocale: "fr_FR", short: "FR", native: "Français" },
    { code: "es", htmlLang: "es", ogLocale: "es_ES", short: "ES", native: "Español" },
    { code: "it", htmlLang: "it", ogLocale: "it_IT", short: "IT", native: "Italiano" },
    { code: "pt", htmlLang: "pt", ogLocale: "pt_BR", short: "PT", native: "Português" },
    { code: "pl", htmlLang: "pl", ogLocale: "pl_PL", short: "PL", native: "Polski" },
    { code: "ja", htmlLang: "ja", ogLocale: "ja_JP", short: "JA", native: "日本語" },
    { code: "zh", htmlLang: "zh-Hans", ogLocale: "zh_CN", short: "中文", native: "简体中文" },
    { code: "ko", htmlLang: "ko", ogLocale: "ko_KR", short: "KO", native: "한국어" },
    { code: "th", htmlLang: "th", ogLocale: "th_TH", short: "TH", native: "ไทย" },
  ];

  const LANG_MAP = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));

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
      windowsNote: "Also for Windows — early beta",
      windowsTitle: "Seek for Windows",
      windowsLead: "Search, downloads and sharing, chat rooms, a library with a player, spectrogram and lossless check, AIFF for CDJs, rekordbox export, import from Nicotine+ and SoulseekQt. Windows 10 and 11, 64-bit, 14 languages.",
      windowsBeta: "Early beta: automated checks pass, but it has not yet been tried by hand on a real Windows PC. The build is unsigned, so SmartScreen may warn: More info → Run anyway.",
      windowsCta: "Download for Windows",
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
      windowsNote: "Есть и для Windows — ранняя бета",
      windowsTitle: "Seek для Windows",
      windowsLead: "Поиск, загрузки и раздачи, комнаты, библиотека с плеером, спектрограмма и проверка lossless, AIFF под CDJ, экспорт в rekordbox, импорт из Nicotine+ и SoulseekQt. Windows 10 и 11, 64-бит, 14 языков.",
      windowsBeta: "Ранняя бета: автоматические проверки пройдены, но вручную на настоящей Windows её ещё не пробовали. Сборка не подписана, поэтому SmartScreen может предупредить: «Подробнее» → «Выполнить в любом случае».",
      windowsCta: "Скачать для Windows",
      footerNote: "Нативный Soulseek-клиент для macOS 12+",
      close: "Закрыть",
      prev: "Назад",
      next: "Вперёд",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    uk: {
      pageTitle: "Seek — Нативний Soulseek-клієнт для macOS",
      pageDescription:
        "Нативний Soulseek-клієнт на Swift 6 і SwiftUI для macOS: вбудована vDSP-спектрограма, Hover Freeze, експорт AIFF під CDJ і жодної телеметрії.",
      navFeatures: "Можливості",
      navInstall: "Встановлення",
      navGithub: "GitHub",
      heroTitle: "Нативний Soulseek-клієнт для macOS.",
      heroSubtitle:
        "Написаний на Swift 6 і SwiftUI з вбудованою vDSP-спектрограмою та експортом AIFF під CDJ. Без Qt, без Electron і без телеметрії.",
      downloadCta: "Завантажити для macOS",
      githubCta: "GitHub",
      brewLabel: "Встановлення через Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Копіювати",
      copied: "Скопійовано!",
      quarantineLabel: "Перший запуск (ad-hoc підпис):",
      tabSearch: "Пошук і Hover Freeze",
      tabSpectrogram: "vDSP-спектрограма",
      tabThemes: "Теми і Club Booth",
      expand: "Збільшити",
      zoomHint: "Натисніть на скриншот, щоб збільшити",
      capSearch:
        "Багатовкладковий пошук із Hover Freeze (список завмирає під курсором), пріоритетом Lossless і згортаними завантаженнями.",
      capSpectrogram:
        "Вбудований інспектор спектрограми на Accelerate vDSP: перевірка DR14, True Peak dBTP, виявлення апконвертів і прослуховування.",
      capThemes:
        "Чотири вбудовані студійні теми — Editorial Light, Editorial Dark, приглушений Club Booth і Classic 2003 — плюс власні файли .seektheme.",
      featuresEyebrow: "Створено для macOS",
      featuresTitle: "Швидкий, легкий і заточений під аудіотеку.",
      featuresLead:
        "Усі ключові функції працюють напряму на системних фреймворках Apple — без важких веб-рушіїв і сторонніх залежностей.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Нативний Swift 6 / SwiftUI",
      f1Desc:
        "Компактний Universal Binary для Apple Silicon та Intel (macOS 12+ Monterey). Чистий SwiftUI, AppKit, AVFoundation і Accelerate без Electron і Rosetta.",
      f2Pill: "Accelerate FFT",
      f2Title: "Вбудована vDSP-спектрограма",
      f2Desc:
        "Миттєва перевірка якості FLAC/AIFF і відлов апконвертів прямо всередині клієнта. Вимір DR14, True Peak dBTP і пошук чистої копії в один клік.",
      f3Pill: "Без промахів",
      f3Title: "Hover Freeze і шорткати",
      f3Desc:
        "Список результатів автоматично завмирає під курсором, щоб рядки не стрибали під час кліку, плюс повна підтримка нативних шорткатів macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ-Safe AIFF Export",
      f4Desc:
        "Безпечна конвертація FLAC, WAV, ALAC і M4A у клубний AIFF без ffmpeg: 44.1/48 kHz, 16/24-bit PCM, обкладинки baseline JPEG, теги ID3v2.3 і назви під FAT32.",
      f5Pill: "Захист дисків",
      f5Title: "External Drive Guard",
      f5Desc:
        "Стежить за відключенням зовнішніх SSD/HDD і заморожує кеш ShareIndex, щоб піри не банили вас за тимчасові 0 розшарених файлів.",
      f6Pill: "Без трекерів",
      f6Title: "Zero Telemetry",
      f6Desc:
        "Жодної аналітики, телеметрії чи стороннього сміття. Трафік іде лише в мережу Soulseek і на GitHub Releases для оновлень Sparkle — перевіряється в Little Snitch або LuLu.",
      installEyebrow: "Швидке встановлення",
      installTitle: "Готовий до роботи за 30 секунд.",
      installLead:
        "Встановіть через Homebrew або завантажте готовий Universal ZIP із GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Рекомендовано",
      brewStep1: "Встановіть застосунок з офіційного tap:",
      brewStep2: "Зніміть карантин macOS перед першим запуском:",
      brewStep3: "Оновлення до нових версій однією командою:",
      zipCardTitle: "Ручний ZIP",
      zipCardBadge: "Пряме посилання",
      zipStep1Prefix: "Завантажте та розпакуйте ",
      zipStep1Suffix: " із GitHub Releases.",
      zipStep2: "Перетягніть Seek.app у папку /Applications.",
      zipStep3: "Одноразово зніміть атрибут карантину:",
      faqTitle: "Питання про Gatekeeper і ad-hoc підпис",
      faqQ1: "Чому macOS показує попередження під час першого запуску?",
      faqA1:
        "На етапі Public Beta збірки підписані ad-hoc, поки триває збір на Apple Developer ID ($99/рік). До ввімкнення Apple Notarization система Gatekeeper попереджає про застосунки з інтернету.",
      faqQ2: "Що робить команда xattr?",
      faqA2:
        "Команда <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> знімає лише мітку карантину завантаження з Seek.app. У Homebrew 5.0+ прапорець <code>--no-quarantine</code> прибрали, тому цей крок потрібен один раз.",
      windowsNote: "Є і для Windows — рання бета",
      windowsTitle: "Seek для Windows",
      windowsLead: "Пошук, завантаження та роздачі, кімнати, бібліотека з плеєром, спектрограма та перевірка lossless, AIFF під CDJ, експорт у rekordbox, імпорт з Nicotine+ і SoulseekQt. Windows 10 і 11, 64-біт, 14 мов.",
      windowsBeta: "Рання бета: автоматичні перевірки пройдено, але вручну на справжній Windows її ще не пробували. Збірка не підписана, тому SmartScreen може попередити: «Докладніше» → «Усе одно запустити».",
      windowsCta: "Завантажити для Windows",
      footerNote: "Нативний Soulseek-клієнт для macOS 12+",
      close: "Закрити",
      prev: "Назад",
      next: "Далі",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    be: {
      pageTitle: "Seek — Натыўны Soulseek-кліент для macOS",
      pageDescription:
        "Натыўны Soulseek-кліент на Swift 6 і SwiftUI для macOS: убудаваная vDSP-спектраграма, Hover Freeze, экспарт AIFF пад CDJ і ніякай тэлеметрыі.",
      navFeatures: "Магчымасці",
      navInstall: "Усталёўка",
      navGithub: "GitHub",
      heroTitle: "Натыўны Soulseek-кліент для macOS.",
      heroSubtitle:
        "Напісаны на Swift 6 і SwiftUI з убудаванай vDSP-спектраграмай і экспартам AIFF пад CDJ. Без Qt, без Electron і без тэлеметрыі.",
      downloadCta: "Спампаваць для macOS",
      githubCta: "GitHub",
      brewLabel: "Усталёўка праз Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Капіяваць",
      copied: "Скапіявана!",
      quarantineLabel: "Першы запуск (ad-hoc подпіс):",
      tabSearch: "Пошук і Hover Freeze",
      tabSpectrogram: "vDSP-спектраграма",
      tabThemes: "Тэмы і Club Booth",
      expand: "Павялічыць",
      zoomHint: "Націсніце на скрыншот, каб павялічыць",
      capSearch:
        "Шматукладкавы пошук з Hover Freeze (спіс замірае пад курсорам), прыярытэтам Lossless і згортваемымі загрузкамі.",
      capSpectrogram:
        "Убудаваны інспектар спектраграмы на Accelerate vDSP: праверка DR14, True Peak dBTP, выяўленне апканвертаў і праслухоўванне.",
      capThemes:
        "Чатыры ўбудаваныя студыйныя тэмы — Editorial Light, Editorial Dark, прыглушаны Club Booth і Classic 2003 — плюс уласныя файлы .seektheme.",
      featuresEyebrow: "Створана для macOS",
      featuresTitle: "Хуткі, лёгкі і заточаны пад аўдыятэку.",
      featuresLead:
        "Усе ключавыя функцыі працуюць наўпрост на сістэмных фрэймворках Apple — без цяжкіх вэб-рухавікоў і лішніх залежнасцяў.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Натыўны Swift 6 / SwiftUI",
      f1Desc:
        "Кампактны Universal Binary для Apple Silicon і Intel (macOS 12+ Monterey). Чысты SwiftUI, AppKit, AVFoundation і Accelerate без Electron і Rosetta.",
      f2Pill: "Accelerate FFT",
      f2Title: "Убудаваная vDSP-спектраграма",
      f2Desc:
        "Імгненная праверка якасці FLAC/AIFF і адлоў апканвертаў проста ўнутры кліента. Замер DR14, True Peak dBTP і пошук чыстай копіі ў адзін клік.",
      f3Pill: "Без промахаў",
      f3Title: "Hover Freeze і шорткаты",
      f3Desc:
        "Спіс вынікаў аўтаматычна замірае пад курсорам, каб радкі не скакалі пры кліку, плюс поўная падтрымка натыўных шорткатаў macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ-Safe AIFF Export",
      f4Desc:
        "Бяспечная канвертацыя FLAC, WAV, ALAC і M4A у клубны AIFF без ffmpeg: 44.1/48 kHz, 16/24-bit PCM, вокладкі baseline JPEG, тэгі ID3v2.3 і назвы пад FAT32.",
      f5Pill: "Абарона дыскаў",
      f5Title: "External Drive Guard",
      f5Desc:
        "Адсочвае адключэнне знешніх SSD/HDD і замарожвае кэш ShareIndex, каб піры не банілі вас за часовыя 0 расшараных файлаў.",
      f6Pill: "Без трэкераў",
      f6Title: "Zero Telemetry",
      f6Desc:
        "Ніякай аналітыкі, тэлеметрыі і старонняга смецця. Трафік ідзе толькі ў сетку Soulseek і на GitHub Releases для абнаўленняў Sparkle — правяраецца ў Little Snitch або LuLu.",
      installEyebrow: "Хуткая ўсталёўка",
      installTitle: "Гатовы да працы за 30 секунд.",
      installLead:
        "Усталюйце праз Homebrew або спампуйце гатовы Universal ZIP з GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Рэкамендуецца",
      brewStep1: "Усталюйце праграму з афіцыйнага tap:",
      brewStep2: "Зніміце каранцін macOS перад першым запускам:",
      brewStep3: "Абнаўленне да новых версій адной камандай:",
      zipCardTitle: "Ручны ZIP",
      zipCardBadge: "Прамая спасылка",
      zipStep1Prefix: "Спампуйце і распакуйце ",
      zipStep1Suffix: " з GitHub Releases.",
      zipStep2: "Перацягніце Seek.app у папку /Applications.",
      zipStep3: "Аднаразова зніміце атрыбут каранціну:",
      faqTitle: "Пытанні пра Gatekeeper і ad-hoc подпіс",
      faqQ1: "Чаму macOS паказвае папярэджанне пры першым запуску?",
      faqA1:
        "На этапе Public Beta зборкі падпісаны ad-hoc, пакуль ідзе збор на Apple Developer ID ($99/год). Да ўключэння Apple Notarization сістэма Gatekeeper папярэджвае пра праграмы з інтэрнэту.",
      faqQ2: "Што робіць каманда xattr?",
      faqA2:
        "Каманда <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> здымае толькі метку каранціну загрузкі з Seek.app. У Homebrew 5.0+ сцяг <code>--no-quarantine</code> прыбралі, таму гэты крок патрэбны адзін раз.",
      windowsNote: "Ёсць і для Windows — ранняя бэта",
      windowsTitle: "Seek для Windows",
      windowsLead: "Пошук, спампоўкі і раздачы, пакоі, бібліятэка з плэерам, спектраграма і праверка lossless, AIFF пад CDJ, экспарт у rekordbox, імпарт з Nicotine+ і SoulseekQt. Windows 10 і 11, 64-біт, 14 моў.",
      windowsBeta: "Ранняя бэта: аўтаматычныя праверкі пройдзены, але ўручную на сапраўднай Windows яе яшчэ не спрабавалі. Зборка не падпісана, таму SmartScreen можа папярэдзіць: «Падрабязней» → «Усё роўна запусціць».",
      windowsCta: "Спампаваць для Windows",
      footerNote: "Натыўны Soulseek-кліент для macOS 12+",
      close: "Закрыць",
      prev: "Назад",
      next: "Далей",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    de: {
      pageTitle: "Seek — Nativer Soulseek-Client für macOS",
      pageDescription:
        "Nativer Swift 6 & SwiftUI Soulseek-Client für macOS mit integriertem vDSP-Spektrogramm, Hover Freeze, CDJ-sicherem AIFF-Export und null Telemetrie.",
      navFeatures: "Funktionen",
      navInstall: "Installation",
      navGithub: "GitHub",
      heroTitle: "Nativer Soulseek-Client für macOS.",
      heroSubtitle:
        "Entwickelt in Swift 6 & SwiftUI mit integriertem vDSP-Spektrogramm und CDJ-sicherem AIFF-Export. Kein Qt, kein Electron, keine Telemetrie.",
      downloadCta: "Für macOS laden",
      githubCta: "GitHub",
      brewLabel: "Per Homebrew installieren",
      brewTag: "Universal · macOS 12+",
      copy: "Kopieren",
      copied: "Kopiert!",
      quarantineLabel: "Erster Start (Ad-hoc-signiert):",
      tabSearch: "Suche & Hover Freeze",
      tabSpectrogram: "vDSP-Spektrogramm",
      tabThemes: "Themes & Club Booth",
      expand: "Vergrößern",
      zoomHint: "Zum Vergrößern anklicken",
      capSearch:
        "Multi-Tab-Suche mit Hover Freeze (Liste pausiert unter dem Cursor), Lossless-Priorisierung und einklappbaren Transfers.",
      capSpectrogram:
        "1-Klick-Spektrogramm mit Accelerate vDSP, DR14, True Peak dBTP, Fake-Lossless-Prüfung und Abspielkopf-Scrubbing.",
      capThemes:
        "Vier integrierte Studio-Themes — Editorial Light, Editorial Dark, gedimmter Club Booth und Classic 2003 — plus eigene .seektheme-Dateien.",
      featuresEyebrow: "Gebaut für macOS",
      featuresTitle: "Schnell, fokussiert und für Audiobibliotheken gebaut.",
      featuresLead:
        "Alle Kernfunktionen laufen nativ auf Apple-Frameworks — ohne Webview-Ballast und ohne externe Laufzeitabhängigkeiten.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Natives Swift 6 / SwiftUI",
      f1Desc:
        "Kompaktes Universal Binary für Apple Silicon & Intel (macOS 12+ Monterey). Reines SwiftUI, AppKit, AVFoundation und Accelerate ohne Rosetta oder Electron.",
      f2Pill: "Accelerate FFT",
      f2Title: "Integriertes vDSP-Spektrogramm",
      f2Desc:
        "Prüfe FLAC- und AIFF-Dateien direkt im Client. Erkenne verlustbehaftete Transcodes sofort mit DR14, True Peak dBTP und 1-Klick-Suche nach sauberer Kopie.",
      f3Pill: "Kein Verklicken",
      f3Title: "Hover Freeze & Kurzbefehle",
      f3Desc:
        "Eingehende Suchergebnisse pausieren automatisch beim Überfahren mit der Maus, damit Zeilen nicht springen — ergänzt durch native macOS-Kurzbefehle.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ-sicherer AIFF-Export",
      f4Desc:
        "Reine Swift-Konvertierung von FLAC, WAV, ALAC und M4A in Club-AIFF: 44,1/48 kHz, 16/24-Bit PCM, Baseline-JPEG-Cover, ID3v2.3-Tags und FAT32-sichere Namen.",
      f5Pill: "NSWorkspace Guard",
      f5Title: "External Drive Guard",
      f5Desc:
        "Überwacht externe SSDs/HDDs und friert deinen ShareIndex beim Trennen ein, damit Peers dich nicht wegen 0 geteilter Dateien automatisch sperren.",
      f6Pill: "Rein lokal",
      f6Title: "Keine Telemetrie",
      f6Desc:
        "Keine Analysen, keine Tracker, keine Drittserver. Der Datenverkehr geht nur an Soulseek-Peers und GitHub Releases für optionale Sparkle-Updates — prüfbar mit Little Snitch oder LuLu.",
      installEyebrow: "Schnellinstallation",
      installTitle: "In 30 Sekunden startklar.",
      installLead:
        "Per Homebrew installieren oder das Universal-ZIP direkt aus den GitHub Releases laden.",
      brewCardTitle: "Homebrew",
      recommended: "Empfohlen",
      brewStep1: "Cask aus dem offiziellen Tap installieren:",
      brewStep2: "macOS-Quarantäne vor dem ersten Start entfernen:",
      brewStep3: "Jederzeit auf neue Versionen aktualisieren:",
      zipCardTitle: "Manuelles ZIP",
      zipCardBadge: "Direktdownload",
      zipStep1Prefix: "Lade und entpacke ",
      zipStep1Suffix: " aus den GitHub Releases.",
      zipStep2: "Ziehe Seek.app in deinen Ordner /Applications.",
      zipStep3: "Quarantäne-Attribut einmalig entfernen:",
      faqTitle: "FAQ zu Gatekeeper & Ad-hoc-Signierung",
      faqQ1: "Warum zeigt macOS beim ersten Start eine Warnung?",
      faqA1:
        "In der Public Beta sind Seek-Builds ad-hoc signiert, bis die 99 $/Jahr für eine Apple Developer ID finanziert sind. Bis zur Apple-Notarisierung warnt macOS Gatekeeper bei Internet-Downloads.",
      faqQ2: "Was bewirkt der xattr-Befehl?",
      faqA2:
        "<code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> entfernt lediglich die Download-Quarantäne-Markierung von Seek.app. Da Homebrew 5.0+ <code>--no-quarantine</code> entfernt hat, ersetzt dieser einmalige Schritt das Flag.",
      windowsNote: "Auch für Windows — frühe Beta",
      windowsTitle: "Seek für Windows",
      windowsLead: "Suche, Downloads und Freigaben, Chaträume, Bibliothek mit Player, Spektrogramm und Lossless-Prüfung, AIFF für CDJs, rekordbox-Export, Import aus Nicotine+ und SoulseekQt. Windows 10 und 11, 64 Bit, 14 Sprachen.",
      windowsBeta: "Frühe Beta: Die automatischen Prüfungen sind bestanden, aber von Hand wurde sie noch nicht auf einem echten Windows-PC getestet. Der Build ist unsigniert, SmartScreen kann warnen: Weitere Informationen → Trotzdem ausführen.",
      windowsCta: "Für Windows herunterladen",
      footerNote: "Nativer Soulseek-Client für macOS 12+",
      close: "Schließen",
      prev: "Zurück",
      next: "Weiter",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    fr: {
      pageTitle: "Seek — Client Soulseek natif pour macOS",
      pageDescription:
        "Client Soulseek natif en Swift 6 et SwiftUI pour macOS avec spectrogramme vDSP intégré, Hover Freeze, export AIFF compatible CDJ et zéro télémétrie.",
      navFeatures: "Fonctionnalités",
      navInstall: "Installation",
      navGithub: "GitHub",
      heroTitle: "Client Soulseek natif pour macOS.",
      heroSubtitle:
        "Conçu en Swift 6 et SwiftUI avec analyseur de spectrogramme vDSP intégré et export AIFF compatible CDJ. Zéro Qt, zéro Electron, zéro télémétrie.",
      downloadCta: "Télécharger pour macOS",
      githubCta: "GitHub",
      brewLabel: "Installer via Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Copier",
      copied: "Copié !",
      quarantineLabel: "Premier lancement (signature ad-hoc) :",
      tabSearch: "Recherche & Hover Freeze",
      tabSpectrogram: "Spectrogramme vDSP",
      tabThemes: "Thèmes & Club Booth",
      expand: "Agrandir",
      zoomHint: "Cliquer sur l'aperçu pour agrandir",
      capSearch:
        "Recherche multi-onglets avec Hover Freeze (la liste se fige sous le curseur), classement prioritaire lossless et transferts repliables.",
      capSpectrogram:
        "Inspecteur de spectrogramme Accelerate vDSP en un clic avec DR14, True Peak dBTP, détection des faux lossless et lecture directe.",
      capThemes:
        "Quatre thèmes studio intégrés — Editorial Light, Editorial Dark, Club Booth basse luminosité et Classic 2003 — plus vos fichiers .seektheme.",
      featuresEyebrow: "Conçu pour macOS",
      featuresTitle: "Rapide, précis et pensé pour les audiothèques.",
      featuresLead:
        "Chaque fonction clé s'exécute nativement sur les frameworks Apple — sans lourdeur webview ni dépendances externes.",
      f1Pill: "~6.1 Mo Universal",
      f1Title: "Swift 6 / SwiftUI natif",
      f1Desc:
        "Binaire universel compact pour Apple Silicon et Intel (macOS 12+ Monterey). Pur SwiftUI, AppKit, AVFoundation et Accelerate, sans Rosetta ni Electron.",
      f2Pill: "Accelerate FFT",
      f2Title: "Spectrogramme vDSP intégré",
      f2Desc:
        "Vérifiez l'intégrité des fichiers FLAC et AIFF directement dans le client. Repérez les transcodages et upconverts instantanément avec DR14 et True Peak dBTP.",
      f3Pill: "Zéro faux clic",
      f3Title: "Hover Freeze & Raccourcis",
      f3Desc:
        "Les résultats entrants se figent automatiquement au survol pour éviter que les lignes ne sautent sous le pointeur, avec raccourcis macOS natifs.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "Export AIFF compatible CDJ",
      f4Desc:
        "Conversion 100 % Swift de FLAC, WAV, ALAC et M4A en AIFF prêt pour le club : 44,1/48 kHz, PCM 16/24 bits, pochettes JPEG baseline, tags ID3v2.3 et noms FAT32.",
      f5Pill: "Protection disques",
      f5Title: "External Drive Guard",
      f5Desc:
        "Surveille le montage des SSD/HDD externes et fige votre ShareIndex en cas de déconnexion afin d'éviter tout bannissement automatique pour 0 fichier partagé.",
      f6Pill: "100 % local",
      f6Title: "Zéro télémétrie",
      f6Desc:
        "Aucune analytique, aucun traqueur, aucun serveur tiers. Le trafic va uniquement vers Soulseek et GitHub Releases pour les mises à jour Sparkle — vérifiable avec Little Snitch ou LuLu.",
      installEyebrow: "Installation rapide",
      installTitle: "Prêt à l'emploi en 30 secondes.",
      installLead:
        "Installez via Homebrew ou téléchargez directement l'archive Universal ZIP depuis GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Recommandé",
      brewStep1: "Installer le cask depuis le tap officiel :",
      brewStep2: "Lever la quarantaine macOS avant le premier lancement :",
      brewStep3: "Mettre à jour à tout moment :",
      zipCardTitle: "ZIP manuel",
      zipCardBadge: "Téléchargement direct",
      zipStep1Prefix: "Téléchargez et décompressez ",
      zipStep1Suffix: " depuis GitHub Releases.",
      zipStep2: "Glissez Seek.app dans votre dossier /Applications.",
      zipStep3: "Supprimez l'attribut de quarantaine une seule fois :",
      faqTitle: "FAQ Gatekeeper & signature ad-hoc",
      faqQ1: "Pourquoi macOS affiche-t-il un avertissement au premier lancement ?",
      faqA1:
        "Durant la bêta publique, Seek utilise une signature ad-hoc le temps de financer l'Apple Developer ID (99 $/an). En attendant la notarisation Apple, Gatekeeper signale les apps téléchargées sur Internet.",
      faqQ2: "Que fait la commande xattr ?",
      faqA2:
        "La commande <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> retire uniquement le drapeau de quarantaine de Seek.app. Homebrew 5.0+ ayant retiré <code>--no-quarantine</code>, cette étape unique le remplace.",
      windowsNote: "Aussi pour Windows — bêta précoce",
      windowsTitle: "Seek pour Windows",
      windowsLead: "Recherche, téléchargements et partage, salons, bibliothèque avec lecteur, spectrogramme et contrôle lossless, AIFF pour CDJ, export rekordbox, import depuis Nicotine+ et SoulseekQt. Windows 10 et 11, 64 bits, 14 langues.",
      windowsBeta: "Bêta précoce : les contrôles automatiques réussissent, mais elle n'a pas encore été essayée à la main sur un vrai PC Windows. La version n'est pas signée, SmartScreen peut avertir : Informations complémentaires → Exécuter quand même.",
      windowsCta: "Télécharger pour Windows",
      footerNote: "Client Soulseek natif pour macOS 12+",
      close: "Fermer",
      prev: "Préc.",
      next: "Suiv.",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    es: {
      pageTitle: "Seek — Cliente Soulseek nativo para macOS",
      pageDescription:
        "Cliente Soulseek nativo en Swift 6 y SwiftUI para macOS con espectrograma vDSP integrado, Hover Freeze, exportación AIFF para CDJ y cero telemetría.",
      navFeatures: "Funciones",
      navInstall: "Instalación",
      navGithub: "GitHub",
      heroTitle: "Cliente Soulseek nativo para macOS.",
      heroSubtitle:
        "Creado en Swift 6 y SwiftUI con espectrograma vDSP integrado y exportación AIFF segura para CDJ. Sin Qt, sin Electron y sin telemetría.",
      downloadCta: "Descargar para macOS",
      githubCta: "GitHub",
      brewLabel: "Instalar con Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Copiar",
      copied: "¡Copiado!",
      quarantineLabel: "Primer inicio (firma ad-hoc):",
      tabSearch: "Búsqueda y Hover Freeze",
      tabSpectrogram: "Espectrograma vDSP",
      tabThemes: "Temas y Club Booth",
      expand: "Ampliar",
      zoomHint: "Haz clic en la vista previa para ampliar",
      capSearch:
        "Búsqueda multipestaña con Hover Freeze (la lista se congela bajo el cursor), prioridad lossless y transferencias plegables.",
      capSpectrogram:
        "Inspector de espectrograma Accelerate vDSP en 1 clic con DR14, True Peak dBTP, detección de falsos lossless y preescucha.",
      capThemes:
        "Cuatro temas de estudio integrados — Editorial Light, Editorial Dark, Club Booth tenue y Classic 2003 — además de archivos .seektheme.",
      featuresEyebrow: "Hecho para macOS",
      featuresTitle: "Rápido, preciso y diseñado para colecciones de audio.",
      featuresLead:
        "Cada función principal corre de forma nativa sobre frameworks de Apple — sin webviews pesados ni dependencias externas.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Swift 6 / SwiftUI nativo",
      f1Desc:
        "Binario universal compacto para Apple Silicon e Intel (macOS 12+ Monterey). SwiftUI, AppKit, AVFoundation y Accelerate puros, sin Rosetta ni Electron.",
      f2Pill: "Accelerate FFT",
      f2Title: "Espectrograma vDSP integrado",
      f2Desc:
        "Verifica la calidad de FLAC y AIFF dentro del propio cliente. Detecta transcodes y upconverts al instante con DR14, True Peak dBTP y búsqueda de copia limpia.",
      f3Pill: "Cero clics fallidos",
      f3Title: "Hover Freeze y atajos",
      f3Desc:
        "Los resultados entrantes se pausan automáticamente al pasar el ratón para que las filas no salten bajo el cursor, junto con atajos nativos de macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "Exportación AIFF para CDJ",
      f4Desc:
        "Conversión pura en Swift de FLAC, WAV, ALAC y M4A a AIFF listo para cabina: 44.1/48 kHz, PCM 16/24-bit, portadas JPEG baseline, etiquetas ID3v2.3 y nombres FAT32.",
      f5Pill: "Protección de discos",
      f5Title: "External Drive Guard",
      f5Desc:
        "Vigila el montaje de SSD/HDD externos y congela tu ShareIndex si se desconectan, evitando bloqueos automáticos por reportar 0 archivos compartidos.",
      f6Pill: "Solo local",
      f6Title: "Cero telemetría",
      f6Desc:
        "Sin analíticas, sin rastreadores y sin servidores de terceros. El tráfico solo va a Soulseek y GitHub Releases para actualizaciones Sparkle — comprobable con Little Snitch o LuLu.",
      installEyebrow: "Instalación rápida",
      installTitle: "Listo para usar en 30 segundos.",
      installLead:
        "Instala mediante Homebrew o descarga el archivo Universal ZIP directamente desde GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Recomendado",
      brewStep1: "Instala el cask desde el tap oficial:",
      brewStep2: "Quita la cuarentena de macOS antes de abrirlo:",
      brewStep3: "Actualiza a nuevas versiones en cualquier momento:",
      zipCardTitle: "ZIP manual",
      zipCardBadge: "Descarga directa",
      zipStep1Prefix: "Descarga y descomprime ",
      zipStep1Suffix: " desde GitHub Releases.",
      zipStep2: "Arrastra Seek.app a tu carpeta /Applications.",
      zipStep3: "Elimina el atributo de cuarentena una sola vez:",
      faqTitle: "Preguntas sobre Gatekeeper y firma ad-hoc",
      faqQ1: "¿Por qué macOS muestra un aviso al abrirlo por primera vez?",
      faqA1:
        "Durante la beta pública las compilaciones tienen firma ad-hoc mientras se financia el Apple Developer ID ($99/año). Hasta activar la notarización de Apple, Gatekeeper avisa con apps descargadas de Internet.",
      faqQ2: "¿Qué hace el comando xattr?",
      faqA2:
        "Ejecutar <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> elimina únicamente la marca de cuarentena de descarga de Seek.app. Homebrew 5.0+ eliminó <code>--no-quarantine</code>, así que este paso único lo sustituye.",
      windowsNote: "También para Windows — beta temprana",
      windowsTitle: "Seek para Windows",
      windowsLead: "Búsqueda, descargas y compartición, salas de chat, biblioteca con reproductor, espectrograma y comprobación lossless, AIFF para CDJ, exportación a rekordbox, importación desde Nicotine+ y SoulseekQt. Windows 10 y 11, 64 bits, 14 idiomas.",
      windowsBeta: "Beta temprana: las comprobaciones automáticas pasan, pero todavía no se ha probado a mano en un PC con Windows real. No está firmada, así que SmartScreen puede avisar: Más información → Ejecutar de todas formas.",
      windowsCta: "Descargar para Windows",
      footerNote: "Cliente Soulseek nativo para macOS 12+",
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    it: {
      pageTitle: "Seek — Client Soulseek nativo per macOS",
      pageDescription:
        "Client Soulseek nativo in Swift 6 e SwiftUI per macOS con spettrogramma vDSP integrato, Hover Freeze, esportazione AIFF sicura per CDJ e zero telemetria.",
      navFeatures: "Funzioni",
      navInstall: "Installazione",
      navGithub: "GitHub",
      heroTitle: "Client Soulseek nativo per macOS.",
      heroSubtitle:
        "Scritto in Swift 6 e SwiftUI con analizzatore di spettrogramma vDSP integrato ed export AIFF per CDJ. Niente Qt, niente Electron, zero telemetria.",
      downloadCta: "Scarica per macOS",
      githubCta: "GitHub",
      brewLabel: "Installa tramite Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Copia",
      copied: "Copiato!",
      quarantineLabel: "Primo avvio (firma ad-hoc):",
      tabSearch: "Ricerca e Hover Freeze",
      tabSpectrogram: "Spettrogramma vDSP",
      tabThemes: "Temi e Club Booth",
      expand: "Ingrandisci",
      zoomHint: "Clicca sull'anteprima per ingrandire",
      capSearch:
        "Ricerca multi-scheda con Hover Freeze (l'elenco si ferma sotto il cursore), priorità lossless e trasferimenti comprimibili.",
      capSpectrogram:
        "Ispettore spettrogramma Accelerate vDSP in 1 clic con DR14, True Peak dBTP, controllo falsi lossless e ascolto rapido.",
      capThemes:
        "Quattro temi studio integrati — Editorial Light, Editorial Dark, Club Booth a bassa luminosità e Classic 2003 — più file .seektheme personalizzati.",
      featuresEyebrow: "Progettato per macOS",
      featuresTitle: "Veloce, essenziale e pensato per le librerie audio.",
      featuresLead:
        "Tutte le funzioni principali girano nativamente sui framework Apple — senza webview pesanti né dipendenze esterne.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Swift 6 / SwiftUI nativo",
      f1Desc:
        "Universal Binary compatto per Apple Silicon e Intel (macOS 12+ Monterey). Puro SwiftUI, AppKit, AVFoundation e Accelerate senza Rosetta né Electron.",
      f2Pill: "Accelerate FFT",
      f2Title: "Spettrogramma vDSP integrato",
      f2Desc:
        "Verifica subito l'integrità di FLAC e AIFF dentro il client. Individua transcode e upconvert con DR14, True Peak dBTP e ricerca copia pulita in 1 clic.",
      f3Pill: "Zero clic errati",
      f3Title: "Hover Freeze e scorciatoie",
      f3Desc:
        "I risultati in arrivo si congelano automaticamente al passaggio del mouse evitando spostamenti improvvisi, con scorciatoie native macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "Export AIFF sicuro per CDJ",
      f4Desc:
        "Conversione in puro Swift da FLAC, WAV, ALAC e M4A in AIFF da club: 44.1/48 kHz, PCM 16/24-bit, copertine JPEG baseline, tag ID3v2.3 e nomi FAT32.",
      f5Pill: "Protezione dischi",
      f5Title: "External Drive Guard",
      f5Desc:
        "Monitora SSD e HDD esterni e congela lo ShareIndex in caso di disconnessione, evitando ban automatici per 0 file condivisi.",
      f6Pill: "Solo locale",
      f6Title: "Zero telemetria",
      f6Desc:
        "Nessuna analitica, nessun tracker, nessun server di terze parti. Il traffico va solo ai peer Soulseek e a GitHub Releases per gli aggiornamenti Sparkle — verificabile con Little Snitch o LuLu.",
      installEyebrow: "Installazione rapida",
      installTitle: "Pronto all'uso in 30 secondi.",
      installLead:
        "Installa con Homebrew oppure scarica direttamente il pacchetto Universal ZIP da GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Consigliato",
      brewStep1: "Installa il cask dal tap ufficiale:",
      brewStep2: "Rimuovi la quarantena macOS prima del primo avvio:",
      brewStep3: "Aggiorna alle nuove versioni in qualsiasi momento:",
      zipCardTitle: "ZIP manuale",
      zipCardBadge: "Download diretto",
      zipStep1Prefix: "Scarica ed estrai ",
      zipStep1Suffix: " da GitHub Releases.",
      zipStep2: "Trascina Seek.app nella cartella /Applications.",
      zipStep3: "Rimuovi l'attributo di quarantena una sola volta:",
      faqTitle: "FAQ su Gatekeeper e firma ad-hoc",
      faqQ1: "Perché macOS mostra un avviso al primo avvio?",
      faqA1:
        "Durante la Public Beta le build hanno firma ad-hoc finché non sarà finanziato l'Apple Developer ID (99 $/anno). Prima della notarizzazione Apple, Gatekeeper segnala le app scaricate da Internet.",
      faqQ2: "Cosa fa il comando xattr?",
      faqA2:
        "<code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> rimuove solo il flag di quarantena del download da Seek.app. Homebrew 5.0+ ha rimosso <code>--no-quarantine</code>, quindi questo passaggio unico lo sostituisce.",
      windowsNote: "Anche per Windows — beta iniziale",
      windowsTitle: "Seek per Windows",
      windowsLead: "Ricerca, download e condivisione, stanze, libreria con lettore, spettrogramma e controllo lossless, AIFF per CDJ, esportazione rekordbox, importazione da Nicotine+ e SoulseekQt. Windows 10 e 11, 64 bit, 14 lingue.",
      windowsBeta: "Beta iniziale: i controlli automatici sono superati, ma non è ancora stata provata a mano su un vero PC Windows. La build non è firmata, SmartScreen può avvisare: Ulteriori informazioni → Esegui comunque.",
      windowsCta: "Scarica per Windows",
      footerNote: "Client Soulseek nativo per macOS 12+",
      close: "Chiudi",
      prev: "Prec.",
      next: "Succ.",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    pt: {
      pageTitle: "Seek — Cliente Soulseek nativo para macOS",
      pageDescription:
        "Cliente Soulseek nativo em Swift 6 e SwiftUI para macOS com espectrograma vDSP integrado, Hover Freeze, exportação AIFF para CDJ e zero telemetria.",
      navFeatures: "Recursos",
      navInstall: "Instalação",
      navGithub: "GitHub",
      heroTitle: "Cliente Soulseek nativo para macOS.",
      heroSubtitle:
        "Feito em Swift 6 e SwiftUI com espectrograma vDSP integrado e exportação AIFF segura para CDJ. Sem Qt, sem Electron e zero telemetria.",
      downloadCta: "Baixar para macOS",
      githubCta: "GitHub",
      brewLabel: "Instalar via Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Copiar",
      copied: "Copiado!",
      quarantineLabel: "Primeiro uso (assinatura ad-hoc):",
      tabSearch: "Busca e Hover Freeze",
      tabSpectrogram: "Espectrograma vDSP",
      tabThemes: "Temas e Club Booth",
      expand: "Ampliar",
      zoomHint: "Clique na imagem para ampliar",
      capSearch:
        "Busca com várias abas, Hover Freeze (a lista pausa sob o cursor), prioridade lossless e transferências recolhíveis.",
      capSpectrogram:
        "Inspetor de espectrograma Accelerate vDSP em 1 clique com DR14, True Peak dBTP, auditoria de falsos lossless e pré-escuta.",
      capThemes:
        "Quatro temas de estúdio integrados — Editorial Light, Editorial Dark, Club Booth para pouca luz e Classic 2003 — além de arquivos .seektheme.",
      featuresEyebrow: "Feito para macOS",
      featuresTitle: "Rápido, objetivo e feito para bibliotecas de áudio.",
      featuresLead:
        "Todos os recursos principais rodam nativamente nos frameworks da Apple — sem webviews pesados e sem dependências externas.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Swift 6 / SwiftUI nativo",
      f1Desc:
        "Binário Universal compacto para Apple Silicon e Intel (macOS 12+ Monterey). SwiftUI, AppKit, AVFoundation e Accelerate puros, sem Rosetta ou Electron.",
      f2Pill: "Accelerate FFT",
      f2Title: "Espectrograma vDSP integrado",
      f2Desc:
        "Verifique a integridade de FLAC e AIFF dentro do cliente. Detecte transcodes e upconverts na hora com DR14, True Peak dBTP e busca de cópia limpa em 1 clique.",
      f3Pill: "Sem cliques errados",
      f3Title: "Hover Freeze e atalhos",
      f3Desc:
        "Os resultados recebidos pausam automaticamente ao passar o mouse para as linhas não pularem sob o ponteiro, com atalhos nativos do macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "Exportação AIFF para CDJ",
      f4Desc:
        "Conversão 100% Swift de FLAC, WAV, ALAC e M4A para AIFF pronto para pista: 44.1/48 kHz, PCM 16/24-bit, capas JPEG baseline, tags ID3v2.3 e nomes FAT32.",
      f5Pill: "Proteção de discos",
      f5Title: "External Drive Guard",
      f5Desc:
        "Monitora SSDs/HDDs externos e congela seu ShareIndex ao desconectar, evitando banimentos automáticos por reportar 0 arquivos compartilhados.",
      f6Pill: "100% local",
      f6Title: "Zero telemetria",
      f6Desc:
        "Sem analytics, sem rastreadores e sem servidores de terceiros. O tráfego vai apenas aos peers do Soulseek e ao GitHub Releases para atualizações Sparkle — verificável no Little Snitch ou LuLu.",
      installEyebrow: "Instalação rápida",
      installTitle: "Pronto para rodar em 30 segundos.",
      installLead:
        "Instale via Homebrew ou baixe o arquivo Universal ZIP diretamente no GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Recomendado",
      brewStep1: "Instale o cask pelo tap oficial:",
      brewStep2: "Remova a quarentena do macOS antes de abrir:",
      brewStep3: "Atualize para novas versões quando quiser:",
      zipCardTitle: "ZIP manual",
      zipCardBadge: "Download direto",
      zipStep1Prefix: "Baixe e descompacte ",
      zipStep1Suffix: " no GitHub Releases.",
      zipStep2: "Arraste o Seek.app para a pasta /Applications.",
      zipStep3: "Limpe o atributo de quarentena uma única vez:",
      faqTitle: "FAQ sobre Gatekeeper e assinatura ad-hoc",
      faqQ1: "Por que o macOS exibe um aviso na primeira abertura?",
      faqA1:
        "Durante o Public Beta, as compilações usam assinatura ad-hoc enquanto arrecadamos US$ 99/ano para o Apple Developer ID. Até a notarização da Apple estar ativa, o Gatekeeper alerta sobre apps baixados da internet.",
      faqQ2: "O que faz o comando xattr?",
      faqA2:
        "Rodar <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> remove apenas a marca de quarentena do download em Seek.app. O Homebrew 5.0+ removeu <code>--no-quarantine</code>, então este passo único o substitui.",
      windowsNote: "Também para Windows — beta inicial",
      windowsTitle: "Seek para Windows",
      windowsLead: "Busca, downloads e compartilhamento, salas de chat, biblioteca com player, espectrograma e verificação lossless, AIFF para CDJ, exportação para rekordbox, importação do Nicotine+ e SoulseekQt. Windows 10 e 11, 64 bits, 14 idiomas.",
      windowsBeta: "Beta inicial: as verificações automáticas passam, mas ainda não foi testada manualmente num PC Windows real. A build não é assinada, o SmartScreen pode avisar: Mais informações → Executar assim mesmo.",
      windowsCta: "Baixar para Windows",
      footerNote: "Cliente Soulseek nativo para macOS 12+",
      close: "Fechar",
      prev: "Anterior",
      next: "Próxima",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    pl: {
      pageTitle: "Seek — Natywny klient Soulseek dla macOS",
      pageDescription:
        "Natywny klient Soulseek w Swift 6 i SwiftUI dla macOS z wbudowanym spektrogramem vDSP, Hover Freeze, eksportem AIFF pod CDJ i zerową telemetrią.",
      navFeatures: "Funkcje",
      navInstall: "Instalacja",
      navGithub: "GitHub",
      heroTitle: "Natywny klient Soulseek dla macOS.",
      heroSubtitle:
        "Napisany w Swift 6 i SwiftUI z wbudowanym spektrogramem vDSP i eksportem AIFF dla CDJ. Bez Qt, bez Electrona i bez telemetrii.",
      downloadCta: "Pobierz dla macOS",
      githubCta: "GitHub",
      brewLabel: "Instalacja przez Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "Kopiuj",
      copied: "Skopiowano!",
      quarantineLabel: "Pierwsze uruchomienie (podpis ad-hoc):",
      tabSearch: "Szukanie i Hover Freeze",
      tabSpectrogram: "Spektrogram vDSP",
      tabThemes: "Motywy i Club Booth",
      expand: "Powiększ",
      zoomHint: "Kliknij podgląd, aby powiększyć",
      capSearch:
        "Wyszukiwanie w wielu kartach z Hover Freeze (lista zatrzymuje się pod kursorem), priorytetem lossless i zwijanymi transferami.",
      capSpectrogram:
        "Inspektor spektrogramu Accelerate vDSP jednym kliknięciem z DR14, True Peak dBTP, wykrywaniem fake-lossless i odsłuchem.",
      capThemes:
        "Cztery wbudowane motywy studyjne — Editorial Light, Editorial Dark, przyciemniony Club Booth i Classic 2003 — oraz własne pliki .seektheme.",
      featuresEyebrow: "Stworzony dla macOS",
      featuresTitle: "Szybki, przejrzysty i zaprojektowany pod biblioteki audio.",
      featuresLead:
        "Wszystkie kluczowe funkcje działają natywnie na frameworkach Apple — bez ciężkiego webview i zewnętrznych zależności.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "Natywny Swift 6 / SwiftUI",
      f1Desc:
        "Kompaktowy Universal Binary dla Apple Silicon i Intel (macOS 12+ Monterey). Czysty SwiftUI, AppKit, AVFoundation i Accelerate bez Rosetty i Electrona.",
      f2Pill: "Accelerate FFT",
      f2Title: "Wbudowany spektrogram vDSP",
      f2Desc:
        "Sprawdzaj jakość FLAC i AIFF bezpośrednio w kliencie. Natychmiast wykrywaj stratne transkody dzięki DR14, True Peak dBTP i wyszukiwaniu czystej kopii.",
      f3Pill: "Zero pomyłek",
      f3Title: "Hover Freeze i skróty",
      f3Desc:
        "Napływające wyniki zatrzymują się automatycznie po najechaniu kursorem, więc wiersze nie uciekają podczas klikania — plus pełne skróty macOS.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "Eksport AIFF bezpieczny dla CDJ",
      f4Desc:
        "Konwersja w czystym Swifcie z FLAC, WAV, ALAC i M4A do klubowego AIFF: 44,1/48 kHz, 16/24-bit PCM, okładki baseline JPEG, tagi ID3v2.3 i nazwy FAT32.",
      f5Pill: "Ochrona dysków",
      f5Title: "External Drive Guard",
      f5Desc:
        "Monitoruje zewnętrzne dyski SSD/HDD i zamraża pamięć podręczną ShareIndex po odłączeniu, chroniąc przed automatycznym banem za 0 udostępnionych plików.",
      f6Pill: "Tylko lokalnie",
      f6Title: "Zero telemetrii",
      f6Desc:
        "Bez analityki, bez trackerów i bez zewnętrznych serwerów. Ruch trafia wyłącznie do sieci Soulseek i GitHub Releases dla opcjonalnych aktualizacji Sparkle — sprawdzisz to w Little Snitch lub LuLu.",
      installEyebrow: "Szybka instalacja",
      installTitle: "Gotowy do działania w 30 sekund.",
      installLead:
        "Zainstaluj przez Homebrew albo pobierz gotowe archiwum Universal ZIP z GitHub Releases.",
      brewCardTitle: "Homebrew",
      recommended: "Zalecane",
      brewStep1: "Zainstaluj cask z oficjalnego tapa:",
      brewStep2: "Zdejmij kwarantannę macOS przed pierwszym uruchomieniem:",
      brewStep3: "Aktualizuj do nowych wersji w dowolnym momencie:",
      zipCardTitle: "Ręczny ZIP",
      zipCardBadge: "Bezpośrednie pobranie",
      zipStep1Prefix: "Pobierz i rozpakuj ",
      zipStep1Suffix: " z GitHub Releases.",
      zipStep2: "Przeciągnij Seek.app do folderu /Applications.",
      zipStep3: "Jednorazowo usuń atrybut kwarantanny:",
      faqTitle: "FAQ: Gatekeeper i podpis ad-hoc",
      faqQ1: "Dlaczego macOS wyświetla ostrzeżenie przy pierwszym uruchomieniu?",
      faqA1:
        "Podczas Public Beta wersje są podpisywane ad-hoc, dopóki zbieramy 99 $/rok na Apple Developer ID. Do czasu aktywacji notoryzacji Apple system Gatekeeper ostrzega przed aplikacjami z sieci.",
      faqQ2: "Co robi polecenie xattr?",
      faqA2:
        "Polecenie <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> usuwa wyłącznie znacznik kwarantanny pobierania z Seek.app. Homebrew 5.0+ usunął flagę <code>--no-quarantine</code>, więc ten jednorazowy krok ją zastępuje.",
      windowsNote: "Także dla Windows — wczesna beta",
      windowsTitle: "Seek dla Windows",
      windowsLead: "Wyszukiwanie, pobieranie i udostępnianie, pokoje, biblioteka z odtwarzaczem, spektrogram i kontrola lossless, AIFF dla CDJ, eksport do rekordbox, import z Nicotine+ i SoulseekQt. Windows 10 i 11, 64-bit, 14 języków.",
      windowsBeta: "Wczesna beta: testy automatyczne przechodzą, ale nie sprawdzono jej jeszcze ręcznie na prawdziwym komputerze z Windows. Kompilacja nie jest podpisana, SmartScreen może ostrzec: Więcej informacji → Uruchom mimo to.",
      windowsCta: "Pobierz dla Windows",
      footerNote: "Natywny klient Soulseek dla macOS 12+",
      close: "Zamknij",
      prev: "Wstecz",
      next: "Dalej",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    ja: {
      pageTitle: "Seek — macOS向けネイティブSoulseekクライアント",
      pageDescription:
        "Swift 6とSwiftUIで開発されたmacOS向けネイティブSoulseekクライアント。vDSPスペクトログラム内蔵、Hover Freeze、CDJ対応AIFF書き出し、テレメトリ一切なし。",
      navFeatures: "機能",
      navInstall: "インストール",
      navGithub: "GitHub",
      heroTitle: "macOS向けネイティブSoulseekクライアント。",
      heroSubtitle:
        "Swift 6とSwiftUIで構築。vDSPスペクトログラム解析とCDJ対応AIFF変換を内蔵。Qt・Electron不使用、テレメトリも一切ありません。",
      downloadCta: "macOS版をダウンロード",
      githubCta: "GitHub",
      brewLabel: "Homebrewでインストール",
      brewTag: "Universal · macOS 12+",
      copy: "コピー",
      copied: "コピーしました",
      quarantineLabel: "初回起動時（アドホック署名）:",
      tabSearch: "検索 & Hover Freeze",
      tabSpectrogram: "vDSPスペクトログラム",
      tabThemes: "テーマ & Club Booth",
      expand: "拡大",
      zoomHint: "クリックして拡大表示",
      capSearch:
        "マルチタブ検索、カーソル下のリスト更新を止めるHover Freeze、ロスレス優先順位付け、折りたたみ可能な転送管理。",
      capSpectrogram:
        "Accelerate vDSPによるワンクリック・スペクトログラム表示。DR14、True Peak dBTP、偽ロスレス判定、シーク試聴に対応。",
      capThemes:
        "Editorial Light、Editorial Dark、暗所向けClub Booth、Classic 2003の4テーマに加え、カスタム.seekthemeにも対応。",
      featuresEyebrow: "macOSネイティブ設計",
      featuresTitle: "高速・軽量、オーディオライブラリのために設計。",
      featuresLead:
        "すべての主要機能をApple純正フレームワーク上でネイティブ実行。重いWebViewや外部ランタイムは不要です。",
      f1Pill: "約6.1 MB Universal",
      f1Title: "ネイティブ Swift 6 / SwiftUI",
      f1Desc:
        "Apple Silicon・Intel両対応のコンパクトなUniversal Binary（macOS 12+ Monterey）。SwiftUI、AppKit、AVFoundation、Accelerateのみで動作し、ElectronやRosettaは不要です。",
      f2Pill: "Accelerate FFT",
      f2Title: "vDSPスペクトログラム内蔵",
      f2Desc:
        "FLACやAIFFの品質をクライアント内で即座に検証。DR14・True Peak dBTPの計測やアップコンバートの検出、クリーンコピーの再検索をワンクリックで実行できます。",
      f3Pill: "誤クリック防止",
      f3Title: "Hover Freeze & ショートカット",
      f3Desc:
        "検索結果にカーソルを合わせている間は表示が自動一時停止し、クリック直前の行ズレを防止。macOS標準のキーボード操作にも対応しています。",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ対応AIFF書き出し",
      f4Desc:
        "FLAC・WAV・ALAC・M4AをSwiftのみでクラブ仕様のAIFFへ変換。44.1/48 kHz、16/24-bit PCM、ベースラインJPEGアートワーク、ID3v2.3タグ、FAT32安全なファイル名に対応。",
      f5Pill: "外付けドライブ保護",
      f5Title: "External Drive Guard",
      f5Desc:
        "外付けSSD/HDDの取り外しを検知してShareIndexのキャッシュを凍結。共有ファイル0件と誤認されてピアから自動BANされるのを防ぎます。",
      f6Pill: "完全ローカル動作",
      f6Title: "ゼロ・テレメトリ",
      f6Desc:
        "解析・トラッカー・独自バックエンドは一切なし。通信先はSoulseekネットワークと任意のSparkle更新用GitHub Releasesのみ。Little SnitchやLuLuで確認できます。",
      installEyebrow: "クイックインストール",
      installTitle: "30秒ですぐに使い始められます。",
      installLead:
        "Homebrewでインストールするか、GitHub ReleasesからUniversal ZIPを直接ダウンロードしてください。",
      brewCardTitle: "Homebrew",
      recommended: "おすすめ",
      brewStep1: "公式tapからCaskをインストール:",
      brewStep2: "初回起動前にmacOSの検疫属性を解除:",
      brewStep3: "最新版へのアップデート:",
      zipCardTitle: "手動ZIPインストール",
      zipCardBadge: "直接ダウンロード",
      zipStep1Prefix: "GitHub Releasesから ",
      zipStep1Suffix: " をダウンロードして解凍します。",
      zipStep2: "Seek.app を /Applications フォルダにドラッグします。",
      zipStep3: "初回のみ検疫属性を解除します:",
      faqTitle: "Gatekeeper・アドホック署名に関するFAQ",
      faqQ1: "初回起動時にmacOSの警告が表示されるのはなぜですか？",
      faqA1:
        "パブリックベータ期間中はApple Developer ID（年額99ドル）の取得資金を集めているためアドホック署名となっています。Apple公証が有効になるまでGatekeeperの警告が表示されます。",
      faqQ2: "xattrコマンドは何を行いますか？",
      faqA2:
        "<code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> はSeek.appに付与されたダウンロード検疫フラグのみを削除します。Homebrew 5.0以降で <code>--no-quarantine</code> が廃止されたため、初回のみこのコマンドが必要です。",
      windowsNote: "Windows版もあります（初期ベータ）",
      windowsTitle: "Windows版Seek",
      windowsLead: "検索、ダウンロードと共有、チャットルーム、プレーヤー付きライブラリ、スペクトログラムとロスレス確認、CDJ向けAIFF、rekordbox書き出し、Nicotine+とSoulseekQtからの取り込み。64ビット版Windows 10／11、14言語。",
      windowsBeta: "初期ベータ版です。自動テストは通過していますが、実際のWindows PCでの手動確認はまだです。署名がないためSmartScreenが警告する場合があります：「詳細情報」→「実行」。",
      windowsCta: "Windows版をダウンロード",
      footerNote: "macOS 12+向けネイティブSoulseekクライアント",
      close: "閉じる",
      prev: "前へ",
      next: "次へ",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    zh: {
      pageTitle: "Seek — 原生 macOS Soulseek 客户端",
      pageDescription:
        "基于 Swift 6 与 SwiftUI 构建的原生 macOS Soulseek 客户端，内置 vDSP 频谱图分析、Hover Freeze 悬停冻结、CDJ 安全 AIFF 导出，零遥测。",
      navFeatures: "功能特性",
      navInstall: "安装",
      navGithub: "GitHub",
      heroTitle: "原生 macOS Soulseek 客户端。",
      heroSubtitle:
        "采用 Swift 6 与 SwiftUI 原生开发，内置 vDSP 频谱图检测与 CDJ 安全 AIFF 转换。无 Qt、无 Electron、零遥测。",
      downloadCta: "下载 macOS 版",
      githubCta: "GitHub",
      brewLabel: "通过 Homebrew 安装",
      brewTag: "Universal · macOS 12+",
      copy: "复制",
      copied: "已复制！",
      quarantineLabel: "首次启动（临时签名）：",
      tabSearch: "搜索与 Hover Freeze",
      tabSpectrogram: "vDSP 频谱图",
      tabThemes: "主题与 Club Booth",
      expand: "放大",
      zoomHint: "点击预览图查看大图",
      capSearch:
        "多标签页搜索、Hover Freeze（鼠标悬停时列表自动暂停刷新）、无损优先排序与可折叠传输列表。",
      capSpectrogram:
        "一键调用 Accelerate vDSP 频谱图检测器，支持 DR14、True Peak dBTP、假无损识别与播放条拖动试听。",
      capThemes:
        "内置四套工作室主题——Editorial Light、Editorial Dark、低光 Club Booth 与 Classic 2003，并支持自定义 .seektheme 文件。",
      featuresEyebrow: "专为 macOS 打造",
      featuresTitle: "轻快专注，为音频资料库而生。",
      featuresLead:
        "所有核心功能均原生运行于 Apple 系统框架，无臃肿 WebView，无外部运行时依赖。",
      f1Pill: "约 6.1 MB 通用版",
      f1Title: "原生 Swift 6 / SwiftUI",
      f1Desc:
        "紧凑的 Universal Binary，同时原生支持 Apple Silicon 与 Intel（macOS 12+ Monterey）。纯 SwiftUI、AppKit、AVFoundation 与 Accelerate，无需 Rosetta 或 Electron。",
      f2Pill: "Accelerate FFT",
      f2Title: "内置 vDSP 频谱图",
      f2Desc:
        "在客户端内直接校验 FLAC 与 AIFF 音质完整性。即时识破有损转码与假无损，查看 DR14 / True Peak dBTP 并一键查找干净版本。",
      f3Pill: "告别误点",
      f3Title: "Hover Freeze 与快捷键",
      f3Desc:
        "鼠标悬停在搜索列表上时自动冻结刷新，避免点击瞬间条目跳动，并完整支持 macOS 原生键盘快捷键。",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ 安全 AIFF 导出",
      f4Desc:
        "纯 Swift 将 FLAC、WAV、ALAC 与 M4A 转为可直接上机的 AIFF：44.1/48 kHz、16/24-bit PCM、基线 JPEG 封面、ID3v2.3 标签与 FAT32 安全文件名。",
      f5Pill: "外置硬盘保护",
      f5Title: "External Drive Guard",
      f5Desc:
        "监听外置 SSD/HDD 挂载与弹出事件，断开时自动冻结 ShareIndex 缓存，避免因临时显示 0 共享文件而被节点自动封禁。",
      f6Pill: "纯本地运行",
      f6Title: "零遥测",
      f6Desc:
        "无统计分析、无追踪器、无第三方服务器。网络请求仅连接 Soulseek 节点与用于可选 Sparkle 更新的 GitHub Releases，可用 Little Snitch 或 LuLu 验证。",
      installEyebrow: "快速安装",
      installTitle: "30 秒完成安装并启动。",
      installLead:
        "通过 Homebrew 一键安装，或直接从 GitHub Releases 下载 Universal ZIP。",
      brewCardTitle: "Homebrew",
      recommended: "推荐",
      brewStep1: "从官方 tap 安装应用：",
      brewStep2: "首次打开前移除 macOS 隔离属性：",
      brewStep3: "随时更新到最新版本：",
      zipCardTitle: "手动下载 ZIP",
      zipCardBadge: "直接下载",
      zipStep1Prefix: "从 GitHub Releases 下载并解压 ",
      zipStep1Suffix: "。",
      zipStep2: "将 Seek.app 拖入 /Applications 文件夹。",
      zipStep3: "首次运行前执行一次去隔离命令：",
      faqTitle: "Gatekeeper 与临时签名常见问题",
      faqQ1: "为什么首次打开时 macOS 会弹出警告？",
      faqA1:
        "公测阶段版本采用临时（ad-hoc）签名，目前正在筹集每年 99 美元的 Apple Developer ID 费用。在启用 Apple 公证前，macOS Gatekeeper 会对网络下载的应用发出提示。",
      faqQ2: "xattr 命令的作用是什么？",
      faqA2:
        "执行 <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> 仅会移除 Seek.app 的浏览器下载隔离标记。由于 Homebrew 5.0+ 移除了 <code>--no-quarantine</code> 参数，需手动执行一次该步骤。",
      windowsNote: "现已推出 Windows 版（早期测试版）",
      windowsTitle: "Seek Windows 版",
      windowsLead: "搜索、下载与分享、聊天室、带播放器的音乐库、频谱图与无损检测、适用于 CDJ 的 AIFF、rekordbox 导出、从 Nicotine+ 和 SoulseekQt 导入。支持 64 位 Windows 10/11，14 种语言。",
      windowsBeta: "早期测试版：自动检查已通过，但尚未在真实的 Windows 电脑上手动测试。程序未签名，SmartScreen 可能会提示：更多信息 → 仍要运行。",
      windowsCta: "下载 Windows 版",
      footerNote: "面向 macOS 12+ 的原生 Soulseek 客户端",
      close: "关闭",
      prev: "上一张",
      next: "下一张",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    ko: {
      pageTitle: "Seek — macOS용 네이티브 Soulseek 클라이언트",
      pageDescription:
        "Swift 6와 SwiftUI로 제작된 macOS 네이티브 Soulseek 클라이언트. 내장 vDSP 스펙트로그램, Hover Freeze, CDJ 안전 AIFF 변환, 텔레메트리 제로.",
      navFeatures: "기능",
      navInstall: "설치",
      navGithub: "GitHub",
      heroTitle: "macOS용 네이티브 Soulseek 클라이언트.",
      heroSubtitle:
        "Swift 6와 SwiftUI로 제작되었으며 vDSP 스펙트로그램 분석기와 CDJ 안전 AIFF 내보내기를 내장했습니다. Qt·Electron 없음, 텔레메트리 제로.",
      downloadCta: "macOS용 다운로드",
      githubCta: "GitHub",
      brewLabel: "Homebrew로 설치",
      brewTag: "Universal · macOS 12+",
      copy: "복사",
      copied: "복사됨!",
      quarantineLabel: "첫 실행 시 (ad-hoc 서명):",
      tabSearch: "검색 및 Hover Freeze",
      tabSpectrogram: "vDSP 스펙트로그램",
      tabThemes: "테마 및 Club Booth",
      expand: "확대",
      zoomHint: "클릭하여 크게 보기",
      capSearch:
        "멀티 탭 검색, 커서 아래 목록을 멈추는 Hover Freeze, 무손실 우선 정렬 및 접이식 전송 관리.",
      capSpectrogram:
        "원클릭 Accelerate vDSP 스펙트로그램 분석기 — DR14, True Peak dBTP, 가짜 무손실 판별 및 구간 미리듣기 지원.",
      capThemes:
        "Editorial Light, Editorial Dark, 저조도 Club Booth, Classic 2003 기본 테마 4종과 사용자 지정 .seektheme 지원.",
      featuresEyebrow: "macOS 네이티브 설계",
      featuresTitle: "빠르고 간결하며, 오디오 라이브러리에 최적화되었습니다.",
      featuresLead:
        "모든 핵심 기능이 Apple 기본 프레임워크에서 네이티브로 동작합니다 — 무거운 웹뷰나 외부 런타임 의존성이 없습니다.",
      f1Pill: "~6.1 MB Universal",
      f1Title: "네이티브 Swift 6 / SwiftUI",
      f1Desc:
        "Apple Silicon과 Intel을 모두 지원하는 초경량 Universal Binary (macOS 12+ Monterey). 순수 SwiftUI, AppKit, AVFoundation, Accelerate 기반으로 Rosetta나 Electron이 필요 없습니다.",
      f2Pill: "Accelerate FFT",
      f2Title: "내장 vDSP 스펙트로그램",
      f2Desc:
        "클라이언트 안에서 FLAC·AIFF 음질을 즉시 검증하세요. DR14, True Peak dBTP 측정과 업컨버트 감지는 물론 원클릭으로 깨끗한 원본을 다시 검색할 수 있습니다.",
      f3Pill: "오클릭 방지",
      f3Title: "Hover Freeze 및 단축키",
      f3Desc:
        "검색 결과 위에 커서를 올리면 목록 업데이트가 자동으로 멈춰 클릭 직전에 행이 밀리지 않으며, 네이티브 macOS 키보드 단축키를 지원합니다.",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "CDJ 안전 AIFF 내보내기",
      f4Desc:
        "FLAC, WAV, ALAC, M4A를 순수 Swift로 클럽용 AIFF로 변환: 44.1/48 kHz, 16/24-bit PCM, 베이스라인 JPEG 커버 아트, ID3v2.3 태그, FAT32 안전 파일명 지원.",
      f5Pill: "외장 드라이브 보호",
      f5Title: "External Drive Guard",
      f5Desc:
        "외장 SSD/HDD 연결 해제를 감지해 캐시된 ShareIndex를 동결하므로, 일시적으로 공유 파일 0개로 표시되어 자동 차단되는 일을 막아줍니다.",
      f6Pill: "완전 로컬 실행",
      f6Title: "제로 텔레메트리",
      f6Desc:
        "분석 도구, 트래커, 외부 서버가 전혀 없습니다. 모든 트래픽은 Soulseek 피어와 선택적 Sparkle 업데이트용 GitHub Releases로만 연결되며 Little Snitch나 LuLu로 확인할 수 있습니다.",
      installEyebrow: "빠른 설치",
      installTitle: "30초 만에 바로 시작하세요.",
      installLead:
        "Homebrew로 설치하거나 GitHub Releases에서 Universal ZIP을 직접 다운로드할 수 있습니다.",
      brewCardTitle: "Homebrew",
      recommended: "추천",
      brewStep1: "공식 tap에서 cask 설치:",
      brewStep2: "첫 실행 전 macOS 격리 속성 해제:",
      brewStep3: "언제든 최신 버전으로 업데이트:",
      zipCardTitle: "수동 ZIP 설치",
      zipCardBadge: "직접 다운로드",
      zipStep1Prefix: "GitHub Releases에서 ",
      zipStep1Suffix: " 파일을 다운로드해 압축을 풉니다.",
      zipStep2: "Seek.app을 /Applications 폴더로 드래그하세요.",
      zipStep3: "격리 속성을 한 번만 해제하세요:",
      faqTitle: "Gatekeeper 및 ad-hoc 서명 FAQ",
      faqQ1: "처음 실행할 때 macOS 경고가 표시되는 이유는 무엇인가요?",
      faqA1:
        "퍼블릭 베타 기간 동안 Apple Developer ID(연 $99) 마련 전까지 ad-hoc 서명으로 배포됩니다. Apple 공증이 적용되기 전까지 인터넷에서 받은 앱에 Gatekeeper 경고가 표시됩니다.",
      faqQ2: "xattr 명령어는 어떤 역할을 하나요?",
      faqA2:
        "<code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> 명령은 Seek.app의 다운로드 격리 플래그만 제거합니다. Homebrew 5.0+에서 <code>--no-quarantine</code> 옵션이 사라져 최초 1회 실행이 필요합니다.",
      windowsNote: "Windows용도 있습니다 (초기 베타)",
      windowsTitle: "Windows용 Seek",
      windowsLead: "검색, 다운로드와 공유, 채팅방, 플레이어가 있는 라이브러리, 스펙트로그램과 무손실 검사, CDJ용 AIFF, rekordbox 내보내기, Nicotine+와 SoulseekQt에서 가져오기. 64비트 Windows 10/11, 14개 언어.",
      windowsBeta: "초기 베타입니다. 자동 검사는 통과했지만 실제 Windows PC에서 직접 써 보지는 않았습니다. 서명이 없어 SmartScreen이 경고할 수 있습니다: 추가 정보 → 실행.",
      windowsCta: "Windows용 다운로드",
      footerNote: "macOS 12+용 네이티브 Soulseek 클라이언트",
      close: "닫기",
      prev: "이전",
      next: "다음",
      versionTemplate: "{ver} · {size} Universal · macOS 12+",
    },
    th: {
      pageTitle: "Seek — ไคลเอนต์ Soulseek แบบเนทีฟสำหรับ macOS",
      pageDescription:
        "ไคลเอนต์ Soulseek แบบเนทีฟด้วย Swift 6 และ SwiftUI สำหรับ macOS พร้อมสเปกโตรแกรม vDSP ในตัว, Hover Freeze, ส่งออก AIFF สำหรับ CDJ และไม่มีการเก็บข้อมูล",
      navFeatures: "ฟีเจอร์",
      navInstall: "การติดตั้ง",
      navGithub: "GitHub",
      heroTitle: "ไคลเอนต์ Soulseek แบบเนทีฟสำหรับ macOS",
      heroSubtitle:
        "สร้างด้วย Swift 6 และ SwiftUI พร้อมตัววิเคราะห์สเปกโตรแกรม vDSP ในตัวและการแปลง AIFF สำหรับ CDJ ไม่มี Qt ไม่มี Electron และไม่มี Telemetry",
      downloadCta: "ดาวน์โหลดสำหรับ macOS",
      githubCta: "GitHub",
      brewLabel: "ติดตั้งผ่าน Homebrew",
      brewTag: "Universal · macOS 12+",
      copy: "คัดลอก",
      copied: "คัดลอกแล้ว!",
      quarantineLabel: "เปิดครั้งแรก (เซ็นแบบ ad-hoc):",
      tabSearch: "ค้นหาและ Hover Freeze",
      tabSpectrogram: "สเปกโตรแกรม vDSP",
      tabThemes: "ธีมและ Club Booth",
      expand: "ขยายใหญ่",
      zoomHint: "คลิกที่ภาพเพื่อขยาย",
      capSearch:
        "ค้นหาหลายแท็บพร้อม Hover Freeze (หยุดรายการเมื่อเมาส์ชี้) จัดลำดับ Lossless ก่อน และพับเก็บรายการดาวน์โหลดได้",
      capSpectrogram:
        "ตรวจสเปกโตรแกรมด้วย Accelerate vDSP ในคลิกเดียว แสดงค่า DR14, True Peak dBTP จับไฟล์แปลงปลอม พร้อมเลื่อนฟังตัวอย่างได้ทันที",
      capThemes:
        "4 ธีมสตูดิโอในตัว — Editorial Light, Editorial Dark, Club Booth สำหรับที่มืด และ Classic 2003 — พร้อมรองรับไฟล์ .seektheme",
      featuresEyebrow: "สร้างมาเพื่อ macOS",
      featuresTitle: "รวดเร็ว เบาเครื่อง และออกแบบเพื่อคลังเพลงคุณภาพสูง",
      featuresLead:
        "ทุกฟีเจอร์หลักทำงานแบบเนทีฟบนเฟรมเวิร์กของ Apple ไม่มี Webview ที่หนักเครื่องและไม่ต้องลงรันไทม์เสริม",
      f1Pill: "~6.1 MB Universal",
      f1Title: "เนทีฟ Swift 6 / SwiftUI",
      f1Desc:
        "ไฟล์ Universal Binary ขนาดกะทัดรัด รองรับทั้ง Apple Silicon และ Intel (macOS 12+ Monterey) ใช้ SwiftUI, AppKit, AVFoundation และ Accelerate ล้วน ไม่พึ่ง Rosetta หรือ Electron",
      f2Pill: "Accelerate FFT",
      f2Title: "สเปกโตรแกรม vDSP ในตัว",
      f2Desc:
        "ตรวจสอบคุณภาพไฟล์ FLAC และ AIFF ได้ทันทีในแอป จับไฟล์ทรานส์โค้ดหรืออัปคอนเวิร์ตพร้อมค่า DR14, True Peak dBTP และค้นหาไฟล์สะอาดได้ในคลิกเดียว",
      f3Pill: "ไม่พลาดคลิก",
      f3Title: "Hover Freeze และคีย์ลัด",
      f3Desc:
        "รายการค้นหาจะหยุดนิ่งอัตโนมัติเมื่อเลื่อนเมาส์วางบนรายการ เพื่อไม่ให้แถวขยับหนีตอนคลิก พร้อมคีย์ลัดมาตรฐานของ macOS",
      f4Pill: "Pioneer CDJ / rekordbox",
      f4Title: "ส่งออก AIFF ปลอดภัยสำหรับ CDJ",
      f4Desc:
        "แปลง FLAC, WAV, ALAC และ M4A เป็น AIFF พร้อมเปิดในคลับด้วย Swift ล้วน: 44.1/48 kHz, 16/24-bit PCM, ปก JPEG แบบ baseline, แท็ก ID3v2.3 และชื่อไฟล์ปลอดภัยสำหรับ FAT32",
      f5Pill: "ป้องกันไดรฟ์ภายนอก",
      f5Title: "External Drive Guard",
      f5Desc:
        "ตรวจจับการถอด SSD/HDD ภายนอกและแช่แข็งแคช ShareIndex ทันที เพื่อไม่ให้เพียร์แบนอัตโนมัติจากการเห็นว่าคุณแชร์ 0 ไฟล์ชั่วคราว",
      f6Pill: "ทำงานเฉพาะในเครื่อง",
      f6Title: "ไม่มี Telemetry",
      f6Desc:
        "ไม่มีระบบวิเคราะห์ ไม่มีตัวติดตาม และไม่มีเซิร์ฟเวอร์ภายนอก การเชื่อมต่อส่งตรงไปยังเครือข่าย Soulseek และ GitHub Releases สำหรับอัปเดต Sparkle เท่านั้น ตรวจสอบได้ด้วย Little Snitch หรือ LuLu",
      installEyebrow: "ติดตั้งรวดเร็ว",
      installTitle: "พร้อมใช้งานใน 30 วินาที",
      installLead:
        "ติดตั้งผ่าน Homebrew หรือดาวน์โหลดไฟล์ Universal ZIP โดยตรงจาก GitHub Releases",
      brewCardTitle: "Homebrew",
      recommended: "แนะนำ",
      brewStep1: "ติดตั้ง cask จาก tap ทางการ:",
      brewStep2: "ปลดสถานะ quarantine ของ macOS ก่อนเปิดครั้งแรก:",
      brewStep3: "อัปเดตเป็นเวอร์ชันใหม่ได้ทุกเมื่อ:",
      zipCardTitle: "ติดตั้งจาก ZIP",
      zipCardBadge: "ดาวน์โหลดตรง",
      zipStep1Prefix: "ดาวน์โหลดและแตกไฟล์ ",
      zipStep1Suffix: " จาก GitHub Releases",
      zipStep2: "ลาก Seek.app ไปวางในโฟลเดอร์ /Applications",
      zipStep3: "ลบแฟล็ก quarantine เพียงครั้งเดียว:",
      faqTitle: "คำถามพบบ่อยเกี่ยวกับ Gatekeeper และการเซ็น ad-hoc",
      faqQ1: "ทำไม macOS จึงแสดงคำเตือนเมื่อเปิดใช้งานครั้งแรก?",
      faqA1:
        "ช่วง Public Beta แอปใช้การเซ็นแบบ ad-hoc ระหว่างระดมทุนสำหรับ Apple Developer ID ($99/ปี) จนกว่าจะเปิดใช้ Apple Notarization ระบบ Gatekeeper จะแจ้งเตือนแอปที่ดาวน์โหลดจากอินเทอร์เน็ต",
      faqQ2: "คำสั่ง xattr ทำหน้าที่อะไร?",
      faqA2:
        "คำสั่ง <code>xattr -dr com.apple.quarantine /Applications/Seek.app</code> จะลบเฉพาะแฟล็ก quarantine จากการดาวน์โหลดออกจาก Seek.app เนื่องจาก Homebrew 5.0+ ตัดแฟล็ก <code>--no-quarantine</code> ออกแล้ว จึงใช้ขั้นตอนนี้แทนเพียงครั้งเดียว",
      windowsNote: "มีเวอร์ชัน Windows ด้วย (เบตาระยะแรก)",
      windowsTitle: "Seek สำหรับ Windows",
      windowsLead: "ค้นหา ดาวน์โหลดและแชร์ ห้องแชต คลังเพลงพร้อมเครื่องเล่น สเปกโตรแกรมและตรวจสอบ lossless แปลงเป็น AIFF สำหรับ CDJ ส่งออกไป rekordbox นำเข้าจาก Nicotine+ และ SoulseekQt รองรับ Windows 10 และ 11 แบบ 64 บิต 14 ภาษา",
      windowsBeta: "เบตาระยะแรก: ผ่านการตรวจสอบอัตโนมัติแล้ว แต่ยังไม่ได้ทดลองใช้จริงบนเครื่อง Windows โปรแกรมไม่ได้ลงลายเซ็น SmartScreen อาจเตือน: ข้อมูลเพิ่มเติม → เรียกใช้ต่อไป",
      windowsCta: "ดาวน์โหลดสำหรับ Windows",
      footerNote: "ไคลเอนต์ Soulseek แบบเนทีฟสำหรับ macOS 12+",
      close: "ปิด",
      prev: "ก่อนหน้า",
      next: "ถัดไป",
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

  function isSupportedLang(code) {
    return typeof code === "string" && Object.prototype.hasOwnProperty.call(I18N, code);
  }

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang")?.toLowerCase();
    if (isSupportedLang(queryLang)) return queryLang;

    // Dedicated /<code>/ paths always honor their route language first.
    const pathMatch = window.location.pathname.match(/\/([a-z]{2})(?:\/index\.html|\/)?$/i);
    if (pathMatch && isSupportedLang(pathMatch[1].toLowerCase())) {
      return pathMatch[1].toLowerCase();
    }
    if (isSupportedLang(pageDefaultLang) && pageDefaultLang !== "en") {
      return pageDefaultLang;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (isSupportedLang(saved)) return saved;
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

  function closeLangMenu() {
    const toggle = document.getElementById("lang-toggle");
    const menu = document.getElementById("lang-menu");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (menu) menu.classList.remove("open");
  }

  function toggleLangMenu() {
    const toggle = document.getElementById("lang-toggle");
    const menu = document.getElementById("lang-menu");
    if (!toggle || !menu) return;
    const willOpen = !menu.classList.contains("open");
    toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    menu.classList.toggle("open", willOpen);
  }

  function applyLanguage(lang, persist = true) {
    const normalized = isSupportedLang(lang) ? lang : "en";
    state.lang = normalized;
    const dict = I18N[normalized];
    const meta = LANG_MAP[normalized] || LANG_MAP.en;

    root.lang = meta.htmlLang;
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

    const currentLabel = document.getElementById("lang-current");
    if (currentLabel) currentLabel.textContent = meta.short;

    document.querySelectorAll(".lang-option").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === normalized;
      btn.setAttribute("aria-checked", isMatch ? "true" : "false");
      btn.classList.toggle("active", isMatch);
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
    const langToggle = document.getElementById("lang-toggle");
    const langPicker = document.getElementById("lang-picker");

    if (langToggle) {
      langToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLangMenu();
      });
    }

    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetLang = btn.getAttribute("data-lang");
        if (targetLang) applyLanguage(targetLang, true);
        closeLangMenu();
      });
    });

    document.addEventListener("click", (e) => {
      if (langPicker && !langPicker.contains(e.target)) {
        closeLangMenu();
      }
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
      if (e.key === "Escape") {
        closeLangMenu();
      }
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
