import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://nbssistemas.github.io',
  base: '/acervo-simbolos-municipais',
  // Mantém os símbolos como arquivos (nunca embutidos), para download e cache.
  vite: { build: { assetsInlineLimit: 0 } },
});
