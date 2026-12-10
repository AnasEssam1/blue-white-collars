type Field = { key: string; label: string; q: string };

export const FIELDS: Field[] = [
  { key: "full_name", label: "الاسم بالكامل كما في البطاقة", q: "أهلاً بيك! الأول، قولي اسمك بالكامل زي ما هو مكتوب في البطاقة؟" },
  { key: "phone", label: "رقم الموبايل (11 رقم يبدأ بـ 01)", q: "تمام. رقم موبايلك إيه؟" },
  { key: "birth_date", label: "تاريخ الميلاد", q: "تاريخ ميلادك إيه؟ (يوم / شهر / سنة)" },
  { key: "governorate", label: "المحافظة اللي ساكن فيها", q: "ساكن في أنهي محافظة؟" },
  { key: "address", label: "العنوان بالتفصيل", q: "العنوان بالتفصيل إيه؟ (الشارع والمنطقة)" },
  { key: "years_experience", label: "عدد سنين الخبرة", q: "عندك كام سنة خبرة؟ (لو مفيش قول 0)" },
  { key: "past_employers", label: "الشركات أو المصانع اللي اشتغل فيها قبل كده", q: "اشتغلت قبل كده في شركات أو مصانع إيه؟ (لو لأ قول لأ)" },
  { key: "machines", label: "الماكينات أو الأدوات اللي بيشتغل عليها", q: "بتعرف تشتغل على ماكينات أو أدوات معينة؟ (لو لأ قول لأ)" },
  { key: "shift_pref", label: "نظام الشغل المفضل (صباحي / مسائي / ورديات)", q: "بتفضل شغل صباحي ولا مسائي ولا ورديات؟" },
  { key: "can_travel", label: "السفر أو المبيت في سكن الشركة", q: "تقدر تسافر أو تبات في سكن الشركة؟" },
  { key: "expected_pay", label: "الراتب المتوقع ونظام الحساب (يومي / أسبوعي / شهري)", q: "الراتب اللي بتتوقعه كام، والحساب يومي ولا أسبوعي ولا شهري؟" },
];

const BASE = "https://generativelanguage.googleapis.com/v1beta/openai";
const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";

function toEnDigits(s: string) {
  return s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

// التحقق بالكود مش بالموديل
function validate(key: string, value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  if (key === "phone") {
    const d = toEnDigits(v).replace(/\D/g, "");
    return /^01[0125]\d{8}$/.test(d) ? d : null;
  }
  return v;
}

function extractPrompt(field: Field) {
  return `انت بتستخرج معلومة واحدة من كلام عامل مصري.
المعلومة المطلوبة: ${field.label}

قواعد صارمة:
- استخرج القيمة من كلام العامل بس. ممنوع تخمّن أو تكمّل معلومة مش مقولة.
- لو قال لأ أو مفيش أو مالوش، value = "لا يوجد".
- لو كلامه مش فيه إجابة للمعلومة دي، value = null.
- رد JSON بس بالشكل ده: {"value": "القيمة" أو null, "reply": "جملة قصيرة بالعامية المصرية"}
- لو value موجودة: reply = "تمام".
- لو value = null: reply = جملة لطيفة تطلب منه يعيد الإجابة.`;
}

function parseJson(s: string): { value?: string | null; reply?: string } {
  const m = s.match(/\{[\s\S]*\}/);
  if (!m) return {};
  try {
    return JSON.parse(m[0]);
  } catch {
    return {};
  }
}

async function askGemini(field: Field, userText: string) {
  const res = await fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: extractPrompt(field) },
        { role: "user", content: userText },
      ],
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.choices) throw new Error("Gemini: " + JSON.stringify(data));
  return parseJson(data.choices[0].message.content ?? "");
}

export async function runAgent(message: string, profile: Record<string, string>, step: number) {
  if (message === "__start__") {
    return { step: 0, done: false, question: FIELDS[0].q, profile };
  }

  if (step >= FIELDS.length) {
    return { step, done: true, question: "تمام، البروفايل اتسجل.", profile };
  }

  const field = FIELDS[step];
  const out = await askGemini(field, message);
  const value = out.value ? validate(field.key, String(out.value)) : null;

  if (!value) {
    const hint = out.value ? "الإجابة مش واضحة، ممكن تعيدها؟" : out.reply || "ممكن تعيد الإجابة؟";
    return { step, done: false, question: `${hint} ${field.q}`, profile };
  }

  const nextProfile = { ...profile, [field.key]: value };
  const next = step + 1;
  const done = next >= FIELDS.length;
  const question = done ? "تمام، خلصنا! البيانات اتسجلت." : `${out.reply || "تمام"} ${FIELDS[next].q}`;

  return { step: next, done, question, profile: nextProfile };
}