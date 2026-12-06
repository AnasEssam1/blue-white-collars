"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function WorkerAuthChoicePage() {
  const [isBlack, setIsBlack] = useState(false);
  const router = useRouter();

  return (
    <main
      className={`relative min-h-screen w-full overflow-hidden px-5 py-6 flex flex-col justify-between transition-colors duration-200 ${
        isBlack
          ? "bg-black text-white"
          : "bg-gradient-to-b from-[#e8efff] via-[#f3f5ff] to-[#e5ecff] text-[#0b0f19]"
      }`}
    >
      {/* الدوائر الخلفية */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 -left-14 h-48 w-48 rounded-full border-[14px] transition-colors duration-200 ${
          isBlack ? "border-zinc-800 bg-zinc-950" : "border-[#dbe5ff] bg-[#eef3ff]"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[23%] -right-9 h-28 w-28 rounded-full shadow-inner transition-colors duration-200 ${
          isBlack
            ? "bg-gradient-to-br from-zinc-800 to-zinc-900"
            : "bg-gradient-to-br from-[#c9d7ff] to-[#dfe8ff]"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-20 -right-14 h-56 w-56 rounded-full border-[14px] transition-colors duration-200 ${
          isBlack ? "border-zinc-800 bg-zinc-950" : "border-[#dbe5ff] bg-[#eef3ff]"
        }`}
      />

      {/* الشريط العلوي: زر الرجوع الأخضر الثابت + زر تبديل الوضع */}
      <div className="relative z-10 mx-auto flex w-full max-w-md items-center justify-between">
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
          aria-label={isBlack ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الأسود"}
          aria-pressed={isBlack}
          onClick={() => setIsBlack((prev) => !prev)}
          className={`flex h-11 w-11 items-center justify-center rounded-full shadow-md transition active:scale-95 ${
            isBlack
              ? "bg-zinc-900 text-amber-400 ring-1 ring-zinc-700 hover:bg-zinc-800"
              : "bg-[#0f172a] text-white hover:bg-slate-800"
          }`}
        >
          {isBlack ? (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18.75a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM7.757 17.834a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 5.106a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 001.061-1.06l-1.59-1.591z" />
            </svg>
          ) : (
            <svg className="h-4 w-4 -rotate-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>
      </div>

      {/* المحتوى متمركز أفقياً وعمودياً في منتصف الشاشة */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-md flex-1 flex-col items-center justify-center text-center">
        <h1
          className={`mb-12 max-w-[340px] text-[28px] font-extrabold leading-snug transition-colors duration-200 ${
            isBlack ? "text-white" : "text-[#0b0f19]"
          }`}
        >
          هل عندك حساب بالفعل معانا ولا انت جديد معانا ؟
        </h1>

        <div className="flex w-full max-w-[360px] flex-col gap-7">
          {/* زر تسجيل الدخول + الـ Hint */}
          <div className="flex flex-col items-center gap-2">
            <Link
              href="/WorkerPage/LoginPage"
              className="bwcr-pill-btn group relative flex min-h-[56px] w-full items-center justify-center rounded-full border-2 border-white/80 px-12 py-3.5 text-[16px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
            >
              <span className="leading-snug">تسجيل الدخول</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 text-lg font-bold text-white/95 transition-transform duration-150 group-hover:-translate-x-1"
              >
                &larr;
              </span>
            </Link>
            <span
              className={`text-xs font-medium transition-colors duration-200 ${
                isBlack ? "text-white/50" : "text-slate-900/50"
              }`}
            >
              لو كان عندك حساب قبل كدا معانا
            </span>
          </div>

          {/* زر انضم لينا الذهبي + الـ Hint */}
          <div className="flex flex-col items-center gap-2">
            <Link
              href="/WorkerPage/RegisterPage"
              style={{
                background:
                  "linear-gradient(180deg, #facc15 0%, #eab308 52%, #ca8a04 100%)",
                boxShadow:
                  "0 10px 22px rgba(202, 138, 4, 0.28), inset 0 2px 3px rgba(255, 255, 255, 0.6), inset 0 -3px 5px rgba(133, 77, 14, 0.35)",
              }}
              className="group relative flex min-h-[56px] w-full items-center justify-center rounded-full border-2 border-white/80 px-12 py-3.5 text-[16px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
            >
              <span className="leading-snug drop-shadow-sm">انضم لينا</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 text-lg font-bold text-white/95 transition-transform duration-150 group-hover:-translate-x-1"
              >
                &larr;
              </span>
            </Link>
            <span
              className={`text-xs font-medium transition-colors duration-200 ${
                isBlack ? "text-white/50" : "text-slate-900/50"
              }`}
            >
              لو مكنش عندك حساب معانا قبل كده
            </span>
          </div>
        </div>
      </section>

      <div className="h-4" />
    </main>
  );
}