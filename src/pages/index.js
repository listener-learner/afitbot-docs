import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const questions = [
  ['应用识别不到我的动作', 'the-app-is-not-recognising-my-movement', 'Why isn’t Vision detecting my movements?'],
  ['设备不响应语音指令', 'the-machine-does-not-respond-to-voice-commands', 'Why isn’t Smith responding to voice commands?'],
  ['固件升级失败', 'firmware-update-failed', 'What if a firmware update fails?'],
  ['如何导出或删除我的数据', 'how-do-i-export-or-delete-my-data', 'How can I export or delete my data?'],
];

function Product({name, image, children}) {
  return <Link className="af-product" to={`/docs/products/${name.toLowerCase()}`}>
    <img src={`/img/afitbot/home-scenes/${image}`} alt=""/>
    <div><h3>{name}<span aria-hidden="true">→</span></h3>{children}</div>
  </Link>;
}

export default function Home() {
  const en = useDocusaurusContext().i18n.currentLocale === 'en';
  const t = (zh, english) => en ? english : zh;
  const action = useBaseUrl('/search');
  return <Layout title={t('文档中心','Documentation')} description={t('查看 Smith、Mate 和 Vision 的产品说明、技术规格与常见问题。','Explore Smith, Mate and Vision documentation, specifications and troubleshooting.')}>
    <main className="af-home">
      <header className="af-hero">
        <div className="af-kicker"><svg width="39" height="18" viewBox="0 0 39 18" fill="currentColor" aria-hidden="true">{[2,4,6,4,2].map((n,i)=><rect key={i} x={6*i} y={9-1.5*n} width="3" height={3*n} rx="1.5"/>)}<circle cx="33" cy="9" r="3"/></svg>AFitBot</div>
        <h1>{t('产品文档与支持','Product guides & support')}</h1>
        <form className="af-search" role="search" action={action}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" required name="q" aria-label={t('搜索文档','Search docs')} placeholder={t('搜索产品、功能或常见问题','Search products, features and FAQs')}/>
          <button type="submit">{t('搜索','Search')}</button>
        </form>
        <div className="af-links"><Link to="/docs/intro/overview">{t('认识 AFitBot','Explore AFitBot')}</Link><Link to="/downloads">{t('下载中心','Downloads')}</Link><a href="mailto:info@afitbot.com">{t('联系支持','Contact us')}</a></div>
      </header>
      <section><h2>{t('按产品浏览','Browse by product')}</h2>
        <div className="af-grid">
          <Product name="Smith" image="smith-hero-v2.webp">{t('智能史密斯 · 阻力模式与设备规格','Strength station · Resistance modes and specs')}</Product>
          <Product name="Mate" image="mate-home-hero-v2.jpg">{t('智能健身伴侣 · 家庭训练与课程','Training companion · Family workouts and classes')}</Product>
          <Product name="Vision" image="vision-hero-app-v1.jpg">{t('健身应用 · 训练计划与动作识别','Fitness app · Plans and motion tracking')}</Product>
        </div>
      </section>
      <section><h2>{t('常见问题','Frequently asked questions')}</h2>
        {questions.map(([zh, id, text])=><Link className="af-row" key={id} to={`/docs/support#${en?id:zh}`}>{t(zh+'？',text)}<span aria-hidden="true">→</span></Link>)}
      </section>
    </main>
  </Layout>;
}
