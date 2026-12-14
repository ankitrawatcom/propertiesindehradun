import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadRedirectsManifest, renderHtaccess } from './src/utils/htaccess';

function htaccessGeneratorIntegration() {
  return {
    name: 'propertiesindehradun-htaccess-generator',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const distPath = fileURLToPath(dir);
        const manifest = loadRedirectsManifest();
        const content = renderHtaccess(manifest);
        fs.writeFileSync(path.join(distPath, '.htaccess'), content, 'utf8');
      },
    },
  };
}

export default defineConfig({
  site: 'https://propertiesindehradun.in',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [htaccessGeneratorIntegration()],
  vite: {
    plugins: [tailwindcss()],
  },
});
