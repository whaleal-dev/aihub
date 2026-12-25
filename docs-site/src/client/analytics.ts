/**
 * docs.whaleal.com 的 GA4 接入。
 *
 * 与 www / console 共用数据流 G-JPFTDT5XS2（分组口径：docs+www+console 一个 ID，
 * cart 独立 G-R98573LJR6，ielts 独立 G-VZ9CBG3538）。报表按 hostname 维度区分来源。
 *
 * 🔴 本站是 Docusaurus SPA：站内文档跳转不会整页刷新，若只在 <head> 里放静态
 *    gtag config，站内导航会漏报 page_view。故用 Docusaurus clientModule 的
 *    onRouteDidUpdate 生命周期统一上报（与官方 @docusaurus/plugin-google-gtag 同思路）。
 * 🔴 主机名闸门：GA ID 是构建期常量（无 CI secret 条件）⇒ 只在 docs.whaleal.com 放行，
 *    本地 dev 与 Pages 预览域不加载 gtag、不弹横幅，避免污染生产数据。
 */

const GA_MEASUREMENT_ID = 'G-JPFTDT5XS2';

/** localStorage 键：与其他站同名（localStorage 按源隔离，各站独立同意）。 */
const CONSENT_KEY = 'whaleal_analytics_consent';

/** 生产主机名；只有它放行 gtag。本地 dev / *.pages.dev / *.github.io 预览域一律不加载。 */
const PRODUCTION_HOST = 'docs.whaleal.com';

export type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

/**
 * 是否启用埋点：浏览器 + 生产主机名 + 配了 ID。
 * 🔴 ID 是构建期常量，没有 www 那种 CI secret 闸门 ⇒ 必须按主机名硬闸门，
 *    否则本地 dev 与 Pages 预览域会把非生产流量写进生产 GA 媒体资源。
 */
export function isAnalyticsOn(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.location.hostname === PRODUCTION_HOST &&
    Boolean(GA_MEASUREMENT_ID)
  );
}

// 客户端初始化：只执行一次（模块被 Docusaurus 加载时）。
if (isAnalyticsOn()) {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };

  // Consent Mode v2：默认拒绝，与 www/console 口径一致。
  // 横幅（src/theme/Root.tsx）在用户表态后，经 setConsent 把 analytics_storage 升级为 granted。
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });

  window.gtag('js', new Date());

  // send_page_view: false —— 首屏与后续导航统一由 onRouteDidUpdate 上报，避免重复计数。
  // 跨网域衡量：纯 gtag.js 部署，域名列表写进 config.linker.domains 才生效。
  // 含 docs 自身 + 共用同流的 www/console；cart 已独立，不在此列。
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    linker: {
      domains: ['www.whaleal.com', 'console.whaleal.com', 'docs.whaleal.com'],
    },
  });

  // 老访客：上次已同意过 ⇒ 立即补交 granted（否则被默认值一路拒到底，会话无法串联）。
  if (getConsent() === 'granted') {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
  }

  // 异步加载 gtag.js（consent default 与 config 已入队，加载后顺序处理）。
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/** 当前同意状态：'granted' | 'denied' | null（未表态）。 */
export function getConsent(): Consent | null {
  if (typeof window === 'undefined') return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

/**
 * 记录同意决定并同步 gtag。
 * 与 www/console 同口径：同意后立刻补发一次 page_view，避免本次访问整体丢失。
 */
export function setConsent(decision: Consent): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, decision);
  } catch {
    // 隐私模式下 localStorage 不可用 —— 忽略，只是本次会话不再上报
  }
  if (typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    analytics_storage: decision,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  if (decision === 'granted') {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: window.location.pathname + window.location.search,
    });
  }
}

/**
 * Docusaurus SPA 路由更新后触发（首次加载也会触发）。
 * 每次路由发一条 page_view，保证站内文档导航不漏报。
 */
export function onRouteDidUpdate({
  location,
}: {
  location: {pathname: string; search: string};
  previousLocation?: {pathname: string; search: string} | null;
}): void {
  if (!isAnalyticsOn() || !window.gtag) return;
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: location.pathname + location.search,
  });
}
