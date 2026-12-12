"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "../context/ThemeContext";

type ActionItem = {
  id: string;
  label: string;
  href: string;
  disabled?: boolean;
};

const ACTIONS: ActionItem[] = [
  {
    id: "partner",
    label: "عايز اعرض شغلي او اكون شريك معاكم",
    href: "/WorkerPage",
  },
  {
    id: "instant-service",
    label: "عايز خدمة فورية",
    href: "/UserRequestServicePage",
  },
  {
    id: "hire",
    label: "محتاج عمال لشركتي، مطعمي، محلي",
    href: "#",
    disabled: true,
  },
];

export default function HomePage() {
  const {isBlack, toggleTheme} = useTheme();

  return (
    <main
      className={`relative min-h-screen w-full overflow-hidden px-5 py-6 flex flex-col justify-between transition-colors duration-200 ${
        isBlack
          ? "bg-black text-white"
          : "bg-gradient-to-b from-[#e8efff] via-[#f3f5ff] to-[#e5ecff] text-[#0b0f19]"
      }`}
    >
      {/* الدوائر الخلفية المشابهة للصورة */}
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

      {/* زر التبديل العلوي */}
      <div className="relative z-10 mx-auto flex w-full max-w-md justify-end">
        <button
          type="button"
          aria-label={isBlack ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الأسود"}
          aria-pressed={isBlack}
          onClick={toggleTheme}
          className={`flex h-11 w-11 items-center justify-center rounded-full shadow-md transition active:scale-95 ${
            isBlack
              ? "bg-zinc-900 text-amber-400 ring-1 ring-zinc-700 hover:bg-zinc-800"
              : "bg-[#0f172a] text-white hover:bg-slate-800"
          }`}
        >
          {isBlack ? (
            /* شمس صفراء عند تفعيل الوضع الأسود/الليلي */
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18.75a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM7.757 17.834a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 5.106a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 001.061-1.06l-1.59-1.591z" />
            </svg>
          ) : (
            /* هلال عند الوضع الفاتح */
            <svg className="h-4 w-4 -rotate-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>
      </div>

      {/* محتوى الصفحة */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-md flex-col items-center text-center py-6">
        {/* دايرة الشعار */}
        <div
          className={`mb-7 flex h-40 w-40 items-center justify-center rounded-full transition-colors duration-200 ${
            isBlack
              ? "bg-zinc-900 border border-zinc-800 shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
              : "bg-gradient-to-b from-[#f8faff] to-[#e9efff] shadow-[0_14px_30px_rgba(30,58,138,0.12),inset_0_2px_4px_rgba(255,255,255,0.9)]"
          }`}
        >
          <span className="bwcr-logo-3d text-[38px] font-black tracking-tight select-none">
            BWCR
          </span>
        </div>

        {/* العنوان */}
        <h1
          className={`mb-4 text-[38px] font-extrabold leading-tight transition-colors duration-200 ${
            isBlack ? "text-white" : "text-[#0b0f19]"
          }`}
        >
          أهلاً بيك !
        </h1>

        {/* الوصف */}
        <p
          className={`mb-10 max-w-[330px] text-[15.5px] font-semibold leading-[1.75] transition-colors duration-200 ${
            isBlack ? "text-zinc-300" : "text-[#525b6c]"
          }`}
        >
          ابحث عن فرصة عمل، أو اطلب خدمة فورية تصلك إلى باب منزلك أو مكتبك، أو اعثر على العمالة المناسبة لشركتك أو محلك التجاري. كل ذلك في منصة واحدة!
        </p>

        {/* الأزرار التلاتة */}
        <div className="flex w-full max-w-[360px] flex-col gap-4">
          {ACTIONS.map((item) => {
            const pillClass =
              "bwcr-pill-btn group relative flex min-h-[56px] w-full items-center justify-center rounded-full border-2 border-white/80 px-12 py-3.5 text-[15.5px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]";

            if (item.disabled) {
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled
                  aria-disabled="true"
                  className={`${pillClass} cursor-not-allowed bg-slate-400 opacity-70 hover:translate-y-0`}
                >
                  <span className="leading-snug">{item.label}</span>
                  <span className="absolute left-4 rounded-full bg-slate-900/80 px-2 py-0.5 text-[11px]">
                    تحت التطوير
                  </span>
                </button>
              );
            }

            return (
              <Link key={item.id} href={item.href} className={pillClass}>
                <span className="leading-snug">{item.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 text-lg font-bold text-white/95 transition-transform duration-150 group-hover:-translate-x-1"
                >
                  &larr;
                </span>
              </Link>
            );
          })}
        </div>

        {/* زر الزائر */}
        <Link
          href="/GuestModePage"
          className="mt-6 text-sm font-bold underline underline-offset-4"
        >
          ادخل كزائر وشوف الخدمات المتاحة على منصتنا !
        </Link>
      </section>

      <div className="h-2" />
    </main>
  );
}