// @ts-check
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';

const GITHUB_USER = 'listener-learner';
const REPO = 'afitbot-docs';

// The dev server can start before the first PDF build.
if (process.env.NODE_ENV === 'development') {
  mkdirSync(path.join(__dirname, 'build/manuals'), {recursive: true});
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AFitBot',
  tagline: 'AFitBot Help Center',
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
          sidebarCollapsible: true,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  clientModules: [require.resolve('./src/legacyRoutes.js')],
  plugins: [
    function helpSearch() {
      return {
        name: 'help-search',
        configureWebpack() {
          return {resolve:{alias:{'../utils/sortSearchResults$':require.resolve('./src/searchResults.js')}}};
        },
      };
    },
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexDocs: true,
        indexPages: true,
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
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 4},
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: '帮助中心',
        logo: {alt: 'AFitBot Logo', src: 'img/afitbot/logo/wordmark-color.png', srcDark: 'img/afitbot/logo/wordmark-white.png'},
        items: [
          {to: '/docs/products/smith', label: 'Smith 使用指南', position: 'left', activeBaseRegex: '/docs/(products/smith|smith/)'},
          {to: '/docs/software', label: '软件指南', position: 'left', activeBaseRegex: '/docs/(software|products/vision)'},
          {to: '/docs/support', label: '问题与支持', position: 'left'},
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
              {label: 'AFitBot App', to: '/docs/software/app'},
              {label: '健身应用 Vision', to: '/docs/products/vision'},
            ],
          },
          {
            title: '支持',
            items: [
              {label: '问题与支持', to: '/docs/support'},
              {label: '下载中心', to: '/downloads'},
              {label: '联系技术支持', to: '/docs/support/contact'},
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
