import { defineConfig } from 'vitepress';
import { navbar, sidebar } from './config/navigation';

const base = process.env.DOCS_BASE ?? '/';
if (!base.startsWith('/') || !base.endsWith('/') || base.includes('..') || base.includes('?') || base.includes('#')) {
  throw new Error('DOCS_BASE must be an absolute site path ending in /');
}
const year = new Date().getFullYear();

export default defineConfig({
  title: 'Tyravex',
  description: 'Tyravex panel, agent, Eggs and plugin documentation.',
  lang: 'en',
  base,
  appearance: 'dark',
  cleanUrls: true,
  ignoreDeadLinks: false,
  srcExclude: ['README.md', 'scripts/**', 'tests/**', 'node_modules/**'],
  head: [['link', { rel: 'icon', type: 'image/png', href: `${base}branding/tyravex-symbol.png` }]],
  themeConfig: {
    logo: { src: '/branding/tyravex-symbol.png', alt: 'Tyravex' },
    siteTitle: 'Tyravex',
    nav: navbar(),
    sidebar: sidebar(),
    outline: { label: 'On this page', level: [2, 3] },
    docFooter: { prev: 'Previous page', next: 'Next page' },
    editLink: { pattern: 'https://github.com/Tyravex/docs/edit/main/:path', text: 'Edit this page on GitHub' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/Tyravex' }],
    search: { provider: 'local' },
    footer: { copyright: `© ${year} Tyravex. All rights reserved.` },
  },
});
