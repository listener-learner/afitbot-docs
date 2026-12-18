import React from 'react';
import components from '@theme-original/MDXComponents';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Admonition from '@theme/Admonition';

function Safety({level='warning',children}){
  const en=useDocusaurusContext().i18n.currentLocale==='en';
  const labels={note:['注意','Notice'],warning:['警告','Warning'],danger:['危险','Danger']};
  if(!Object.hasOwn(labels,level))throw Error('Invalid Safety level');
  return <Admonition type={level} title={labels[level][en?1:0]}>{children}</Admonition>;
}
function Video({src,youtube,title,poster,tracks=[]}){
  const {siteConfig,i18n}=useDocusaurusContext();
  const en=i18n.currentLocale==='en';
  if(!title||Boolean(src)===Boolean(youtube)||(youtube&&!/^[\w-]{11}$/.test(youtube)))throw Error('Video requires title and either src or YouTube ID');
  const url=youtube?`https://www.youtube.com/watch?v=${youtube}`:new URL(src,siteConfig.url).href;
  if(!url.startsWith('https://'))throw Error('Use HTTPS video URLs');
  return <figure className="af-video" data-video={url}>
    {youtube?<iframe loading="lazy" title={title} allowFullScreen src={`https://www.youtube-nocookie.com/embed/${youtube}`}/>:
      <video aria-label={title} controls playsInline preload="metadata" poster={poster} src={src} crossOrigin={tracks.length?'anonymous':undefined}>
        {tracks.map(({lang,label,src})=><track key={lang} kind="subtitles" srcLang={lang} label={label} src={src} default={lang===i18n.currentLocale}/>)}
      </video>}
    {poster&&<img src={poster} className="af-video-cover" alt=""/>}
    <figcaption>{title} · <a href={youtube?url:src}>{en?'Open video':'打开视频'}</a><span className="af-print-url"> {url}</span></figcaption>
  </figure>;
}
export default {...components,Video,Safety};
