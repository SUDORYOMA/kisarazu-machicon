import { CTA_APPLY, CTA_CONSULT_SHORT, CTA_ICON, CTA_BG, CTA_APPLY_ICON, CTA_APPLY_BG } from "@/lib/alert";

interface FixedCTAProps {
  /** 申込フォームを開く（主動線） */
  onApply: () => void;
  /** 空席確認・相談の問い合わせモーダルを開く（副動線） */
  onLine: () => void;
}

// 画面下に固定するCTA。スマホからの主要動線なので、申込を大きく、相談を小さく置く
export default function FixedCTA({ onApply, onLine }: FixedCTAProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-gray-100 px-4 py-3">
      <div className="max-w-lg mx-auto flex gap-2.5">
        <button
          onClick={onApply}
          className={`whitespace-nowrap flex-[2] flex items-center justify-center gap-2 ${CTA_APPLY_BG} text-white font-bold py-3.5 rounded-full transition-colors cursor-pointer text-base`}
        >
          <i className={CTA_APPLY_ICON} />
          {CTA_APPLY}
        </button>
        <button
          onClick={onLine}
          className={`whitespace-nowrap flex-1 flex items-center justify-center gap-1.5 bg-white border-2 border-gray-900 text-gray-900 font-bold py-3 rounded-full hover:bg-gray-50 transition-colors cursor-pointer text-sm`}
        >
          <i className={CTA_ICON} />
          {CTA_CONSULT_SHORT}
        </button>
      </div>
    </div>
  );
}
