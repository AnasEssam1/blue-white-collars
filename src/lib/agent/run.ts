export const FIELDS = ["full_name", "age", "city", "trade", "years_experience", "expected_salary"];

const BASE = "https://generativelanguage.googleapis.com/v1beta/openai";
// الموديل في env عشان تغيّره من غير ما تعدل الكود
const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

const SYSTEM = `انت مسؤول توظيف مصري بتقابل عاملين. اتكلم عامية مصرية بسيطة.

قواعد صارمة:
- كل رد لازم يكون JSON صحيح بس، ممنوع أي حرف قبله أو بعده.
- كل رد فيه سؤال واحد عن حقل واحد فقط. ممنوع تسأل عن أكتر من حقل.
- متسألش عن حقل متسجل خلاص.

الشكل:
{"say":"السؤال","save":{"field":"city","value":"الإسماعيلية"},"done":false}

لو مفيش حقل جديد، save خليها null. لما تخلص، done true.`;

function parseJson(s: string): any {
  const m = s.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try {
    return JSON.parse(m[0]);
  } catch {
    return null;
  }
}

export async function runAgent(messages: any[], profile: Record<string, string>) {
  const res = await fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            SYSTEM +
            `\n\nالحقول المطلوبة: ${FIELDS.join(", ")}\nالمحفوظ لحد دلوقتي: ${JSON.stringify(profile)}`,
        },
        ...messages,
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.choices) {
    throw new Error("Gemini: " + JSON.stringify(data));
  }

  const raw: string = data.choices[0].message.content ?? "";
  console.log("RAW:", raw);

  const obj = parseJson(raw);
  const nextProfile = { ...profile };

  if (obj?.save?.field && FIELDS.includes(obj.save.field) && obj.save.value != null) {
    nextProfile[obj.save.field] = String(obj.save.value);
  }

  return {
    done: !!obj?.done,
    question: obj?.say || "ممكن تعيد كلامك؟",
    profile: nextProfile,
    messages: [...messages, { role: "assistant", content: raw }],
  };
}