import DefaultTheme from 'vitepress/theme';
import CompatibilityNotice from './CompatibilityNotice.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout: CompatibilityNotice,
};
