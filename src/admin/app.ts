import { StrapiAdminApp } from '@strapi/admin/strapi-admin';

const config: StrapiAdminApp = {
  config: {
    // Customize the admin panel
    locales: ['vi', 'en'],
    translations: {
      vi: {
        'app.components.LeftMenu.navbrand.title': 'SV-CMS',
        'app.components.LeftMenu.navbrand.workplace': 'Trang quản trị',
        'Auth.form.welcome.title': 'Chào mừng đến với SV-CMS',
        'Auth.form.welcome.subtitle': 'Đăng nhập để quản lý nội dung giáo dục',
      },
    },
    // Customize theme colors
    theme: {
      colors: {
        primary100: '#f0f5ff',
        primary200: '#d6e4ff',
        primary500: '#1677ff',
        primary600: '#0958d9',
        primary700: '#003eb3',
        danger700: '#cf1322',
      },
    },
    // Customize the logo (optional - replace with your own logo URL)
    auth: {
      logo: 'https://via.placeholder.com/120x40?text=SV-CMS',
    },
    head: {
      favicon: 'https://via.placeholder.com/16x16?text=SV',
    },
    // Menu logo
    menu: {
      logo: 'https://via.placeholder.com/120x40?text=SV-CMS',
    },
  },
  bootstrap(app) {
    console.log('SV-CMS Admin Panel initialized');
  },
};

export default config;
