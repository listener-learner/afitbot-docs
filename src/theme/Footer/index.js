import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Footer() {
  const {i18n} = useDocusaurusContext();
  const en = i18n.currentLocale === 'en';
  const t = (zh, english) => (en ? english : zh);
  const markSrc = useBaseUrl('/img/afitbot/logo/mark-color.png');
  const wordSrc = useBaseUrl('/img/afitbot/logo/wordmark-white.png');
  const [siteOrigin, setSiteOrigin] = useState('https://www.afitbot.com');

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ) {
      setSiteOrigin('http://localhost:4173');
    }
  }, []);

  const siteUrl = (path) => `${siteOrigin}${en ? '' : '/zh'}${path}`;

  return (
    <footer className="af-official-footer official">
      <div className="af-official-sitemap siteMap" id="directory">
        <div className="af-foot-brand footBrand">
          <a className="af-foot-logo logo" href={siteUrl('/')}>
            <img className="symbol" src={markSrc} alt="" width="34" height="34" />
            <img className="word" src={wordSrc} alt="AFitBot" width="114" />
          </a>
          <p>{t('让训练成为生活的一部分。', 'Make training part of life.')}</p>
          <p>{t('AFitBot 由深圳沸宝科技有限公司开发和运营', 'AFitBot is developed and operated by Shenzhen Feibao Technology Co., Ltd.')}</p>
          <a className="af-foot-accent subscribe" href="mailto:info@afitbot.com?subject=AFitBot%20news%20request">
            {t('邮件申请接收动态 ↗', 'Request updates by email ↗')}
          </a>
          <div className="af-official-networks networks">
            <a target="_blank" rel="noopener noreferrer" aria-label="X" title="X" href="https://x.com/afitbot?utm_source=afitbot.com&utm_medium=footer&utm_campaign=social">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
              </svg>
            </a>
            <a target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube" href="https://www.youtube.com/@afitbot.official?utm_source=afitbot.com&utm_medium=footer&utm_campaign=social">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10.2 9.1v5.8L15.4 12l-5.2-2.9Z" />
              </svg>
            </a>
            <a target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok" href="https://www.tiktok.com/@afitbot.official?utm_source=afitbot.com&utm_medium=footer&utm_campaign=social">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
            <a target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" href="https://www.facebook.com/profile.php?id=61594425283501&utm_source=afitbot.com&utm_medium=footer&utm_campaign=social">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <strong>{t('产品', 'Products')}</strong>
          <a href={siteUrl('/smith/')}>AFitBot Smith</a>
          <a href={siteUrl('/how-it-works/')}>{t('训练体验', 'Training Experience')}</a>
          <a href={siteUrl('/vision/')}>AFitBot Vision</a>
        </div>

        <div>
          <strong>{t('公司', 'Company')}</strong>
          <a href={siteUrl('/about/')}>{t('关于我们', 'About')}</a>
          <Link to="/">{t('帮助中心', 'Help Center')}</Link>
          <Link to="/downloads">{t('下载中心', 'Downloads')}</Link>
        </div>

        <address className="af-official-address" id="contacts">
          <strong>{t('联系我们', 'Contact us')}</strong>
          <span>{t('中国 广东省深圳市宝安区', "Bao'an District, Shenzhen, Guangdong, China")}</span>
          <a href="tel:+8618664352630">+86 186 6435 2630</a>
          <a className="af-foot-accent addressMail" href="mailto:info@afitbot.com">info@afitbot.com</a>
          <span>{t('周一至周五 09:00–18:30（GMT+8）', 'Mon–Fri 09:00–18:30 (GMT+8)')}</span>
          <Link to="/docs/support/contact">{t('保修与售后', 'After-sales support')}</Link>
        </address>
      </div>

      <div className="af-official-legal legalRow">
        <span>
          {t(
            '© 2026 深圳沸宝科技有限公司 版权所有。',
            '© 2026 Shenzhen Feibao Technology Co., Ltd. All rights reserved.'
          )}
        </span>
        <Link to="/docs/legal/privacy">{t('隐私政策', 'Privacy policy')}</Link>
        <Link to="/docs/legal/terms">{t('服务条款', 'Terms of service')}</Link>
        <Link to="/docs/legal/account-deletion">{t('账号注销', 'Account deletion')}</Link>
      </div>
    </footer>
  );
}
