"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant" | "system"; content: string };

export default function Interview() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [profile, setProfile] = useState<Record<string, string>>({});
  const [question, setQuestion] = useState("جاري التحضير...");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState("");
  const [text, setText] = useState("");

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const started = useRef(false);

  // الكلام بيتعمل في المتصفح، من غير مفتاح
  function speak(t: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "ar-EG";
    window.speechSynthesis.speak(u);
  }

  // ابعت رسالة المستخدم للـ API واعرض الرد
  async function send(userText: string) {
    setBusy(true);
    setError("");
    const next: Msg[] = [...messages, { role: "user", content: userText }];

    try {
      const r = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, profile, workerId: "demo-worker-1" }),
      });
      const data = await r.json().catch(() => ({ error: "الرد مش JSON" }));
      if (!r.ok || data.error) throw new Error(data.error ?? "خطأ غير معروف");

      setMessages(data.messages);
      setProfile(data.profile);
      setQuestion(data.question);
      setDone(data.done);
      speak(data.question);
    } catch (e: any) {
      setError(String(e?.message ?? e));
    } finally {
      setBusy(false);
    }
  }

  // أول رسالة تلقائياً عشان الـ AI يبدأ يسأل
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    send("ابدأ");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // تحويل الصوت لنص وإرساله
  async function transcribeAndSend(blob: Blob, type: string) {
    setBusy(true);
    const ext = type.includes("mp4") ? "mp4" : type.includes("ogg") ? "ogg" : "webm";
    const fd = new FormData();
    fd.append("file", blob, `audio.${ext}`);

    try {
      const r = await fetch("/api/transcribe", { method: "POST", body: fd });
      const data = await r.json();
      if (!r.ok || !data.text?.trim()) {
        throw new Error("التحويل لنص فشل: " + (data.error ?? "الصوت فاضي أو مش واضح"));
      }
      setBusy(false);
      await send(data.text.trim());
    } catch (e: any) {
      setBusy(false);
      setError(String(e?.message ?? e));
    }
  }

  async function startRec() {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];

      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const type = rec.mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type });
        void transcribeAndSend(blob, type);
      };

      rec.start();
      recorderRef.current = rec;
      setRecording(true);
    } catch {
      setError("ما قدرتش أفتح المايك. اسمح بالصلاحية من المتصفح.");
    }
  }

  function stopRec() {
    setRecording(false);
    recorderRef.current?.stop();
  }

  return (
    <main dir="rtl" style={{ padding: 24, fontFamily: "sans-serif", maxWidth: 480, margin: "0 auto" }}>
      <h1>BWCR - مقابلة صوتية</h1>

      <p style={{ fontSize: 20 }}>{question}</p>

      {busy && <p>جاري التفكير...</p>}
      {error && <p style={{ color: "red" }}>خطأ: {error}</p>}

      {!done && (
        <>
          <button
            onClick={recording ? stopRec : startRec}
            disabled={busy}
            style={{ padding: 12, fontSize: 18, marginBottom: 12 }}
          >
            {recording ? "وقف التسجيل" : "🎤 اتكلم"}
          </button>

          {/* fallback لو المايك وقع في الديمو */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!text.trim() || busy) return;
              void send(text.trim());
              setText("");
            }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{ padding: 8, width: 240 }}
              placeholder="أو اكتب"
            />
            <button type="submit" disabled={busy} style={{ padding: 8, marginInlineStart: 8 }}>
              ابعت
            </button>
          </form>
        </>
      )}

      {done && <p>تمام، البروفايل جاهز ✅</p>}

      <pre style={{ marginTop: 24 }}>{JSON.stringify(profile, null, 2)}</pre>
    </main>
  );
}