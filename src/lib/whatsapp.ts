import { normalizeWhatsAppDigits } from "./constants";

export function buildWhatsAppBookingLink(booking: {
  clientName: string;
  phone: string;
  refCode: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  priceInr: number;
  status: string;
}) {
  const digits = normalizeWhatsAppDigits(booking.phone);
  const text = [
    `Hi, ${booking.clientName}!`,
    `Booking: ${booking.refCode}`,
    `Service: ${booking.serviceName}`,
    `Date: ${booking.date} at ${booking.timeSlot}`,
    `Price: ₹${booking.priceInr}`,
    `Status: ${booking.status}`,
  ].join("\n");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
