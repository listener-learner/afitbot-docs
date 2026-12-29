import React,{useEffect,useRef,useState} from 'react';
import Content from '@theme-original/DocItem/Content';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

import guides from '@site/publishing/guides.json';
const {Smith}=guides;

export default function Reader(props){
  const en=useDocusaurusContext().i18n.currentLocale==='en';
  const {metadata}=useDoc();
  return <Tools key={metadata.id} en={en}>
    {metadata.id === 'products/smith' && <header className="af-manual-meta">
      <strong>AFitBot Smith {Smith.model} · {en ? 'User Manual' : '用户使用手册'}</strong><br/>
      <small>{en ? 'Model' : '型号'} {Smith.model} · {en ? 'Document version' : '文档版本'} v{Smith.version} · {en ? 'Updated' : '更新于'} <time dateTime={Smith.date}>{Smith.date}</time></small>
    </header>}
    <Content {...props}/>
  </Tools>;
}
function Tools({en,children}){
  const t=(cn,us)=>en?us:cn;
  const root=useRef(null), dialog=useRef(null);
  const [photos,setPhotos]=useState([]),[index,setIndex]=useState(0),[zoom,setZoom]=useState(false),[status,setStatus]=useState('');
  useEffect(()=>{
    const prepare=()=>root.current?.querySelectorAll('img').forEach(img=>{img.loading='eager'});
    window.addEventListener('beforeprint',prepare);
    return ()=>window.removeEventListener('beforeprint',prepare);
  },[]);
  useEffect(()=>{
    const images=[...root.current.querySelectorAll('.theme-doc-markdown img')].filter(img=>!img.closest('a,button,.af-video')&&!img.src.endsWith('.svg'));
    setPhotos(images.map(img=>({
      src:img.currentSrc||img.src,
      alt:img.alt,
      caption:img.closest('.af-app-shot')?.querySelector('figcaption')?.textContent,
    })));
    const clean=images.map((img,i)=>{
      const show=()=>{setZoom(false);setIndex(i);dialog.current.showModal()};
      const key=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show()}};
      img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',t('放大：','Enlarge: ')+(img.alt||i+1));
      img.addEventListener('click',show);img.addEventListener('keydown',key);
      return ()=>{img.removeEventListener('click',show);img.removeEventListener('keydown',key)};
    });
    return ()=>clean.forEach(fn=>fn());
  },[en]);
  function move(n){setZoom(false);setIndex(i=>(i+n+photos.length)%photos.length)}
  async function copy(){try{await navigator.clipboard.writeText(location.href);setStatus(t('已复制','Copied'))}catch{window.prompt(t('复制地址','Copy URL'),location.href)}}
  async function print(){
    await Promise.all([...root.current.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode().catch(()=>{})}));
    await document.fonts.ready;window.print();
  }
  return <div ref={root} className="af-reader">
    <div className="af-tools"><button onClick={copy} aria-live="polite">{status||t('复制链接','Copy link')}</button><button onClick={print}>{t('打印本页','Print page')}</button><Link to="/downloads">{t('下载中心','Downloads')}</Link></div>
    <div className="af-print-brand">AFitBot · {t('文档中心','Documentation')}</div>
    {children}
    <dialog ref={dialog} className="af-lightbox" aria-label={t('图片预览','Image viewer')} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
      <div className="af-tools"><button onClick={()=>dialog.current.close()}>{t('关闭','Close')} ×</button><button onClick={()=>setZoom(!zoom)}>{zoom?t('适应屏幕','Fit'):'200%'}</button>
      {photos.length>1&&<><button onClick={()=>move(-1)} aria-label={t('上一张','Previous')}>←</button><span aria-live="polite">{index+1} / {photos.length}</span><button onClick={()=>move(1)} aria-label={t('下一张','Next')}>→</button></>}</div>
      <div key={index} className="af-slide">{photos[index]&&<img src={photos[index].src} alt={photos[index].alt} loading="lazy" className={zoom?'expanded':''} onClick={()=>setZoom(!zoom)}/>}</div><div>{photos[index]?.caption||photos[index]?.alt}</div>
    </dialog>
  </div>;
}
