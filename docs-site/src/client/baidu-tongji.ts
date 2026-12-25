/**
 * docs.whaleal.com 百度统计 SPA 站内 PV 补报。
 *
 * docs 域 6 个 Docusaurus 站共用 hm.js 站点 ID；首屏 PV 由 <head> 静态注入的
 * 官方 hm.js 代码段自动发送。Docusaurus 站内跳转不整页刷新，须在
 * onRouteDidUpdate 中补发 _trackPageview，否则百度统计会漏报所有文档页间跳转。
 *
 * 🔴 首次加载 previousLocation 为空 ⇒ 跳过，避免与首屏重复计数。
 * 🔴 主机名闸门：只在 docs.whaleal.com 放行，本地 dev / Pages 预览域不污染生产数据。
 */

const PRODUCTION_HOST = 'docs.whaleal.com';

type HmtQueue = unknown[][];

export function onRouteDidUpdate({
  location,
  previousLocation,
}: {
  location: {pathname: string; search: string};
  previousLocation?: {pathname: string; search: string} | null;
}): void {
  if (typeof window === 'undefined') return;
  if (window.location.hostname !== PRODUCTION_HOST) return;
  if (!previousLocation) return;

  const hmt = (window as unknown as {_hmt?: HmtQueue})._hmt;
  if (!Array.isArray(hmt)) return;
  hmt.push(['_trackPageview', location.pathname + location.search]);
}
