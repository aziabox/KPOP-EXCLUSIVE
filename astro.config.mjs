import { defineConfig } from 'astro/config';
// Site 100 % statique. format 'file' : /about est servi depuis about.html (voir public/.htaccess).
export default defineConfig({
  site: 'https://kpopexclusive.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', assets: '_a' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
