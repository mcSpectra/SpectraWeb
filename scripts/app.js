'use strict';

(() => {
  const INSTALLER_FILENAME = 'SpectraSetup.exe';
  const LFS_MEDIA_URL = 'https://media.githubusercontent.com/media/MineShprot1/SpectraWeb/main/downloads/SpectraSetup.exe';
  const LOCAL_INSTALLER_URL = 'downloads/SpectraSetup.exe';
  const REPO_URL = 'https://github.com/MineShprot1/Spectra';

  const RELEASES = [
    {
      version: '0.30.0',
      date: 'Актуальная ветка',
      tag: 'Latest · Stable',
      platform: 'Windows x64 · Исходники / Actions',
      size: 'GitHub',
      hasExe: false,
      title: 'Обновлённый интерфейс, быстрый обзор и каналы обновлений',
      desc: 'Переработанные разделы «Версии» и «Обзор» с боковой панелью категорий и карточкой «В центре внимания», единый переключатель Java / Bedrock и стабильная работа с каналами.'
    },
    {
      version: '0.28.2',
      date: '11 нояб. 2026',
      tag: 'Installer EXE',
      platform: 'Windows 10/11 x64 · Self-contained (.NET 8)',
      size: '226.4 МБ',
      hasExe: true,
      title: 'Автономный установщик SpectraSetup.exe',
      desc: 'Готовый инсталлятор Windows x64 с встроенным .NET 8 Runtime. Устанавливает лаунчер в Program Files и не включает личные ключи или локальные данные.'
    },
    {
      version: '0.28.1',
      date: '01 нояб. 2026',
      tag: 'Channels & DPAPI',
      platform: 'Windows x64 · Исходники',
      size: 'GitHub',
      hasExe: false,
      title: 'Разделение стабильного и тестового каналов',
      desc: 'Проверка launcher-channel.json, регистрация установки через Windows DPAPI и одноразовые ключи доступа для тестовых сборок.'
    },
    {
      version: '0.27.0',
      date: '30 окт. 2026',
      tag: 'Tray & Toasts',
      platform: 'Windows x64 · Исходники',
      size: 'GitHub',
      hasExe: false,
      title: 'Стек десктопных уведомлений и системный трей',
      desc: 'До 3 одновременных карточек уведомлений с очередью, звуковым сигналом и фоновой работой социальных событий в трее.'
    },
    {
      version: '0.26.0',
      date: '29 окт. 2026',
      tag: 'Theme Studio',
      platform: 'Windows x64 · Исходники',
      size: 'GitHub',
      hasExe: false,
      title: 'Theme Studio и кастомизация интерфейса',
      desc: 'Редактор градиентов до 16 точек, собственные шрифты, пользовательский CSS, PNG-иконки и перемещаемая панель навигации.'
    },
    {
      version: '0.23.0',
      date: '29 окт. 2026',
      tag: 'Performance',
      platform: 'Windows x64 · Исходники',
      size: 'GitHub',
      hasExe: false,
      title: 'Общий кэш библиотек и безопасный Bedrock',
      desc: 'Переиспользование Minecraft assets и JAR-библиотек между сборками, чтение иконок Forge/NeoForge/Quilt и защита от повреждённых ZIP/JAR.'
    },
    {
      version: '0.19.0',
      date: '17 окт. 2026',
      tag: 'Friends & Party',
      platform: 'Windows x64 · Исходники',
      size: 'GitHub',
      hasExe: false,
      title: 'Друзья, E2E-чаты и Party-туннели',
      desc: 'Совместная игра через Party-туннели, обмен сборками с друзьями и шифрование переписки на базе libsodium.'
    },
    {
      version: '0.14.0',
      date: '13 окт. 2026',
      tag: 'Bedrock',
      platform: 'Windows x64 · Исходники',
      size: 'GitHub',
      hasExe: false,
      title: 'Поддержка Minecraft Bedrock Edition',
      desc: 'Добавлен каталог и установка версий Bedrock, чтение состава модпаков Modrinth и перемещаемая навигация.'
    }
  ];

  const I18N_EN = {
    nav_about: 'About',
    nav_features: 'Features',
    nav_versions: 'Versions',
    nav_download: 'Download',
    nav_cta: 'Download',
    hero_kicker: 'Written in C# / .NET 8 · WPF + WebView2 · Spectra 0.30.0',
    hero_line1: 'The Minecraft launcher,',
    hero_line2: 'built without clutter.',
    hero_lead: 'Spectra brings together Java & Bedrock Edition, isolated modpack instances, Modrinth & CurseForge catalogs, 3D skins, and E2E Party tunnels — in a fast, open-source Windows client.',
    hero_download: 'Download the launcher',
    hero_source: 'View the source',
    hero_all_downloads: 'All versions & SHA-256 →',
    about_eyebrow: 'ABOUT',
    about_title: 'Both Minecraft editions. One library.',
    about_lead: 'Spectra is built on C# / .NET 8 with a native WPF window and a crisp WebView2 interface. Game files, shared library caches and instances stay clean and transparent.',
    stat_1: 'Full Mojang manifest (Alpha through 26.x) plus Bedrock Edition catalog.',
    stat_2: 'Automatic installation of Fabric, Quilt, Forge and NeoForge.',
    stat_3: 'Modpacks, mods, shaders and resource packs from both catalogs.',
    stat_4: 'Full UI localization and a custom pixel typeface.',
    p1_t: 'Your own Microsoft copy',
    p1_d: 'Authentication runs in your system browser (MSAL) and local sessions are encrypted with Windows DPAPI. Access tokens never touch the HTML layer.',
    p2_t: 'Native .NET 8 on Windows',
    p2_d: 'The installer bundles its own .NET 8 Runtime. Shared asset and library caches save disk space while Java (Adoptium) installs automatically.',
    p3_t: 'Open source',
    p3_d: 'All source code is public on GitHub. Installer builds exclude personal API keys, accounts and local developer data.',
    feat_eyebrow: 'CAPABILITIES',
    feat_title: 'Thought through to the details.',
    feat_lead: 'From mod management and NBT world inspection to playing with friends over encrypted tunnels.',
    f1_t: 'Isolated instances & content',
    f1_d: 'Separate .minecraft directory per instance, one-click mod toggling, NBT world/server readers, screenshot gallery and live logs with .gz support.',
    f2_t: 'Modrinth & CurseForge browse',
    f2_d: 'Search and install modpacks, mods, shaders and resource packs with automatic dependency resolution and local .mrpack / ZIP import.',
    f3_t: 'Friends, E2E chat & Party',
    f3_d: 'Live friend presence, one-click pack sharing, libsodium E2E encrypted chat, Party P2P tunnels and desktop tray notifications.',
    f4_t: 'Profile, 3D skins & GPU',
    f4_d: 'Rotatable 3D skin viewer (64×64 / 64×32), local PNG skin library, cape management, Crafty.gg history, plus Windows GPU preference and Xms/Xmx.',
    ver_eyebrow: 'VERSION LIST',
    ver_title: 'Spectra Release History',
    ver_lead: 'Key milestones from Bedrock support and Party tunnels to the latest 0.30.0 branch.',
    dl_eyebrow: 'DOWNLOADS',
    dl_title: 'Download Spectra',
    dl_lead: 'Pick a release from the list below. The standalone Windows x64 installer already bundles .NET 8 Runtime.',
    copy_hash: 'Copy',
    req_eyebrow: 'REQUIREMENTS',
    req_text: 'Windows 10 / 11 (x64) and Microsoft Edge WebView2 Runtime (built into Windows 11). Instances and accounts are stored in %LOCALAPPDATA%\\Spectra.',
    req_webview: 'Get WebView2 Runtime →',
    ft_who_t: 'Who makes it',
    ft_who_d: 'Spectra is an independent open-source Minecraft launcher for Windows developed in MineShprot1/Spectra.',
    ft_lic_t: 'Licences & services',
    ft_lic_d: 'Not an official Mojang or Microsoft product. Modrinth, CurseForge, Adoptium and Crafty.gg belong to their respective owners.',
    ft_priv_t: 'Privacy',
    ft_priv_d: 'This website uses zero tracking or cookies. Launcher account tokens are encrypted locally via Windows DPAPI.'
  };

  const state = {
    lang: localStorage.getItem('spectraWebLang') || 'ru'
  };

  const ruOriginals = new Map();
  let toastTimer = null;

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

  function renderHistoryList() {
    $('#versionHistoryList').innerHTML = RELEASES.map(r => `
      <article class="history-item">
        <div>
          <span class="ver-code">v${r.version}</span>
          <span class="history-date">${r.date}</span>
        </div>
        <div class="history-body">
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
        </div>
        <div>
          <span class="pill ${r.hasExe ? 'accent' : ''}">${r.tag}</span>
        </div>
      </article>
    `).join('');
  }

  function renderDownloadList(query = '') {
    const q = query.trim().toLowerCase();
    const dlUrl = resolveDownloadUrl();

    // Put the direct EXE installer version first, then 0.30.0 and others
    const ordered = [
      RELEASES.find(r => r.hasExe),
      ...RELEASES.filter(r => !r.hasExe)
    ].filter(Boolean);

    const filtered = ordered.filter(r => {
      if (!q) return true;
      return r.version.toLowerCase().includes(q)
        || r.title.toLowerCase().includes(q)
        || r.tag.toLowerCase().includes(q)
        || r.platform.toLowerCase().includes(q);
    });

    const host = $('#downloadVersionsList');
    if (!filtered.length) {
      host.innerHTML = `<div class="dl-row"><p>Версии по запросу не найдены.</p></div>`;
      return;
    }

    const dlLabel = state.lang === 'en' ? 'Download' : 'Скачать';
    const dlExeLabel = state.lang === 'en' ? 'Download EXE' : 'Скачать EXE';

    host.innerHTML = filtered.map(r => {
      const btnHref = r.hasExe ? dlUrl : `${REPO_URL}/blob/main/CHANGES-${r.version}.md`;
      const isDirect = r.hasExe;
      return `
        <article class="dl-row ${isDirect ? 'featured' : ''}">
          <div class="dl-row-brand">
            <img src="assets/spectra-logo.png" alt="">
            <div>
              <span class="ver-code">Spectra ${r.version}</span>
              <span class="history-date">${r.date}</span>
            </div>
          </div>
          <div class="dl-row-meta">
            <span class="pill ${isDirect ? 'mint' : ''}">${r.tag}</span>
            <span>${r.platform}</span>
            <span>·</span>
            <span>${r.size}</span>
          </div>
          <div class="dl-row-actions">
            ${isDirect
              ? `<a class="btn btn-primary btn-sm js-download-exe" href="${btnHref}" download="${INSTALLER_FILENAME}">
                   <span class="px-icon" style="--icon:url('../assets/pixel-icons/download.svg')" aria-hidden="true"></span>
                   <span>${dlExeLabel}</span>
                 </a>`
              : `<a class="btn btn-sm" href="${r.version === '0.30.0' ? REPO_URL : btnHref}" target="_blank" rel="noopener noreferrer">
                   <span class="px-icon" style="--icon:url('../assets/pixel-icons/download.svg')" aria-hidden="true"></span>
                   <span>${dlLabel}</span>
                 </a>`
            }
          </div>
        </article>
      `;
    }).join('');

    wireDownloadLinks();
  }

  function wireDownloadLinks() {
    const dlUrl = resolveDownloadUrl();
    $$('.js-download-exe').forEach(link => {
      link.href = dlUrl;
      link.setAttribute('download', INSTALLER_FILENAME);
      link.onclick = () => {
        showToast(state.lang === 'en'
          ? 'Downloading SpectraSetup.exe (226.4 MB)…'
          : 'Загрузка SpectraSetup.exe (226.4 МБ)…', 3600);
      };
    });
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

    renderDownloadList($('#dlSearch').value);
  }

  function setupScroll() {
    const header = $('#siteHeader');
    const sections = ['about', 'features', 'versions', 'download']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
      const y = window.scrollY + 140;
      let current = 'about';
      for (const sec of sections) {
        if (sec.offsetTop <= y) current = sec.id;
      }
      $$('.site-nav .nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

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
  }

  function init() {
    renderHistoryList();
    renderDownloadList();
    applyLanguage(state.lang);
    wireDownloadLinks();
    setupScroll();

    $('#dlSearch').addEventListener('input', e => renderDownloadList(e.target.value));

    $('#copyHashBtn').addEventListener('click', async () => {
      const hash = $('#sha256Code').textContent.trim();
      try {
        await navigator.clipboard.writeText(hash);
        showToast(state.lang === 'en' ? 'SHA-256 copied to clipboard' : 'SHA-256 скопирован в буфер обмена');
      } catch {
        showToast(hash);
      }
    });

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
  }

  document.addEventListener('DOMContentLoaded', init);
})();
