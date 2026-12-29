import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const topics = [
  {
    url: '/docs/products/smith',
    zh: 'Smith 使用指南',
    en: 'Smith guide',
    zhDesc: '设备结构、数字力量、AI 指导、安装准备与安全操作',
    enDesc: 'Parts, digital resistance, AI coaching, setup and safety',
    zhCta: '进入指南 →',
    enCta: 'Open guide →',
    icon: <path d="M3 5h18v14H3z M7 5v14 M10 10h8 M10 14h5" />,
  },
  {
    url: '/docs/software/app',
    zh: 'AFitBot App 指南',
    en: 'AFitBot App',
    zhDesc: '首次登录、训练计划排课、训练记录与数据分析',
    enDesc: 'Sign-in, workout scheduling, history and analytics',
    zhCta: '进入指南 →',
    enCta: 'Open guide →',
    icon: <path d="M10 15H3V4h18v9 M6 20h4 M14 11h7v10h-7z" />,
  },
  {
    url: '/docs/products/vision',
    zh: 'AFitBot Vision 指南',
    en: 'AFitBot Vision',
    zhDesc: '27 英寸训练屏登录、摄像头取景、动作识别与实时纠偏',
    enDesc: 'Display sign-in, camera framing, movement tracking and cues',
    zhCta: '进入指南 →',
    enCta: 'Open guide →',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </>
    ),
  },
  {
    url: '/docs/support',
    zh: '问题与支持',
    en: 'Support & troubleshooting',
    zhDesc: '连接同步、动作识别、语音控制、故障代码与售后服务',
    enDesc: 'Connectivity, tracking, voice control, error codes and service',
    zhCta: '查看排查 →',
    enCta: 'View troubleshooting →',
    icon: <path d="M3 15v-3a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-4 M3 12h4v6H3z M17 12h4v6h-4z" />,
  },
];

const questions = [
  ['support/vision', 'Vision 识别不到我的动作怎么办？', 'Why isn’t Vision detecting my movements?'],
  ['support/smith#voice', 'Smith 不响应语音指令怎么办？', 'Why isn’t Smith responding to voice commands?'],
  ['support/connection', '为什么两端的训练记录不同步？', 'Why are my workouts not syncing?'],
  ['support/smith#update', '固件升级失败怎么办？', 'What if a firmware update fails?'],
  ['support/app#data', '如何导出或删除我的数据？', 'How can I export or delete my data?'],
];

export default function Home() {
  const en = useDocusaurusContext().i18n.currentLocale === 'en';
  const t = (zh, english) => (en ? english : zh);
  const action = useBaseUrl('/search');

  return (
    <Layout
      title={t('帮助中心', 'Help Center')}
      description={t('Smith 设备、App、Vision 使用说明与问题排查。', 'Smith, App and Vision guides and troubleshooting.')}
    >
      <main className="af-home">
        <header className="af-hero">
          <div className="af-hero-inner">
            <div className="af-kicker">{t('AFitBot 帮助中心', 'AFitBot Help Center')}</div>
            <h1>{t('你需要什么帮助？', 'How can we help?')}</h1>
            <form className="af-search" role="search" action={action}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                required
                name="q"
                aria-label={t('搜索文档', 'Search docs')}
                placeholder={t('搜索功能、问题或错误代码', 'Search features, issues or error codes')}
              />
              <button type="submit">{t('搜索', 'Search')}</button>
            </form>
            <div className="af-links">
              <Link to="/docs/intro/overview">{t('快速入门', 'Quick start')}</Link>
              <Link to="/docs/smith/setup">{t('安装准备', 'Installation')}</Link>
              <Link to="/docs/software/app">AFitBot App</Link>
              <Link to="/docs/products/vision">AFitBot Vision</Link>
              <Link to="/downloads">{t('下载中心', 'Downloads')}</Link>
            </div>
          </div>
        </header>

        <div className="af-hub">
          <section>
            <h2>{t('分类浏览', 'Browse by topic')}</h2>
            <div className="af-grid">
              {topics.map((item) => (
                <Link className="af-product" key={item.url} to={item.url}>
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                  <h3>{t(item.zh, item.en)}</h3>
                  <p>{t(item.zhDesc, item.enDesc)}</p>
                  <span className="af-product-cta">{t(item.zhCta, item.enCta)}</span>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2>{t('常见问题', 'Frequently asked questions')}</h2>
            <div className="af-faq-list">
              {questions.map(([url, zh, us]) => (
                <Link className="af-row" key={url} to={'/docs/' + url}>
                  {t(zh, us)}
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
            <div className="af-faq-footer">
              <span>{t('仍未解决？', 'Still need help?')}</span>
              <Link to="/docs/support/contact">{t('联系技术支持 →', 'Contact support →')}</Link>
              <Link to="/downloads">{t('下载 App 与离线手册 →', 'Downloads & PDF manuals →')}</Link>
            </div>
          </section>
        </div>

        <section className="af-office-wrap">
          <div className="af-office">
            <div className="af-office-col">
              <h2>{t('预约产品演示', 'See the equipment in action')}</h2>
              <p>
                {t(
                  '可预约深圳现场体验，也可咨询远程演示。请告诉我们所在时区、感兴趣的产品和想看的两个动作。',
                  'Visit us in Shenzhen by appointment or ask for a live remote demonstration. Send your time zone, product of interest and two exercises you would like to see.'
                )}
              </p>
              <a
                className="af-office-link"
                href={
                  en
                    ? 'mailto:info@afitbot.com?subject=AFitBot%20Request%20a%20demo'
                    : 'mailto:info@afitbot.com?subject=AFitBot%20%E9%A2%84%E7%BA%A6%E4%BA%A7%E5%93%81%E6%BC%94%E7%A4%BA'
                }
              >
                {t('预约产品演示 ↗', 'Request a demo ↗')}
              </a>
            </div>
            <div className="af-office-col">
              <strong>{t('深圳沸宝科技有限公司', 'Shenzhen Feibao Technology Co., Ltd')}</strong>
              <p>
                {t('中国 广东省深圳市宝安区', "Bao'an District, Shenzhen, Guangdong, China")}
                <br />
                {t('周一至周五 09:00–18:30（GMT+8）', 'Mon–Fri 09:00–18:30 (GMT+8)')}
              </p>
              <div className="af-office-links">
                <a className="af-office-link" href="tel:+8618664352630">+86 186 6435 2630</a>
                <a className="af-office-link" href="mailto:info@afitbot.com">info@afitbot.com</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
