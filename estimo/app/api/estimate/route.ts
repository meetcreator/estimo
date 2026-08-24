import { NextResponse } from "next/server";
import { estimateRequestSchema } from "@/lib/schema";
import { computeEstimate } from "@/lib/pricing";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const parsed = estimateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const result = computeEstimate(parsed.data);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("Estimate computation failed:", err);
    return NextResponse.json(
      { error: "Could not compute an estimate. Please try again." },
      { status: 500 }
    );
  }
}
