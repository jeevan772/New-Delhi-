export const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
] as const;

export const MAX_STYLIST_NOTE_LENGTH = 300;

export function sanitizeDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function normalizeWhatsAppDigits(value: string) {
  const digits = sanitizeDigits(value).replace(/^0+/, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function formatTelHref(value: string) {
  const digits = normalizeWhatsAppDigits(value);
  return digits ? `tel:+${digits}` : "tel:";
}

export function getTodayIsoIST() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function getInitialBookingDateIST() {
  return getTodayIsoIST();
}

export function isValidIsoDate(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function isTimeSlotPastIST(date: string, slot: string) {
  const today = getTodayIsoIST();
  if (date < today) return true;
  if (date > today) return false;
  const match = slot.match(/^(\d{2}):(\d{2}) (AM|PM)$/);
  if (!match) return true;
  let hour = Number(match[1]) % 12;
  if (match[3] === "PM") hour += 12;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value || 0);
  const nowMinutes = get("hour") * 60 + get("minute");
  return hour * 60 + Number(match[2]) <= nowMinutes;
}
