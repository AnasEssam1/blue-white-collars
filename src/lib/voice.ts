const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";

export async function transcribe(file: Blob): Promise<string> {
  const bytes = Buffer.from(await file.arrayBuffer());
  // نشيل الـ codecs من النوع، مثلاً "audio/webm;codecs=opus" -> "audio/webm"
  const mimeType = (file.type || "audio/webm").split(";")[0];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY ?? "",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { inline_data: { mime_type: mimeType, data: bytes.toString("base64") } },
              {
                text: "فرّغ الكلام اللي في الصوت ده بالعربي بالظبط زي ما اتقال، وارجع النص بس من غير أي شرح أو علامات.",
              },
            ],
          },
        ],
      }),
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error("Gemini STT: " + JSON.stringify(data));

  return (data.candidates?.[0]?.content?.parts ?? [])
    .map((p: any) => p.text ?? "")
    .join("")
    .trim();
}