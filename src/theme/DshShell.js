import React, {useEffect} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useColorMode} from '@docusaurus/theme-common';

/* 内联图标 */
function Icon({children}) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" style={{flex: '0 0 auto'}}>
      {children}
    </svg>
  );
}
const IcoGrid = () => <Icon><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></Icon>;
const IcoBook = () => <Icon><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></Icon>;
const IcoPlug = () => <Icon><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/></Icon>;
const IcoUsers = () => <Icon><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 0 7.75"/></Icon>;
const IcoBolt = () => <Icon><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></Icon>;
const IcoTerminal = () => <Icon><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></Icon>;
const IcoSettings = () => <Icon><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></Icon>;
const IcoSun = () => <Icon><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></Icon>;
const IcoMoon = () => <Icon><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></Icon>;
const IcoMenu = () => <Icon><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></Icon>;

/* 文案以 [中文, English] 成对存放，按 locale 取用 */
const productNav = [
  {label: ['概览', 'Overview'], to: '/', icon: <IcoGrid/>},
  {label: ['产品文档', 'Product docs'], to: '/docs/products/smith', icon: <IcoBook/>, count: '3'},
  {label: ['智能史密斯', 'AFitBot Smith'], to: '/docs/products/smith', icon: <IcoBolt/>},
  {label: ['智能伴侣', 'AFitBot Mate'], to: '/docs/products/mate', icon: <IcoUsers/>},
  {label: ['健身应用', 'AFitBot Vision'], to: '/docs/products/vision', icon: <IcoTerminal/>},
];
const resourceNav = [
  {label: ['认识 AFitBot', 'About AFitBot'], to: '/docs/intro/overview', icon: <IcoBolt/>},
  {label: ['关于沸宝', 'About Feibao'], to: '/docs/company/about', icon: <IcoUsers/>},
  {label: ['支持与下载', 'Support & Downloads'], to: '/docs/support', icon: <IcoSettings/>},
  {label: ['隐私政策', 'Privacy Policy'], to: '/docs/legal/privacy', icon: <IcoBook/>},
  {label: ['服务条款', 'Terms of Service'], to: '/docs/legal/terms', icon: <IcoBook/>},
  {label: ['账号删除', 'Account Deletion'], to: '/docs/legal/account-deletion', icon: <IcoPlug/>},
];
const shortcuts = [
  {label: ['概览', 'Overview'], to: '/docs/intro/overview'},
  {label: ['Smith', 'Smith'], to: '/docs/products/smith'},
  {label: ['Mate', 'Mate'], to: '/docs/products/mate'},
  {label: ['Vision', 'Vision'], to: '/docs/products/vision'},
  {label: ['FAQ', 'FAQ'], to: '/docs/support'},
];

/* 面包屑标题：[中文, English]，key 为去掉语言前缀与尾斜杠后的规范路径 */
const DOC_TITLES = {
  '/docs/intro/overview': ['认识 AFitBot', 'Overview'],
  '/docs/products/smith': ['AFitBot Smith 智能史密斯', 'AFitBot Smith'],
  '/docs/products/mate': ['AFitBot Mate 智能健身伴侣', 'AFitBot Mate'],
  '/docs/products/vision': ['AFitBot Vision 智能健身应用', 'AFitBot Vision'],
  '/docs/company/about': ['关于沸宝', 'About Feibao'],
  '/docs/support': ['支持与下载', 'Support & Downloads'],
  '/docs/legal/privacy': ['隐私政策', 'Privacy Policy'],
  '/docs/legal/terms': ['服务条款', 'Terms of Service'],
  '/docs/legal/account-deletion': ['账号删除', 'Account Deletion'],
  '/search': ['搜索', 'Search'],
  '/': ['概览', 'Overview'],
};

/* 去掉 /en 前缀与尾斜杠，得到规范路径 */
export function normalizePath(pathname) {
  let p = pathname.replace(/^\/en(?=\/|$)/, '');
  if (!p) return '/';
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p;
}

function isEnLocale(locale) {
  return locale === 'en';
}

/* 取当前语言文案 */
function tx(pair, en) {
  return pair[en ? 1 : 0];
}

function isActive(pathname, to) {
  const p = normalizePath(pathname);
  if (to === '/') return p === '/' || p === '/en';
  return p === to || p.startsWith(to + '/');
}

export function Sidebar({open = false, onClose}) {
  const {pathname} = useLocation();
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const en = isEnLocale(currentLocale);
  return (
    <aside className={`sidebar_OVNp${open ? ' sidebarOpen_sRQS' : ''}`} aria-label={en ? 'Site navigation' : '站点导航'}>
      <Link className="brand_hRpR" aria-label="AFitBot home" to="/">
        <span className="brandMark_MAh8"><img src="/img/afitbot/logo/mark-color.png" alt="" width="32" height="32"/></span>
        <span className="brandType_U_He"><strong>AFitBot</strong></span>
      </Link>
      <div className="statusStrip_XDSY" aria-label={en ? 'Site status' : '站点状态'}>
        <span className="statusDot_EefD"/>
        <span className="statusText_Y1bk">{en ? 'Docs' : '产品文档'}</span>
        <span className="statusSep_oge_">·</span>
        <span className="statusText_Y1bk">{en ? 'Support' : '支持与政策'}</span>
      </div>
      <div className="sidebarScroll_QU6O">
        <section className="navSection_EwEB">
          <h2>{en ? 'Products' : '产品'}</h2>
          {productNav.map((n) => (
            <Link key={n.to + tx(n.label, en)} to={n.to} onClick={onClose} className={isActive(pathname, n.to) ? 'navItemActive_fYbp' : 'navItem_TxI7'}>
              {n.icon}<span>{tx(n.label, en)}</span>{n.count && <small>{n.count}</small>}
            </Link>
          ))}
        </section>
        <section className="navSection_EwEB">
          <h2>{en ? 'Quick reference' : '能力速览'}</h2>
          {resourceNav.map((n) => (
            <Link key={n.to + tx(n.label, en)} to={n.to} onClick={onClose} className={isActive(pathname, n.to) ? 'navItemActive_fYbp' : 'navItem_TxI7'}>{n.icon}<span>{tx(n.label, en)}</span></Link>
          ))}
        </section>
        <section className="panel_driz" aria-label={en ? 'Shortcuts' : '常用捷径'}>
          <h2>{en ? 'Shortcuts' : '常用捷径'}</h2>
          <div className="shortcutGrid_RcXu">
            {shortcuts.map((s) => (
              <Link key={s.to + tx(s.label, en)} to={s.to} onClick={onClose} className="shortcut_ODUP">
                <span>{tx(s.label, en)}</span>{s.em && <em>{s.em}</em>}
              </Link>
            ))}
          </div>
        </section>
        <section className="panel_driz communityPanel_SxYB" aria-label={en ? 'Contact' : '联系我们'}>
          <h2>{en ? 'Contact' : '联系我们'}</h2>
          <div className="qrGrid_LQQa">
            <figure className="qrCard__pL8 contactCard_v1">
              <span className="contactIcon_v1" aria-hidden="true">@</span>
              <figcaption><strong>info@afitbot.com</strong><span>{en ? 'Reply within 1 business day' : '一个工作日内响应'}</span></figcaption>
            </figure>
          </div>
        </section>
      </div>
    </aside>
  );
}

export function Topbar({onMenu}) {
  const {pathname} = useLocation();
  const {siteConfig, i18n: {currentLocale}} = useDocusaurusContext();
  const {colorMode, setColorMode} = useColorMode();
  const repo = `https://github.com/${siteConfig.organizationName}/${siteConfig.projectName}`;
  const en = isEnLocale(currentLocale);
  const norm = normalizePath(pathname);
  const titles = DOC_TITLES[norm];
  const crumb = titles ? titles[en ? 1 : 0] : (en ? 'Docs' : '文档');
  /* 语言切换：保留当前页面路径 */
  const otherPath = en ? (norm === '/' ? '/' : norm) : (norm === '/' ? '/en' : `/en${norm}`);
  const toggleTheme = () => setColorMode(colorMode === 'dark' ? 'light' : 'dark');
  return (
    <header className="topbar_MxVP">
      <button type="button" className="menuBtn_tvft" aria-label={en ? 'Open navigation' : '打开导航'} onClick={onMenu}><IcoMenu/></button>
      <div className="crumb_N7sp"><span className="crumbLabel_Zb49">{en ? 'Path' : '路径'}</span><strong>{crumb}</strong></div>
      <div className="topActions_b5kW">
        <button type="button" className="themeBtn_TSgx" onClick={toggleTheme} aria-label={en ? 'Toggle theme' : '切换主题'} title={en ? 'Toggle theme' : '切换主题'}>
          {colorMode === 'dark' ? <IcoSun/> : <IcoMoon/>}
        </button>
        <a className="topLink_yonA" href={otherPath}>{en ? '中文' : 'English'}</a>
        <a className="topLink_yonA" href={repo} target="_blank" rel="noreferrer">GitHub</a>
        <Link className="topLinkPrimary__IAV" to="/docs/intro/overview">{en ? 'Get started' : '快速上手'}</Link>
      </div>
    </header>
  );
}
