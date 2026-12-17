import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

/* 首页内容。全站外壳（sidebar + topbar）由 @theme/Layout 统一提供。
   文案以 [中文, English] 成对存放，按当前 locale 取用。 */

const quickLinks = [
  {title: ['认识 AFitBot', 'About AFitBot'], desc: ['AI 原生的软硬件，把设备、课程与 AI 指导融入日常训练。', 'AI-native hardware and software that brings equipment, courses and AI coaching into everyday training.'], tag: ['概览', 'Overview'], to: '/docs/intro/overview'},
  {title: ['三款产品', 'Three products'], desc: ['Smith 力量站、Mate 健身伴侣、Vision 健身应用，一套智能层。', 'Smith strength station, Mate training companion and Vision app — one intelligence layer.'], tag: ['产品', 'Products'], to: '/docs/products/smith'},
  {title: ['支持与下载', 'Support & Downloads'], desc: ['下载应用、查看常见问题，或直接提交技术支持工单。', 'Download the app, read the FAQ, or open a support ticket.'], tag: ['支持', 'Support'], to: '/docs/support'},
];

const COPY = {
  zh: {
    title: 'AFitBot - 文档与支持',
    description: 'AFitBot 文档中心：Smith 智能史密斯、Mate 智能健身伴侣、Vision 健身应用的产品文档、支持与政策。',
    bannerAlt: 'AFitBot 智能训练',
    h1: '你的居家训练，有了 AI 教练',
    lead: 'AFitBot 是深圳沸宝科技打造的 AI 原生训练软硬件。课程、计划、动作识别与训练报告，让每一次投入都有方向与回响。',
    btnPrimary: '了解 AFitBot',
    btnGhost: '浏览产品',
    ecoTitle: '三款产品，一个闭环',
    ecoLead: 'Vision 计划与记录，Smith 执行与扩展，Mate 随身延伸——共享同一账号与数据层，切换场景不意味着从零开始。',
    terminalTitle: 'AFitBot · 产品生态',
    terminalBody: `Vision   课程 · 计划 · 动作识别 · 训练报告
Smith    电机阻力 · 视觉纠正 · 语音调节
Mate     家庭共享 · 实时纠姿 · 离线课程

一个账号，数据在三款产品间自由流动。`,
    aboutLink: '了解沸宝',
    capTitle: '关键能力',
    caps: [
      ['动作库', '600+ 动作示范与引导课程，覆盖不同目标与训练场景。'],
      ['AI 纠正', '端侧视觉识别动作与姿态，深度、节奏、对位偏差即时提示。'],
      ['精准阻力', '电机阻力步进精确到 0.1 kg，每一次发力都被记录与校准。'],
      ['隐私优先', '识别与处理在设备端完成，数据上传前去标识化，可随时导出或删除。'],
    ],
    readTitle: '接着读',
    colProduct: '产品',
    colCompany: '公司',
    colSupport: '支持与政策',
    links: {
      smith: '智能史密斯 Smith',
      mate: '智能伴侣 Mate',
      vision: '健身应用 Vision',
      about: '关于沸宝',
      overview: '认识 AFitBot',
      support: '支持与下载',
      privacy: '隐私政策',
      terms: '服务条款',
      deletion: '账号删除',
    },
  },
  en: {
    title: 'AFitBot - Docs & Support',
    description: 'AFitBot documentation: product docs, support and policies for AFitBot Smith, Mate and Vision.',
    bannerAlt: 'AFitBot smart training',
    h1: 'Home training, with an AI coach',
    lead: 'AFitBot is AI-native training hardware and software from Shenzhen Feibao Technology. Courses, plans, movement tracking and training reports give every session direction and feedback.',
    btnPrimary: 'Explore AFitBot',
    btnGhost: 'View products',
    ecoTitle: 'Three products, one loop',
    ecoLead: 'Vision plans and records, Smith executes and expands, Mate extends it anywhere — sharing one account and one data layer, so switching scenes never means starting over.',
    terminalTitle: 'AFitBot · Product ecosystem',
    terminalBody: `Vision   Courses · Plans · Movement tracking · Reports
Smith    Motor resistance · Visual feedback · Voice control
Mate     Family sharing · Real-time form check · Offline courses

One account, data flowing freely across all three products.`,
    aboutLink: 'About Feibao',
    capTitle: 'Key capabilities',
    caps: [
      ['Movement library', '600+ movement demos and guided courses across goals and training scenarios.'],
      ['AI correction', 'On-device visual tracking of posture, depth, tempo and alignment, with instant cues.'],
      ['Precise resistance', 'Motor resistance in 0.1 kg steps — every effort recorded and calibrated.'],
      ['Privacy first', 'Recognition and processing happen on-device; data is de-identified before upload, and can be exported or deleted anytime.'],
    ],
    readTitle: 'Keep reading',
    colProduct: 'Products',
    colCompany: 'Company',
    colSupport: 'Support & policies',
    links: {
      smith: 'AFitBot Smith',
      mate: 'AFitBot Mate',
      vision: 'AFitBot Vision',
      about: 'About Feibao',
      overview: 'About AFitBot',
      support: 'Support & Downloads',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      deletion: 'Account Deletion',
    },
  },
};

function pick(pair, en) {
  return en ? pair[1] : pair[0];
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const en = i18n?.currentLocale === 'en';
  const c = en ? COPY.en : COPY.zh;
  return (
    <Layout title={c.title} description={c.description}>
      <div className="page_IdJK">
        <header className="hero_aEcG">
          <div className="banner_d9gt">
            <picture><img className="bannerImg_n9LM" src="/img/afitbot/home-scenes/smith-training-v4.webp" alt={c.bannerAlt} width="1280" height="480"/></picture>
          </div>
          <div className="heroGrid_ibpR">
            <div className="heroCopy_zvrZ">
              <h1>{c.h1}</h1>
              <p className="lead_qqEL">{c.lead}</p>
              <div className="actions_OvQX">
                <Link className="btnPrimary_hBjO" to="/docs/intro/overview">{c.btnPrimary}</Link>
                <Link className="btnGhost_qNii" to="/docs/products/smith">{c.btnGhost}</Link>
              </div>
            </div>
            <ol className="startList_sf7V">
              {quickLinks.map((q) => (
                <li key={q.to}>
                  <Link className="startItem_XckQ" to={q.to}>
                    <strong>{pick(q.title, en)}</strong><span>{pick(q.desc, en)}</span><em>{pick(q.tag, en)}</em>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </header>
        <section className="section_Q9Zo">
          <h2 className="sectionTitle_Ut5p">{c.ecoTitle}</h2>
          <p className="sectionLead_Inp5">{c.ecoLead}</p>
          <div className="termWrap_nB2I">
            <div className="terminal_hZlC">
              <div className="terminalBar_Po4Z">
                <span className="dot_K917 dotR_N8mQ"/><span className="dot_K917 dotY_qYkv"/><span className="dot_K917 dotG_jQ_M"/>
                {c.terminalTitle}
              </div>
              <pre className="terminalBody_mJ3q">{c.terminalBody}</pre>
            </div>
          </div>
          <Link className="textLink_HFlz" to="/docs/company/about">{c.aboutLink}</Link>
        </section>
        <section className="section_Q9Zo">
          <h2 className="sectionTitle_Ut5p">{c.capTitle}</h2>
          <dl className="spec_Rci4">
            {c.caps.map(([k, v]) => (
              <div className="specRow_XNsI" key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
        <section className="section_Q9Zo">
          <h2 className="sectionTitle_Ut5p">{c.readTitle}</h2>
          <div className="docCols_UBRL">
            <div className="docCol_BUB8"><h3>{c.colProduct}</h3><ul>
              <li><Link to="/docs/products/smith">{c.links.smith}</Link></li>
              <li><Link to="/docs/products/mate">{c.links.mate}</Link></li>
              <li><Link to="/docs/products/vision">{c.links.vision}</Link></li>
            </ul></div>
            <div className="docCol_BUB8"><h3>{c.colCompany}</h3><ul>
              <li><Link to="/docs/company/about">{c.links.about}</Link></li>
              <li><Link to="/docs/intro/overview">{c.links.overview}</Link></li>
            </ul></div>
            <div className="docCol_BUB8"><h3>{c.colSupport}</h3><ul>
              <li><Link to="/docs/support">{c.links.support}</Link></li>
              <li><Link to="/docs/legal/privacy">{c.links.privacy}</Link></li>
              <li><Link to="/docs/legal/terms">{c.links.terms}</Link></li>
              <li><Link to="/docs/legal/account-deletion">{c.links.deletion}</Link></li>
            </ul></div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
