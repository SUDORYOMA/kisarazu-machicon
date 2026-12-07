/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // 本文。index.html で読み込んでいる
        sans: ['"Noto Sans JP"', '"Hiragino Sans"', '"Yu Gothic"', "sans-serif"],
        // 見出し。font-serif と書けば効く（各所にインラインで書いていたのをまとめた）
        serif: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', "serif"],
      },
      colors: {
        // 黒とグレーは青寄りの gray ではなく、温かい stone 寄りにそろえる。
        // 街コンサイトにありがちな冷たい印象を避けるため
        ink: {
          DEFAULT: "#1c1917",
          soft: "#44403c",
          mute: "#78716c",
        },
        // 背景に使う生成りの白（gray-50 の代わり）
        paper: "#faf7f3",
      },
      boxShadow: {
        // 影は弱く。輪郭は border で出す
        card: "0 1px 2px rgba(28,25,23,.04), 0 8px 24px -12px rgba(28,25,23,.10)",
        lift: "0 2px 4px rgba(28,25,23,.05), 0 18px 36px -16px rgba(28,25,23,.18)",
      },
    },
  },
  plugins: [],
}
