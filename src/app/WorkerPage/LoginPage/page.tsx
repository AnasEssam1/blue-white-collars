"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../../../context/ThemeContext";

const ACCOUNT_KEY = "bwcr_worker_account";
const DEMO_CODE = "1234";

type Account = {
  phone: string;
  profile: Record<string, string>;
  job: string;
  specialty: string;
  photos: string[];
  status: string;
  createdAt: string;
};

const STATUS_LABEL: Record<string, string> = {
  pending_review: "قيد مراجعة الإدارة",
  approved: "حسابك موثق ومتاح للشركات",
  rejected: "محتاج تعديل، راجع الدعم",
};

export default function LoginPage() {
  const router = useRouter();
  const { isBlack, toggleTheme } = useTheme();
  const [account, setAccount] = useState<Account | null>(null);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    if (raw) {
      try {
        setAccount(JSON.parse(raw));
      } catch {
        setAccount(null);
      }
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!account) {
      setError("مفيش حساب مسجل على الجهاز ده. سجّل الأول.");
      return;
    }
    if (phone.replace(/\D/g, "") !== account.phone) {
      setError("الرقم مش مطابق للرقم اللي سجلته.");
      return;
    }
    if (code.trim() !== DEMO_CODE) {
      setError("كود التأكيد غلط.");
      return;
    }
    setError("");
    setLoggedIn(true);
  };

  const pillClass =
    "bwcr-pill-btn flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold text-white";

  const cardClass = isBlack
    ? "w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 text-white shadow-lg transition-colors duration-200"
    : "w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 text-[#0b0f19] shadow-lg transition-colors duration-200";

  const inputClass = isBlack
    ? "w-full rounded-xl border border-zinc-700 bg-zinc-950/90 px-3 py-2 text-center text-sm text-white placeholder:text-zinc-500 outline-none focus:border-blue-500"
    : "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-center text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500";

  return (
    <main
      className={`relative flex min-h-screen w-full flex-col items-center justify-center gap-6 overflow-hidden px-5 py-6 transition-colors duration-200 ${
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
      <div className="relative z-10 flex w-full max-w-md items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700 active:scale-95"
        >
          <span aria-hidden="true">&rarr;</span>
          <span>رجوع</span>
        </button>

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

      {!account && (
        <div className={`${cardClass} relative z-10 text-center`}>
          <h1 className="mb-3 text-xl font-extrabold">مفيش حساب على الجهاز ده</h1>
          <p className="mb-5 text-sm opacity-75">سجّل بياناتك الأول وبعدين ارجع تدخل.</p>
          <Link href="/WorkerPage/RegisterPage" className={pillClass}>
            سجّل بياناتك
          </Link>
        </div>
      )}

      {account && !loggedIn && (
        <form onSubmit={submit} className={`${cardClass} relative z-10 text-center`}>
          <h1 className="mb-5 text-xl font-extrabold">تسجيل الدخول</h1>

          <input
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="رقم الموبايل"
            className={`${inputClass} mb-3`}
          />
          <input
            type="text"
            dir="ltr"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="كود التأكيد"
            className={`${inputClass} mb-4`}
          />

          {error && <p className="mb-3 text-xs font-bold text-rose-500">{error}</p>}

          <button type="submit" className={pillClass}>
            تأكيد ودخول
          </button>
          <p className="mt-3 text-xs opacity-60">كود التجربة: {DEMO_CODE}</p>
        </form>
      )}

      {account && loggedIn && (
        <div className={`${cardClass} relative z-10 text-right`}>
          <h1 className="mb-1 text-center text-xl font-extrabold">
            أهلاً {account.profile.full_name || ""}
          </h1>
          <p
            className={`mb-4 text-center text-sm font-bold ${
              isBlack ? "text-blue-400" : "text-blue-600"
            }`}
          >
            {STATUS_LABEL[account.status] ?? account.status}
          </p>

          <ul className="space-y-2 text-sm">
            <li><b>الرقم:</b> {account.phone}</li>
            <li><b>الوظيفة:</b> {account.job}{account.specialty ? ` / ${account.specialty}` : ""}</li>
            <li><b>المحافظة:</b> {account.profile.governorate || "—"}</li>
            <li><b>الخبرة:</b> {account.profile.years_experience || "—"}</li>
            <li><b>الـ CV:</b> بيتبني من بياناتك، وظاهر لك بس. مش هيتعدل من حسابك.</li>
          </ul>

          <p className="mt-4 text-xs opacity-75">
            لو محتاج تعديل على أي بيان، اكتب للمساعد الصوتي أو ابعت طلب للدعم.
          </p>

          <button
            type="button"
            onClick={() => setLoggedIn(false)}
            className={`${pillClass} mt-5`}
          >
            تسجيل الخروج
          </button>
        </div>
      )}
    </main>
  );
}