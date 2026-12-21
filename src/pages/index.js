import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const topics = [
  ['/docs/products/smith','Smith 使用指南','Smith guide','快速入门、安装与故障排查','Quick start, installation and troubleshooting','M3 5h18v14H3z M7 5v14 M10 10h8 M10 14h5'],
  ['/docs/software','软件指南','Software guides','手机 App 与 Vision 训练端','Mobile app and Vision','M10 15H3V4h18v9 M6 20h4 M14 11h7v10h-7z'],
  ['/docs/support','问题与支持','Support','连接、动作识别与设备排查','Connectivity, tracking and device issues','M3 15v-3a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-4 M3 12h4v6H3z M17 12h4v6h-4z'],
  ['/downloads','下载中心','Downloads','下载 App、离线手册与版本说明','Get the app, guides and release notes','M12 3v12 M7 10l5 5 5-5 M4 15v5h16v-5'],
];
const questions = [
  ['support/vision','Vision 识别不到我的动作怎么办？','Why isn’t Vision detecting my movements?'],
  ['support/smith#voice','Smith 不响应语音指令怎么办？','Why isn’t Smith responding to voice commands?'],
  ['support/connection','为什么两端的训练记录不同步？','Why are my workouts not syncing?'],
  ['support/smith#update','固件升级失败怎么办？','What if a firmware update fails?'],
  ['support/app#data','如何导出或删除我的数据？','How can I export or delete my data?'],
];
export default function Home() {
  const en = useDocusaurusContext().i18n.currentLocale === 'en';
  const t = (zh, english) => en ? english : zh;
  const action = useBaseUrl('/search');
  return <Layout title={t('帮助中心','Help Center')} description={t('Smith 设备、App、Vision 使用说明与问题排查。','Smith, App and Vision guides and troubleshooting.')}>
    <main className="af-home">
      <header className="af-hero">
        <div className="af-kicker">{t('AFitBot 帮助中心','AFitBot Help Center')}</div>
        <h1>{t('你需要什么帮助？','How can we help?')}</h1>
        <form className="af-search" role="search" action={action}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" required name="q" aria-label={t('搜索文档','Search docs')} placeholder={t('搜索功能、问题或错误代码','Search features, issues or error codes')}/>
          <button type="submit">{t('搜索','Search')}</button>
        </form>
        <div className="af-links"><Link to="/docs/intro/overview">{t('快速入门','Quick start')}</Link><Link to="/docs/smith/setup">{t('安装准备','Installation')}</Link><Link to="/docs/software/app">AFitBot App</Link><Link to="/docs/products/vision">AFitBot Vision</Link></div>
      </header>
      <section><h2>{t('分类浏览','Browse by topic')}</h2><div className="af-grid">
        {topics.map(([url,zh,us,cnDesc,enDesc,path])=><Link className="af-product" key={url} to={url}><div>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={path}/></svg>
          <h3>{t(zh,us)}<span aria-hidden="true">→</span></h3>{t(cnDesc,enDesc)}</div></Link>)}
      </div></section>
      <section><h2>{t('常见问题','Frequently asked questions')}</h2>
        {questions.map(([url,zh,us])=><Link className="af-row" key={url} to={'/docs/'+url}>{t(zh,us)}<span aria-hidden="true">→</span></Link>)}
        <p className="af-links">{t('仍未解决？','Still need help?')}<Link to="/docs/support/contact">{t('联系技术支持','Contact support')}</Link></p>
      </section>
      <section className="af-policy"><h2>{t('法律与政策','Legal and policies')}</h2><div className="af-links"><Link to="/docs/legal/privacy">{t('隐私政策','Privacy policy')}</Link><Link to="/docs/legal/terms">{t('服务条款','Terms of service')}</Link><Link to="/docs/legal/account-deletion">{t('账号删除','Account deletion')}</Link></div></section>
    </main>
  </Layout>;
}
