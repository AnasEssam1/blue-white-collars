"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { JOBS } from "@/lib/jobs";
import { useTheme } from "../../../context/ThemeContext";

type Stage =
  | "voice_profile"
  | "selfie"
  | "id_front"
  | "id_back"
  | "criminal_record"
  | "job"
  | "done";

type CapturedPhotos = {
  selfie?: string;
  idFront?: string;
  idBack?: string;
  criminalRecord?: string;
};

const ACCOUNT_KEY = "bwcr_worker_account";

function formatTimer(totalSeconds: number): string {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function RegisterPage() {
  const router = useRouter();

  const {isBlack, toggleTheme} = useTheme();
  const [stage, setStage] = useState<Stage>("voice_profile");
  const [aiPrompt, setAiPrompt] = useState("جاري التحضير...");
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [busy, setBusy] = useState(false);
  const [typed, setTyped] = useState("");

  const [agentProfile, setAgentProfile] = useState<Record<string, string>>({});
  const agentRef = useRef<{ step: number; profile: Record<string, string> }>({
    step: 0,
    profile: {},
  });
  const startedRef = useRef(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<CapturedPhotos>({});

  const [selectedJob, setSelectedJob] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");

  // مؤقت التسجيل
  useEffect(() => {
    if (!isRecording) return;
    const id = window.setInterval(() => setSeconds((p) => p + 1), 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  const speakAi = (text: string) => {
    setAiPrompt(text);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ar-EG";
      window.speechSynthesis.speak(utterance);
    }
  };

  // يكلم الـ agent ويحدّث الحالة من الرد
  const askAgent = async (message: string) => {
    const r = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        profile: agentRef.current.profile,
        step: agentRef.current.step,
      }),
    });
    const data = await r.json();
    if (!r.ok || data.error) throw new Error(data.error ?? "خطأ في الـ agent");

    agentRef.current = { step: data.step, profile: data.profile };
    setAgentProfile(data.profile);
    speakAi(data.question);
    return data as { done: boolean };
  };

  // الإجابة (صوت أو كتابة) بتتعامل بنفس الطريقة
  const handleAnswer = async (text: string) => {
    if (!text) {
      speakAi("ما سمعتكش كويس، ممكن تعيد؟");
      return;
    }
    setBusy(true);
    try {
      const out = await askAgent(text);
      if (out.done) {
        setStage("selfie");
        speakAi("تمام، بياناتك اتسجلت. الخطوة الجاية: صور نفسك سيلفي.");
      }
    } catch (e) {
      console.error(e);
      speakAi("حصلت مشكلة، جرّب تاني.");
    } finally {
      setBusy(false);
    }
  };

  const transcribeBlob = async (blob: Blob): Promise<string> => {
    const fd = new FormData();
    fd.append("file", blob, "audio.webm");
    const r = await fetch("/api/transcribe", { method: "POST", body: fd });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error ?? "فشل التحويل");
    return String(data.text ?? "").trim();
  };

  const handleVoiceAnswer = async (blob: Blob) => {
    setBusy(true);
    let text = "";
    try {
      text = await transcribeBlob(blob);
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(false);
    }
    await handleAnswer(text);
  };

  // أول سؤال من الـ agent
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    void askAgent("__start__");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        void handleVoiceAnswer(blob);
      };

      recorder.start();
      setSeconds(0);
      setIsRecording(true);
    } catch {
      speakAi("اسمح للمايك من المتصفح عشان أسمعك.");
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    const recorder = audioRecorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
  };

  const handleMicToggle = async () => {
    if (isRecording) stopRecording();
    else await startRecording();
  };

  // الكاميرا للمراحل الصور
  const isCameraStage =
    stage === "selfie" ||
    stage === "id_front" ||
    stage === "id_back" ||
    stage === "criminal_record";

  useEffect(() => {
    if (!isCameraStage) {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
      return;
    }

    let cancelled = false;
    setCameraError(null);

    const openCamera = async () => {
      try {
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        }
        const facingMode = stage === "selfie" ? "user" : "environment";
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch {
        if (!cancelled) {
          setCameraError(
            "تعذر الوصول للكاميرا تلقائياً. تأكد من السماح بصلاحية الكاميرا على الموبايل."
          );
        }
      }
    };

    void openCamera();

    return () => {
      cancelled = true;
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
    };
  }, [stage, isCameraStage]);

  const capturePhotoAndAdvance = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    let dataUrl = "";

    if (video && canvas && video.videoWidth > 0 && video.videoHeight > 0) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      }
    }

    if (stage === "selfie") {
      setPhotos((prev) => ({ ...prev, selfie: dataUrl || "captured" }));
      setStage("id_front");
      speakAi("حلو جداً! دلوقتي صوّر وش البطاقة الشخصية بالموبايل.");
    } else if (stage === "id_front") {
      setPhotos((prev) => ({ ...prev, idFront: dataUrl || "captured" }));
      setStage("id_back");
      speakAi("تمام، دلوقتي صوّر ضهر البطاقة الشخصية.");
    } else if (stage === "id_back") {
      setPhotos((prev) => ({ ...prev, idBack: dataUrl || "captured" }));
      setStage("criminal_record");
      speakAi("آخر صورة: صوّر الفيش الجنائي بوضوح عشان نراجعه.");
    } else if (stage === "criminal_record") {
      setPhotos((prev) => ({ ...prev, criminalRecord: dataUrl || "captured" }));
      setStage("job");
      speakAi("آخر خطوة: اختار الوظيفة اللي عايز تشتغلها من القايمة.");
    }
  };

  // حفظ الحساب (ديمو على الجهاز) والانتقال لتسجيل الدخول
  const finishRegistration = () => {
    const account = {
      phone: agentProfile.phone ?? "",
      profile: agentProfile,
      job: JOBS.find((j) => j.id === selectedJob)?.name ?? "",
      specialty: selectedSpecialty,
      photos: Object.keys(photos),
      status: "pending_review",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    router.push("/WorkerPage/LoginPage");
  };

  const inputClass = `w-full rounded-xl border px-3 py-2 text-sm ${
    isBlack ? "border-zinc-700 bg-zinc-900 text-white" : "border-slate-300 bg-white text-slate-900"
  }`;

  return (
    <main
      className={`relative min-h-screen w-full overflow-hidden px-5 py-6 flex flex-col justify-between transition-colors duration-200 ${
        isBlack
          ? "bg-black text-white"
          : "bg-gradient-to-b from-[#e8efff] via-[#f3f5ff] to-[#e5ecff] text-[#0b0f19]"
      }`}
    >
      {/* الدوائر الخلفية الثابتة للهوية */}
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

      {/* الشريط العلوي */}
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

      {/* المحتوى الرئيسي */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-md flex-1 flex-col items-center justify-center py-6 text-center">
        {/* رسالة الـ AI */}
        <div
          className={`mb-6 w-full rounded-2xl border p-5 text-lg font-bold leading-relaxed shadow-sm ${
            isBlack
              ? "border-zinc-800 bg-zinc-900/90 text-zinc-100"
              : "border-white/90 bg-white/85 text-slate-800"
          }`}
        >
          <span className="mb-2 block text-sm font-extrabold text-blue-500">
            مساعد BWCR الصوتي (AI)
          </span>
          <p>{aiPrompt}</p>
        </div>

        {/* مرحلة الأسئلة الصوتية: المايك في النص ومدخل نص تحته */}
        {stage === "voice_profile" && (
          <div
            className={`w-full rounded-3xl border p-6 shadow-lg ${
              isBlack
                ? "border-zinc-800 bg-[#1d2026] text-[#e8eaed]"
                : "border-white/80 bg-white/90 text-slate-900"
            }`}
          >
            <p className="mb-5 text-sm font-semibold leading-relaxed opacity-80">
              اتكلم بصوتك أو اكتب: اسمك بالكامل، رقم موبايلك، تاريخ ميلادك، محافظتك
              وعنوانك، وخبرتك وشغلك السابق.
            </p>

            <p className="mb-1 text-lg font-bold" aria-live="polite">
              {busy ? "جاري المعالجة…" : isRecording ? "جاري التسجيل…" : "اضغط للتسجيل"}
            </p>
            <p dir="ltr" className="mb-6 font-mono text-3xl font-bold tabular-nums opacity-70">
              {formatTimer(seconds)}
            </p>

            <button
              type="button"
              onClick={handleMicToggle}
              disabled={busy}
              aria-label={isRecording ? "إيقاف التسجيل" : "تسجيل"}
              className={`bwcr-mic-btn relative inline-grid h-36 w-36 place-items-center rounded-full text-white transition-transform duration-150 hover:scale-105 active:scale-95 disabled:opacity-60 ${
                isRecording ? "recording bg-[#e5484d]" : "bg-[#3a7bd5]"
              }`}
            >
              <svg className="h-16 w-16 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
              </svg>
            </button>

            <p className="mt-6 text-xs font-medium opacity-75">
              {isRecording ? "اضغط مرة أخرى للإيقاف" : "سجّل الآن"}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const t = typed.trim();
                if (!t || busy) return;
                setTyped("");
                void handleAnswer(t);
              }}
              className="mt-6 flex gap-2"
            >
              <input
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="أو اكتب إجابتك هنا"
                className={inputClass}
              />
              <button
                type="submit"
                disabled={busy || !typed.trim()}
                className="shrink-0 rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
              >
                ابعت
              </button>
            </form>
          </div>
        )}

        {/* مرحلة الكاميرا */}
        {isCameraStage && (
          <div
            className={`w-full rounded-3xl border p-5 shadow-lg ${
              isBlack
                ? "border-zinc-800 bg-zinc-900 text-white"
                : "border-white/80 bg-white/90 text-slate-900"
            }`}
          >
            <h1 className="mb-2 text-xl font-extrabold">
              {stage === "selfie" && "صور نفسك صورة سيلفي"}
              {stage === "id_front" && "صور وش البطاقة الشخصية"}
              {stage === "id_back" && "صور ضهر البطاقة الشخصية"}
              {stage === "criminal_record" && "صور الفيش الجنائي"}
            </h1>
            <p className="mb-4 text-xs opacity-75">
              تصوير مباشر من كاميرا الموبايل بدون رفع ملفات من الجهاز.
            </p>

            {cameraError ? (
              <p className="mb-4 rounded-xl bg-rose-500/15 p-3 text-xs font-bold text-rose-500">
                {cameraError}
              </p>
            ) : (
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black">
                <video ref={videoRef} playsInline muted className="h-full w-full object-cover" />
              </div>
            )}

            <canvas ref={canvasRef} className="hidden" />

            <button
              type="button"
              onClick={capturePhotoAndAdvance}
              className="bwcr-pill-btn flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold text-white"
            >
              التقاط الصورة والمتابعة
            </button>
          </div>
        )}

        {/* مرحلة اختيار الوظيفة */}
        {stage === "job" && (
          <div
            className={`w-full rounded-3xl border p-6 shadow-lg ${
              isBlack
                ? "border-zinc-800 bg-zinc-900 text-white"
                : "border-white/80 bg-white/90 text-slate-900"
            }`}
          >
            <h1 className="mb-4 text-xl font-extrabold">اختار شغلك</h1>

            <select
              value={selectedJob}
              onChange={(e) => {
                setSelectedJob(e.target.value);
                setSelectedSpecialty("");
              }}
              className="mb-3 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="">— اختار الوظيفة —</option>
              {JOBS.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.name}
                </option>
              ))}
            </select>

            {selectedJob && (
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="mb-5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="">— التخصص —</option>
                {JOBS.find((j) => j.id === selectedJob)?.specialties.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              disabled={!selectedJob || !selectedSpecialty}
              onClick={() => {
                setStage("done");
                speakAi("تم تجهيز بياناتك وصورك، وهتتراجع من الإدارة قبل ما يظهر لأي شركة.");
              }}
              className="bwcr-pill-btn flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
            >
              تأكيد وإنهاء التسجيل
            </button>
          </div>
        )}

        {/* ملخص البيانات */}
        {stage === "done" && (
          <div
            className={`w-full rounded-3xl border p-6 text-right shadow-lg ${
              isBlack
                ? "border-zinc-800 bg-zinc-900 text-white"
                : "border-white/80 bg-white/90 text-slate-900"
            }`}
          >
            <h1 className="mb-3 text-center text-xl font-extrabold">
              تم تجهيز بياناتك المبدئية
            </h1>
            <ul className="space-y-2 text-sm">
              <li><b>الاسم:</b> {agentProfile.full_name || "—"}</li>
              <li><b>الرقم:</b> {agentProfile.phone || "—"}</li>
              <li><b>تاريخ الميلاد:</b> {agentProfile.birth_date || "—"}</li>
              <li><b>المحافظة:</b> {agentProfile.governorate || "—"}</li>
              <li><b>العنوان:</b> {agentProfile.address || "—"}</li>
              <li><b>الخبرة:</b> {agentProfile.years_experience || "—"}</li>
              <li>
                <b>الوظيفة:</b>{" "}
                {JOBS.find((j) => j.id === selectedJob)?.name || "—"}
                {selectedSpecialty ? ` / ${selectedSpecialty}` : ""}
              </li>
              <li>
                <b>الصور الملتقطة:</b>{" "}
                {[
                  photos.selfie && "سيلفي",
                  photos.idFront && "البطاقة (وش)",
                  photos.idBack && "البطاقة (ضهر)",
                  photos.criminalRecord && "الفيش الجنائي",
                ]
                  .filter(Boolean)
                  .join(" · ") || "مكتملة"}
              </li>
            </ul>

            <p className="mt-4 text-xs opacity-75">
              البيانات دي مش هتظهر لأي شركة غير لما الإدارة تراجعها وتوافق. ولو فيه غلط، تقدر تبلغ الدعم.
            </p>

            <button
              type="button"
              onClick={finishRegistration}
              className="bwcr-pill-btn mt-5 flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold text-white"
            >
              متابعة لتسجيل الدخول
            </button>
          </div>
        )}
      </section>

      <div className="h-2" />

      <style jsx>{`
        .bwcr-mic-btn.recording::before,
        .bwcr-mic-btn.recording::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 2px solid #e5484d;
          animation: bwcrPulse 1.6s ease-out infinite;
        }
        .bwcr-mic-btn.recording::after {
          animation-delay: 0.8s;
        }
        @keyframes bwcrPulse {
          from {
            transform: scale(1);
            opacity: 0.8;
          }
          to {
            transform: scale(1.7);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
}