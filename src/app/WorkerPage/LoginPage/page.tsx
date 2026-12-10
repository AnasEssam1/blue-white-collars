"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#e8efff] via-[#f3f5ff] to-[#e5ecff] px-5 py-6 text-[#0b0f19]">
      <div className="flex w-full max-w-md items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700 active:scale-95"
        >
          <span aria-hidden="true">&rarr;</span>
          <span>رجوع</span>
        </button>
      </div>

      {!account && (
        <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 text-center shadow-lg">
          <h1 className="mb-3 text-xl font-extrabold">مفيش حساب على الجهاز ده</h1>
          <p className="mb-5 text-sm opacity-75">سجّل بياناتك الأول وبعدين ارجع تدخل.</p>
          <Link href="/WorkerPage/RegisterPage" className={pillClass}>
            سجّل بياناتك
          </Link>
        </div>
      )}

      {account && !loggedIn && (
        <form
          onSubmit={submit}
          className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 text-center shadow-lg"
        >
          <h1 className="mb-5 text-xl font-extrabold">تسجيل الدخول</h1>

          <input
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="رقم الموبايل"
            className="mb-3 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-center text-sm text-slate-900"
          />
          <input
            type="text"
            dir="ltr"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="كود التأكيد"
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-center text-sm text-slate-900"
          />

          {error && <p className="mb-3 text-xs font-bold text-rose-500">{error}</p>}

          <button type="submit" className={pillClass}>
            تأكيد ودخول
          </button>
          <p className="mt-3 text-xs opacity-60">كود التجربة: {DEMO_CODE}</p>
        </form>
      )}

      {account && loggedIn && (
        <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 text-right shadow-lg">
          <h1 className="mb-1 text-center text-xl font-extrabold">
            أهلاً {account.profile.full_name || ""}
          </h1>
          <p className="mb-4 text-center text-sm font-bold text-blue-600">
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