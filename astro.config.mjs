// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 舊站（WordPress，2020）網址 → 新網址。GitHub Pages 不能做伺服器轉址，Astro 會產生帶 canonical 的轉址頁。
const redirects = {
  '/home': '/',
  '/blog-2': '/blog/',
  '/contact-me': '/contact-us/',
  '/contract': '/contact-us/',
  '/work': '/portfolio/',
  '/vietnam-e-commerce-agency': '/service-items/',
  '/越南商業服務': '/vietnam-business-services/',
  '/limainow-網站設計流程': '/web-design/',
  '/blog/category/limainow-作品集': '/portfolio/',
  '/blog/2020/10/28/真真香肉脯行': '/portfolio/',
  '/blog/2020/10/28/asiatbls拓荒者通路服務': '/portfolio/',
  '/blog/2020/10/28/aramo-mart': '/portfolio/',
  '/blog/2020/10/28/慢步越南': '/portfolio/',
  '/blog/2020/10/28/東南亞投資報告': '/portfolio/',
  '/blog/2020/06/06/越南房地產': '/portfolio/',
  '/blog/2020/06/06/newday': '/portfolio/',
};

export default defineConfig({
  site: 'https://limainow-studio.com',
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !Object.keys(redirects).some((r) => decodeURI(page).replace(/\/$/, '').endsWith(r)),
    }),
  ],
});
