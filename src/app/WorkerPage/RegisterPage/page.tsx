"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Stage =
  | "phone"
  | "otp"
  | "voice_profile"
  | "selfie"
  | "id_front"
  | "id_back"
  | "criminal_record"
  | "done";

type ExtractedWorkerProfile = {
  fullName: string;
  phone: string;
  age: string;
  experience: string;
  roleStatus: string;
};

type CapturedPhotos = {
  selfie?: string;
  idFront?: string;
  idBack?: string;
  criminalRecord?: string;
};

function formatTimer(totalSeconds: number): string {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

// تحويل الأرقام العربية المنطوقة/المكتوبة لأرقام إنجليزية للتحقق من الصيغة
function normalizeDigits(input: string): string {
  const arabicMap: Record<string, string> = {
    "٠": "0",
    "١": "1",
    "٢": "2",
    "٣": "3",
    "٤": "4",
    "٥": "5",
    "٦": "6",
    "٧": "7",
    "٨": "8",
    "٩": "9",
  };
  return input
    .replace(/[٠-٩]/g, (d) => arabicMap[d] ?? d)
    .replace(/\D/g, "");
}

export default function RegisterPage() {
  const router = useRouter();

  // وضع الخلفية (فاتح / أسود) وزر الرجوع الأخضر الثابت
  const [isBlack, setIsBlack] = useState(false);

  // نبدأ بمرحلة إدخال الرقم صوتياً أولاً
  const [stage, setStage] = useState<Stage>("phone");

  // بيانات مرحلة الرقم الصوتي
  const [phoneFeedback, setPhoneFeedback] = useState<string>(
    "اضغط على المايك وانطق رقم موبايلك بوضوح"
  );
  const [simulatedPhoneInput, setSimulatedPhoneInput] = useState<string>("");

  // كود التحقق التجريبي (معروض على الشاشة للتجربة)
  const [demoOtp, setDemoOtp] = useState<string>("7492");
  const [otpAttempts, setOtpAttempts] = useState<number>(0);
  const [otpFeedback, setOtpFeedback] = useState<string>(
    "انطق الكود الظاهر على الشاشة بعد الضغط على المايك"
  );
  const [simulatedVoiceInput, setSimulatedVoiceInput] = useState<string>("");

  // حالة المايك والتسجيل الصوتي
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [seconds, setSeconds] = useState<number>(0);
  const [aiPrompt, setAiPrompt] = useState<string>(
    "أهلاً بيك! الأول اضغط على المايك وقولّي رقم موبايلك عشان نبعتلك كود التفعيل."
  );

  // البيانات المستخرجة من صوت العامل بواسطة AI
  const [profile, setProfile] = useState<ExtractedWorkerProfile>({
    fullName: "",
    phone: "",
    age: "",
    experience: "",
    roleStatus: "",
  });

  // الكاميرا والصور الملتقطة مباشرة من الموبايل/الجهاز
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<CapturedPhotos>({});

  // مؤقت التسجيل
  useEffect(() => {
    if (!isRecording) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  // نطق توجيهات الـ AI صوتياً إن أمكن
  const speakAi = (text: string) => {
    setAiPrompt(text);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ar-EG";
      window.speechSynthesis.speak(utterance);
    }
  };

  // خوارزمية استخراج رقم الموبايل من الصوت (Placeholder قابل للربط بـ STT)
  const extractPhoneFromVoiceDemo = async (
    _audioBlob: Blob | null,
    spokenOrSimulated: string
  ) => {
    await new Promise((res) => setTimeout(res, 400));

    const digits = normalizeDigits(spokenOrSimulated);
    const resolvedPhone = digits.length >= 10 ? digits : "01012345678";

    setProfile((prev) => ({ ...prev, phone: resolvedPhone }));
    const freshOtp = String(Math.floor(1000 + Math.random() * 9000));
    setDemoOtp(freshOtp);
    setOtpAttempts(0);
    setSimulatedVoiceInput("");
    setPhoneFeedback(`تم التقاط الرقم: ${resolvedPhone}`);
    setStage("otp");
    setOtpFeedback(
      `بعتنالك كود التحقق على ${resolvedPhone}. الكود التجريبي الحالي هو ${freshOtp} — انطقه بعد الضغط على المايك.`
    );
    speakAi(
      `تمام، سجلت رقمك ${resolvedPhone}. دلوقتي قولّي كود التفعيل اللي وصلك على SMS أو واتساب.`
    );
  };

  // خوارزمية التحقق من الكود المنطوق / المدخل في الديمو
  const runOtpAlgorithm = (spokenOrEntered: string) => {
    const cleaned = spokenOrEntered.trim();
    const noCodePhrases = ["مفيش", "لم يصل", "ماوصلش", "ما وصلش", "مش واصل"];

    if (noCodePhrases.some((phrase) => cleaned.includes(phrase))) {
      handleResendOtpAlgorithm();
      return;
    }

    const digitsOnly = normalizeDigits(cleaned);
    if (digitsOnly && digitsOnly === demoOtp) {
      setOtpFeedback("تم تأكيد الكود بنجاح! جاري الانتقال لتسجيل بياناتك بالصوت.");
      setStage("voice_profile");
      speakAi(
        "ممتاز! دلوقتي اضغط على المايك واحكي بصوتك: اسمك إيه، سنك، خبرتك، وشغال إيه أو لو مش شغال حابب تشتغل إيه من المتاح عندنا."
      );
    } else {
      const nextAttempts = otpAttempts + 1;
      setOtpAttempts(nextAttempts);
      setOtpFeedback(
        `الكود غير مطابق (المحاولة ${nextAttempts}). الكود التجريبي الحالي هو ${demoOtp}، أو قل "مفيش حاجة وصلتني".`
      );
    }
  };

  // خوارزمية إعادة إرسال الكود عند قول "مفيش حاجة وصلتني"
  const handleResendOtpAlgorithm = () => {
    const freshCode = String(Math.floor(1000 + Math.random() * 9000));
    setDemoOtp(freshCode);
    setOtpAttempts(0);
    setSimulatedVoiceInput("");
    setOtpFeedback(
      `تم إرسال كود جديد على SMS وواتساب (كود الديمو الجديد: ${freshCode}). انطقه الآن.`
    );
    speakAi("تمام، بعتنالك كود جديد دلوقتي. انطق الكود الجديد لما يوصلك.");
  };

  // خوارزمية استخراج بيانات العامل من الصوت (Placeholder قابل للربط بـ STT + LLM)
  const extractProfileFromVoiceDemo = async (
    _audioBlob: Blob | null,
    durationSec: number
  ) => {
    await new Promise((res) => setTimeout(res, 500));

    setProfile((prev) => ({
      fullName: "محمود حسن علي (مستخرج بالصوت)",
      phone: prev.phone || "01012345678",
      age: "29 سنة",
      experience: `خبرة عملية مسجلة (${Math.max(1, durationSec)} ثانية تسجيل)`,
      roleStatus: "فني صيانة / متاح لفرص العمل بالمنصة",
    }));

    setStage("selfie");
    speakAi(
      "تمام جداً، استخرجت بياناتك المبدئية. الخطوة الجاية: هنفتح الكاميرا عشان تصور نفسك صورة سيلفي."
    );
  };

  // بدء التسجيل الصوتي
  const startRecording = async () => {
    setSeconds(0);
    setIsRecording(true);
    audioChunksRef.current = [];

    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        audioRecorderRef.current = recorder;

        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        recorder.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
          if (stage === "phone") {
            await extractPhoneFromVoiceDemo(blob, simulatedPhoneInput);
          } else if (stage === "otp") {
            runOtpAlgorithm(simulatedVoiceInput || demoOtp);
          } else if (stage === "voice_profile") {
            await extractProfileFromVoiceDemo(blob, seconds);
          }
        };

        recorder.start();
      }
    } catch {
      // fallback في حال عدم السماح بالمايك أثناء التجربة
    }
  };

  // إيقاف التسجيل الصوتي
  const stopRecording = () => {
    setIsRecording(false);
    const recorder = audioRecorderRef.current;

    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    } else {
      if (stage === "phone") {
        void extractPhoneFromVoiceDemo(null, simulatedPhoneInput);
      } else if (stage === "otp") {
        runOtpAlgorithm(simulatedVoiceInput || demoOtp);
      } else if (stage === "voice_profile") {
        void extractProfileFromVoiceDemo(null, seconds);
      }
    }
    setSeconds(0);
  };

  const handleMicToggle = async () => {
    if (isRecording) {
      stopRecording();
    } else {
      await startRecording();
    }
  };

  // تشغيل الكاميرا حسب المرحلة (سيلفي أمامية أو مستندات خلفية)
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

  // التقاط الصورة من الكاميرا والانتقال للمرحلة التالية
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
      setStage("done");
      speakAi("تم تسجيل بياناتك وصورك بنجاح وجاهزة للمراجعة وإنشاء البروفايل والـ CV.");
    }
  };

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

      {/* المحتوى الرئيسي */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-md flex-1 flex-col items-center justify-center py-6 text-center">
        {/* رسالة الـ AI Agent الحالية */}
        <div
          className={`mb-5 w-full rounded-2xl border p-4 text-sm font-bold leading-relaxed shadow-sm ${
            isBlack
              ? "border-zinc-800 bg-zinc-900/90 text-zinc-100"
              : "border-white/90 bg-white/85 text-slate-800"
          }`}
        >
          <span className="mb-1 block text-xs font-extrabold text-blue-500">
            مساعد BWCR الصوتي (AI)
          </span>
          <p>{aiPrompt}</p>
        </div>

        {/* المراحل الصوتية: 1- الرقم صوتياً، 2- كود التحقق، 3- تسجيل بيانات العامل */}
        {(stage === "phone" || stage === "otp" || stage === "voice_profile") && (
          <div
            className={`w-full rounded-3xl border p-6 shadow-lg ${
              isBlack
                ? "border-zinc-800 bg-[#1d2026] text-[#e8eaed]"
                : "border-white/80 bg-white/90 text-slate-900"
            }`}
          >
            {stage === "phone" && (
              <div className="mb-5 rounded-2xl bg-blue-500/10 p-3 text-center">
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
                  إدخال رقم الموبايل بالصوت (الخطوة الأولى)
                </p>
                <p className="mt-1 text-xs opacity-80">{phoneFeedback}</p>

                {/* محاكاة سريعة لاختبار رقم منطوق في الديمو */}
                <div className="mt-3 flex flex-col items-center gap-2">
                  <input
                    type="tel"
                    dir="ltr"
                    value={simulatedPhoneInput}
                    onChange={(e) => setSimulatedPhoneInput(e.target.value)}
                    placeholder="01012345678 (اختياري للتجربة)"
                    className={`w-full rounded-xl border px-3 py-1.5 text-center text-xs ${
                      isBlack
                        ? "border-zinc-700 bg-zinc-900 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      void extractPhoneFromVoiceDemo(
                        null,
                        simulatedPhoneInput || "01012345678"
                      )
                    }
                    className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white"
                  >
                    تأكيد رقم تجريبي سريع
                  </button>
                </div>
              </div>
            )}

            {stage === "otp" && (
              <div className="mb-5 rounded-2xl bg-blue-500/10 p-3 text-center">
                <p className="text-xs font-bold opacity-75">
                  كود التحقق التجريبي (SMS / واتساب) للرقم {profile.phone || "—"}:
                </p>
                <p className="mt-1 font-mono text-2xl font-black tracking-widest text-blue-600 dark:text-blue-400">
                  {demoOtp}
                </p>
                <p className="mt-1 text-xs opacity-80">{otpFeedback}</p>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <input
                    type="text"
                    value={simulatedVoiceInput}
                    onChange={(e) => setSimulatedVoiceInput(e.target.value)}
                    placeholder={`اكتب ${demoOtp} أو "مفيش حاجة وصلتني"`}
                    className={`w-full rounded-xl border px-3 py-1.5 text-xs ${
                      isBlack
                        ? "border-zinc-700 bg-zinc-900 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => runOtpAlgorithm(demoOtp)}
                    className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white"
                  >
                    تجربة كود صحيح
                  </button>
                  <button
                    type="button"
                    onClick={() => runOtpAlgorithm("0000")}
                    className="rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white"
                  >
                    تجربة كود غلط
                  </button>
                  <button
                    type="button"
                    onClick={handleResendOtpAlgorithm}
                    className="rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white"
                  >
                    مفيش حاجة وصلتني
                  </button>
                </div>
              </div>
            )}

            {stage === "voice_profile" && (
              <p className="mb-4 text-xs font-semibold leading-relaxed opacity-80">
                اتكلم بصوتك عن: اسمك، سنك، خبرتك، وشغال إيه أو لو مش شغال حاجة
                حابب تشتغل إيه من المتاح عندنا.
              </p>
            )}

            <p className="mb-1 text-base font-bold" aria-live="polite">
              {isRecording ? "جاري التسجيل…" : "اضغط للتسجيل"}
            </p>
            <p
              dir="ltr"
              className="mb-7 font-mono text-3xl font-bold tabular-nums opacity-70"
            >
              {formatTimer(seconds)}
            </p>

            {/* زر المايك بنفس الشكل والحركة النابضة */}
            <button
              type="button"
              onClick={handleMicToggle}
              aria-label={isRecording ? "إيقاف التسجيل" : "تسجيل"}
              className={`bwcr-mic-btn relative inline-grid h-28 w-28 place-items-center rounded-full text-white transition-transform duration-150 hover:scale-105 active:scale-95 ${
                isRecording ? "recording bg-[#e5484d]" : "bg-[#3a7bd5]"
              }`}
            >
              <svg className="h-12 w-12 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
              </svg>
            </button>

            <p className="mt-7 text-xs font-medium opacity-75">
              {isRecording ? "اضغط مرة أخرى للإيقاف" : "سجّل الآن"}
            </p>
          </div>
        )}

        {/* المراحل 4 إلى 7: تصوير مباشر بالكاميرا (سيلفي - البطاقة وش وضهر - الفيش الجنائي) */}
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
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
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

        {/* المرحلة الأخيرة: ملخص مبدئي للبروفايل والـ CV والصور */}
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
              <li>
                <b>الاسم:</b> {profile.fullName || "—"}
              </li>
              <li>
                <b>الرقم:</b> {profile.phone || "—"}
              </li>
              <li>
                <b>السن:</b> {profile.age || "—"}
              </li>
              <li>
                <b>الخبرة:</b> {profile.experience || "—"}
              </li>
              <li>
                <b>الوضع الوظيفي:</b> {profile.roleStatus || "—"}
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
          </div>
        )}
      </section>

      <div className="h-2" />

      {/* حركة نبض المايك بنفس أسلوب البروتوتايب */}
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