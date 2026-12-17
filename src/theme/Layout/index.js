import React, {useEffect, useState} from 'react';
import OriginalLayout from '@theme-original/Layout';
import {Sidebar, Topbar} from '../DshShell';
import '../../css/dsh-home.css';

/* 全站统一外壳。
   外壳必须放进 OriginalLayout 的 children（即 main-wrapper 内部），
   使 appShell 成为 main-wrapper 的直接子元素——这样原站 CSS 里的
   `.main-wrapper>div{padding:0!important}` 只清掉 appShell 的 padding，
   而不会误伤页面内容（page_IdJK / docRoot）的左右留白。 */
export default function Layout(props) {
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add('dsh-shell-active');
    return () => document.body.classList.remove('dsh-shell-active');
  }, []);

  /* 路由变化时关闭移动端抽屉 */
  useEffect(() => {
    setNavOpen(false);
  }, [props.location?.pathname]);

  const {children, ...rest} = props;
  return (
    <OriginalLayout {...rest}>
      <div className="appShell_Y6CF">
        <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
        <button
          type="button"
          className={navOpen ? 'overlay_lH9m overlayOpen_eHoH' : 'overlay_lH9m'}
          aria-label="关闭导航"
          onClick={() => setNavOpen(false)}
        />
        <div className="workspace_Xud1">
          <Topbar onMenu={() => setNavOpen(true)} />
          <div className="content_vcL7" id="dsh-shell-content">
            {children}
          </div>
        </div>
      </div>
    </OriginalLayout>
  );
}
