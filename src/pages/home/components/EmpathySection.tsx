import SectionHead from "@/components/SectionHead";

const worries = [
  {
    icon: "ri-user-unfollow-line",
    title: "出会いがない",
    desc: "職場と家の往復で、新しい人と出会う機会がない",
  },
  {
    icon: "ri-smartphone-line",
    title: "アプリが続かない",
    desc: "マッチングアプリに疲れた。メッセージのやり取りが苦手",
  },
  {
    icon: "ri-heart-2-line",
    title: "自然な出会いがしたい",
    desc: "顔を見て、話して、自然に仲良くなりたい",
  },
  {
    icon: "ri-emotion-unhappy-line",
    title: "1人参加が不安",
    desc: "友達と来る人ばかりで、1人だと浮いてしまいそう",
  },
];

export default function EmpathySection() {
  return (
    <section className="py-20 md:py-28 bg-paper">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHead kicker="参加を迷う理由" title="こんな悩み、ありませんか？" />

        {/* カードごとに色を変えるのをやめ、同じ白いカードにそろえた（差し色はローズ1色） */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-14">
          {worries.map((w) => (
            <div key={w.title} className="card card-hover p-6 md:p-7">
              <div className="icon-chip mb-5">
                <i className={w.icon} />
              </div>
              <h3 className="text-[17px] font-bold text-ink mb-2">{w.title}</h3>
              <p className="text-ink-mute text-[15px] leading-[1.9]">{w.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-4 md:gap-5">
            <span className="w-10 md:w-16 h-px bg-rose-300" />
            <p className="head-jp text-lg md:text-2xl">
              そんな方に<span className="text-rose-600">選ばれています</span>
            </p>
            <span className="w-10 md:w-16 h-px bg-rose-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
