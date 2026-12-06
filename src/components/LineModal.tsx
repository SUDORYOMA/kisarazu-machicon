import { useState } from "react";
import { submitFieldsToFormspree } from "@/lib/formspree";
import AlertNotice from "@/components/AlertNotice";
import { LINE_DOWN, INSTAGRAM_URL, EMAIL, CTA_ICON } from "@/lib/alert";
import LineLink from "@/components/LineLink";

interface LineModalProps {
  open: boolean;
  onClose: () => void;
}

/** 入力 → 確認 → 完了 の3画面 */
type Step = "form" | "confirm" | "done";

const EMPTY = { name: "", email: "", message: "" };

export default function LineModal({ open, onClose }: LineModalProps) {
  const [step, setStep] = useState<Step>("form");
  // 確認画面では <form> が消えるので、入力値は state で持つ
  const [values, setValues] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const update = (key: keyof typeof EMPTY) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  // 送信済みのまま閉じたときは、次に開いたら入力画面から始める
  const handleClose = () => {
    if (step === "done") {
      setStep("form");
      setValues(EMPTY);
    }
    setError("");
    onClose();
  };

  // 入力画面の「確認する」。ブラウザの必須チェックを通ってからここに来る
  const handleReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setStep("confirm");
  };

  // 確認画面の「はい、送信する」。実際に送るのはここだけ
  const handleSend = async () => {
    setSubmitting(true);
    setError("");

    try {
      const ok = await submitFieldsToFormspree(
        "line",
        values,
        "【木更津街コン】LINE空席確認・お問い合わせ",
      );
      if (ok) {
        setStep("done");
      } else {
        setError("送信に失敗しました。もう一度お試しください。");
      }
    } catch {
      setError("送信に失敗しました。もう一度お試しください。");
    } finally {
      setSubmitting(false);
    }
  };

  const rows = [
    { label: "お名前", value: values.name },
    { label: "メールアドレス", value: values.email },
    { label: "ご相談内容", value: values.message },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className={`${LINE_DOWN ? "bg-gray-900" : "bg-[#06C755]"} px-6 py-5 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full">
              <i className={`${CTA_ICON} text-white text-xl`} />
            </div>
            <div>
              <h2 className="text-white font-black text-lg">
                {LINE_DOWN ? "お問合せ・空席確認" : "LINEで相談・空席確認"}
              </h2>
              <p className="text-white/80 text-sm">お気軽にご連絡ください</p>
            </div>
          </div>
          <button onClick={handleClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors cursor-pointer">
            <i className="ri-close-line text-white" />
          </button>
        </div>

        <div className="p-6">
          {/* 公式LINE障害中などの緊急のお知らせ（src/lib/alert.ts） */}
          <AlertNotice />

          {step === "done" ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 flex items-center justify-center bg-emerald-100 rounded-full mx-auto mb-4">
                <i className="ri-check-line text-emerald-700 text-2xl" />
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">お問い合わせありがとうございます</h3>
              <p className="text-gray-600 text-base mb-4 leading-relaxed">
                内容を確認のうえ、<strong className="text-gray-900">2営業日以内</strong>に
                {LINE_DOWN ? "運営よりご返信いたします。" : "LINEまたはメールでご返信いたします。"}
              </p>

              {/* 問い合わせと申し込みの取り違えを防ぐ。これが無いと「申し込んだつもり」で当日来ない */}
              <div className="text-left bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
                <p className="text-sm text-gray-700 leading-relaxed">
                  ※ ご参加の<strong className="text-gray-900">お申し込みはまだ完了していません</strong>。
                  参加をご希望の場合は、「イベントに申し込む」からお手続きください。
                </p>
              </div>

              {LINE_DOWN ? (
                <p className="text-sm text-gray-500">
                  お急ぎの場合は、公式InstagramのDMからもご連絡いただけます。
                </p>
              ) : (
                <LineLink className="whitespace-nowrap inline-flex items-center gap-2 bg-[#06C755] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#05b34c] transition-colors cursor-pointer">
                  <i className="ri-chat-smile-2-line" />
                  LINEで友だち追加
                </LineLink>
              )}
            </div>
          ) : step === "confirm" ? (
            <div className="py-1">
              <h3 className="text-lg font-black text-gray-900 mb-1">この内容で送信しますか？</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                ご返信はこのメールアドレスへお送りします。お間違いがないかご確認ください。
              </p>

              <dl className="border border-gray-200 rounded-xl divide-y divide-gray-100 mb-5">
                {rows.map((row) => (
                  <div key={row.label} className="px-4 py-3">
                    <dt className="text-sm font-bold text-gray-500 mb-0.5">{row.label}</dt>
                    <dd className="text-base text-gray-900 whitespace-pre-wrap break-words">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {error && <p className="text-rose-600 text-base mb-3">{error}</p>}

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  disabled={submitting}
                  className="whitespace-nowrap flex-1 bg-white border-2 border-gray-300 text-gray-700 font-bold py-3.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60"
                >
                  修正する
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={submitting}
                  className="whitespace-nowrap flex-[1.4] bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "送信中..." : "はい、送信する"}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* 連絡先（LINE障害中は Instagram・メール） */}
              {LINE_DOWN ? (
                <div className="flex flex-col gap-2.5 mb-4">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="whitespace-nowrap w-full flex items-center justify-center gap-2 bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
                  >
                    <i className="ri-instagram-line text-lg" />
                    公式InstagramにDM
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="whitespace-nowrap w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-900 text-gray-900 font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <i className="ri-mail-line text-lg" />
                    {EMAIL}
                  </a>
                </div>
              ) : (
                <LineLink className="whitespace-nowrap w-full flex items-center justify-center gap-2 bg-[#06C755] text-white font-bold py-4 rounded-xl hover:bg-[#05b34c] transition-colors cursor-pointer mb-4">
                  <i className="ri-chat-smile-2-line text-lg" />
                  LINEで友だち追加する
                </LineLink>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-sm text-gray-500">またはフォームで送信</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <form onSubmit={handleReview} className="space-y-3">
                <div>
                  <label className="block text-base font-bold text-gray-700 mb-1.5">
                    お名前 <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={values.name}
                    onChange={update("name")}
                    placeholder="例：たろう"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#06C755]"
                  />
                </div>
                <div>
                  <label className="block text-base font-bold text-gray-700 mb-1.5">
                    メールアドレス <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={values.email}
                    onChange={update("email")}
                    placeholder="例：example@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#06C755]"
                  />
                </div>
                <div>
                  <label className="block text-base font-bold text-gray-700 mb-1.5">
                    ご相談内容 <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    maxLength={500}
                    value={values.message}
                    onChange={update("message")}
                    placeholder="空席確認、参加方法など、お気軽にどうぞ"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#06C755] resize-none"
                  />
                </div>

                {error && <p className="text-rose-600 text-base">{error}</p>}

                <button
                  type="submit"
                  className="whitespace-nowrap w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  入力内容を確認する
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
