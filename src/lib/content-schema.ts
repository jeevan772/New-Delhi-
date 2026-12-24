export const BUILTIN_SALON_IMAGES = [
  { url: "/salon-interior.jpg", label: "Salon interior" },
  { url: "/hair-before.jpg", label: "Hair before" },
  { url: "/hair-blowout.jpg", label: "Hair styling (after)" },
  { url: "/grooming-before.jpg", label: "Grooming before" },
  { url: "/royal-grooming.jpg", label: "Royal grooming (after)" },
  { url: "/gold-facial.jpg", label: "Gold facial" },
  { url: "/luxury-nails.jpg", label: "Luxury nails" },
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
