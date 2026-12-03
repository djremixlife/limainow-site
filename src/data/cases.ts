// 品牌與網紅行銷案例。2026-12-03 Andy 定：
// ①Limainow 和 VnSpeedUp 不能出現同一張照片（不能讓人看出是同一家公司）——活動展演類留給 VnSpeedUp，這裡只放品牌／網紅行銷
// ②案例一律不具名，不放有客戶 logo 的廣告圖（Dwell 橫幅、Meta City M 官方廣告都因此不放）
// ③遊戲類：越南星城 online 可以放；Big Gaming 不放
// 照片來源：Notion「越南跨境案例資料庫」（collection 40dff529-3185-4a7e-9bf9-752b46079992），VnSpeedUp 已撤掉這幾張。
export interface Case {
  name: string;
  type: string;
  desc: string;
  img: string;
  /** 橫幅圖：整張顯示不裁切 */
  contain?: boolean;
  /** 海報類：靠左對齊 */
  left?: boolean;
  /** 出現在哪些服務頁的「相關案例」 */
  services: string[];
}

export const cases: Case[] = [
  { name: '日系購物 App', type: '網紅行銷', desc: '購物 App 的越南網紅行銷。', img: 'shopping-app-influencer', services: ['digital-marketing'] },
  { name: '線上遊戲', type: '網紅行銷', desc: '線上遊戲的越南網紅行銷推廣。', img: 'game-influencer', services: ['digital-marketing'] },
  { name: '連鎖復健科診所', type: '網路行銷', desc: '越南連鎖診所的網路行銷。', img: 'clinic-marketing', services: ['digital-marketing'] },
];

export const casesFor = (slug: string) => cases.filter((c) => c.services.includes(slug));
