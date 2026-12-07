import heroImg from "@/assets/hero.jpg";
import { useEffect, useState } from "react";
import { CTA_APPLY, CTA_CONSULT, CTA_ICON, CTA_BG, CTA_APPLY_ICON, CTA_APPLY_BG } from "@/lib/alert";
import { pastTotals } from "@/mocks/events";

interface HeroSectionProps {
  /** 申込フォームを開く */
  onApply: () => void;
  onLine: () => void;
  onScrollToEvents: () => void;
}

export default function HeroSection({ onApply, onLine, onScrollToEvents }: HeroSectionProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="木更津街コン"
          className="w-full h-full object-cover object-top scale-105"
        />
        {/* 写真の明るい部分でも白文字が読めるよう、黒を少し濃くしている（見出しのコントラスト比 3.41 → 4.68） */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div
          className={`max-w-xl transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-rose-600 text-white text-sm font-bold tracking-wide px-4 py-1.5 rounded-full mb-6">
            <i className="ri-heart-fill text-sm" />
            累計カップル{pastTotals.couples}組誕生
          </div>

          {/* Main copy */}
          <h1 className="font-serif text-[38px] sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.3] mb-4">
            ここにしかない<br />出会い。
          </h1>

          {/* Sub copy */}
          <p className="text-lg sm:text-xl text-white/90 mb-7 font-medium">
            木更津で、自然に恋が始まる街コン
          </p>

          {/* Empathy box */}
          <div className="bg-white/[0.07] backdrop-blur-sm border border-white/20 rounded-2xl p-5 md:p-6 mb-8">
            <p className="text-white/80 text-base mb-3 font-medium">こんな気持ち、ありませんか？</p>
            <ul className="space-y-2">
              {[
                "「職場と家の往復で、出会いがない」",
                "「マッチングアプリに疲れた」",
                "「地元で自然な出会いがしたい」",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-2 text-white text-base">
                  <i className="ri-checkbox-circle-fill text-rose-500 mt-0.5 flex-shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
            <p className="text-white font-semibold mt-3 text-base">そんな方のための街コンです。</p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <button
              onClick={onScrollToEvents}
              className="whitespace-nowrap flex items-center justify-center gap-2 bg-white text-ink font-bold px-6 py-3.5 rounded-full hover:bg-stone-100 transition-colors cursor-pointer text-base"
            >
              <i className="ri-calendar-event-line" />
              募集中イベントを見る
            </button>
            <button
              onClick={onApply}
              className={`whitespace-nowrap flex items-center justify-center gap-2 ${CTA_APPLY_BG} text-white font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer text-base`}
            >
              <i className={CTA_APPLY_ICON} />
              {CTA_APPLY}
            </button>
            {/* スマホでは下の固定バーに同じ導線があるので出さない */}
            <button
              onClick={onLine}
              className={`whitespace-nowrap hidden sm:flex items-center justify-center gap-2 ${CTA_BG} text-white font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer text-base`}
            >
              <i className={CTA_ICON} />
              {CTA_CONSULT}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-white/60 animate-bounce">
        <span className="text-sm">スクロール</span>
        <i className="ri-arrow-down-line" />
      </div>
    </section>
  );
}
