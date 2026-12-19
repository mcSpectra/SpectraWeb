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
      bg: '#080d16', panel: '#142334', accent: '#9fc8f3'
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
      bg: '#111822', panel: '#202a38', accent: '#70b3ff'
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
      desc: { ru: 'Классический десктопный клиент: графит, синий акцент и зелёный Play.', en: 'Desktop client palette: slate surfaces, blue accent and green Play.' },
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
        '<strong>Чистая сборка:</strong> локальные ключи, сессии и личные данные исключены из дистрибутива.'
      ]
    },
    {
      version: '0.28.1',
      badge: 'Channels & Updates',
      items: [
        '<strong>Разделение каналов обновлений:</strong> стабильный и тестовый каналы проверяют <code>launcher-channel.json</code> и версию собранного EXE.',
        '<strong>Регистрация установки через Windows DPAPI:</strong> безопасный переход между ветками без хранения токенов в клиенте.'
      ]
    },
    {
      version: '0.27.0',
      badge: 'Notifications & Tray',
      items: [
        '<strong>Стек нативных уведомлений:</strong> до 3 карточек одновременно с очередью и звуковым оповещением.',
        '<strong>Улучшенный системный трей:</strong> фоновые социальные уведомления и быстрый возврат в окно.'
      ]
    },
    {
      version: '0.26.0',
      badge: 'Theme Studio',
      items: [
        '<strong>Theme Studio и Live Editor:</strong> градиенты до 16 точек, пресеты, пользовательские шрифты, PNG-иконки и CSS.',
        '<strong>Обновлённые Liquid Glass и Frutiger Aero:</strong> улучшенный контраст и плавность анимаций.'
      ]
    },
    {
      version: '0.23.0',
      badge: 'Performance',
      items: [
        '<strong>Общий кэш библиотек:</strong> Minecraft assets, Java и JAR-библиотеки переиспользуются между сборками.',
        '<strong>Безопасная распаковка Bedrock:</strong> устойчивый парсер иконок Forge, NeoForge и Quilt.'
      ]
    },
    {
      version: '0.19.0',
      badge: 'Friends & Party',
      items: [
        '<strong>Друзья и Party-туннели:</strong> совместная игра, чаты с E2E-шифрованием libsodium и передача сборок в один клик.'
      ]
    }
  ];

  const I18N_EN = {
    theme_pop_title: 'INTERFACE THEME',
    nav_home: 'Home',
    nav_features: 'Features',
    nav_themes: 'Themes',
    nav_changelog: 'Changelog',
    nav_download: 'Download',
    nav_cta: 'Download',
    hero_eyebrow: 'MINECRAFT LAUNCHER · WINDOWS 10 / 11 X64',
    hero_title: 'Your entire Minecraft collection in one sleek window',
    hero_desc: 'Spectra combines Java & Bedrock Edition, isolated modpack instances, Modrinth & CurseForge catalogs, 3D skins, E2E Party tunnels, and 7 live themes.',
    hero_download: 'Download SpectraSetup.exe',
    hero_try_themes: 'Try Live Themes',
    mock_tab_instances: 'INSTANCES',
    mock_tab_versions: 'VERSIONS',
    mock_tab_discover: 'DISCOVER',
    mock_tab_profile: 'PROFILE',
    mock_play: 'Play',
    stat_1: 'Both Minecraft editions inside one unified library',
    stat_2: 'Fabric, Quilt, Forge & NeoForge auto-installation',
    stat_3: 'Spectra, Liquid Glass, Steam, Aero, Minecraft + CSS',
    stat_4: 'Full localization and custom pixel typeface',
    feat_eyebrow: 'CAPABILITIES',
    feat_title: 'Everything you need to play comfortably',
    f_all: 'All',
    f_play: 'Instances',
    f_catalog: 'Catalogs',
    f_social: 'Social',
    f_ui: 'Customization',
    themes_eyebrow: 'LIVE PREVIEW',
    themes_title: 'Make it yours',
    themes_desc: 'Click any theme below — the entire website and launcher preview morph immediately, just like inside Spectra settings.',
    log_eyebrow: 'RELEASE HISTORY',
    log_title: 'What’s new in Spectra',
    dl_eyebrow: 'WINDOWS INSTALLER',
    dl_title: 'Download Spectra Launcher',
    dl_sub: 'Self-contained Windows x64 installer. Bundles the launcher and its own .NET 8 Runtime — no separate .NET install required.',
    dl_btn: 'Download SpectraSetup.exe (226.4 MB)',
    dl_source: 'Source code on GitHub',
    copy_hash: 'Copy',
    step_1_t: 'Run the installer',
    step_1_d: 'SpectraSetup.exe asks for admin rights and suggests Program Files.',
    step_2_t: 'Choose shortcuts',
    step_2_d: 'Creates a Spectra folder; instances and accounts stay in %LOCALAPPDATA%\\Spectra.',
    step_3_t: 'Sign in with Microsoft',
    step_3_d: 'System browser login with Windows DPAPI token protection.',
    req_title: 'REQUIREMENTS',
    req_os: 'OS',
    req_file: 'File',
    req_ver: 'Version',
    req_size: 'Size',
    req_included: 'Bundled',
    req_webview: 'Built into Win 11',
    req_note: 'If Microsoft Edge WebView2 Runtime is missing on Windows 10, install it from Microsoft.',
    req_webview_link: 'Get WebView2 Runtime',
    footer_disclaimer: 'Spectra is an independent open-source launcher. Not an official Mojang or Microsoft product.'
  };

  const state = {
    theme: localStorage.getItem('spectraWebTheme') || 'dark',
    lang: localStorage.getItem('spectraWebLang') || 'ru'
  };

  const ruOriginals = new Map();
  let toastTimer = null;
  let mockTimer = null;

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
    $('#toastMessage').textContent = message;
    $('#toastSpinner').hidden = !loading;
    toast.hidden = false;
    clearTimeout(toastTimer);
    if (duration > 0) {
      toastTimer = setTimeout(() => { toast.hidden = true; }, duration);
    }
  }

  function applyTheme(themeId, silent = false) {
    const valid = THEMES.find(t => t.id === themeId) || THEMES[0];
    state.theme = valid.id;
    document.body.dataset.theme = valid.id;
    localStorage.setItem('spectraWebTheme', valid.id);

    $('#activeThemeLabel').textContent = valid.name[state.lang] || valid.name.ru;
    $$('.theme-card').forEach(card => card.classList.toggle('active', card.dataset.themeId === valid.id));
    $$('.theme-pop-item').forEach(btn => btn.classList.toggle('active', btn.dataset.themeId === valid.id));

    if (!silent) {
      const prefix = state.lang === 'en' ? 'Theme applied: ' : 'Применена тема: ';
      showToast(prefix + (valid.name[state.lang] || valid.name.ru));
    }
  }

  function renderThemes() {
    const grid = $('#themeGrid');
    const pop = $('#themePopList');

    grid.innerHTML = THEMES.map(t => `
      <button type="button" class="glass theme-card ${t.id === state.theme ? 'active' : ''}" data-theme-id="${t.id}">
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
      list.innerHTML = `<div class="glass release-card" style="grid-column:1/-1;text-align:center"><p>${state.lang === 'en' ? 'No matching releases found.' : 'Совпадений в журнале изменений не найдено.'}</p></div>`;
      return;
    }

    list.innerHTML = filtered.map((rel, idx) => `
      <article class="glass release-card">
        <div class="release-head">
          <h3>Spectra ${rel.version}</h3>
          <span class="pill ${idx === 0 ? 'mint' : ''}">${rel.badge}</span>
        </div>
        <ul>${rel.items.map(item => `<li>${item}</li>`).join('')}</ul>
      </article>
    `).join('');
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
    $('#mockStatusText').textContent = state.lang === 'en' ? 'Ready for adventure' : 'Готов к приключениям';
    renderThemes();
  }

  function setupScrollEffects() {
    // Reveal elements on scroll
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach(el => obs.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('is-visible'));
    }

    // Scroll-spy active nav links
    const sections = ['home', 'features', 'themes', 'changelog', 'download']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      const y = window.scrollY + 130;
      let current = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= y) current = sec.id;
      }
      $$('.site-nav .nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    // Download links
    const dlUrl = resolveDownloadUrl();
    $$('.js-download-exe').forEach(link => {
      link.href = dlUrl;
      link.setAttribute('download', INSTALLER_FILENAME);
      link.addEventListener('click', () => {
        const msg = state.lang === 'en'
          ? 'Starting SpectraSetup.exe download (226.4 MB)…'
          : 'Запуск загрузки SpectraSetup.exe (226.4 МБ)…';
        showToast(msg, true, 3600);
      });
    });

    // Interactive launcher mockup tabs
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

    // Demo launch progress inside launcher mockup
    $$('.js-demo-launch').forEach(btn => {
      btn.addEventListener('click', () => {
        const pack = btn.dataset.pack || 'Minecraft';
        const bar = $('#mockProgressBar');
        const status = $('#mockStatusText');
        clearInterval(mockTimer);
        let pct = 12;
        status.textContent = state.lang === 'en' ? `Preparing ${pack}…` : `Подготовка ${pack}…`;
        bar.style.width = `${pct}%`;

        mockTimer = setInterval(() => {
          pct = Math.min(100, pct + 22);
          bar.style.width = `${pct}%`;
          if (pct >= 100) {
            clearInterval(mockTimer);
            const doneMsg = state.lang === 'en'
              ? `${pack} ready — download Spectra to play!`
              : `${pack} готов — скачай Spectra для запуска!`;
            status.textContent = doneMsg;
            showToast(doneMsg);
            setTimeout(() => { bar.style.width = '0%'; }, 900);
          }
        }, 160);
      });
    });

    // Feature filters
    $$('#featureFilters .filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;
        $$('#featureFilters .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
        $$('#featuresGrid .feature-card').forEach(card => {
          card.hidden = filter !== 'all' && card.dataset.cat !== filter;
        });
      });
    });

    // Theme popover
    const themeBtn = $('#themeToggleBtn');
    const themePop = $('#themePopover');
    themeBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = themePop.hidden;
      themePop.hidden = !open;
      themeBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (!themePop.hidden && !themePop.contains(e.target) && e.target !== themeBtn) {
        themePop.hidden = true;
        themeBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Mobile menu
    const mobileBtn = $('#mobileMenuBtn');
    const siteNav = $('#siteNav');
    mobileBtn.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    $$('.site-nav .nav-link').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Language switch
    $('#langToggleBtn').addEventListener('click', () => {
      applyLanguage(state.lang === 'ru' ? 'en' : 'ru');
    });

    // Changelog search
    $('#changelogSearch').addEventListener('input', e => renderChangelog(e.target.value));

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

    renderChangelog();
    applyLanguage(state.lang);
    applyTheme(state.theme, true);
    setupScrollEffects();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
