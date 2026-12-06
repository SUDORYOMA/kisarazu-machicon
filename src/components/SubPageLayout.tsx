import { useState, type ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FixedCTA from "@/components/FixedCTA";
import ApplyModal from "@/components/ApplyModal";
import LineModal from "@/components/LineModal";

// トップ以外のページ（ブログ等）の共通枠：白背景ナビ＋フッター＋申込/問い合わせモーダル
export default function SubPageLayout({ children }: { children: ReactNode }) {
  const [applyOpen, setApplyOpen] = useState(false);
  const [lineOpen, setLineOpen] = useState(false);
  // ブログ等ではイベントの文脈が無いので、フォーム側でイベントを選んでもらう
  const openApply = () => setApplyOpen(true);
  const openLine = () => setLineOpen(true);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>
      <Navbar solid onApply={openApply} onLine={openLine} onScrollToEvents={() => {}} />
      {/* ナビ（64px）の分だけ下げる。下部固定CTAの分の余白も確保 */}
      <main className="pt-16 pb-24">{children}</main>
      <Footer onApply={openApply} onLine={openLine} />
      <FixedCTA onApply={openApply} onLine={openLine} />
      <ApplyModal open={applyOpen} onClose={() => setApplyOpen(false)} />
      <LineModal open={lineOpen} onClose={() => setLineOpen(false)} />
    </div>
  );
}
