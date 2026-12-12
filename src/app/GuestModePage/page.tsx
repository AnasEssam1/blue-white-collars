"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";

type Worker = {
  id: string;
  name: string;
  trade: string;
  years: number;
  city: string;
  salary: number;
  rating: number;
  reviews: number;
  skills: string[];
};

const WORKERS: Worker[] = [
  {
    id: "w1",
    name: "محمود عبد العال",
    trade: "نجار",
    years: 12,
    city: "الإسماعيلية",
    salary: 450,
    rating: 4.8,
    reviews: 37,
    skills: ["موبيليا", "أبواب", "ديكور"],
  },
  {
    id: "w2",
    name: "سيد إبراهيم",
    trade: "كهربائي",
    years: 8,
    city: "الإسماعيلية",
    salary: 380,
    rating: 4.6,
    reviews: 24,
    skills: ["لوحات", "تمديدات", "إنارة"],
  },
  {
    id: "w3",
    name: "أحمد فتحي",
    trade: "سباك",
    years: 15,
    city: "التل الكبير",
    salary: 400,
    rating: 4.9,
    reviews: 51,
    skills: ["تسليك", "سخانات", "حمامات"],
  },
  {
    id: "w4",
    name: "رمضان سالم",
    trade: "نقاش",
    years: 6,
    city: "الإسماعيلية",
    salary: 350,
    rating: 4.2,
    reviews: 18,
    skills: ["معجون", "دهانات", "ديكورات"],
  },
  {
    id: "w5",
    name: "حسن عبد الله",
    trade: "محارة",
    years: 20,
    city: "فايد",
    salary: 500,
    rating: 4.7,
    reviews: 62,
    skills: ["محارة", "أسقف", "ترميم"],
  },
  {
    id: "w6",
    name: "علاء مصطفى",
    trade: "حداد",
    years: 10,
    city: "الإسماعيلية",
    salary: 420,
    rating: 4.4,
    reviews: 29,
    skills: ["أبواب حديد", "شبابيك", "لحام"],
  },
];

const AVATAR_COLORS = [
  "#1D4ED8",
  "#0F766E",
  "#B45309",
  "#7C3AED",
  "#BE123C",
  "#0369A1",
];

function ratingColor(r: number) {
  if (r >= 4.5) return "#16A34A";
  if (r >= 4.0) return "#F59E0B";
  return "#DC2626";
}

export default function GuestModePage() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const { isBlack, toggleTheme } = useTheme();

  const list = useMemo(() => {
    const s = q.trim();
    if (!s) return WORKERS;
    return WORKERS.filter((w) => (w.name + w.trade + w.city).includes(s));
  }, [q]);

  return (
    <main
      dir="rtl"
      className={`relative min-h-screen w-full overflow-hidden px-5 py-6 transition-colors duration-200 ${
        isBlack
          ? "bg-black text-white"
          : "bg-gradient-to-b from-[#e4ecff] via-[#eff3ff] to-[#dfe8ff] text-[#0b0f19]"
      }`}
    >
      {/* الدوائر الخلفية المطابقة لستايل BWCR */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 -left-14 h-52 w-52 rounded-full border-[14px] transition-colors duration-200 ${
          isBlack
            ? "border-zinc-800 bg-zinc-950"
            : "border-white/75 bg-[#dce6ff]/70"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[20%] -right-10 h-32 w-32 rounded-full shadow-inner transition-colors duration-200 ${
          isBlack
            ? "bg-gradient-to-br from-zinc-800 to-zinc-900"
            : "bg-gradient-to-br from-[#c3d5ff] to-[#e4ecff]"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-20 -right-14 h-56 w-56 rounded-full border-[14px] transition-colors duration-200 ${
          isBlack
            ? "border-zinc-800 bg-zinc-950"
            : "border-white/75 bg-[#dce6ff]/60"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* الشريط العلوي: زر الرجوع الأخضر الثابت + زر تبديل الوضع */}
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="رجوع للصفحة السابقة"
            className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700 active:scale-95"
          >
            <span aria-hidden="true" className="text-base leading-none">
              &rarr;
            </span>
            <span>رجوع</span>
          </button>

          <button
            type="button"
            aria-label={
              isBlack
                ? "التبديل إلى الوضع الفاتح"
                : "التبديل إلى الوضع الأسود"
            }
            aria-pressed={isBlack}
            onClick={toggleTheme}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-md transition active:scale-95 ${
              isBlack
                ? "bg-zinc-900 text-amber-400 ring-1 ring-zinc-700 hover:bg-zinc-800"
                : "bg-[#0f172a] text-white hover:bg-slate-800"
            }`}
          >
            {isBlack ? (
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18.75a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM7.757 17.834a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 5.106a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 001.061-1.06l-1.59-1.591z" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4 -rotate-12"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>
        </div>

        {/* الهيدر والبحث */}
        <header
          className={`rounded-[26px] p-5 shadow-[0_10px_25px_rgba(30,58,138,0.07)] transition-colors duration-200 ${
            isBlack
              ? "bg-zinc-900/90 border border-zinc-800"
              : "bg-white/75 border border-white/90 backdrop-blur-md"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bwcr-logo-3d text-2xl font-black tracking-tight select-none">
              BWCR
            </span>
            <span
              className={`text-sm font-semibold ${
                isBlack ? "text-zinc-400" : "text-slate-600"
              }`}
            >
              اختار الصنايعي المناسب
            </span>
          </div>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث بالاسم أو المهنة أو المدينة"
            className={`mt-4 w-full rounded-full border px-4 py-3 text-[15px] font-medium outline-none transition ${
              isBlack
                ? "border-zinc-700 bg-zinc-950/90 text-white placeholder:text-zinc-500 focus:border-blue-500"
                : "border-white bg-white/85 text-slate-900 placeholder:text-slate-400 focus:border-blue-500"
            }`}
          />
        </header>

        {/* قائمة الصنايعية */}
        <section className="py-6">
          {list.length === 0 && (
            <p
              className={`mt-10 text-center text-sm font-semibold ${
                isBlack ? "text-zinc-400" : "text-slate-600"
              }`}
            >
              مفيش نتايج مطابقة.
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((w, i) => (
              <article
                key={w.id}
                className={`flex flex-col gap-3.5 rounded-[24px] p-4 shadow-[0_8px_20px_rgba(30,58,138,0.06)] transition-colors duration-200 ${
                  isBlack
                    ? "bg-zinc-900/90 border border-zinc-800"
                    : "bg-white/75 border border-white/90 backdrop-blur-md"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      background: AVATAR_COLORS[i % AVATAR_COLORS.length],
                    }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white shadow-sm"
                  >
                    {w.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-base font-extrabold">
                      {w.name}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        isBlack ? "text-zinc-400" : "text-slate-500"
                      }`}
                    >
                      {w.trade}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs font-bold">
                  <span
                    style={{ background: ratingColor(w.rating) }}
                    className="rounded-full px-2.5 py-1 text-white"
                  >
                    ★ {w.rating}
                  </span>
                  <span
                    className={isBlack ? "text-zinc-300" : "text-slate-700"}
                  >
                    📍 {w.city}
                  </span>
                </div>

                <div
                  className={`text-xs font-semibold leading-relaxed ${
                    isBlack ? "text-zinc-300" : "text-slate-700"
                  }`}
                >
                  <div>{w.years} سنة خبرة</div>
                  <div className={isBlack ? "text-zinc-400" : "text-slate-500"}>
                    {w.reviews} تقييم من شركات
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {w.skills.map((s) => (
                    <span
                      key={s}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isBlack
                          ? "bg-zinc-800 text-zinc-200"
                          : "bg-white/85 text-slate-700 border border-white"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2.5 pt-1">
                  <div>
                    <div className="text-[17px] font-extrabold">
                      {w.salary} جنيه
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        isBlack ? "text-zinc-400" : "text-slate-500"
                      }`}
                    >
                      في اليوم
                    </div>
                  </div>

                  <button
                    type="button"
                    className="bwcr-pill-btn rounded-full border-2 border-white/80 px-4 py-2.5 text-xs font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
                  >
                    عرض الملف
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}