import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "Kingknow",
    status: "ok",
    timestamp: new Date().toISOString()
  });
}
