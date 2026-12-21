import React, {useEffect, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';

export default function Missing({className=''}) {
  const {pathname}=useLocation();
  const locale=useDocusaurusContext().i18n.currentLocale;
  const [english,setEnglish]=useState(locale==='en');
  useEffect(()=>{
    const en=locale==='en'||/^\/en(?:\/|$)/.test(pathname);
    setEnglish(en);
    if(en && locale!=='en') {
      document.title='Page not found | AFitBot';
      const previous=document.documentElement.lang;
      document.documentElement.lang='en';
      return ()=>{document.documentElement.lang=previous;};
    }
  },[pathname,locale]);
  const home=english?'/en/':'/';
  return <main className={`container margin-vert--xl ${className}`}>
    <Heading as="h1">{english?'Page not found':'找不到页面'}</Heading>
    <p>{english?'This address may have changed. Try searching the Help Center.':'页面可能已迁移，请返回帮助中心搜索。'}</p>
    <div className="af-links" style={{justifyContent:'start'}}><a href={home}>{english?'Help Center':'帮助中心'}</a><a href={home+'docs/support/contact'}>{english?'Contact support':'联系技术支持'}</a></div>
  </main>;
}
