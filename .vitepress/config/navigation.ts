import type { DefaultTheme } from 'vitepress';
import navigation from './navigation.json';

export function sidebar(): DefaultTheme.SidebarItem[] {
  return Object.entries(navigation.sections).map(([section, title]) => ({
    text: title,
    collapsed: section !== 'start',
    items: navigation.pages.filter(page => page.section === section).map(page => ({
      text: page.title,
      link: `/${page.path}`,
    })),
  }));
}

export function navbar(): DefaultTheme.NavItem[] {
  return [
    { text: 'Get started', link: '/getting-started/overview' },
    { text: 'Administrator', link: '/administration/security' },
    { text: 'Services', link: '/user/services' },
    { text: 'Developer', link: '/developers/index' },
    { text: 'Troubleshooting', link: '/troubleshooting/index' },
    { text: 'Development', items: [{ text: 'Versions and compatibility', link: '/versions' }] },
  ];
}
