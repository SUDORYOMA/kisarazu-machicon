import { useState, useEffect } from "react";
import { events } from "@/mocks/events";
import { submitFieldsToFormspree } from "@/lib/formspree";
import AlertNotice from "@/components/AlertNotice";
import LineLink, { LINE_URL } from "@/components/LineLink";
import { LINE_DOWN } from "@/lib/alert";

interface ApplyModalProps {
  open: boolean;
  defaultEventId?: number;
  onClose: () => void;
}

/** 入力 → 確認 → 完了 の3画面 */
type Step = "form" | "confirm" | "done";

const EMPTY = {
  event: "",
  name: "",
  gender: "",
  email: "",
  phone: "",
  city: "",
  age: "",
  occupation: "",
  comment: "",
};

type Values = typeof EMPTY;

export default function ApplyModal({ open, defaultEventId, onClose }: ApplyModalProps) {
  const [step, setStep] = useState<Step>("form");
  // 確認画面では <form> が消えるので、入力値は state で持つ
  const [values, setValues] = useState<Values>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // イベントカードから開いたときは、その回を選んだ状態にする
  useEffect(() => {
    if (open && defaultEventId !== undefined) {
      setValues((v) => ({ ...v, event: String(defaultEventId) }));
    }
  }, [open, defaultEventId]);

  if (!open) return null;

  const update = (key: keyof Values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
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

  // 入力画面の「入力内容を確認する」。ブラウザの必須チェックを通ってからここに来る
  const handleReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setStep("confirm");
  };

  const selectedEvent = events.find((ev) => String(ev.id) === values.event);
  const eventLabel = selectedEvent
    ? `${selectedEvent.date}${selectedEvent.dayOfWeek ? `(${selectedEvent.dayOfWeek})` : ""} ${selectedEvent.title}`
    : values.event;

  // 確認画面の「はい、申し込む」。実際に送るのはここだけ
  const handleSend = async () => {
    setSubmitting(true);
    setError("");

    try {
      // 受信メールで回が分かるよう、ID ではなく日付と名前にして送る
      const ok = await submitFieldsToFormspree(
        "apply",
        { ...values, event: eventLabel },
        "【木更津街コン】イベント申し込み",
      );
      if (ok) {
        setStep("done");
        // LINE登録ページへ遷移（LINE停止中は開かず、完了画面の案内に任せる）
        if (!LINE_DOWN) window.open(LINE_URL, "_blank", "noopener,noreferrer");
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
    { label: "参加イベント", value: eventLabel },
    { label: "お名前", value: values.name },
    { label: "性別", value: values.gender },
    { label: "メールアドレス", value: values.email },
    { label: "電話番号", value: values.phone },
    { label: "居住地（市）", value: values.city },
    { label: "年齢", value: values.age ? `${values.age}歳` : "" },
    { label: "ご職業", value: values.occupation || "（未記入）" },
    { label: "コメント", value: values.comment || "（未記入）" },
  ];

  const headings: Record<Step, { title: string; note: string }> = {
    form: { title: "イベント申し込み", note: "必要事項をご入力ください" },
    confirm: { title: "入力内容の確認", note: "この内容で送信します" },
    done: { title: "お申し込み完了", note: "ご応募ありがとうございます" },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-3xl px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-gray-900">{headings[step].title}</h2>
            <p className="text-gray-500 text-base mt-0.5">{headings[step].note}</p>
          </div>
          <button onClick={handleClose} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer">
            <i className="ri-close-line text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          {/* 公式LINE障害中などの緊急のお知らせ（src/lib/alert.ts） */}
          <AlertNotice />

          {step === "done" ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 flex items-center justify-center bg-rose-100 rounded-full mx-auto mb-4">
                <i className="ri-check-line text-rose-600 text-3xl" />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2">ご応募ありがとうございます</h3>
              <p className="text-gray-600 text-base mb-6 leading-relaxed">
                こちらで<strong className="text-gray-900">抽選へのお申し込みが完了</strong>しました。
                開催<strong className="text-gray-900">2週間前</strong>に、抽選結果と当日の詳細を
                {LINE_DOWN ? "ご入力のメールアドレスへ" : "LINEで"}ご連絡いたします。
                それまでに確認事項がある場合は、運営よりご連絡させていただきます。
                {LINE_DOWN && (
                  <>
                    <br />
                    <span className="text-sm">
                      迷惑メールフォルダに入ることがあるため、届かない場合は
                      公式InstagramのDMからお気軽にご確認ください。
                    </span>
                  </>
                )}
                {!LINE_DOWN && (
                  <>
                    <br />
                    <span className="text-sm">
                      LINEの友だち追加が完了していない場合は、下記よりお願いします。
                    </span>
                  </>
                )}
              </p>
              {!LINE_DOWN && (
                <LineLink className="whitespace-nowrap inline-flex items-center gap-2 bg-[#06C755] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#05b34c] transition-colors cursor-pointer">
                  <i className="ri-chat-smile-2-line" />
                  LINEで友だち追加
                </LineLink>
              )}
            </div>
          ) : step === "confirm" ? (
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-1">この内容で送信しますか？</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                抽選結果はこのメールアドレスへお送りします。
                メールアドレスと電話番号にお間違いがないか、ご確認ください。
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
                  className="whitespace-nowrap flex-1 bg-white border-2 border-gray-300 text-gray-700 font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60"
                >
                  修正する
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={submitting}
                  className="whitespace-nowrap flex-[1.4] bg-rose-600 text-white font-bold py-4 rounded-xl hover:bg-rose-700 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "送信中..." : "はい、申し込む"}
                </button>
              </div>

              <p className="text-center text-sm text-gray-500 mt-3">
                抽選へのお申し込みです。開催2週間前に、
                {LINE_DOWN ? "ご入力のメールアドレスへ" : "LINEで"}抽選結果をご連絡します
              </p>
            </div>
          ) : (
            <form onSubmit={handleReview} className="space-y-4">
              {/* Event select */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  参加イベント <span className="text-rose-600">*</span>
                </label>
                <select
                  name="event"
                  required
                  value={values.event}
                  onChange={update("event")}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400 bg-white cursor-pointer"
                >
                  <option value="">選択してください</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id.toString()}>
                      {/* 日程調整中の回は曜日が無いので、空カッコを出さない */}
                      {ev.date}{ev.dayOfWeek ? `(${ev.dayOfWeek})` : ""} {ev.title}
                      {ev.maleSeats === 0 && ev.femaleSeats === 0 ? " ※満席" : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  お名前（ニックネーム可） <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={values.name}
                  onChange={update("name")}
                  placeholder="例：たろう"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  性別 <span className="text-rose-600">*</span>
                </label>
                <div className="flex gap-3">
                  {["男性", "女性"].map((g) => (
                    <label key={g} className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 cursor-pointer hover:border-rose-400 transition-colors has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50">
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        required
                        checked={values.gender === g}
                        onChange={update("gender")}
                        className="accent-rose-600"
                      />
                      <span className="text-base font-medium">{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Email */}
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
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  電話番号 <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={values.phone}
                  onChange={update("phone")}
                  placeholder="例：090-1234-5678"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400"
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  居住地（市） <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={values.city}
                  onChange={update("city")}
                  placeholder="例：木更津市"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  年齢 <span className="text-rose-600">*</span>
                </label>
                <input
                  type="number"
                  name="age"
                  required
                  min={18}
                  max={60}
                  value={values.age}
                  onChange={update("age")}
                  placeholder="例：28"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400"
                />
              </div>

              {/* Occupation */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  ご職業（任意）
                </label>
                <input
                  type="text"
                  name="occupation"
                  value={values.occupation}
                  onChange={update("occupation")}
                  placeholder="例：会社員、看護師、自営業 など"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400"
                />
              </div>

              {/* Comment */}
              <div>
                <label className="block text-base font-bold text-gray-700 mb-1.5">
                  コメント（任意）
                </label>
                <textarea
                  name="comment"
                  rows={3}
                  maxLength={500}
                  value={values.comment}
                  onChange={update("comment")}
                  placeholder="何かご不明な点やご要望があればお気軽にどうぞ"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400 resize-none"
                />
              </div>

              {error && (
                <p className="text-rose-600 text-base">{error}</p>
              )}

              <button
                type="submit"
                className="whitespace-nowrap w-full bg-rose-600 text-white font-bold py-4 rounded-xl hover:bg-rose-700 transition-colors cursor-pointer"
              >
                入力内容を確認する
              </button>

              <p className="text-center text-sm text-gray-500">
                この画面ではまだ送信されません。次の画面で内容をご確認いただけます
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
