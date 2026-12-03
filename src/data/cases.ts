// 合作案例。2026-12-03 Andy 定（經 VnSpeedUp 工作階段轉達，當天改過兩次，這是最後版）：
// ①Limainow 和 VnSpeedUp 不能出現同一張照片（不能讓人看出是同一家公司）
// ②案例不具名，不放有客戶 logo 的廣告圖（Meta City M 官方廣告因此不放）
// ③Rakuten、Yoya、Dwell 這種一般公司放 VnSpeedUp；遊戲網紅（星城 online）放 Limainow；Big Gaming 不放
// ④觀光處晚宴、平陽中秋兩邊都可以放，但照片要不同：VnSpeedUp 用 Notion 那張大合照和「魔術師」影片截圖，
//   Limainow 用自己 vietnam/ 裡的照片。化工集團（Drive「20240524_Chimei event」）歸 VnSpeedUp，這裡不用。
// 兩站各用哪些 Drive 影片，見記憶 limainow-rebuild.md。
export interface Case {
  name: string;
  type: string;
  desc: string;
  /** 圖片完整路徑 */
  img: string;
  /** 橫幅圖：整張顯示不裁切 */
  contain?: boolean;
  /** 海報類：靠左對齊 */
  left?: boolean;
  /** 出現在哪些服務頁的「相關案例」（同一頁已經有這張照片的就不要掛） */
  services: string[];
}

export const cases: Case[] = [
  { name: '中秋台灣夜市美食節', type: '活動執行', desc: '台商社團的中秋台灣夜市美食節活動。', img: '/images/vietnam/night-market-crowd.webp', services: ['event-planning'] },
  { name: '台越觀光推廣交流晚宴', type: '活動執行', desc: '台越觀光推廣交流晚宴。', img: '/images/vietnam/tourism-seminar.webp', services: [] },
  { name: '線上遊戲', type: '網紅行銷', desc: '線上遊戲的越南網紅行銷推廣。', img: '/images/cases/game-influencer.jpg', services: ['digital-marketing'] },
];

export const casesFor = (slug: string) => cases.filter((c) => c.services.includes(slug));
