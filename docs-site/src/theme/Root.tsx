/**
 * 全站包裹组件（Docusaurus theme Root）
 *
 * 职责：挂载分析同意横幅。GA4 的注入与 SPA page_view 上报留在
 * src/client/analytics.ts（clientModules，提供 onRouteDidUpdate 生命周期），
 * 两处不重复初始化 gtag —— 横幅只通过 setConsent 更新同一个 consent 状态。
 */

import React from 'react';
import ConsentBanner from '../components/ConsentBanner';

export default function Root({children}: {children: React.ReactNode}): React.ReactElement {
  return (
    <>
      {children}
      <ConsentBanner />
    </>
  );
}
