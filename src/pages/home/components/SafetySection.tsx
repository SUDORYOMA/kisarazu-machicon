import safetyImg from "@/assets/safety.jpg";
import { CTA_CONSULT, CTA_ICON, CTA_BG } from "@/lib/alert";
interface SafetySectionProps {
  onLine: () => void;
}

const points = [
  {
    icon: "ri-user-heart-line",
    title: "1人参加多数",
    desc: "参加者の約7割が1人参加。初めての方でも安心してご参加いただけます。",
  },
  {
    icon: "ri-shield-check-line",
    title: "スタッフサポート",
    desc: "経験豊富なスタッフが当日全力でサポート。困ったことがあればすぐに相談できます。",
  },
  {
    icon: "ri-group-line",
    title: "男女比調整",
    desc: "男女比が偏らないよう事前に調整。当日は均等な比率でご参加いただけます。",
  },
  {
    icon: "ri-calendar-check-line",
    title: "年齢制限あり",
    desc: "各イベントに年齢制限を設けています。同世代の方と自然に出会えます。",
  },
  {
    icon: "ri-lock-line",
    title: "無理な連絡先交換なし",
    desc: "連絡先の交換は強制ではありません。気が合った方とだけ、自然に交換できます。",
  },
];

export default function SafetySection({ onLine }: SafetySectionProps) {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* 左：見出しと写真 */}
          <div className="lg:w-2/5 lg:sticky lg:top-28">
            <p className="inline-flex items-center gap-3 mb-4 text-[11px] md:text-xs font-bold tracking-[0.22em] text-rose-600">
              <span className="w-6 h-px bg-rose-300" />
              安心のために
            </p>
            <h2 className="head-jp text-[26px] md:text-[40px] mb-5">
              初めてでも
              <br />
              安心して
              <br />
              参加できます
            </h2>
            <p className="text-ink-mute text-[15px] md:text-base leading-[1.95] mb-8">
              「街コンって怪しくない？」そんな不安を持つ方も多いと思います。
              私たちは安心・安全な出会いの場を提供するために、様々な取り組みをしています。
            </p>
            <button
              onClick={onLine}
              className={`whitespace-nowrap inline-flex items-center gap-2 ${CTA_BG} text-white font-bold px-7 py-3.5 rounded-full transition-colors cursor-pointer`}
            >
              <i className={CTA_ICON} />
              {CTA_CONSULT}
            </button>

            <div className="mt-10 rounded-2xl overflow-hidden">
              <img
                src={safetyImg}
                alt="スタッフサポート"
                className="w-full h-48 md:h-56 object-cover object-top"
              />
            </div>
          </div>

          {/* 右：5つの取り組み。
              もとは塗りつぶしたカードを5枚積んでいて重かったので、罫線で区切る一覧にした */}
          <ul className="lg:w-3/5 w-full border-t border-stone-200">
            {points.map((p) => (
              <li
                key={p.title}
                className="flex items-start gap-5 py-6 md:py-7 border-b border-stone-200"
              >
                <div className="icon-chip flex-shrink-0">
                  <i className={p.icon} />
                </div>
                <div className="pt-0.5">
                  <h3 className="text-[17px] font-bold text-ink mb-1.5">{p.title}</h3>
                  <p className="text-ink-mute text-[15px] leading-[1.9]">{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
