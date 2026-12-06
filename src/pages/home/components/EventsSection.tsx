import { useState } from "react";
import { events, pastEvents, pastTotals } from "@/mocks/events";
import IdCheckNotice from "@/components/IdCheckNotice";
import SponsorsSection from "@/components/SponsorsSection";
import { INSTAGRAM_URL, CTA_SHORT, CTA_APPLY_ICON, CTA_APPLY_BG } from "@/lib/alert";

interface EventsSectionProps {
  /** 申込フォームを開く。押したイベントを最初から選んだ状態にする */
  onApply: (eventId: number) => void;
}

export default function EventsSection({ onApply }: EventsSectionProps) {
  const [openMapId, setOpenMapId] = useState<number | null>(null);

  return (
    <>
      {/* ===== 募集中イベント ===== */}
      <section id="events" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase">Events</p>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                募集中のイベント
              </h2>
            </div>
            <div className="flex items-center gap-2 text-rose-700 bg-rose-50 px-4 py-2 rounded-full">
              <i className="ri-alarm-warning-line" />
              <span className="text-base font-medium">人気日程はすぐ埋まります</span>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-2xl overflow-hidden hover:border-rose-200 transition-all duration-300"
              >
                {/* Date bar */}
                <div className="bg-gray-900 px-4 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="text-center">
                      <p className="text-white font-black text-xl leading-none whitespace-nowrap">{event.date}</p>
                      {event.dayOfWeek && <p className="text-white/60 text-sm mt-0.5">({event.dayOfWeek})</p>}
                    </div>
                    <div className="w-px h-8 bg-white/20 flex-shrink-0" />
                    {/* 時刻は補足情報なので14px。折り返すと日付バーが崩れるため1行に固定する */}
                    <p className="text-white/80 text-sm whitespace-nowrap">{event.time}</p>
                  </div>
                  <span className={`${event.tagColor} text-white text-sm font-bold px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0`}>
                    {event.tag}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5">
                  <h3 className="text-lg font-black text-gray-900 mb-1">{event.title}</h3>

                  {/* Venue + map toggle */}
                  <div className="mb-4">
                    <div className="flex items-start gap-1.5 text-gray-500 text-base mb-1">
                      <i className="ri-map-pin-line text-rose-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">{event.venue}</span>
                        <span className="ml-2 text-gray-500">{event.address}</span>
                      </div>
                    </div>
                    {/* 会場が決まっていない回はマップを出さない */}
                    {event.mapEmbedUrl && (
                      <button
                        onClick={() => setOpenMapId(openMapId === event.id ? null : event.id)}
                        className="whitespace-nowrap flex items-center gap-1 text-sm text-rose-600 hover:text-rose-600 font-medium cursor-pointer ml-5 mt-1"
                      >
                        <i className="ri-map-2-line" />
                        {openMapId === event.id ? "マップを閉じる" : "Googleマップで見る"}
                      </button>
                    )}
                  </div>

                  {/* Google Map embed */}
                  {openMapId === event.id && (
                    <div className="mb-4 rounded-xl overflow-hidden border border-gray-100" style={{ height: "220px" }}>
                      <iframe
                        title={`map-${event.id}`}
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.8!2d139.9226!3d35.3748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6022a3b0b0b0b0b1%3A0x0!2sY%27s+Table%2C+%E6%9C%A8%E6%9B%B4%E6%B4%A5%E5%B8%82%E5%AF%8C%E5%A3%AB%E8%A6%8B1%E4%B8%81%E7%9B%AE12-32!5e0!3m2!1sja!2sjp!4v1700000000000!5m2!1sja!2sjp"
                        width="100%"
                        height="220"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}

                  {/* Info row */}
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-base">
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <i className="ri-user-line text-gray-500" />
                      {event.ageRange}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <i className="ri-coin-line text-gray-500" />
                      男{event.maleFee} / 女{event.femaleFee}
                    </div>
                  </div>

                  {/* Highlights（その回だけの企画） */}
                  {event.highlights && event.highlights.length > 0 && (
                    <div className="mb-4 rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-rose-50 p-4">
                      <p className="text-sm font-bold text-amber-700 mb-2 tracking-wide flex items-center gap-1">
                        <i className="ri-gift-line" />
                        今回のお楽しみ
                      </p>
                      <ul className="space-y-1.5">
                        {event.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-base">
                            <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-rose-600 flex-shrink-0 mt-px">
                              <i className={`${h.icon} text-base`} />
                            </span>
                            <span>
                              <span className="font-bold text-gray-900">{h.text}</span>
                              {h.note && <span className="block text-sm text-gray-500 mt-0.5">{h.note}</span>}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 開催が終わった回：残席とお問合せの代わりに、お礼のことばを出す */}
                  {event.finished ? (
                    <div className="rounded-xl border border-rose-100 bg-rose-50/60 p-5">
                      <p className="text-sm font-bold text-rose-600 mb-3 tracking-wide flex items-center gap-1">
                        <i className="ri-heart-3-line" />
                        開催のご報告とお礼
                      </p>
                      {event.comment?.split("\n").map((line, i) => (
                        <p key={i} className="text-base text-gray-700 leading-relaxed mb-2 last:mb-0">
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                  <>
                  {/* Seats */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-5">
                    <p className="text-sm text-gray-500 mb-3 font-medium">開催状況</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1">男性</p>
                        {event.maleStatus ? (
                          <div>
                            <p className="text-2xl font-black text-amber-700">{event.maleStatus}</p>
                            <p className="text-sm text-gray-500 mt-0.5">{event.statusNote ?? "※応募可能"}</p>
                          </div>
                        ) : event.maleSeats > 0 ? (
                          <p className={`text-2xl font-black ${event.maleSeats <= 5 ? "text-rose-600" : "text-emerald-700"}`}>
                            残り{event.maleSeats}名
                          </p>
                        ) : (
                          <span className="inline-block bg-gray-800 text-white text-sm font-bold px-3 py-1 rounded-full">
                            満席
                          </span>
                        )}
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1">女性</p>
                        {event.femaleStatus ? (
                          <div>
                            <p className="text-2xl font-black text-amber-700">{event.femaleStatus}</p>
                            <p className="text-sm text-gray-500 mt-0.5">{event.statusNote ?? "※応募可能"}</p>
                          </div>
                        ) : event.femaleSeats > 0 ? (
                          <p className={`text-2xl font-black ${event.femaleSeats <= 5 ? "text-rose-600" : "text-emerald-700"}`}>
                            残り{event.femaleSeats}名
                          </p>
                        ) : (
                          <span className="inline-block bg-rose-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                            満席
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => onApply(event.id)}
                    className={`whitespace-nowrap w-full flex items-center justify-center gap-2 ${CTA_APPLY_BG} text-white text-base font-bold py-3 rounded-xl transition-colors cursor-pointer`}
                  >
                    <i className={CTA_APPLY_ICON} />
                    {CTA_SHORT}
                  </button>
                  </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 次回開催の案内 */}
          <div className="mt-10 bg-rose-50 border border-rose-100 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center bg-rose-100 rounded-full flex-shrink-0">
              <i className="ri-notification-3-fill text-rose-600 text-xl" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="font-bold text-gray-900 mb-1">次回開催のご案内を希望の方は公式Instagramへ</p>
              <p className="text-gray-600 text-base">
                開催日程が決まり次第、<strong className="text-rose-600">公式Instagram</strong>でお知らせします。
                フォローしてお待ちください。
              </p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="whitespace-nowrap flex-shrink-0 inline-flex items-center gap-2 bg-gray-900 text-white font-bold px-6 py-3 rounded-full hover:bg-gray-700 transition-colors cursor-pointer text-base"
            >
              <i className="ri-instagram-line" />
              公式Instagramをフォロー
            </a>
          </div>

          {/* ご来場時の本人確認（参加条件） */}
          <IdCheckNotice />
        </div>
      </section>

      {/* ===== 協賛企業（10/18 開催） ===== */}
      <SponsorsSection eventId={2} eventDate="10月18日" />

      {/* ===== 過去開催実績 ===== */}
      <section id="past-events" className="py-20" style={{ backgroundColor: "#fafaf9" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-10">
            <p className="text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase">Track Record</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              過去の開催実績
            </h2>
            <p className="text-gray-500 mt-3 text-base">これまでに開催したイベントの記録です。</p>
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="bg-white rounded-2xl p-4 md:p-5 text-center border border-gray-100">
              <p className="text-3xl md:text-4xl font-black text-rose-600 mb-1">{pastTotals.count}</p>
              <p className="text-sm text-gray-500 font-medium">開催回数</p>
            </div>
            <div className="bg-white rounded-2xl p-4 md:p-5 text-center border border-gray-100">
              <p className="text-3xl md:text-4xl font-black text-rose-600 mb-1">{pastTotals.participants}</p>
              <p className="text-sm text-gray-500 font-medium">累計参加者数</p>
            </div>
            <div className="bg-white rounded-2xl p-4 md:p-5 text-center border border-gray-100">
              <p className="text-3xl md:text-4xl font-black text-rose-600 mb-1">{pastTotals.couples}</p>
              <p className="text-sm text-gray-500 font-medium">累計カップル誕生</p>
            </div>
          </div>

          {/* Past event list */}
          <div className="space-y-4">
            {pastEvents.map((past) => (
              <div key={past.id} className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col md:flex-row md:items-center gap-4">
                {/* Date + title */}
                <div className="flex-shrink-0 md:w-48">
                  <p className="text-sm text-gray-500 mb-0.5">{past.date}</p>
                  <p className="font-bold text-gray-900 text-base">{past.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{past.venue}</p>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px h-12 bg-gray-100 flex-shrink-0" />

                {/* Stats */}
                <div className="flex items-center gap-6 flex-shrink-0">
                  <div className="text-center">
                    <p className="text-2xl font-black text-gray-800">{past.participants}<span className="text-base font-normal text-gray-500 ml-0.5">名</span></p>
                    <p className="text-sm text-gray-500">参加者</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black text-rose-600">{past.couples}<span className="text-base font-normal text-rose-600 ml-0.5">組</span></p>
                    <p className="text-sm text-gray-500">カップル誕生</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px h-12 bg-gray-100 flex-shrink-0" />

                {/* Comment */}
                <p className="text-base text-gray-600 flex-1 leading-relaxed">
                  <i className="ri-double-quotes-l text-rose-200 mr-1" />
                  {past.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}