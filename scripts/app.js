'use strict';

(() => {
  const INSTALLER_FILENAME = 'SpectraSetup.exe';
  const FALLBACK_LFS_URL = 'https://media.githubusercontent.com/media/mcSpectra/SpectraWeb/main/downloads/SpectraSetup.exe';
  const LOCAL_INSTALLER_URL = 'downloads/SpectraSetup.exe';

  const I18N_EN = {
    nav_about: 'About',
    nav_unique: 'Unique',
    nav_custom: 'Customization',
    nav_features: 'Features',
    nav_cta: 'Download',
    hero_kicker: 'C# / .NET 8 · WPF + WebView2 · Windows x64',
    hero_line1: 'The Minecraft launcher,',
    hero_line2: 'built to adapt to you.',
    hero_lead: 'Run multiple Minecraft clients at once, craft custom themes with your own CSS and fonts, manage Java & Bedrock Edition, browse Modrinth & CurseForge, and play over E2E Party tunnels — in a fast native Windows client.',
    hero_download: 'Download the launcher',
    hero_source: 'View the source',
    hero_dotnet: '.NET 8 bundled',
    about_eyebrow: 'ABOUT',
    about_title: 'Both Minecraft editions. Full control.',
    about_lead: 'Spectra is built on C# / .NET 8 with a native WPF window and a crisp WebView2 interface. No ads or closed clouds — just your instances, shared library caches and complete freedom to customize.',
    stat_1: 'Launch multiple Minecraft clients simultaneously without conflicts.',
    stat_2: 'Built-in themes, Theme Studio, 16-stop gradients and custom CSS.',
    stat_3: 'Full Mojang manifest (Alpha to 26.x) plus Bedrock Edition catalog.',
    stat_4: 'Full UI localization and a custom pixel typeface.',
    p1_t: 'Your own Microsoft copy',
    p1_d: 'Authentication runs in your system browser (MSAL) and local sessions are encrypted with Windows DPAPI. Access tokens never touch the HTML layer.',
    p2_t: 'Native .NET 8 on Windows',
    p2_d: 'The installer already bundles .NET 8 Runtime. Shared asset and library caches save disk space while Java (Adoptium) installs automatically.',
    p3_t: 'Open source',
    p3_d: 'All source code is public on GitHub. Installer builds never include personal API keys, accounts or local developer data.',
    uniq_eyebrow: 'UNIQUE FEATURES',
    uniq_title: 'What ordinary launchers don’t do.',
    uniq_lead: 'Spectra removes everyday limits — from running multiple game clients in parallel to built-in P2P Party tunnels.',
    u1_t: 'Launch multiple clients at once',
    u1_d: 'Need to test a server, run two modpacks side-by-side, or open a second window? Spectra provides a dedicated multi-launch button right on each instance card and in Quick Launch — with independent processes and live logs.',
    u2_t: 'Custom themes & Theme Studio',
    u2_d: 'Switch between built-in looks — Spectra, Liquid Glass, Steam, Minecraft, Windows 11, Frutiger Aero — or design your own in the built-in Live Editor with instant preview and JSON export/import.',
    u3_t: 'Party tunnels & pack sharing',
    u3_d: 'Play local worlds with friends without port forwarding or third-party VPNs: Party tunnels, live friend presence, libsodium E2E encrypted chat and one-click modpack sharing.',
    u4_t: 'Unified Java & Bedrock hub',
    u4_d: 'Launch any Java Edition version (from Alpha/Beta to 26.x) and manage Minecraft Bedrock Edition versions in one window with safe package extraction.',
    cust_eyebrow: 'DEEP CUSTOMIZATION',
    cust_title: 'Reshape the look down to the last pixel.',
    cust_lead: 'Spectra goes far beyond a single accent color — control geometry, navigation placement, gradients, fonts, icons and CSS.',
    c1_t: 'Movable navigation & layouts',
    c1_d: 'Dock navigation on the top, bottom, left or right, switch list density (cards, large tiles, compact rows) and adjust UI scale.',
    c2_t: '16-stop gradients & presets',
    c2_d: 'Build multi-stop gradients at any angle — unified across the window or independently for top bar, footer and HUD, saving up to 50 presets.',
    c3_t: 'Custom fonts, icons & CSS',
    c3_d: 'Import your own TTF/OTF/WOFF/WOFF2 fonts separately for headings and body, swap any UI icon with your own PNG, and layer custom CSS over any theme.',
    feat_eyebrow: 'CAPABILITIES',
    feat_title: 'Built for everyday play.',
    feat_lead: 'Everything you need for smooth modpacks, worlds, profile management and performance.',
    f1_t: 'Isolated instances & content',
    f1_d: 'Separate .minecraft directory per instance, automatic Fabric/Quilt/Forge/NeoForge installers, NBT world/server readers, zoomable screenshots and live .gz logs.',
    f2_t: 'Modrinth & CurseForge browse',
    f2_d: 'Search and install modpacks, mods, shaders and resource packs with automatic dependencies, pack contents preview and local .mrpack / ZIP import.',
    f3_t: 'Smart Java & GPU preference',
    f3_d: 'Automatic Eclipse Temurin / Adoptium downloads per Minecraft version, Xms/Xmx memory tuning and Windows GPU preference directly for Java.',
    f4_t: 'Profile, 3D skins & tray',
    f4_d: 'Rotatable 3D skin viewer (64×64 / 64×32), local PNG skin collection, Minecraft Services cape control, Crafty.gg history and quiet system tray notifications.',
    cta_eyebrow: 'READY TO PLAY',
    cta_title: 'Try Spectra on Windows',
    cta_desc: 'Standalone SpectraSetup.exe installer (226.4 MB) with bundled .NET 8 Runtime. Instances and accounts stay safely in %LOCALAPPDATA%\\Spectra.',
    cta_btn: 'Download SpectraSetup.exe',
    ft_who_t: 'Who makes it',
    ft_who_d: 'Spectra is an independent open-source Minecraft launcher for Windows developed in mcSpectra/Spectra.',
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
    if (window.location.protocol === 'file:') return LOCAL_INSTALLER_URL;
    const host = window.location.hostname.toLowerCase();
    if (host.endsWith('.github.io') || host.endsWith('.pages.dev') || host.endsWith('.vercel.app') || host.endsWith('.netlify.app')) {
      return FALLBACK_LFS_URL;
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

  function wireDownloadLinks() {
    const dlUrl = resolveDownloadUrl();
    $$('.js-download-exe').forEach(link => {
      link.href = dlUrl;
      link.setAttribute('download', INSTALLER_FILENAME);
      link.onclick = () => {
        showToast(state.lang === 'en'
          ? 'Downloading SpectraSetup.exe (226.9 MB)…'
          : 'Загрузка SpectraSetup.exe (226.9 МБ)…', 3600);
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
  }

  function setupScroll() {
    const header = $('#siteHeader');
    const progressBar = $('#scrollProgress');
    const sections = ['about', 'unique', 'customization', 'features']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      header.classList.toggle('scrolled', window.scrollY > 20);
      if (progressBar) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / max));
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      const y = window.scrollY + 140;
      let current = 'about';
      for (const sec of sections) {
        if (sec.offsetTop <= y) current = sec.id;
      }
      $$('.site-nav .nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();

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

  function setupCardSpotlight() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('.pillar-card, .feature-block').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  function setupTilt3D() {
    const stage = $('#heroTiltStage');
    const card = $('#heroTiltCard');
    const glare = $('#heroTiltGlare');
    if (!stage || !card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rest = { rx: 6, ry: -11, gx: 25, gy: 20 };
    const cur = { ...rest };
    const target = { ...rest };
    let rafId = null;

    const tick = () => {
      const ease = 0.11;
      cur.rx += (target.rx - cur.rx) * ease;
      cur.ry += (target.ry - cur.ry) * ease;
      cur.gx += (target.gx - cur.gx) * ease;
      cur.gy += (target.gy - cur.gy) * ease;

      card.style.transform = `rotateY(${cur.ry.toFixed(2)}deg) rotateX(${cur.rx.toFixed(2)}deg)`;
      if (glare) {
        glare.style.transform = `translate3d(${cur.gx.toFixed(2)}%, ${cur.gy.toFixed(2)}%, 0)`;
      }

      const done =
        Math.abs(target.rx - cur.rx) < 0.02 &&
        Math.abs(target.ry - cur.ry) < 0.02 &&
        Math.abs(target.gx - cur.gx) < 0.05 &&
        Math.abs(target.gy - cur.gy) < 0.05;

      if (done) {
        cur.rx = target.rx;
        cur.ry = target.ry;
        cur.gx = target.gx;
        cur.gy = target.gy;
        card.style.transform = `rotateY(${cur.ry}deg) rotateX(${cur.rx}deg)`;
        if (glare) glare.style.transform = `translate3d(${cur.gx}%, ${cur.gy}%, 0)`;
        rafId = null;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    stage.addEventListener('mousemove', e => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      target.ry = (px - 0.5) * 24;
      target.rx = -(py - 0.5) * 18;
      target.gx = px * 100;
      target.gy = py * 100;
      start();
    }, { passive: true });

    stage.addEventListener('mouseleave', () => {
      target.rx = rest.rx;
      target.ry = rest.ry;
      target.gx = rest.gx;
      target.gy = rest.gy;
      start();
    });
  }

  function init() {
    applyLanguage(state.lang);
    wireDownloadLinks();
    setupScroll();
    setupTilt3D();
    setupCardSpotlight();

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
