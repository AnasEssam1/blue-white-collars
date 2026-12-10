import { NextRequest, NextResponse } from "next/server";
import { transcribe } from "@/lib/voice";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof Blob)) {
      return NextResponse.json({ error: "مفيش ملف صوت" }, { status: 400 });
    }
    const text = await transcribe(file);
    return NextResponse.json({ text });
  } catch (e: any) {
    console.error("TRANSCRIBE ERROR:", e);
    return NextResponse.json({ error: String(e?.message ?? e) }, { status: 500 });
  }
}