import { NextRequest, NextResponse } from "next/server";
import { runAgent } from "@/lib/agent/run";

export async function POST(req: NextRequest) {
  try {
    const { message, profile, step } = await req.json();
    const out = await runAgent(String(message ?? ""), profile ?? {}, Number(step ?? 0));
    return NextResponse.json(out);
  } catch (e: any) {
    console.error("AGENT ERROR:", e);
    return NextResponse.json({ error: String(e?.message ?? e) }, { status: 500 });
  }
}