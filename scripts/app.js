'use strict';

(() => {
  const INSTALLER_FILENAME = 'SpectraSetup.exe';
  const LFS_MEDIA_URL = 'https://media.githubusercontent.com/media/MineShprot1/SpectraWeb/main/downloads/SpectraSetup.exe';
  const LOCAL_INSTALLER_URL = 'downloads/SpectraSetup.exe';

  const THEMES = [
    {
      id: 'dark',
      name: { ru: 'Спектра (Тёмная)', en: 'Spectra (Dark)' },
      desc: { ru: 'Квадратная геометрия, пиксельный шрифт SpectraPixel и стеклянные панели.', en: 'Square geometry, SpectraPixel font and crisp glass surfaces.' },
      bg: '#090e18', panel: '#172333', accent: '#9fc8f3'
    },
    {
      id: 'light',
      name: { ru: 'Спектра (Светлая)', en: 'Spectra (Light)' },
      desc: { ru: 'Светлая контрастная палитра с фирменной квадратной геометрией.', en: 'Crisp light palette preserving Spectra square geometry.' },
      bg: '#edf3fa', panel: '#ffffff', accent: '#286ac8'
    },
    {
      id: 'liquid',
      name: { ru: 'Liquid Glass', en: 'Liquid Glass' },
      desc: { ru: 'Матовое полупрозрачное стекло, мягкие скругления и спокойные блики.', en: 'Frosted translucent glass, soft radii and calm highlights.' },
      bg: '#121923', panel: '#202a38', accent: '#70b3ff'
    },
    {
      id: 'minecraft',
      name: { ru: 'Minecraft', en: 'Minecraft' },
      desc: { ru: 'Классическая тёмная тема с зелёными объёмными кнопками Mojang.', en: 'Classic dark palette with beveled Mojang green action buttons.' },
      bg: '#171717', panel: '#292929', accent: '#52a535'
    },
    {
      id: 'steam',
      name: { ru: 'Steam', en: 'Steam' },
      desc: { ru: 'Классический десктопный клиент: холодный графит, синий акцент и зелёный Play.', en: 'Desktop client palette: slate surfaces, blue nav and green Play.' },
      bg: '#171d25', panel: '#242930', accent: '#1a9fff'
    },
    {
      id: 'aero',
      name: { ru: 'Frutiger Aero', en: 'Frutiger Aero' },
      desc: { ru: 'Светлый пейзаж, глянцевое аква-стекло и сочные зелёные кнопки.', en: 'Luminous landscape, glossy aqua glass and vibrant green controls.' },
      bg: '#c9e8f5', panel: '#f4fcff', accent: '#1898c6'
    },
    {
      id: 'modern',
      name: { ru: 'Modern', en: 'Modern' },
      desc: { ru: 'Единый глубокий градиент с лавандовым акцентом и полупрозрачными слоями.', en: 'Unified cosmic gradient with lavender accent and glass panels.' },
      bg: '#183950', panel: '#252646', accent: '#bba9ff'
    }
  ];

  const CHANGELOG = [
    {
      version: '0.28.2',
      badge: 'Latest Installer',
      items: [
        '<strong>Актуальный автономный установщик SpectraSetup.exe:</strong> включает полный лаунчер и .NET 8 Runtime для Windows x64.',
        '<strong>Чистая сборка без личных данных:</strong> локальные ключи, сессии и пользовательские файлы исключены из дистрибутива.'
      ]
    },
    {
      version: '0.28.1',
      badge: 'Channels & Updates',
      items: [
        '<strong>Разделение каналов обновлений:</strong> стабильный и тестовый каналы проверяют явный <code>launcher-channel.json</code> и сверяют версию собранного EXE.',
        '<strong>Регистрация установки через Windows DPAPI:</strong> безопасный переход между стабильной и тестовой ветками без хранения токенов в клиенте.'
      ]
    },
    {
      version: '0.27.0',
      badge: 'Notifications & Tray',
      items: [
        '<strong>Стек нативных уведомлений:</strong> до 3 карточек одновременно с очередью, звуковым оповещением и быстрым сворачиванием.',
        '<strong>Улучшенный системный трей:</strong> фоновая работа социальных уведомлений и быстрый возврат в окно лаунчера.'
      ]
    },
    {
      version: '0.26.0',
      badge: 'Theme Studio',
      items: [
        '<strong>Theme Studio и Live Editor:</strong> настройка градиентов до 16 цветовых точек, пресеты, пользовательские шрифты, PNG-иконки и CSS.',
        '<strong>Обновлённые темы Liquid Glass и Frutiger Aero:</strong> улучшенная читаемость, контраст и плавность анимаций.'
      ]
    },
    {
      version: '0.23.0',
      badge: 'Performance & Storage',
      items: [
        '<strong>Общий кэш библиотек:</strong> Minecraft assets, Java и JAR-библиотеки переиспользуются между сборками без дублирования.',
        '<strong>Безопасная распаковка Bedrock и устойчивый парсер модов:</strong> чтение иконок Forge, NeoForge, Quilt и защита от битых ZIP/JAR.'
      ]
    },
    {
      version: '0.19.0',
      badge: 'Friends & Party',
      items: [
        '<strong>Друзья и Party-туннели:</strong> совместная игра с друзьями, чаты с E2E-шифрованием libsodium и передача сборок в один клик.'
      ]
    },
    {
      version: '0.14.0',
      badge: 'Bedrock & Navigation',
      items: [
        '<strong>Каталог Minecraft Bedrock Edition:</strong> просмотр и установка версий Bedrock рядом с Java Edition.',
        '<strong>Перемещаемая навигация и состав модпаков:</strong> панель навигации сверху/снизу/слева/справа и предпросмотр состава модпаков Modrinth.'
      ]
    }
  ];

  const I18N_EN = {
    boot_sub: 'Initializing Spectra interface v0.28.2…',
    theme_pop_title: 'INTERFACE THEME',
    nav_home: 'HOME',
    nav_features: 'FEATURES',
    nav_themes: 'THEMES',
    nav_changelog: 'CHANGELOG',
    nav_download: 'DOWNLOAD',
    nav_cta: 'DOWNLOAD EXE',
    hero_eyebrow: 'MINECRAFT LAUNCHER · WINDOWS X64',
    hero_title: 'Your entire Minecraft collection in one window',
    hero_desc: 'Spectra brings together Java & Bedrock Edition, isolated modpack instances, Modrinth & CurseForge catalogs, 3D skin studio, E2E friends & Party tunnels, and 7 live themes.',
    hero_download: 'Download SpectraSetup.exe',
    hero_try_themes: 'Try Live Themes',
    hero_features: 'Explore Features',
    installer_card_title: 'Spectra Installer',
    spec_version: 'Version',
    spec_size: 'Size',
    spec_runtime: 'Runtime',
    spec_editions: 'Editions',
    spec_details: 'SHA-256 & Install Guide',
    stat_1: 'Both Minecraft editions inside one unified library',
    stat_2: 'Fabric, Quilt, Forge & NeoForge auto-installation',
    stat_3: 'Spectra, Liquid Glass, Steam, Aero, Minecraft + CSS',
    stat_4: 'Full localization and custom pixel typeface',
    preview_eyebrow: 'INTERACTIVE PREVIEW',
    preview_title: 'Try the launcher interface right here',
    preview_hint: 'Switch tabs and click "Play"',
    mock_tab_instances: 'INSTANCES',
    mock_tab_versions: 'VERSIONS',
    mock_tab_discover: 'DISCOVER',
    mock_tab_profile: 'PROFILE',
    mock_play: 'Play',
    feat_eyebrow: 'ARCHITECTURE & CAPABILITIES',
    feat_title: 'Everything you need to play comfortably',
    f_all: 'All',
    f_play: 'Games & Instances',
    f_catalog: 'Catalogs',
    f_social: 'Social',
    f_ui: 'Customization',
    themes_eyebrow: 'LIVE PREVIEW',
    themes_title: 'Spectra Interface Themes',
    themes_hint: 'Click any theme card to transform the entire site',
    log_eyebrow: 'RELEASE HISTORY',
    log_title: 'Changelog',
    dl_eyebrow: 'WINDOWS INSTALLER',
    dl_title: 'Download Spectra Launcher',
    dl_sub: 'Self-contained Windows x64 installer. Bundles the launcher and its own .NET 8 Runtime — no separate .NET installation required.',
    dl_btn: 'Download SpectraSetup.exe (226.4 MB)',
    dl_source: 'Source code on GitHub',
    copy_hash: 'Copy',
    install_steps_title: 'Installation Steps',
    step_1_t: 'Run SpectraSetup.exe',
    step_1_d: 'The installer requests administrator privileges and suggests Program Files as the parent directory.',
    step_2_t: 'Choose folder & shortcuts',
    step_2_d: 'Creates a Spectra folder inside the chosen path; instances and accounts stay safely in %LOCALAPPDATA%\\Spectra.',
    step_3_t: 'Sign in with Microsoft',
    step_3_d: 'Authentication happens in your system browser and tokens are protected with Windows DPAPI.',
    req_title: 'REQUIREMENTS & DETAILS',
    req_os: 'OS',
    req_file: 'File',
    req_ver: 'Build Version',
    req_size: 'File Size',
    req_included: 'Bundled in installer',
    req_webview: 'Built into Windows 11',
    req_data: 'Data Folder',
    req_note: 'If Microsoft Edge WebView2 Runtime is missing on Windows 10, install it from Microsoft.',
    req_webview_link: 'Get WebView2 Runtime',
    quick_title: 'QUICK DOWNLOAD',
    quick_btn: 'Install'
  };

  const state = {
    route: 'home',
    theme: localStorage.getItem('spectraWebTheme') || 'dark',
    lang: localStorage.getItem('spectraWebLang') || 'ru'
  };

  const ruOriginals = new Map();
  let toastTimer = null;
  let progressTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function resolveDownloadUrl() {
    const host = window.location.hostname;
    if (host.endsWith('github.io') || host.endsWith('github.com')) {
      return LFS_MEDIA_URL;
    }
    return LOCAL_INSTALLER_URL;
  }

  function showToast(message, loading = false, duration = 3200) {
    const toast = $('#toast');
    const msg = $('#toastMessage');
    const spinner = $('#toastSpinner');
    msg.textContent = message;
    spinner.hidden = !loading;
    toast.hidden = false;
    clearTimeout(toastTimer);
    if (duration > 0) {
      toastTimer = setTimeout(() => { toast.hidden = true; }, duration);
    }
  }

  function setStatus(text, progress = null) {
    $('#statusText').textContent = text;
    if (progress !== null) {
      $('#progressBar').style.width = `${progress}%`;
      $('#progressText').textContent = progress > 0 && progress < 100 ? `${progress}%` : '';
    }
  }

  function animateProgress(label, doneText) {
    clearInterval(progressTimer);
    let pct = 8;
    setStatus(label, pct);
    progressTimer = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 18 + 12));
      setStatus(label, pct);
      if (pct >= 100) {
        clearInterval(progressTimer);
        setTimeout(() => {
          setStatus(doneText, 0);
        }, 650);
      }
    }, 180);
  }

  function applyTheme(themeId, silent = false) {
    const valid = THEMES.find(t => t.id === themeId) || THEMES[0];
    state.theme = valid.id;
    document.body.dataset.theme = valid.id;
    localStorage.setItem('spectraWebTheme', valid.id);

    $('#activeThemeLabel').textContent = valid.name[state.lang] || valid.name.ru;

    $$('.theme-card').forEach(card => {
      card.classList.toggle('active', card.dataset.themeId === valid.id);
    });
    $$('.theme-pop-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.themeId === valid.id);
    });

    if (!silent) {
      const prefix = state.lang === 'en' ? 'Theme applied: ' : 'Применена тема: ';
      showToast(prefix + (valid.name[state.lang] || valid.name.ru));
      setStatus(prefix + (valid.name[state.lang] || valid.name.ru));
    }
  }

  function renderThemes() {
    const grid = $('#themeGrid');
    const pop = $('#themePopList');

    grid.innerHTML = THEMES.map((t, idx) => `
      <button type="button" class="glass theme-card stagger-item ${t.id === state.theme ? 'active' : ''}" data-theme-id="${t.id}" style="--i:${idx}">
        <span class="mini-window" style="--preview-bg:${t.bg};--preview-panel:${t.panel};--preview-accent:${t.accent}">
          <i class="mini-title"></i>
          <i class="mini-nav"></i>
          <i class="mini-hero"></i>
          <i class="mini-tile"></i>
          <i class="mini-tile"></i>
          <i class="mini-tile"></i>
        </span>
        <span class="theme-card-head">
          <h3>${t.name[state.lang] || t.name.ru}</h3>
          <span class="pill">${t.id.toUpperCase()}</span>
        </span>
        <p>${t.desc[state.lang] || t.desc.ru}</p>
      </button>
    `).join('');

    pop.innerHTML = THEMES.map(t => `
      <button type="button" class="theme-pop-item ${t.id === state.theme ? 'active' : ''}" data-theme-id="${t.id}">
        <span class="swatch-dot" style="background:linear-gradient(135deg,${t.bg} 50%,${t.accent} 50%)"></span>
        <span>${t.name[state.lang] || t.name.ru}</span>
      </button>
    `).join('');

    $$('[data-theme-id]').forEach(el => {
      el.addEventListener('click', () => {
        applyTheme(el.dataset.themeId);
        $('#themePopover').hidden = true;
        $('#themeToggleBtn').setAttribute('aria-expanded', 'false');
      });
    });
  }

  function renderChangelog(query = '') {
    const q = query.trim().toLowerCase();
    const list = $('#changelogList');
    const filtered = CHANGELOG.filter(rel => {
      if (!q) return true;
      return rel.version.toLowerCase().includes(q)
        || rel.badge.toLowerCase().includes(q)
        || rel.items.some(i => i.toLowerCase().includes(q));
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="glass panel" style="padding:28px;text-align:center"><p style="margin:0">${state.lang === 'en' ? 'No matching releases found.' : 'Совпадений в журнале изменений не найдено.'}</p></div>`;
      return;
    }

    list.innerHTML = filtered.map((rel, idx) => `
      <article class="glass release-card stagger-item" style="--i:${idx}">
        <div class="release-head">
          <h2>Spectra ${rel.version}</h2>
          <span class="pill ${idx === 0 ? 'mint' : ''}">${rel.badge}</span>
        </div>
        <ul>${rel.items.map(item => `<li>${item}</li>`).join('')}</ul>
      </article>
    `).join('');
  }

  function navigate(routeId, updateHash = true) {
    const target = $(`#page-${routeId}`) ? routeId : 'home';
    state.route = target;

    $$('.page-view').forEach(sec => sec.classList.toggle('active', sec.id === `page-${target}`));
    $$('#navigation .nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.route === target));

    $('#main').scrollTo({ top: 0, behavior: 'smooth' });
    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }

    const readyText = state.lang === 'en' ? 'Ready for adventure' : 'Готов к приключениям';
    setStatus(readyText);
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'ru';
    localStorage.setItem('spectraWebLang', state.lang);
    document.documentElement.lang = state.lang;

    $('#langCode').textContent = state.lang.toUpperCase();
    $('#langFlag').src = `assets/flags/${state.lang}.svg`;

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (!ruOriginals.has(el)) ruOriginals.set(el, el.textContent);
      el.textContent = state.lang === 'en' && I18N_EN[key] ? I18N_EN[key] : ruOriginals.get(el);
    });

    const activeTheme = THEMES.find(t => t.id === state.theme) || THEMES[0];
    $('#activeThemeLabel').textContent = activeTheme.name[state.lang] || activeTheme.name.ru;
    renderThemes();
    setStatus(state.lang === 'en' ? 'Ready for adventure' : 'Готов к приключениям');
  }

  function wireDownloadLinks() {
    const url = resolveDownloadUrl();
    $$('.js-download-exe').forEach(link => {
      link.href = url;
      link.setAttribute('download', INSTALLER_FILENAME);
      link.addEventListener('click', () => {
        const startLabel = state.lang === 'en'
          ? 'Starting SpectraSetup.exe download (226.4 MB)…'
          : 'Запуск загрузки SpectraSetup.exe (226.4 МБ)…';
        const doneLabel = state.lang === 'en'
          ? 'Installer download started'
          : 'Загрузка установщика началась';
        animateProgress(startLabel, doneLabel);
        showToast(startLabel, true, 3600);
      });
    });
  }

  function init() {
    // Route navigation
    $$('[data-route]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });

    window.addEventListener('hashchange', () => {
      const hashRoute = window.location.hash.replace('#', '').trim();
      if (hashRoute) navigate(hashRoute, false);
    });

    // Interactive launcher preview tabs
    $$('.mock-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.mock;
        $$('.mock-tab').forEach(b => {
          const active = b === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        $$('.mock-pane').forEach(p => p.classList.toggle('active', p.id === `mock-${id}`));
      });
    });

    // Demo launch buttons inside preview
    $$('.js-demo-launch').forEach(btn => {
      btn.addEventListener('click', () => {
        const pack = btn.dataset.pack || 'Minecraft';
        const msg = state.lang === 'en'
          ? `Preparing ${pack} (Demo Preview)…`
          : `Подготовка ${pack} (Демо-превью)…`;
        const done = state.lang === 'en'
          ? `${pack} is ready — download Spectra to launch!`
          : `${pack} готов — скачай Spectra для реального запуска!`;
        animateProgress(msg, done);
        showToast(done, false, 3400);
      });
    });

    // Feature category filter
    $$('#featureFilters .filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;
        $$('#featureFilters .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
        $$('#featuresGrid .feature-card').forEach(card => {
          card.hidden = filter !== 'all' && card.dataset.cat !== filter;
        });
      });
    });

    // Theme popover toggle
    const themeBtn = $('#themeToggleBtn');
    const themePop = $('#themePopover');
    themeBtn.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = themePop.hidden;
      themePop.hidden = !willOpen;
      themeBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', e => {
      if (!themePop.hidden && !themePop.contains(e.target) && e.target !== themeBtn) {
        themePop.hidden = true;
        themeBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Language switch
    $('#langToggleBtn').addEventListener('click', () => {
      applyLanguage(state.lang === 'ru' ? 'en' : 'ru');
    });

    // Changelog search
    $('#changelogSearch').addEventListener('input', e => {
      renderChangelog(e.target.value);
    });

    // Copy SHA-256
    $('#copyHashBtn').addEventListener('click', async () => {
      const hash = $('#sha256Code').textContent.trim();
      try {
        await navigator.clipboard.writeText(hash);
        showToast(state.lang === 'en' ? 'SHA-256 copied to clipboard' : 'SHA-256 скопирован в буфер обмена');
      } catch {
        showToast(hash);
      }
    });

    // Quick dock collapse/expand
    const quickDock = $('#quickDock');
    const quickBody = $('#quickBody');
    const quickToggle = $('#quickToggle');
    const toggleQuickDock = () => {
      const collapsed = quickDock.classList.toggle('collapsed');
      quickBody.hidden = collapsed;
      quickToggle.textContent = collapsed ? '+' : '−';
      quickToggle.setAttribute('aria-expanded', String(!collapsed));
    };
    quickToggle.addEventListener('click', toggleQuickDock);

    // Decorative launcher window controls
    $('#winMinBtn').addEventListener('click', toggleQuickDock);
    $('#winMaxBtn').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
    $('#winCloseBtn').addEventListener('click', () => {
      showToast(state.lang === 'en'
        ? 'Spectra Web stays open — ready to download SpectraSetup.exe!'
        : 'Веб-версия Spectra остаётся открытой — можно скачать SpectraSetup.exe!');
    });

    // Render initial state
    wireDownloadLinks();
    renderChangelog();
    applyLanguage(state.lang);
    applyTheme(state.theme, true);

    const initialHash = window.location.hash.replace('#', '').trim();
    if (initialHash) navigate(initialHash, false);

    // Dismiss boot splash smoothly
    const splash = $('#bootSplash');
    const hideSplash = () => splash.classList.add('hidden');
    splash.addEventListener('click', hideSplash);
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : 620;
    setTimeout(hideSplash, delay);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
