// 行銷與活動案例：來源是 Notion「越南跨境案例資料庫」（collection 40dff529-3185-4a7e-9bf9-752b46079992），
// 照片跟 VnSpeedUp 新站共用（~/vnspeedup-site/public/images/cases/）。
// Limainow 已不做電商代營運，所以只放「活動展演」「品牌行銷」；跨境電商的案子不放（2026-12-03）。
// 灰色產業的遊戲案（越南星城 online／Meta City M、Big Gaming）一律不放公開頁（Andy 2026-11-19 定）。
export interface Case {
  name: string;
  type: '活動展演' | '品牌行銷';
  desc: string;
  img: string;
  /** 橫幅圖：整張顯示不裁切 */
  contain?: boolean;
  /** 海報類：靠左對齊，避免切到左邊的字 */
  left?: boolean;
  /** 出現在哪些服務頁的「相關案例」 */
  services: string[];
}

export const cases: Case[] = [
  { name: '台灣上市化工集團經銷商活動', type: '活動展演', desc: '企業經銷商活動企劃與執行，胡志明、河內兩地舉辦。', img: 'chemical-dealer-event', services: ['event-planning'] },
  { name: '駐胡志明市台北經濟文化辦事處觀光處', type: '活動展演', desc: '台越觀光推廣交流晚宴。', img: 'taiwan-tourism-dinner', services: ['event-planning'] },
  { name: '越南平陽省台灣商會', type: '活動展演', desc: '中秋台灣夜市美食節活動。', img: 'binh-duong-mid-autumn', left: true, services: ['event-planning'] },
  { name: 'Rakuten 越南日本樂天', type: '品牌行銷', desc: '購物 App 越南網紅行銷。', img: 'rakuten', services: ['digital-marketing'] },
  { name: 'Yoya 優雅連鎖復健科診所', type: '品牌行銷', desc: '越南連鎖診所網路行銷。', img: 'yoya', services: ['digital-marketing'] },
  { name: 'Dwell 首望越南房地產', type: '品牌行銷', desc: '越南房產公司網路推廣。', img: 'dwell', contain: true, services: ['digital-marketing'] },
];

export const casesFor = (slug: string) => cases.filter((c) => c.services.includes(slug));
