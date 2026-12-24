import { isTimeSlotPastIST, TIME_SLOTS } from "./constants";

export interface BookingRecord {
  id: string;
  refCode: string;
  clientName: string;
  phone: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  stylistNote?: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  createdAt: string;
}

declare global {
  var __sandeepBookings: BookingRecord[] | undefined;
}

export function getBookings() {
  return globalThis.__sandeepBookings ?? (globalThis.__sandeepBookings = []);
}

export function hasDuplicateBooking(phone: string, date: string, timeSlot: string) {
  return getBookings().some(
    (b) =>
      b.status !== "CANCELLED" &&
      b.phone === phone &&
      b.date === date &&
      b.timeSlot === timeSlot
  );
}

export function addBooking(record: Omit<BookingRecord, "id" | "refCode" | "createdAt" | "status">) {
  const bookings = getBookings();
  const id = crypto.randomUUID();
  const refCode = `SK-${id.slice(0, 8).toUpperCase()}`;
  const booking: BookingRecord = {
    ...record,
    id,
    refCode,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  return booking;
}

export function getAvailability(date: string) {
  const counts: Record<string, number> = {};
  for (const slot of TIME_SLOTS) counts[slot] = 0;
  for (const booking of getBookings()) {
    if (booking.date === date && booking.status !== "CANCELLED") {
      counts[booking.timeSlot] = (counts[booking.timeSlot] ?? 0) + 1;
    }
  }
  const pastSlots: string[] = TIME_SLOTS.filter((slot) => isTimeSlotPastIST(date, slot));
  return { counts, pastSlots, maxPerSlot: 2 };
}
