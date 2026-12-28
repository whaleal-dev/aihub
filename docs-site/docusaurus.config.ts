import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import generatedRedirects from './redirects.generated.json';

/** 公开文档站：https://docs.whaleal.com/aihub/ */
const siteUrl = process.env.DOCS_SITE_URL ?? 'https://docs.whaleal.com';
const siteBaseUrl = process.env.DOCS_SITE_BASE_URL ?? '/aihub/';

const config: Config = {
  title: 'AIHub Java 客户端',
  tagline: '面向 JDK 8+ 的 Java 大模型客户端',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  headTags: [
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'AIHub Java 大模型客户端',
        url: 'https://docs.whaleal.com/aihub/',
        inLanguage: 'zh-CN',
        description: 'AIHub 是面向 JDK 8+ 的 Java 大模型客户端，封装 OpenAI / 通义 / DeepSeek / Anthropic 的 HTTP / SSE API；不做 RAG、MCP 或 Agent。',
      }),
    },
    {
      // 百度统计（docs.whaleal.com 站点）：docs 域各站共用同一 ID。
      tagName: 'script',
      attributes: {},
      innerHTML: `var _hmt = _hmt || [];
if (location.hostname === 'docs.whaleal.com') {
(function() {
var hm = document.createElement("script");
hm.src = "https://hm.baidu.com/hm.js?a592df7e4a0c989182fad01e4332e365";
var s = document.getElementsByTagName("script")[0];
s.parentNode.insertBefore(hm, s);
})();
}`,
    },
  ],
  url: siteUrl,
  baseUrl: siteBaseUrl,
  organizationName: 'whaleal-dev',
  projectName: 'aihub',
  // GA4：Docusaurus SPA 站内跳转不整页刷新，用 clientModule 的 onRouteDidUpdate
  // 统一上报 page_view（与 www/console 共用 G-JPFTDT5XS2，报表按 hostname 区分）。
  // GA4 + 百度统计 SPA 站内路由补报（百度统计首屏由 <head> hm.js 上报，故仅补站内跳转）
  clientModules: [
    require.resolve('./src/client/analytics.ts'),
    require.resolve('./src/client/baidu-tongji.ts'),
  ],
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          // 搜索页自带 noindex, follow，不能同时出现在 sitemap 里（信号自相矛盾）；
          // 标签聚合页无独立描述与检索价值，一并排除，避免薄页稀释。
          ignorePatterns: ['**/search', '**/tags/**'],
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: generatedRedirects,
      },
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['zh', 'en'],
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: 'docs',
        searchResultLimits: 10,
        searchResultContextMaxLength: 80,
      },
    ],
  ],
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'AIHub · Whaleal',
      logo: {
        alt: 'AIHub Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档',
        },
        {type: 'search', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
        {href: 'https://www.whaleal.com', label: '官网', position: 'right'},
        {href: 'https://console.whaleal.com', label: '控制台', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '开始阅读', to: '/docs/intro'},
            {label: '模型接入', to: '/docs/capabilities/models/overview'},
            {label: 'Spring Boot', to: '/docs/integrations/spring-boot/overview'},
          ],
        },
        {
          title: '资源',
          items: [
            {label: 'GitHub', href: 'https://github.com/whaleal-dev/aihub'},
            {label: 'Issues', href: 'https://github.com/whaleal-dev/aihub/issues'},
            {label: '贡献指南', to: '/docs/reference/about/contributing'},
          ],
        },
        {
          title: '独立子站',
          items: [
            {label: 'quick-sms', href: 'https://docs.whaleal.com/quick-sms/'},
            {label: 'aihub', href: 'https://docs.whaleal.com/aihub/'},
            {label: 'mongo-sync', href: 'https://docs.whaleal.com/mongo-sync/'},
            {label: 'rds-sync', href: 'https://docs.whaleal.com/rds-sync/'},
            {label: 'mongo-analyzer', href: 'https://docs.whaleal.com/mongo-analyzer/'},
            {label: 'mongodb-exam-web', href: 'https://docs.whaleal.com/mongodb-exam-web/'},
            {label: 'wdp', href: 'https://docs.whaleal.com/wdp/'},
            {label: 'IELTS 雅思学习', href: 'https://ielts.whaleal.com/'},
          ],
        },
        {
          title: 'Whaleal 站点',
          items: [
            {label: '官网', href: 'https://www.whaleal.com'},
            {label: '产品', href: 'https://www.whaleal.com/zh/products/'},
            {label: '消息平台', href: 'https://www.whaleal.com/zh/platform/'},
            {label: '渠道集成', href: 'https://www.whaleal.com/zh/integrations/'},
            {label: '定价', href: 'https://www.whaleal.com/zh/pricing/'},
            {label: '帮助中心', href: 'https://www.whaleal.com/zh/help/cart/'},
            {label: '控制台', href: 'https://console.whaleal.com'},
            {label: '弃单挽回', href: 'https://www.whaleal.com/install/'},
          ],
        },
      ],
      copyright: `Copyright (c) ${new Date().getFullYear()} Whaleal. All rights reserved. · 沪ICP备16014802号-2`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
