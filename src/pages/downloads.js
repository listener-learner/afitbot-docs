import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import guides from '../../publishing/guides.json';
import manualStem from '../../publishing/manualStem.cjs';

export default function Downloads(){
  const en=useDocusaurusContext().i18n.currentLocale==='en';
  const t=(zh,us)=>en?us:zh;
  const title=t('下载中心','Downloads');
  return <Layout title={title}><main className="af-downloads">
    <h1>{title}</h1>
    <section id="app"><h2>AFitBot App</h2><Link to="/docs/software/app">{t('手机端指南','Mobile guide')}</Link>
      <div className="af-file"><strong>{t('版本与兼容性见商店','See store for version and compatibility')}</strong>
        <a href="https://apps.apple.com/us/app/afitbot/id6780715460">App Store</a>
        <a href="https://play.google.com/store/apps/details?id=com.afitbot.app">Google Play</a>
      </div>
    </section>
    <section id="manuals"><h2>{t('离线手册','Offline manuals')}</h2>
    <p>{t('以下手册供参考，不替代正式安装说明或安全手册。','These previews do not replace model-specific installation or safety instructions.')}</p>
    {Object.entries(guides).map(([name,guide])=><div key={name} className="af-file">
      <strong>{name} {guide.model} · {guide.model ? t('用户使用手册','User Manual') : t('预览版','Preview')} v{guide.version} · {guide.date}</strong>
      <Link to={'/docs/'+(guide.sections?.[0].items[0] ?? guide.pages[0])}>{t('在线阅读','Read online')}</Link>
      {process.env.NODE_ENV==='production' && (en?['en','zh-CN']:['zh-CN','en']).map(lang=><a key={lang} href={`/manuals/${manualStem(name,lang)}.pdf`} download>{lang==='en'?'English':'中文'} PDF ↓</a>)}
    </div>)}
    </section>
    <section><h2>{t('版本更新','Updates')}</h2><Link to="/docs/resources/releases">{t('版本更新记录','Release notes')}</Link></section>
  </main></Layout>;
}
