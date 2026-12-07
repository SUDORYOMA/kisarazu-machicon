import { CTA_APPLY, CTA_APPLY_ICON, CTA_APPLY_BG } from "@/lib/alert";
import { pastTotals } from "@/mocks/events";

interface ResultsSectionProps {
  /** 申込フォームを開く */
  onApply: () => void;
}

export default function ResultsSection({ onApply }: ResultsSectionProps) {
  const stats = [
    { label: "開催回数", value: pastTotals.count, unit: "回" },
    { label: "累計参加者", value: pastTotals.participants, unit: "名" },
    { label: "累計カップル", value: pastTotals.couples, unit: "組" },
    { label: "1人参加率", value: 70, unit: "%以上" },
  ];

  return (
    <section className="py-20 md:py-28 bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,.07),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <p className="inline-flex items-center gap-3 mb-4 text-[11px] md:text-xs font-bold tracking-[0.22em] text-rose-400">
            <span className="w-6 h-px bg-rose-400/60" />
            これまでの実績
            <span className="w-6 h-px bg-rose-400/60" />
          </p>
          <h2 className="font-serif font-black tracking-tight text-white text-[26px] md:text-[40px] leading-[1.5]">
            実際に出会いは生まれています
          </h2>
        </div>

        {/* もとは数字が 8xl〜9xl で、スマホだと4つ縦に並んで画面4つ分あった。
            2列にして、単位は数字の横に小さく置く */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/15 mb-14 md:mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="py-8 md:py-10 px-2 text-center border-b border-white/15 md:border-b-0
                         [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-white/15
                         md:[&:nth-child(odd)]:border-r-0
                         md:border-r md:last:border-r-0 md:border-white/15"
            >
              <p className="text-white/55 text-[13px] md:text-sm mb-3 tracking-wide">{s.label}</p>
              <p className="flex items-baseline justify-center gap-1.5">
                <span className="font-serif font-black leading-none text-[52px] md:text-[64px]">
                  {s.value}
                </span>
                <span className="text-rose-400 text-base md:text-lg font-bold">{s.unit}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onApply}
            className={`whitespace-nowrap inline-flex items-center gap-2 ${CTA_APPLY_BG} text-white font-bold px-10 py-4 rounded-full transition-colors cursor-pointer text-lg`}
          >
            <i className={CTA_APPLY_ICON} />
            {CTA_APPLY}
          </button>
        </div>
      </div>
    </section>
  );
}
