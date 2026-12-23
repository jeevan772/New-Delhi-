import { NextResponse } from "next/server";
import { addBooking, getAvailability } from "@/lib/booking-store";
import { isValidIsoDate, sanitizeDigits, TIME_SLOTS } from "@/lib/constants";
import { defaultContent } from "@/lib/content-store";

export async function POST(request: Request) {
  let body: { clientName?: string; phone?: string; serviceId?: string; date?: string; timeSlot?: string; stylistNote?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const clientName = body.clientName?.trim() || "";
  const phone = sanitizeDigits(body.phone || "");
  const service = defaultContent.services.find((item) => item.id === body.serviceId && item.active);
  const date = body.date || "";
  const timeSlot = body.timeSlot || "";

  if (clientName.length < 2) return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  if (phone.length < 10 || phone.length > 15) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (!service) return NextResponse.json({ error: "No active service selected." }, { status: 400 });
  if (!isValidIsoDate(date)) return NextResponse.json({ error: "Invalid date." }, { status: 400 });
  if (!(TIME_SLOTS as readonly string[]).includes(timeSlot)) {
    return NextResponse.json({ error: "Invalid time slot." }, { status: 400 });
  }

  const availability = getAvailability(date);
  if (availability.pastSlots.includes(timeSlot) || (availability.counts[timeSlot] ?? 0) >= availability.maxPerSlot) {
    return NextResponse.json({ error: "This slot is no longer available." }, { status: 409 });
  }

  const booking = addBooking({
    clientName,
    phone,
    serviceId: service.id,
    date,
    timeSlot,
    stylistNote: body.stylistNote?.trim() || undefined,
  });

  return NextResponse.json({
    booking: {
      ...booking,
      service: { nameEn: service.nameEn, namePa: service.namePa },
      priceInr: service.priceInr,
    },
  }, { status: 201 });
}
