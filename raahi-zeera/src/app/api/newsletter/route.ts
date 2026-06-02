import { NextRequest, NextResponse } from "next/server";
import { subscribeNewsletter } from "@/actions";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await subscribeNewsletter(body);
  return NextResponse.json(result, { status: result.success ? 200 : 400 });
}
