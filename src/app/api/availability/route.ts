import { NextResponse } from "next/server";
import { getAvailability } from "@/lib/booking-store";
import { isValidIsoDate } from "@/lib/constants";

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") || "";
  if (!isValidIsoDate(date)) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }
  return NextResponse.json(getAvailability(date), { headers: { "Cache-Control": "no-store" } });
}
