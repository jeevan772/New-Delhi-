export const BUILTIN_SALON_IMAGES = [
  { url: "/salon-interior.jpg", label: "Salon interior" },
  { url: "/hair-blowout.jpg", label: "Hair styling" },
  { url: "/gold-facial.jpg", label: "Gold facial" },
  { url: "/luxury-nails.jpg", label: "Luxury nails" },
  { url: "/royal-grooming.jpg", label: "Royal grooming" },
];

export function normalizeImageUrl(value: string): { ok: boolean; value: string; converted?: string; warning?: string; error?: string } {
  const trimmed = value.trim();
  if (!trimmed) return { ok: false, value: "", error: "Enter an image URL" };
  if (trimmed.startsWith("/")) return { ok: true, value: trimmed };
  try {
    const url = new URL(trimmed);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    return { ok: true, value: url.toString() };
  } catch {
    return { ok: false, value: trimmed, error: "Use a full http(s) URL or a /public image path" };
  }
}

export function resolveMapsUrl(salon: { addressEn: string; mapsUrl?: string }) {
  return salon.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salon.addressEn)}`;
}
