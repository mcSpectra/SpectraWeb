# SpectraWeb

Официальный сайт лаунчера **Spectra** для Minecraft Java & Bedrock Edition (Windows x64), подготовленный для деплоя на **Cloudflare Pages**.

## Структура
- `index.html`, `styles/spectra.css`, `scripts/app.js` — статический сайт без сборщиков.
- `assets/` — фирменные шрифты (`SpectraPixel`, `SpectraReading`), логотип, пиксельные иконки и превью интерфейса.
- `downloads/SpectraSetup.exe` — автономный установщик (`v0.28.2`, Windows x64, 226.4 МБ) в Git LFS.
- `_redirects` — перенаправление прямых запросов `/downloads/SpectraSetup.exe` на бинарник Git LFS (обходит лимит 25 МиБ на статический файл в Cloudflare Pages).
- `_headers` — заголовки безопасности и кэширования для Cloudflare Pages.

## Деплой на Cloudflare Pages
1. Откройте **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Выберите репозиторий **`mcSpectra/SpectraWeb`**.
3. Настройки сборки:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(оставить пустым)*
   - **Build output directory:** `/` *(или оставить пустым)*
4. Нажмите **Save and Deploy**. Сайт сразу получит бесплатный домен `*.pages.dev` с HTTPS и будет обновляться при каждом `git push`.
