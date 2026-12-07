import { useEffect, useRef, useState } from "react";
import { CTA_APPLY, CTA_APPLY_ICON } from "@/lib/alert";

/**
 * 当日の3時間を、スクロールで追う「ステージ」。
 *
 * 13:00 から 16:00 へ進むにつれて、空の色・太陽の高さ・海の色が傾いていく。
 * スクロール位置そのものが時刻になっているので、読む前に「昼の3時間なんだ」が伝わる。
 *
 * 文言は SafetySection / CharmSection / IdCheckNotice に書いてある事実だけで作る
 * （盛らない。書いていないこと＝アフターパーティーの有無などは触れない）。
 *
 * 会場は「木更津市富士見1丁目」。東京湾ごしの富士山と中の島大橋を背景に置いているのは、
 * 地名そのままの景色だから。
 */

interface Stop {
  time: string;
  label: string;
  title: string;
  body: string;
  /** 女性がいちばん気にしている一点への答え。1行で */
  note: string;
  /** 空の色（上・中・地平線） */
  sky: [string, string, string];
  sea: string;
  /** 陸・山のシルエット */
  land: string;
  /** 太陽の位置（％） */
  sun: [number, number];
}

const STOPS: Stop[] = [
  {
    time: "13:00",
    label: "受付",
    title: "お名前を伝えるだけ。",
    body: "受付でお名前と身分証を確認します。運転免許証・マイナンバーカード・パスポートのいずれかをお持ちください。そのままスタッフが席までご案内します。",
    note: "入口で立ち尽くす時間はありません。",
    sky: ["#5aa7d8", "#9fd0e8", "#dbeef5"],
    sea: "#2f6f96",
    land: "#8fb6cc",
    sun: [23, 17],
  },
  {
    time: "13:10",
    label: "着席",
    title: "隣も、たぶん1人で来ています。",
    body: "参加者の約7割が1人参加です。少人数のテーブルに分かれて座ります。男女比が偏らないよう、事前に調整しています。",
    note: "1人で来た人のほうが多数派です。",
    sky: ["#59a3d4", "#a6cfe6", "#e2eff2"],
    sea: "#2f6b93",
    land: "#8bb1c8",
    sun: [32, 22],
  },
  {
    time: "13:30",
    label: "乾杯・自己紹介",
    title: "何を話すかは、決まっています。",
    body: "スタッフが進行につき、自己紹介の順番や会話のきっかけを用意します。食事とドリンクが出るので、手持ち無沙汰になりません。",
    note: "「何を話せばいいか分からない」で黙る時間を作りません。",
    sky: ["#5b9fd0", "#aecee2", "#eaefee"],
    sea: "#316a8f",
    land: "#85a9c0",
    sun: [45, 28],
  },
  {
    time: "14:00",
    label: "席替え",
    title: "合わない人と、3時間ではない。",
    body: "時間ごとに席を移動します。ひとつの席に固定されないので、いろいろな方と話せます。",
    note: "合わなかった席に、座り続けなくて大丈夫です。",
    sky: ["#5d9bcb", "#b5cde0", "#f1eee6"],
    sea: "#356a8d",
    land: "#7fa0b8",
    sun: [54, 33],
  },
  {
    time: "15:00",
    label: "フリータイム",
    title: "もう一度話したい人のところへ。",
    body: "席が決まっていない時間です。気になった方と、もう一度話せます。",
    note: "動きづらいときは、スタッフが間に入ります。",
    sky: ["#5f94c6", "#bdc9dc", "#f7e8cf"],
    sea: "#39688c",
    land: "#7e9ab0",
    sun: [63, 38],
  },
  {
    time: "15:45",
    label: "カード記入",
    title: "断るのに、言葉はいりません。",
    body: "気になった方をカードに書きます。連絡先の交換は強制ではありません。気が合った方とだけ、自然に交換できます。",
    note: "書かない、という選択もできます。",
    sky: ["#5a84bb", "#c4bcd2", "#fdd9a8"],
    sea: "#3d5f85",
    land: "#6d82a0",
    sun: [71, 43],
  },
  {
    time: "16:00",
    label: "終了",
    title: "まだ明るいうちに、解散。",
    body: "日曜の16時。暗くなる前に、駅までの道を帰れます。",
    note: "夜に始まる会ではありません。",
    sky: ["#4d6fa8", "#c0aec4", "#ffc98a"],
    sea: "#3a5278",
    land: "#5c6f90",
    sun: [78, 47],
  },
];

/** 画面の上から何％を水平線にするか */
const HORIZON = 52;

/** #rrggbb を混ぜる */
function mix(a: string, b: string, k: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [A, B] = [p(a), p(b)];
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`;
}

/** rgb(...) でも #rrggbb でも混ぜられる版（海の下のほうを暗くするのに使う） */
function mix2(a: string, b: string, k: number) {
  const v = a.startsWith("#")
    ? [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16))
    : a.match(/\d+/g)!.map(Number);
  const w = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${v.map((x, i) => Math.round(x + (w[i] - x) * k)).join(",")})`;
}

export default function JourneySection({ onApply }: { onApply: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // 0 〜 STOPS.length-1 の連続値。小数部が「次の時刻への途中」
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top;
      // 時刻が進みきるのは「立ち寄り先の数-1」画面ぶん。そのあと1画面は 16:00 のまま留まる
      const span = (STOPS.length - 1) * window.innerHeight;
      const p = span > 0 ? Math.min(Math.max(-top / span, 0), 1) : 0;
      setT(p * (STOPS.length - 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const i = Math.min(Math.floor(t), STOPS.length - 2);
  const k = t - i;
  const now = STOPS[Math.round(t)];
  const lerp = (pick: (s: Stop) => string) => mix(pick(STOPS[i]), pick(STOPS[i + 1]), k);
  const num = (pick: (s: Stop) => number) =>
    pick(STOPS[i]) + (pick(STOPS[i + 1]) - pick(STOPS[i])) * k;

  const sky0 = lerp((s) => s.sky[0]);
  const sky1 = lerp((s) => s.sky[1]);
  const sky2 = lerp((s) => s.sky[2]);
  const sea = lerp((s) => s.sea);
  const land = lerp((s) => s.land);
  const sunX = num((s) => s.sun[0]);
  const sunY = num((s) => s.sun[1]);
  const last = Math.round(t) === STOPS.length - 1;

  return (
    <section ref={ref} className="relative" style={{ height: `${(STOPS.length + 1) * 100}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* 空 */}
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, ${sky0} 0%, ${sky1} 42%, ${sky2} ${HORIZON}%)` }}
        />

        {/* 太陽。スクロールするほど西（富士山のほう）へ降りる */}
        <div
          className="absolute rounded-full"
          style={{
            left: `${sunX}%`,
            top: `${sunY}%`,
            width: "clamp(56px,10vw,120px)",
            height: "clamp(56px,10vw,120px)",
            transform: "translate(-50%,-50%)",
            background:
              "radial-gradient(circle, rgba(255,252,242,.98) 36%, rgba(255,230,176,.5) 60%, rgba(255,215,150,0) 72%)",
          }}
        />

        {/* 遠景：富士山・対岸・中の島大橋。水平線（HORIZON）に下端をそろえる */}
        <svg
          className="absolute inset-x-0 top-0 w-full"
          style={{ height: `${HORIZON}%` }}
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
        >
          {/* 富士山（木更津からは東京湾ごしに西に見える。会場の住所も「富士見」） */}
          <path d="M140 420 L330 148 L520 420 Z" fill={land} opacity="0.5" />
          <path d="M282 220 L330 148 L378 220 L352 212 L330 230 L306 212 Z" fill="#fff" opacity="0.7" />
          {/* 対岸の工業地帯 */}
          <g fill={land} opacity="0.42">
            <rect x="0" y="404" width="1200" height="16" />
            <rect x="596" y="386" width="26" height="18" />
            <rect x="646" y="376" width="12" height="28" />
            <rect x="700" y="392" width="34" height="12" />
            <rect x="1050" y="382" width="16" height="22" />
            <rect x="1104" y="392" width="46" height="12" />
          </g>
          {/* 中の島大橋（木更津のシンボル。日本一高い歩道橋） */}
          <g stroke={land} fill="none" opacity="0.9">
            <path d="M790 420 Q965 250 1140 420" strokeWidth="8" />
            {[826, 862, 898, 934, 970, 1006, 1042, 1078].map((x, n) => {
              const y = [344, 310, 288, 278, 278, 288, 310, 344][n];
              return <line key={x} x1={x} y1={y} x2={x} y2={420} strokeWidth="4" />;
            })}
            <path d="M782 420 L1148 420" strokeWidth="9" />
          </g>
        </svg>

        {/* 東京湾 */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{ top: `${HORIZON}%`, background: `linear-gradient(to bottom, ${sea}, ${mix2(sea, "#13304d", 0.26)})` }}
        >
          {/* 太陽が水平線に落とす光。下へ行くほど広がって消える */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none"
            style={{
              left: `${sunX}%`,
              width: "46%",
              transform: "translateX(-50%)",
              background:
                "radial-gradient(58% 90% at 50% 0%, rgba(255,247,226,.55), rgba(255,247,226,.14) 42%, rgba(255,247,226,0) 72%)",
            }}
          />
        </div>

        {/* 文字を読みやすくする、ごく薄い影 */}
        <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/30 to-transparent pointer-events-none" />

        {/* 時刻の目盛り（PCのみ） */}
        <div className="hidden lg:flex absolute left-10 top-1/2 -translate-y-1/2 flex-col gap-5 z-20">
          {STOPS.map((s, n) => {
            const on = Math.round(t) === n;
            return (
              <div key={s.time} className="flex items-center gap-3">
                <span
                  className="block rounded-full transition-all duration-500"
                  style={{
                    width: on ? 26 : 8,
                    height: 8,
                    background: on ? "#fff" : "rgba(255,255,255,.55)",
                  }}
                />
                <span
                  className="text-sm tracking-wider text-white transition-opacity duration-500"
                  style={{ opacity: on ? 1 : 0.55, fontWeight: on ? 900 : 500 }}
                >
                  {s.time}
                </span>
              </div>
            );
          })}
        </div>

        {/* 最初だけ「スクロールで進む」と伝える */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[9%] z-20 w-full px-6 text-center text-white transition-opacity duration-500"
          style={{ opacity: t < 0.3 ? 1 : 0 }}
        >
          <p className="text-xs sm:text-sm tracking-[0.35em] mb-3 opacity-85">KISARAZU, SUNDAY</p>
          <p
            className="text-[22px] sm:text-4xl font-black leading-[1.5] drop-shadow-lg"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            日曜の13時から16時。
            <br />
            この3時間を、見てから決める。
          </p>
          <p className="mt-5 text-xs tracking-widest opacity-85">↓ スクロール</p>
        </div>

        {/* 説明カード */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-3 sm:p-6 lg:p-10 flex lg:justify-end">
          <div
            key={now.time}
            className="w-full lg:w-[27rem] bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-2xl journey-card"
          >
            <div className="flex items-baseline gap-3 mb-2.5">
              <span className="journey-time text-[40px] sm:text-5xl leading-none text-gray-900">
                {now.time}
              </span>
              <span className="text-sm font-bold text-rose-600 tracking-wider">{now.label}</span>
            </div>
            <h3
              className="text-xl sm:text-2xl font-black text-gray-900 leading-snug mb-2"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              {now.title}
            </h3>
            <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed mb-3">{now.body}</p>
            <p className="text-gray-900 text-[15px] sm:text-base font-bold border-l-4 border-rose-500 pl-3 leading-relaxed">
              {now.note}
            </p>

            {last && (
              <button
                onClick={onApply}
                className="whitespace-nowrap mt-5 w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl transition-colors cursor-pointer"
              >
                <i className={`${CTA_APPLY_ICON} text-lg`} />
                {CTA_APPLY}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
