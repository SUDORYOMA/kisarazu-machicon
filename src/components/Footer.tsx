import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";
import { LINE_DOWN, CTA_APPLY, CTA_APPLY_ICON, CTA_APPLY_BG } from "@/lib/alert";
import LineLink from "@/components/LineLink";
interface FooterProps {
  onApply: () => void;
  onLine: () => void;
}

export default function Footer({ onApply, onLine }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.location.href = `/#${id}`; // トップ以外のページから
  };

  return (
    <footer className="bg-rose-950 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <img
              src={logo}
              alt="木更津街コン"
              className="h-10 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p className="text-white/70 text-base leading-relaxed">
              木更津で、自然に恋が始まる街コン。<br />
              安心して参加できる出会いの場を提供しています。
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-bold text-base mb-4 text-white/90">メニュー</h4>
            <ul className="space-y-2.5">
              {[
                { label: "イベント一覧", id: "events" },
                { label: "初めての方へ", id: "safety" },
                { label: "魅力・特徴", id: "charm" },
                { label: "実績・口コミ", id: "results" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="whitespace-nowrap text-white/60 hover:text-white text-base transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link to="/blog" className="whitespace-nowrap text-white/60 hover:text-white text-base transition-colors cursor-pointer">
                  ブログ・お知らせ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="whitespace-nowrap text-white/60 hover:text-white text-base transition-colors cursor-pointer">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          {/* SNS / Contact */}
          <div>
            <h4 className="font-bold text-base mb-4 text-white/90">お問い合わせ</h4>
            <div className="space-y-3">
              <a
                href="mailto:info@kazusacon.com"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full">
                  <i className="ri-mail-line" />
                </div>
                <span className="text-base whitespace-nowrap">info@kazusacon.com</span>
              </a>
              <a
                href="https://www.instagram.com/kazusacon?igsh=MTNwZ3NqeXQ2bjVm&utm_source=qr"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full">
                  <i className="ri-instagram-line" />
                </div>
                <span className="text-base">Instagram</span>
              </a>
              {!LINE_DOWN && (
                <LineLink className="flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer">
                  <div className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full">
                    <i className="ri-chat-smile-2-line" />
                  </div>
                  <span className="text-base">LINE公式</span>
                </LineLink>
              )}
            </div>
          </div>

          {/* 申込 CTA */}
          <div>
            <h4 className="font-bold text-base mb-4 text-white/90">
              {LINE_DOWN ? "ご参加のお申し込み" : "最新情報をLINEで"}
            </h4>
            <p className="text-white/60 text-base mb-4 leading-relaxed">
              {LINE_DOWN
                ? "フォームから1分でお申し込みいただけます。開催日程や空席情報は公式Instagramでもお知らせしています。"
                : "空席情報やお得なキャンペーン情報をいち早くお届けします。"}
            </p>
            <button
              onClick={onApply}
              className={`whitespace-nowrap w-full flex items-center justify-center gap-2 ${CTA_APPLY_BG} text-white font-bold py-3 rounded-full transition-colors cursor-pointer text-base`}
            >
              <i className={CTA_APPLY_ICON} />
              {CTA_APPLY}
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} 木更津街コン All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
