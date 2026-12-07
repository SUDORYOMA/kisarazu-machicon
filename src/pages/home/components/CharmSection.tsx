import SectionHead from "@/components/SectionHead";

const charms = [
  {
    icon: "ri-refresh-line",
    title: "席替えあり",
    desc: "時間ごとに席を移動するので、多くの方と自然に話せます。気になる人と話す機会が必ず生まれます。",
  },
  {
    icon: "ri-team-line",
    title: "少人数で話せる",
    desc: "大人数の合コンと違い、少人数グループで会話。じっくり相手のことを知れます。",
  },
  {
    icon: "ri-restaurant-line",
    title: "飲食あり",
    desc: "美味しい食事とドリンクで場の雰囲気が自然と和みます。食事を通じて会話が弾みます。",
  },
  {
    icon: "ri-mic-line",
    title: "進行あり",
    desc: "スタッフが会話のきっかけを作るゲームや進行を担当。「何を話せばいいか分からない」を解消します。",
  },
];

const flow = [
  { step: "01", label: "受付・着席", icon: "ri-door-open-line" },
  { step: "02", label: "フリートーク", icon: "ri-chat-3-line" },
  { step: "03", label: "ゲーム実施", icon: "ri-gamepad-line" },
  { step: "04", label: "席替え×4回", icon: "ri-refresh-line" },
  { step: "05", label: "フリータイム", icon: "ri-time-line" },
  { step: "06", label: "お開き", icon: "ri-heart-line" },
];

export default function CharmSection() {
  return (
    <section className="py-20 md:py-28 bg-paper">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHead
          kicker="当日の設計"
          title="自然に会話が生まれる仕組み"
          lead="「何を話せばいいか分からない」「緊張してしまう」そんな方でも大丈夫。自然に会話が生まれる工夫が随所に詰まっています。"
        />

        {/* もとはカードごとに色の帯（ローズ・アンバー・エメラルド・スカイ）が付いていた。
            意味のない色分けなのでやめ、白いカードにそろえた */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {charms.map((c) => (
            <div key={c.title} className="card card-hover p-6 md:p-7">
              <div className="icon-chip mb-5">
                <i className={c.icon} />
              </div>
              <h3 className="text-[17px] font-bold text-ink mb-2">{c.title}</h3>
              <p className="text-ink-mute text-[15px] leading-[1.9]">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* 当日の流れ。スマホでは横並びが潰れていたので、縦1本の線に変える */}
        <div className="mt-16 md:mt-24">
          <h3 className="head-jp text-center text-xl md:text-2xl mb-10">当日の流れ</h3>

          <ol className="md:hidden relative max-w-xs mx-auto pl-16">
            <span className="absolute left-6 top-4 bottom-4 w-px bg-stone-200" aria-hidden="true" />
            {flow.map((s) => (
              <li key={s.step} className="relative py-3">
                <span className="absolute -left-16 top-1 w-12 h-12 flex items-center justify-center rounded-full bg-ink text-white">
                  <i className={`${s.icon} text-lg`} />
                </span>
                <p className="text-[11px] font-bold tracking-[0.2em] text-rose-600">{s.step}</p>
                <p className="text-[15px] font-bold text-ink">{s.label}</p>
              </li>
            ))}
          </ol>

          <div className="hidden md:flex items-start justify-center">
            {flow.map((s, i) => (
              <div key={s.step} className="flex items-start">
                <div className="flex flex-col items-center text-center w-28">
                  <div className="w-12 h-12 flex items-center justify-center bg-ink rounded-full mb-3">
                    <i className={`${s.icon} text-white text-lg`} />
                  </div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-rose-600 mb-0.5">{s.step}</p>
                  <p className="text-sm font-bold text-ink">{s.label}</p>
                </div>
                {i < flow.length - 1 && (
                  <span className="w-6 h-px bg-stone-300 mt-6" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
