import type { Lang, StatItem } from "./types";

type Copy = {
  nav: { looks: string; craft: string; services: string; links: string; admin: string; book: string; close: string; menu: string };
  hero: { eyebrow: string; left: string; right: string; cta: string; scrollHint: string };
  gallery: { eyebrow: string; title: string; subtitle: string };
  craft: { eyebrow: string; title: string; hint: string; before: string; after: string };
  services: { eyebrow: string; title: string; all: string; hair: string; grooming: string; skin: string; bridal: string; nails: string; featured: string; mins: string; bookThis: string; empty: string; studioCta: string; studioDirections: string };
  booking: { title: string; name: string; namePlaceholder: string; phone: string; phonePlaceholder: string; service: string; date: string; time: string; note: string; notePlaceholder: string; estimated: string; submit: string; submitWhatsapp: string; submitting: string; whatsapp: string; errName: string; errPhone: string; noServices: string; noSlotsAvailable: string; errGeneric: string; successTitle: string; whatsappReadyTitle: string; whatsappReadyHint: string; refLabel: string; bookAnother: string; slotPast: string; slotFull: string; slotLeft: string };
  footer: { directions: string; call: string; whatsapp: string; links: string; admin: string };
  stats: StatItem[];
};

export const copy: Record<Lang, Copy> = {
  en: {
    nav: { looks: "Looks", craft: "Before & After", services: "Services", links: "Links", admin: "Admin", book: "Book", close: "Close", menu: "Menu" },
    hero: { eyebrow: "THE ART OF BEAUTY", left: "THE", right: "LOOKS", cta: "Book appointment", scrollHint: "Scroll to discover" },
    gallery: { eyebrow: "SIGNATURE LOOKS", title: "Designed for you", subtitle: "Explore looks created with precision and personality." },
    craft: { eyebrow: "BEFORE & AFTER", title: "The transformation", hint: "Swipe or drag left & right to compare", before: "BEFORE", after: "AFTER" },
    services: { eyebrow: "OUR SERVICES", title: "Choose your ritual", all: "All", hair: "Hair", grooming: "Grooming", skin: "Skin", bridal: "Bridal", nails: "Nails", featured: "Featured", mins: "min", bookThis: "Book this", empty: "No services available.", studioCta: "Visit the studio", studioDirections: "Get directions" },
    booking: { title: "Book appointment", name: "Name", namePlaceholder: "Your full name", phone: "Phone", phonePlaceholder: "Your phone number", service: "Service", date: "Date", time: "Time", note: "Stylist note", notePlaceholder: "Tell us what you have in mind", estimated: "Estimated price", submit: "Confirm booking", submitWhatsapp: "Continue on WhatsApp", submitting: "Submitting...", whatsapp: "Open WhatsApp", errName: "Please enter a valid name.", errPhone: "Please enter a valid phone number.", noServices: "No active services are available.", noSlotsAvailable: "No available slots for this date.", errGeneric: "We could not complete your booking.", successTitle: "Booking confirmed", whatsappReadyTitle: "Ready on WhatsApp", whatsappReadyHint: "Send this request to complete your appointment.", refLabel: "Reference", bookAnother: "Book another", slotPast: "Past", slotFull: "Full", slotLeft: "left" },
    footer: { directions: "Directions", call: "Call", whatsapp: "WhatsApp", links: "Links", admin: "Admin" },
    stats: [
      { value: "10+", label: "Years of craft" },
      { value: "25k+", label: "Happy clients" },
      { value: "4.9", label: "Client rating" },
      { value: "7", label: "Expert stylists" },
    ],
  },
  pa: {
    nav: { looks: "ਲੁੱਕ", craft: "ਪਹਿਲਾਂ / ਬਾਅਦ", services: "ਸੇਵਾਵਾਂ", links: "ਲਿੰਕ", admin: "ਐਡਮਿਨ", book: "ਬੁੱਕ", close: "ਬੰਦ", menu: "ਮੇਨੂ" },
    hero: { eyebrow: "ਸੁੰਦਰਤਾ ਦੀ ਕਲਾ", left: "THE", right: "LOOKS", cta: "ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ", scrollHint: "ਸਕ੍ਰੋਲ ਕਰੋ" },
    gallery: { eyebrow: "ਸਿਗਨੇਚਰ ਲੁੱਕ", title: "ਤੁਹਾਡੇ ਲਈ ਡਿਜ਼ਾਇਨ", subtitle: "ਪ੍ਰੀਸਿਜ਼ਨ ਅਤੇ ਪਰਸਨੈਲਿਟੀ ਨਾਲ ਬਣੇ ਲੁੱਕ ਵੇਖੋ." },
    craft: { eyebrow: "ਪਹਿਲਾਂ ਤੇ ਬਾਅਦ", title: "ਤਬਦੀਲੀ", hint: "ਤੁਲਨਾ ਲਈ ਹੱਥ ਨਾਲ ਖੱਬੇ-ਸੱਜੇ ਖਿੱਚੋ", before: "ਪਹਿਲਾਂ", after: "ਬਾਅਦ" },
    services: { eyebrow: "ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ", title: "ਆਪਣਾ ਰਿਚੁਅਲ ਚੁਣੋ", all: "ਸਭ", hair: "ਹੇਅਰ", grooming: "ਗਰੂਮਿੰਗ", skin: "ਸਕਿਨ", bridal: "ਦੁਲਹਨ", nails: "ਨੈਲਸ", featured: "ਫੀਚਰਡ", mins: "ਮਿੰਟ", bookThis: "ਇਸਨੂੰ ਬੁੱਕ ਕਰੋ", empty: "ਕੋਈ ਸੇਵਾ ਉਪਲਬਧ ਨਹੀਂ.", studioCta: "ਸਟੂਡੀਓ ਵੇਖੋ", studioDirections: "ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼" },
    booking: { title: "ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ", name: "ਨਾਮ", namePlaceholder: "ਪੂਰਾ ਨਾਮ", phone: "ਫ਼ੋਨ", phonePlaceholder: "ਫ਼ੋਨ ਨੰਬਰ", service: "ਸੇਵਾ", date: "ਤਾਰੀਖ", time: "ਸਮਾਂ", note: "ਸਟਾਇਲਿਸਟ ਨੋਟ", notePlaceholder: "ਆਪਣੀ ਪਸੰਦ ਦੱਸੋ", estimated: "ਅਨੁਮਾਨਤ ਕੀਮਤ", submit: "ਬੁਕਿੰਗ ਕਨਫਰਮ ਕਰੋ", submitWhatsapp: "WhatsApp 'ਤੇ ਜਾਰੀ ਰੱਖੋ", submitting: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...", whatsapp: "WhatsApp ਖੋਲ੍ਹੋ", errName: "ਸਹੀ ਨਾਮ ਦਰਜ ਕਰੋ.", errPhone: "ਸਹੀ ਫ਼ੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ.", noServices: "ਕੋਈ ਸਰਗਰਮ ਸੇਵਾ ਉਪਲਬਧ ਨਹੀਂ.", noSlotsAvailable: "ਇਸ ਤਾਰੀਖ ਲਈ ਕੋਈ ਸਲੋਟ ਨਹੀਂ.", errGeneric: "ਬੁਕਿੰਗ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ.", successTitle: "ਬੁਕਿੰਗ ਪੱਕੀ", whatsappReadyTitle: "WhatsApp ਲਈ ਤਿਆਰ", whatsappReadyHint: "ਅਪਾਇੰਟਮੈਂਟ ਪੂਰੀ ਕਰਨ ਲਈ ਇਹ ਬੇਨਤੀ ਭੇਜੋ.", refLabel: "ਰਿਫਰੈਂਸ", bookAnother: "ਹੋਰ ਬੁੱਕ ਕਰੋ", slotPast: "ਬੀਤ ਗਿਆ", slotFull: "ਫੁੱਲ", slotLeft: "ਬਾਕੀ" },
    footer: { directions: "ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼", call: "ਕਾਲ", whatsapp: "WhatsApp", links: "ਲਿੰਕ", admin: "ਐਡਮਿਨ" },
    stats: [
      { value: "10+", label: "ਸਾਲ ਦਾ ਅਨੁਭਵ" },
      { value: "25k+", label: "ਖੁਸ਼ ਗਾਹਕ" },
      { value: "4.9", label: "ਗਾਹਕ ਰੇਟਿੰਗ" },
      { value: "7", label: "ਮਾਹਰ ਸਟਾਇਲਿਸਟ" },
    ],
  },
};
