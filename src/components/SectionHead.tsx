interface SectionHeadProps {
  /** 見出しの上に出す小さな日本語のラベル */
  kicker: string;
  title: React.ReactNode;
  /** 見出しの下の説明。無ければ省略 */
  lead?: string;
  /** 説明のさらに下に添える要素（注意書きや一覧リンクなど） */
  aside?: React.ReactNode;
  className?: string;
}

/**
 * 各セクションの見出し。
 * もとは節ごとに "Empathy" "Features" のような英単語＋明朝の見出しをその場で書いていて、
 * 字の大きさも余白もばらばらだった。ここに集約して、全セクションで同じ形にする。
 */
export default function SectionHead({
  kicker,
  title,
  lead,
  aside,
  className = "",
}: SectionHeadProps) {
  return (
    <div className={`text-center mb-12 md:mb-16 ${className}`}>
      <p className="inline-flex items-center gap-3 mb-4 text-[11px] md:text-xs font-bold tracking-[0.22em] text-rose-600">
        <span className="w-6 h-px bg-rose-300" />
        {kicker}
        <span className="w-6 h-px bg-rose-300" />
      </p>
      <h2 className="head-jp text-[26px] md:text-[40px]">{title}</h2>
      {lead && (
        <p className="mt-5 text-ink-mute text-[15px] md:text-base leading-[1.95] max-w-xl mx-auto">
          {lead}
        </p>
      )}
      {aside && <div className="mt-7">{aside}</div>}
    </div>
  );
}
