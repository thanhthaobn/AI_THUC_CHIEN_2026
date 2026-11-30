import { NextResponse } from "next/server";

/** Healthcheck endpoint for deployment and readiness verification. */
export async function GET() {
  return NextResponse.json({ status: "ok" }, { status: 200 });
}
