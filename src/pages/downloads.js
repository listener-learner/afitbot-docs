import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';

export default function Downloads(){
  const en=useDocusaurusContext().i18n.currentLocale==='en';
  const title=en?'Download center':'下载中心';
  return <Layout title={title}><main className="af-downloads">
    <h1>{title}</h1>
    <p>{en?'Offline editions include product information and FAQs, not installation or safety instructions.':'离线阅读版收录产品介绍与支持问答，不能替代安装或安全操作手册。'}</p>
    {process.env.NODE_ENV==='development'&&<p>{en?'HTML downloads are available in the production preview (npm run build, then npm run serve).':'开发模式仅提供在线阅读。HTML 下载请执行 npm run build 后使用 npm run serve 预览。'}</p>}
    {['Smith','Mate','Vision'].map(name=><section key={name}>
      <h2>{name}</h2><Link to={'/docs/products/'+name.toLowerCase()}>{en?'Read online':'在线阅读'}</Link>
      {process.env.NODE_ENV!=='development'&&['zh-CN','en'].map(lang=>{
        const file=`/manuals/AFitBot-${name}-${lang}.html`;
        return <div key={lang} className="af-file"><strong>{lang==='en'?'English':'中文'} · HTML</strong>
          <a href={file} target="_blank" rel="noreferrer">{en?'Preview':'预览'}</a>
          <a href={file} download>{en?'Download':'下载'}</a></div>;
      })}
    </section>)}
  </main></Layout>;
}
