'use strict';

(() => {
  const INSTALLER_FILENAME = 'SpectraSetup.exe';
  const LFS_MEDIA_URL = 'https://media.githubusercontent.com/media/MineShprot1/SpectraWeb/main/downloads/SpectraSetup.exe';
  const LOCAL_INSTALLER_URL = 'downloads/SpectraSetup.exe';

  // Exact Spectra 0.30.0 Mockup Data
  const MOCK_VERSIONS = {
    java: {
      installed: [
        { id: '26.3', title: 'MINECRAFT 26.3', date: '15 сент. 2026 г. · 0 ч', type: 'RELEASE', kind: 'release', modern: true, ts: 20260915 },
        { id: 'B1.7.3', title: 'MINECRAFT B1.7.3', date: '8 июл. 2011 г. · 0 ч', type: 'OLD_BETA', kind: 'beta', modern: false, ts: 20110708 }
      ],
      catalog: [
        { id: '1.21.4', title: 'MINECRAFT 1.21.4', date: '3 дек. 2024 г.', type: 'RELEASE', kind: 'release', modern: true, ts: 20241203 },
        { id: '1.21.1', title: 'MINECRAFT 1.21.1', date: '8 авг. 2024 г.', type: 'RELEASE', kind: 'release', modern: true, ts: 20240808 },
        { id: '25w10a', title: 'MINECRAFT 25W10A', date: '5 мар. 2025 г.', type: 'SNAPSHOT', kind: 'snapshot', modern: true, ts: 20250305 },
        { id: '1.20.4', title: 'MINECRAFT 1.20.4', date: '7 дек. 2023 г.', type: 'RELEASE', kind: 'release', modern: true, ts: 20231207 },
        { id: '1.12.2', title: 'MINECRAFT 1.12.2', date: '18 сент. 2017 г.', type: 'RELEASE', kind: 'release', modern: false, ts: 20170918 },
        { id: 'A1.2.6', title: 'MINECRAFT A1.2.6', date: '3 дек. 2010 г.', type: 'OLD_ALPHA', kind: 'alpha', modern: false, ts: 20101203 }
      ]
    },
    bedrock: {
      installed: [
        { id: '1.21.51', title: 'BEDROCK 1.21.51', date: 'Установлено · Windows 10/11', type: 'RELEASE', kind: 'release', modern: true, ts: 20250115 }
      ],
      catalog: [
        { id: '1.21.51', title: 'BEDROCK 1.21.51', date: 'Релиз Microsoft Store', type: 'RELEASE', kind: 'release', modern: true, ts: 20250115 },
        { id: '1.21.44', title: 'BEDROCK 1.21.44', date: 'Релиз Microsoft Store', type: 'RELEASE', kind: 'release', modern: true, ts: 20241102 },
        { id: '1.21.60.21', title: 'BEDROCK 1.21.60.21', date: 'Preview сборка', type: 'SNAPSHOT', kind: 'snapshot', modern: true, ts: 20250120 }
      ]
    }
  };

  const MOCK_SPOTLIGHTS = {
    modpacks: {
      cat: 'МОДПАКИ',
      title: 'RLCRAFT',
      desc: 'A modpack specially designed to bring an incredibly hardcore and semi-realism challenge revolving around survival, RPG elements, and adventure-like exploration.',
      downloads: '↓ 31 млн',
      source: 'CURSEFORGE',
      icon: '../assets/icons/cube.svg'
    },
    mods: {
      cat: 'МОДЫ',
      title: 'SODIUM',
      desc: 'Современный движок рендеринга для Minecraft Fabric и NeoForge, многократно повышающий FPS и устраняющий микрофризы без изменения ванильной графики.',
      downloads: '↓ 84 млн',
      source: 'MODRINTH',
      icon: '../assets/icons/mods.svg'
    },
    shaders: {
      cat: 'ШЕЙДЕРЫ',
      title: 'COMPLEMENTARY UNBOUND',
      desc: 'Реалистичные облака, отражения воды, мягкий свет и гибкие профили производительности с полной совместимостью с Iris и Sodium.',
      downloads: '↓ 26 млн',
      source: 'MODRINTH',
      icon: '../assets/icons/sun.svg'
    },
    resourcepacks: {
      cat: 'РЕСУРС ПАКИ',
      title: 'FRESH ANIMATIONS',
      desc: 'Динамичные и выразительные анимации для всех существ Minecraft с сохранением оригинального пиксельного стиля.',
      downloads: '↓ 42 млн',
      source: 'MODRINTH',
      icon: '../assets/icons/pack.svg'
    }
  };

  // Dedicated Website Spectra Release List
  const SPECTRA_RELEASES = [
    {
      version: '0.30.0',
      date: 'Актуальная ветка',
      tag: 'Latest · Stable',
      major: true,
      hasExe: false,
      title: 'Обновлённый интерфейс, быстрый каталог и каналы тестирования',
      desc: 'Переработанные разделы «Версии» и «Обзор» с панелью категорий и карточкой «В центре внимания», единый переключатель Java / Bedrock и стабильная работа с каналами обновлений.'
    },
    {
      version: '0.28.2',
      date: '11 нояб. 2026',
      tag: 'Installer EXE',
      major: true,
      hasExe: true,
      title: 'Автономный установщик SpectraSetup.exe (226.4 МБ)',
      desc: 'Готовый self-contained установщик Windows x64 с встроенным .NET 8 Runtime. Не содержит локальных ключей и личных данных.'
    },
    {
      version: '0.28.1',
      date: '01 нояб. 2026',
      tag: 'Security & Channels',
      major: false,
      hasExe: false,
      title: 'Разделение стабильного и тестового каналов обновлений',
      desc: 'Явная проверка launcher-channel.json, регистрация установки через Windows DPAPI и одноразовые ключи доступа для тестовой ветки.'
    },
    {
      version: '0.27.0',
      date: '30 окт. 2026',
      tag: 'Notifications',
      major: true,
      hasExe: false,
      title: 'Стек десктопных уведомлений и системный трей',
      desc: 'До 3 одновременных карточек уведомлений с очередью, звуком и фоновой работой социальных событий в системном трее.'
    },
    {
      version: '0.26.0',
      date: '29 окт. 2026',
      tag: 'Theme Studio',
      major: true,
      hasExe: false,
      title: 'Theme Studio и расширенная настройка интерфейса',
      desc: 'Градиенты до 16 точек, собственные шрифты, пользовательский CSS, PNG-иконки и перемещаемая панель навигации.'
    },
    {
      version: '0.23.0',
      date: '29 окт. 2026',
      tag: 'Performance',
      major: false,
      hasExe: false,
      title: 'Общий кэш библиотек и безопасная распаковка Bedrock',
      desc: 'Переиспользование Minecraft assets и JAR-библиотек между сборками, чтение иконок Forge/NeoForge/Quilt и защита от битых архивов.'
    },
    {
      version: '0.19.0',
      date: '17 окт. 2026',
      tag: 'Friends & Party',
      major: true,
      hasExe: false,
      title: 'Друзья, E2E-чаты и Party-туннели',
      desc: 'Совместная игра в локальных мирах через Party-туннели, обмен сборками и защищённые чаты на базе libsodium.'
    },
    {
      version: '0.14.0',
      date: '13 окт. 2026',
      tag: 'Bedrock',
      major: true,
      hasExe: false,
      title: 'Поддержка Minecraft Bedrock Edition и состав модпаков',
      desc: 'Добавлен каталог и установка версий Bedrock, просмотр состава модпаков Modrinth и перемещаемая навигация.'
    }
  ];

  const I18N_EN = {
    nav_home: 'Home',
    nav_preview: 'Interface',
    nav_features: 'Features',
    nav_versions: 'Versions',
    nav_download: 'Download',
    nav_cta: 'Download',
    hero_title: 'Next-generation Minecraft Launcher',
    hero_desc: 'Java & Bedrock Edition, isolated modpack instances, Modrinth & CurseForge catalogs, 3D skins, E2E friends & Party tunnels — in a fast, clean Windows interface.',
    hero_download: 'Download SpectraSetup.exe',
    hero_versions: 'Version List',
    card_sub: 'Self-contained Windows x64 installer',
    spec_latest: 'Current Branch',
    spec_installer: 'Installer',
    spec_editions: 'Editions',
    spec_included: 'Bundled (.NET 8)',
    spec_sha: 'SHA-256 & Install Guide',
    preview_eyebrow: 'INTERACTIVE MENU · SPECTRA 0.30.0',
    preview_title: 'Try the launcher right on the website',
    preview_hint: 'Switch tabs, version filters and catalog categories',
    feat_eyebrow: 'CAPABILITIES',
    feat_title: 'Everything you need to play Minecraft',
    ver_eyebrow: 'RELEASE HISTORY',
    ver_title: 'Spectra Versions',
    dl_eyebrow: 'WINDOWS INSTALLATION',
    dl_title: 'Download Spectra Launcher',
    dl_sub: 'Self-contained installer bundles the launcher and its own .NET 8 Runtime — no separate .NET install required.',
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
    req_ver: 'EXE Version',
    req_size: 'Size',
    req_included: 'Bundled',
    req_webview: 'Built into Win 11',
    req_note: 'If Microsoft Edge WebView2 Runtime is missing on Windows 10, install it from Microsoft.',
    req_webview_link: 'Get WebView2 Runtime',
    footer_disclaimer: 'Spectra is an independent open-source launcher. Not an official Mojang or Microsoft product.'
  };

  const state = {
    lang: localStorage.getItem('spectraWebLang') || 'ru',
    mockEdition: 'java'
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

  function showToast(message, duration = 3000) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, duration);
  }

  function runMockLaunch(label) {
    const bar = $('#spProgressBar');
    const status = $('#spStatusText');
    clearInterval(progressTimer);
    let pct = 15;
    status.textContent = `Запуск ${label}…`;
    bar.style.width = `${pct}%`;

    progressTimer = setInterval(() => {
      pct = Math.min(100, pct + 22);
      bar.style.width = `${pct}%`;
      if (pct >= 100) {
        clearInterval(progressTimer);
        status.textContent = `${label} готов — скачай SpectraSetup.exe для запуска`;
        showToast(`${label} — демо-запуск завершён`);
        setTimeout(() => { bar.style.width = '0%'; }, 900);
      }
    }, 150);
  }

  function renderMockVersions() {
    const data = MOCK_VERSIONS[state.mockEdition];
    const query = ($('#mockVerSearch').value || '').trim().toLowerCase();
    const sort = $('#mockVerSort').value;
    const allowSnap = $('#mockChkSnap').checked;
    const allowBeta = $('#mockChkBeta').checked;
    const allowAlpha = $('#mockChkAlpha').checked;

    const filterFn = item => {
      if (item.kind === 'snapshot' && !allowSnap) return false;
      if (item.kind === 'beta' && !allowBeta) return false;
      if (item.kind === 'alpha' && !allowAlpha) return false;
      if (query && !item.title.toLowerCase().includes(query) && !item.id.toLowerCase().includes(query)) return false;
      return true;
    };

    const sortFn = (a, b) => sort === 'oldest' ? a.ts - b.ts : b.ts - a.ts;

    const installed = data.installed.filter(filterFn).sort(sortFn);
    const catalog = data.catalog.filter(filterFn).sort(sortFn);

    $('#mockInstalledSummary').textContent = `Установленные версии (${installed.length})`;
    $('#mockCatalogSummary').textContent = `${state.mockEdition === 'java' ? 'Каталог Java' : 'Каталог Bedrock'} (${catalog.length})`;

    const renderRows = (rows, showDelete) => rows.length
      ? rows.map(v => `
        <div class="sp-ver-row">
          <div class="sp-ver-art ${v.modern ? 'modern-art' : ''}">${v.id}</div>
          <div class="sp-ver-meta">
            <strong>${v.title}</strong>
            <small>${v.date}</small>
          </div>
          <span class="sp-ver-type">${v.type}</span>
          <button class="sp-play-btn js-sp-launch" type="button" data-launch="${v.title}">▶ ИГРАТЬ</button>
          ${showDelete ? `<button class="sp-del-btn" type="button" title="Удалить версию" data-del="${v.id}">×</button>` : ''}
        </div>
      `).join('')
      : `<p style="font-size:12.5px;padding:8px 0">Нет версий по выбранным фильтрам.</p>`;

    $('#mockInstalledList').innerHTML = renderRows(installed, true);
    $('#mockCatalogList').innerHTML = renderRows(catalog, false);

    $$('.js-sp-launch', $('#sp-pane-versions')).forEach(btn => {
      btn.addEventListener('click', () => runMockLaunch(btn.dataset.launch));
    });
    $$('[data-del]', $('#sp-pane-versions')).forEach(btn => {
      btn.addEventListener('click', () => showToast(`Демо-режим: удаление ${btn.dataset.del} отключено`));
    });
  }

  function renderSpectraReleases() {
    const query = ($('#releaseSearch').value || '').trim().toLowerCase();
    const filter = $('#releaseFilter').value;
    const dlUrl = resolveDownloadUrl();

    const rows = SPECTRA_RELEASES.filter(r => {
      if (filter === 'major' && !r.major) return false;
      if (filter === 'installer' && !r.hasExe) return false;
      if (query && !(r.version.toLowerCase().includes(query) || r.title.toLowerCase().includes(query) || r.desc.toLowerCase().includes(query))) {
        return false;
      }
      return true;
    });

    const host = $('#versionsList');
    if (!rows.length) {
      host.innerHTML = `<div class="card" style="padding:24px;text-align:center"><p>Версии по запросу не найдены.</p></div>`;
      return;
    }

    host.innerHTML = rows.map((r, idx) => `
      <article class="card version-row-card ${idx === 0 ? 'latest' : ''}">
        <div>
          <span class="ver-badge">v${r.version}</span>
          <span class="ver-date">${r.date}</span>
        </div>
        <div class="ver-summary">
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
        </div>
        <div class="ver-actions">
          <span class="pill ${r.hasExe ? 'accent' : ''}">${r.tag}</span>
          ${r.hasExe ? `<a class="btn btn-primary btn-sm js-download-exe" href="${dlUrl}" download="${INSTALLER_FILENAME}">
            <span class="px-icon" style="--icon:url('../assets/pixel-icons/download.svg')" aria-hidden="true"></span>
            <span>EXE</span>
          </a>` : ''}
        </div>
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
  }

  function setupScrollEffects() {
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      reveals.forEach(el => obs.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('is-visible'));
    }

    const sections = ['home', 'preview', 'features', 'versions', 'download']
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
        showToast(state.lang === 'en'
          ? 'Downloading SpectraSetup.exe (226.4 MB)…'
          : 'Загрузка SpectraSetup.exe (226.4 МБ)…', 3600);
      });
    });

    // 0.30.0 Interactive Tabs
    $$('[data-sp-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.spTab;
        $$('[data-sp-tab]').forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        $$('.sp-pane').forEach(p => p.classList.toggle('active', p.id === `sp-pane-${id}`));
      });
    });

    // 0.30.0 Versions Edition Switch & Filters
    $$('[data-ver-edition]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mockEdition = btn.dataset.verEdition;
        $$('[data-ver-edition]').forEach(b => b.classList.toggle('active', b === btn));
        renderMockVersions();
      });
    });

    ['mockVerSort', 'mockChkSnap', 'mockChkBeta', 'mockChkAlpha', 'mockVerSearch'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(id === 'mockVerSearch' ? 'input' : 'change', renderMockVersions);
    });

    // 0.30.0 Discover Categories
    $$('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cat;
        const spot = MOCK_SPOTLIGHTS[key];
        if (!spot) return;
        $$('[data-cat]').forEach(b => b.classList.toggle('active', b === btn));
        $('#spotCategory').textContent = spot.cat;
        $('#spotTitle').textContent = spot.title;
        $('#spotDesc').textContent = spot.desc;
        $('#spotDownloads').textContent = spot.downloads;
        $('#spotSource').textContent = spot.source;
        $('#spotIcon').style.setProperty('--icon', `url('${spot.icon}')`);
      });
    });

    $$('[data-disc-edition]').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('[data-disc-edition]').forEach(b => b.classList.toggle('active', b === btn));
        showToast(`Каталог: ${btn.textContent}`);
      });
    });

    $('#spotInstallBtn').addEventListener('click', () => runMockLaunch($('#spotTitle').textContent));
    $('#mockDiscoverFindBtn').addEventListener('click', () => {
      const q = $('#mockDiscoverSearch').value.trim();
      showToast(q ? `Поиск в каталогах: «${q}» (демо)` : 'Введите запрос для поиска по Modrinth / CurseForge');
    });

    // Static launch buttons in Instances & Quick Launch
    $$('.js-sp-launch').forEach(btn => {
      btn.addEventListener('click', () => runMockLaunch(btn.dataset.launch));
    });

    // Quick Launch widget inside 0.30.0 preview
    $('#spQuickToggle').addEventListener('click', () => {
      const body = $('#spQuickBody');
      const willOpen = body.hidden;
      body.hidden = !willOpen;
      $('#spQuickToggle').textContent = willOpen ? '−' : '+';
      $('#spQuickToggle').setAttribute('aria-expanded', String(willOpen));
    });

    // Other interactive 0.30.0 buttons
    $('#mockBellBtn').addEventListener('click', () => showToast('Уведомления: 29 событий в Spectra Network (демо)'));
    $('#mockFriendsBtn').addEventListener('click', () => showToast('Друзья и Party-туннели доступны в установленном лаунчере'));
    $('#mockSettingsBtn').addEventListener('click', () => showToast('Настройки Java, GPU, памяти и аккаунта'));
    $('#mockStudioBtn').addEventListener('click', () => showToast('Редактор оформления Spectra 0.30.0'));
    $('#mockCreatePackBtn').addEventListener('click', () => showToast('Создание новой сборки Fabric / NeoForge / Quilt'));
    $('#spUpdateBtn').addEventListener('click', () => runMockLaunch('обновления 0.2.0-test.8'));

    // Website Versions List search & filter
    $('#releaseSearch').addEventListener('input', renderSpectraReleases);
    $('#releaseFilter').addEventListener('change', renderSpectraReleases);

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

    // Mobile menu & Language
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

    $('#langToggleBtn').addEventListener('click', () => applyLanguage(state.lang === 'ru' ? 'en' : 'ru'));

    renderMockVersions();
    renderSpectraReleases();
    applyLanguage(state.lang);
    setupScrollEffects();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
