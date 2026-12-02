import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sabiasagi.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
