// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const GITHUB_USER = 'listener-learner';
const REPO = 'afitbot-docs';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AFitBot',
  tagline: 'AI 原生的居家训练软硬件 —— 你的居家训练，有了 AI 教练。',
  favicon: 'img/afitbot/favicon-32.png',

  future: {v4: true},

  url: 'https://docs.afitbot.com',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: GITHUB_USER,
  projectName: REPO,
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN', 'en'],
    localeConfigs: {
      'zh-CN': {
        label: '中文',
        direction: 'ltr',
        htmlLang: 'zh-CN',
      },
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: `https://github.com/${GITHUB_USER}/${REPO}/edit/main/`,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        language: ['zh', 'en'],
        docsRouteBasePath: '/docs',
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/afitbot/og-cover.png',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: '文档中心',
        logo: {alt: 'AFitBot Logo', src: 'img/afitbot/logo/wordmark-color.png', srcDark: 'img/afitbot/logo/wordmark-white.png'},
        items: [
          {to: '/docs/intro/overview', label: '概览', position: 'left'},
          {type: 'dropdown', label: '产品文档', position: 'left', items: ['Smith','Mate','Vision'].map(label => ({label, to: `/docs/products/${label.toLowerCase()}`}))},
          {to: '/docs/support', label: '支持与下载', position: 'left'},
          {to: '/downloads', label: '下载中心', position: 'left'},
          {type: 'search', position: 'right'},
          {type: 'localeDropdown', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '产品',
            items: [
              {label: '智能史密斯 Smith', to: '/docs/products/smith'},
              {label: '智能伴侣 Mate', to: '/docs/products/mate'},
              {label: '健身应用 Vision', to: '/docs/products/vision'},
            ],
          },
          {
            title: '支持',
            items: [
              {label: '支持与下载', to: '/docs/support'},
              {label: '关于沸宝', to: '/docs/company/about'},
            ],
          },
          {
            title: '政策',
            items: [
              {label: '隐私政策', to: '/docs/legal/privacy'},
              {label: '服务条款', to: '/docs/legal/terms'},
              {label: '账号删除', to: '/docs/legal/account-deletion'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} 深圳沸宝科技有限公司. AFitBot 保留所有权利。`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
