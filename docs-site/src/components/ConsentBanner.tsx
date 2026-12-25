/**
 * 分析同意横幅（GA4 + Consent Mode v2）
 *
 * 与 www / console / quick-sms docs-site 口径一致：
 * - 默认拒绝（analytics.ts 的 consent default denied），用户显式同意后才上报。
 * - 已表态（granted/denied）不再显示，决定记在 localStorage，按源隔离。
 * - 只承载非识别性统计，不收集可识别信息。
 *
 * Docusaurus 是 SPA：横幅挂在 theme/Root.tsx（全站包裹），路由切换不重挂载，
 * 所以决定一次即可覆盖整站。
 */

import React, {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {getConsent, isAnalyticsOn, setConsent} from '../client/analytics';

export default function ConsentBanner(): React.ReactElement | null {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 非生产域（本地 dev / Pages 预览）不弹横幅、不加载 gtag
    if (!isAnalyticsOn()) return;
    if (getConsent() !== null) return;
    setVisible(true);
  }, []);

  // 横幅是 fixed 悬浮在视口底部，会压住 footer 的版权行/链接。
  // 显示期间给 footer 加 margin-bottom 把页面撑高，让内容能完整滚动到横幅上方；
  // 实测高度 + bottom 偏移 + 余量，任何屏宽/换行都精确；表态后留白收回。
  // 注意：不能改 body.paddingBottom —— Docusaurus 的 body 有 overflow-x:hidden
  // 自成滚动上下文，body 的 padding 不计入 html 的可滚动高度，撑不开页面。
  // footer 的 margin 走正常文档流，能真正撑高 html 的滚动区域。
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.removeProperty('--ga-banner-space');
      return;
    }
    const banner = bannerRef.current;
    if (!banner) return;
    const apply = () => {
      const gap = parseFloat(getComputedStyle(banner).bottom) || 0;
      root.style.setProperty('--ga-banner-space', `${Math.ceil(banner.offsetHeight + gap + 16)}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(banner);
    window.addEventListener('resize', apply);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', apply);
      root.style.removeProperty('--ga-banner-space');
    };
  }, [visible]);

  const decide = useCallback((decision: 'granted' | 'denied') => {
    setConsent(decision);
    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div ref={bannerRef} className="ga-consent-banner" role="region" aria-label="分析 Cookie 同意">
      <p className="ga-consent-banner__text">
        本站使用 Google Analytics 了解页面访问情况，以改进文档内容。不会收集任何可识别个人的信息。
        你可以随时拒绝，拒绝不影响正常使用。
      </p>
      <div className="ga-consent-banner__actions">
        <button
          type="button"
          className="ga-consent-banner__btn ga-consent-banner__btn--accept"
          onClick={() => decide('granted')}>
          同意
        </button>
        <button
          type="button"
          className="ga-consent-banner__btn ga-consent-banner__btn--decline"
          onClick={() => decide('denied')}>
          拒绝
        </button>
      </div>
    </div>
  );
}
