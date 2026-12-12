// 合作案例。2026-12-03 Andy 定（經 VnSpeedUp 工作階段轉達，當天改過兩次，這是最後版）：
// ①Limainow 和 VnSpeedUp 不能出現同一張照片（不能讓人看出是同一家公司）
// ②案例不具名，不放有客戶 logo 的廣告圖（Meta City M 官方廣告因此不放）
//   例外：政府單位（觀光處）可以具名，12/9 Andy 定
// ③Rakuten、Yoya、Dwell 這種一般公司放 VnSpeedUp；遊戲網紅（星城 online）放 Limainow；Big Gaming 不放
// ④觀光處晚宴、平陽中秋兩邊都可以放，但照片要不同：VnSpeedUp 用 Notion 那張大合照和「魔術師」影片截圖，
//   Limainow 用自己 vietnam/ 裡的照片。化工集團、工廠攝影：12/12 Andy 改成兩站都放、寫法不同（不具名）；VnSpeedUp 用過 Drive「20240524_Chimei event」IMG_4944／4945，這裡要用別張。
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
  { name: '中秋台灣夜市美食節', type: '活動執行', desc: '台商社團的中秋台灣夜市美食節活動', img: '/images/vietnam/night-market-crowd.webp', services: ['event-planning'] },
  // 政府單位可以具名（2026-12-09 Andy 定），名稱照 Notion 案例庫。單位名太長，放標題在手機會斷成「台北經／濟文化」，
  // 所以標題放活動名、單位名放說明；\u200b 是斷行點（只在「辦事處」後面斷），CaseGrid 看到它會改成整詞換行
  { name: '台越觀光推廣交流晚宴', type: '活動執行', desc: '駐胡志明市台北經濟文化辦事處\u200b觀光處', img: '/images/vietnam/tourism-seminar.webp', services: [] },
  { name: '線上遊戲', type: '網紅行銷', desc: '線上遊戲的越南網紅行銷推廣', img: '/images/cases/game-influencer.jpg', services: ['digital-marketing'] },
];

export const casesFor = (slug: string) => cases.filter((c) => c.services.includes(slug));
