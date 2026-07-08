import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: 'PageMind',
  description: 'AI-powered semantic bookmark and browser memory extension',
  version: '0.1.0',
  permissions: ['activeTab', 'scripting', 'storage'],
  action: {
    default_title: 'PageMind',
    default_popup: 'src/popup/index.html',
  },
  background: {
    service_worker: 'src/background/index.js',
    type: 'module',
  },
  content_scripts: [
    {
      matches: ['http://*/*', 'https://*/*'],
      js: ['src/content/auto-index.js'],
      run_at: 'document_idle',
    },
  ],
  options_page: 'src/options/index.html',
  host_permissions: [
    'https://api.siliconflow.cn/*',
    'http://*/*',
    'https://*/*',
  ],
})
