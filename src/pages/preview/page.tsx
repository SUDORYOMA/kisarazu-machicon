import { useState } from "react";
import JourneySection from "@/pages/home/components/JourneySection";
import ApplyModal from "@/components/ApplyModal";

/**
 * 試作のページ（本番トップには出していない）。/preview で実機から見るためだけのもの。
 * 採用が決まったら JourneySection を home/page.tsx に移し、このページは消す。
 */
export default function Preview() {
  const [apply, setApply] = useState(false);

  return (
    <div className="bg-white">
      <JourneySection onApply={() => setApply(true)} />

      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="text-sm tracking-[0.3em] text-rose-600 font-bold mb-3">PREVIEW</p>
        <h2
          className="text-2xl font-black text-gray-900 mb-4"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          ここから下は、いまのサイトのまま
        </h2>
        <p className="text-gray-600 text-base leading-relaxed">
          上のステージだけを試作しました。これをトップのいちばん上に置き、
          いまの「安心ポイント」「魅力」のカード群は、この3時間の中に溶かし込む想定です。
        </p>
      </div>

      <ApplyModal open={apply} defaultEventId={3} onClose={() => setApply(false)} />
    </div>
  );
}
