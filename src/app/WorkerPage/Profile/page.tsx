"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "../../../context/ThemeContext";

type ActivityItem = {
  id: string;
  title: string;
  subtitle: string;
  type: "play" | "saved";
  href: string;
};

const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: "1",
    title: "تأسيس وصيانة السباكة",
    subtitle: "قيد المتابعة • مكتمل 62%",
    type: "play",
    href: "/profile/jobs/1",
  },
  {
    id: "2",
    title: "أعمال الكهرباء المنزلية",
    subtitle: "محفوظ • 10 أعمال سابقة",
    type: "saved",
    href: "/profile/saved",
  },
];

export default function Profile() {
  const {isBlack, toggleTheme} = useTheme();

  return (
    <main
      dir="rtl"
      className={`relative min-h-screen w-full overflow-hidden px-5 py-6 flex flex-col justify-between transition-colors duration-200 ${
        isBlack
          ? "bg-black text-white"
          : "bg-gradient-to-b from-[#e4ecff] via-[#eff3ff] to-[#dfe8ff] text-[#0b0f19]"
      }`}
    >
      {/* الدوائر الخلفية الزخرفية المطابقة للتصميم */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 -left-14 h-52 w-52 rounded-full border-[14px] transition-colors duration-200 ${
          isBlack ? "border-zinc-800 bg-zinc-950" : "border-white/75 bg-[#dce6ff]/70"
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
          isBlack ? "border-zinc-800 bg-zinc-950" : "border-white/75 bg-[#dce6ff]/60"
        }`}
      />

      {/* حاوية المحتوى الرئيسية */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col justify-between">
        {/* الشريط العلوي: العنوان في المنتصف + أيقونة الإعدادات + زر الوضع الليلي */}
        <header className="relative flex items-center justify-between pt-1">
          {/* زر تبديل الوضع الفاتح / الأسود */}
          <button
            type="button"
            aria-label={isBlack ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الأسود"}
            aria-pressed={isBlack}
            onClick={toggleTheme}
            className={`flex h-11 w-11 items-center justify-center rounded-full shadow-sm transition active:scale-95 ${
              isBlack
                ? "bg-zinc-900 text-amber-400 ring-1 ring-zinc-700 hover:bg-zinc-800"
                : "bg-white/75 text-slate-800 border border-white backdrop-blur-md hover:bg-white"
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

          {/* عنوان الصفحة */}
          <h1 className="text-2xl font-extrabold tracking-tight">الملف الشخصي</h1>

          {/* زر الإعدادات */}
          <Link
            href="/profile/settings"
            aria-label="الإعدادات"
            className={`flex h-11 w-11 items-center justify-center rounded-full shadow-sm transition active:scale-95 ${
              isBlack
                ? "bg-zinc-900 text-zinc-200 ring-1 ring-zinc-700 hover:bg-zinc-800"
                : "bg-white/75 text-slate-800 border border-white backdrop-blur-md hover:bg-white"
            }`}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </Link>
        </header>

        {/* قسم الصورة الشخصية + الاسم + زر تعديل الملف */}
        <section className="mt-5 flex flex-col items-center text-center">
          {/* الصورة الدائرية */}
          <div
            className={`relative h-32 w-32 overflow-hidden rounded-full border-4 shadow-[0_12px_28px_rgba(37,99,235,0.16)] ${
              isBlack
                ? "border-zinc-800 bg-zinc-900"
                : "border-white bg-gradient-to-b from-[#eef3ff] to-[#d9e5ff]"
            }`}
          >
            {/* استبدل هذا العنصر بصورة السيلفي الحقيقية للعامل <img src={workerAvatar} ... /> */}
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#60a5fa] to-[#2563eb] text-4xl font-black text-white">
              أ م
            </div>
          </div>

          {/* اسم العامل */}
          <h2 className="mt-4 text-[26px] font-extrabold tracking-tight">
            أحمد محمود
          </h2>

          {/* زر Edit profile */}
          <Link
            href="/profile/edit"
            className={`mt-3 inline-flex items-center gap-3 rounded-full px-6 py-2.5 text-sm font-bold shadow-sm transition active:scale-95 ${
              isBlack
                ? "bg-zinc-900 text-zinc-200 border border-zinc-800 hover:bg-zinc-800"
                : "bg-white/75 text-slate-700 border border-white backdrop-blur-md hover:bg-white"
            }`}
          >
            <svg
              className="h-4 w-4 opacity-80"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
            <span
              className={`h-4 w-[1px] ${
                isBlack ? "bg-zinc-700" : "bg-slate-300"
              }`}
            />
            <span>تعديل الملف</span>
          </Link>
        </section>

        {/* كارت الإحصائيات الثنائي (الأعمال / المحفوظات) */}
        <section
          className={`mt-6 grid grid-cols-2 rounded-[26px] p-4 shadow-[0_10px_25px_rgba(30,58,138,0.07)] ${
            isBlack
              ? "bg-zinc-900/90 border border-zinc-800"
              : "bg-white/70 border border-white/90 backdrop-blur-md"
          }`}
        >
          {/* العمود الأول */}
          <div
            className={`flex items-center justify-center gap-3 border-l pl-2 ${
              isBlack ? "border-zinc-800" : "border-slate-200/80"
            }`}
          >
            <svg
              className={`h-7 w-7 ${
                isBlack ? "text-zinc-300" : "text-slate-700"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <div className="text-right">
              <p className="text-xl font-extrabold leading-none">12</p>
              <p
                className={`mt-1 text-xs font-semibold ${
                  isBlack ? "text-zinc-400" : "text-slate-500"
                }`}
              >
                أعمال مكتملة
              </p>
            </div>
          </div>

          {/* العمود الثاني */}
          <div className="flex items-center justify-center gap-3 pr-2">
            <svg
              className={`h-7 w-7 ${
                isBlack ? "text-zinc-300" : "text-slate-700"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <div className="text-right">
              <p className="text-xl font-extrabold leading-none">28</p>
              <p
                className={`mt-1 text-xs font-semibold ${
                  isBlack ? "text-zinc-400" : "text-slate-500"
                }`}
              >
                محفوظة
              </p>
            </div>
          </div>
        </section>

        {/* قسم النشاط الأخير (Recent activity) */}
        <section className="mt-6">
          <h3 className="mb-3 text-lg font-extrabold">النشاط الأخير</h3>

          <div className="flex flex-col gap-3">
            {RECENT_ACTIVITIES.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`group flex items-center justify-between rounded-[24px] p-3.5 shadow-[0_8px_20px_rgba(30,58,138,0.06)] transition hover:-translate-y-0.5 ${
                  isBlack
                    ? "bg-zinc-900/90 border border-zinc-800 hover:bg-zinc-800/90"
                    : "bg-white/75 border border-white/90 backdrop-blur-md hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  {/* المربع الأزرق للأيقونة */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-b from-[#6ea8ff] to-[#3b82f6] text-white shadow-[0_6px_14px_rgba(59,130,246,0.32)]">
                    {item.type === "play" ? (
                      <svg
                        className="h-5 w-5 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    ) : (
                      <svg
                        className="h-5 w-5 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 4a2 2 0 012-2h10a2 2 0 012 2v18l-7-3.5L5 22V4z" />
                      </svg>
                    )}
                  </div>

                  {/* العنوان والتفاصيل */}
                  <div className="text-right">
                    <p className="text-[15px] font-extrabold leading-snug">
                      {item.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-semibold ${
                        isBlack ? "text-zinc-400" : "text-slate-500"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* سهم الدخول */}
                <svg
                  className={`h-5 w-5 transition-transform group-hover:-translate-x-1 ${
                    isBlack ? "text-zinc-400" : "text-slate-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </section>

        {/* شريط التنقل السفلي (Bottom Navigation Bar) */}
        <nav
          aria-label="التنقل السفلي"
          className={`mt-7 grid grid-cols-3 items-center rounded-[28px] p-1.5 shadow-[0_10px_25px_rgba(30,58,138,0.08)] ${
            isBlack
              ? "bg-zinc-900/95 border border-zinc-800"
              : "bg-white/80 border border-white backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            className={`flex flex-col items-center justify-center rounded-[22px] py-2 text-xs font-bold transition ${
              isBlack
                ? "text-zinc-400 hover:text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <svg
              className="mb-1 h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            <span>الرئيسية</span>
          </Link>

          <Link
            href="/explore"
            className={`flex flex-col items-center justify-center rounded-[22px] py-2 text-xs font-bold transition ${
              isBlack
                ? "text-zinc-400 hover:text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <svg
              className="mb-1 h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span>استكشف</span>
          </Link>

          {/* التبويب النشط: Profile */}
          <div
            className={`flex flex-col items-center justify-center rounded-[22px] py-2 text-xs font-extrabold ${
              isBlack
                ? "bg-blue-500/20 text-blue-400"
                : "bg-[#dce8ff] text-[#2563eb]"
            }`}
          >
            <svg className="mb-1 h-5 w-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <span>حسابي</span>
          </div>
        </nav>
      </div>
    </main>
  );
}