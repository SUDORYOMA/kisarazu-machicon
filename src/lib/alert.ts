// 緊急のお知らせ（障害・中止など）。
// ここを書き換えるだけで、トップのバナー（AlertBanner）と LINE モーダル内の注意書きの両方が変わる。
// 不要になったら ALERT を null にして `npm run deploy`。
export const ALERT: {
  title: string;
  body: string;
  /** 補足（※で始まる注記）。無ければ省略 */
  note?: string;
} | null = null;

export const INSTAGRAM_URL = "https://www.instagram.com/kazusacon?igsh=MTNwZ3NqeXQ2bjVm&utm_source=qr";
export const EMAIL = "info@kazusacon.com";

/**
 * 公式LINEが使えない期間は true。
 * サイト内の「公式LINEから申し込む」等の導線が、Instagram DM・メールでの問い合わせに切り替わる。
 * 復旧したら false にして（ALERT も null にして）`npm run deploy`。
 */
export const LINE_DOWN = true;

/**
 * 申込CTAのラベル。LINE障害中はサイト内の申込フォーム（ApplyModal）を開く。
 * 「お問合せ」だと申し込みたい人が押せる場所が無くなるため、申込と相談は必ず別ラベルにする。
 */
export const CTA_APPLY = LINE_DOWN ? "イベントに申し込む" : "公式LINEから申し込む";
/** 相談・空席確認のラベル（問い合わせモーダルを開く） */
export const CTA_CONSULT = LINE_DOWN ? "空席確認・ご相談" : "LINEで空席確認";
/** 画面下の固定バーなど、幅が狭い場所の相談ラベル */
export const CTA_CONSULT_SHORT = LINE_DOWN ? "ご相談" : "空席確認";
/** イベントカードの申込ラベル。押した回が最初から選ばれた状態でフォームが開く */
export const CTA_SHORT = LINE_DOWN ? "このイベントに申し込む" : "LINE確認";
/** 申込CTAのアイコン（Remix Icon） */
export const CTA_APPLY_ICON = LINE_DOWN ? "ri-edit-box-line" : "ri-chat-smile-2-line";
/** 相談CTAのアイコン（Remix Icon） */
export const CTA_ICON = LINE_DOWN ? "ri-instagram-line" : "ri-chat-smile-2-line";
/** 申込CTAの背景。障害中も主要動線なので目立つ色を保つ */
export const CTA_APPLY_BG = LINE_DOWN
  ? "bg-rose-600 hover:bg-rose-700"
  : "bg-[#06C755] hover:bg-[#05b34c]";
/** 相談CTAの背景。障害中は申込と区別するため黒にする */
export const CTA_BG = LINE_DOWN
  ? "bg-gray-900 hover:bg-gray-700"
  : "bg-[#06C755] hover:bg-[#05b34c]";
