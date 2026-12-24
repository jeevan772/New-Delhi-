import type { SalonContent } from "./types";

export const defaultContent: SalonContent = {
  salon: {
    name: "THE LOOKS Salon by Sandeep Kamboj",
    phoneDisplay: "+91 96131 22420",
    whatsappDigits: "919613122420",
    addressEn: "Devi Dwara Temple, Near D.A.V School, Jalalabad (W)",
    addressPa: "ਦੇਵੀ ਦੁਆਰਾ ਮੰਦਰ, ਨੇੜੇ ਡੀ.ਏ.ਵੀ ਸਕੂਲ, ਜਲਾਲਾਬਾਦ (ਪੱਛਮ)",
    hoursEn: "Mon-Sun: 9 AM - 8 PM",
    hoursPa: "ਸੋਮ-ਐਤ: 9 AM - 8 PM",
    taglineEn: "Style that speaks, confidence that stays",
    taglinePa: "ਅਜਿਹਾ ਸਟਾਈਲ ਜੋ ਬੋਲੇ, ਅਜਿਹਾ ਆਤਮ-ਵਿਸ਼ਵਾਸ ਜੋ ਟਿਕੇ",
    announcementEn: "Appointments available",
    announcementPa: "ਅਪਾਇੰਟਮੈਂਟ ਉਪਲਬਧ",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Devi+Dwara+Temple+Near+DAV+School+Jalalabad+West",
    studioImageUrl: "/salon-interior.jpg",
    studioEyebrowEn: "THE STUDIO",
    studioEyebrowPa: "ਸਟੂਡੀਓ",
    studioTitleEn: "Where craft meets confidence",
    studioTitlePa: "ਜਿੱਥੇ ਕਲਾਕਾਰੀ ਮਿਲਦੀ ਹੈ",
    studioDescEn: "A refined salon experience with personalised care.",
    studioDescPa: "ਨਿੱਜੀ ਦੇਖਭਾਲ ਨਾਲ ਸ਼ਾਨਦਾਰ ਸੈਲੂਨ ਅਨੁਭਵ.",
    beforeImageUrl: "/hair-before.jpg",
    afterImageUrl: "/hair-blowout.jpg",
    transformations: [
      {
        id: "hair-blowout",
        labelEn: "Hair Blowout",
        labelPa: "ਹੇਅਰ ਬਲੋਆਉਟ",
        beforeImageUrl: "/hair-before.jpg",
        afterImageUrl: "/hair-blowout.jpg",
      },
      {
        id: "royal-grooming",
        labelEn: "Royal Grooming",
        labelPa: "ਰੌਇਲ ਗਰੂਮਿੰਗ",
        beforeImageUrl: "/grooming-before.jpg",
        afterImageUrl: "/royal-grooming.jpg",
      },
    ],
    statsEn: [
      { value: "10+", label: "Years of craft" },
      { value: "25k+", label: "Happy clients" },
      { value: "4.9", label: "Client rating" },
      { value: "7", label: "Expert stylists" },
    ],
    statsPa: [
      { value: "10+", label: "ਸਾਲ ਦਾ ਅਨੁਭਵ" },
      { value: "25k+", label: "ਖੁਸ਼ ਗਾਹਕ" },
      { value: "4.9", label: "ਗਾਹਕ ਰੇਟਿੰਗ" },
      { value: "7", label: "ਮਾਹਰ ਸਟਾਇਲਿਸਟ" },
    ],
  },
  services: [
    { id: "haircut", nameEn: "Signature Haircut", namePa: "ਸਿਗਨੇਚਰ ਹੇਅਰਕਟ", descEn: "Consultation, wash and precision cut.", descPa: "ਕੰਸਲਟੇਸ਼ਨ, ਵਾਸ਼ ਅਤੇ ਪ੍ਰੀਸਿਜ਼ਨ ਕਟ.", category: "HAIR", priceInr: 799, durationMin: 45, active: true, featured: true, sortOrder: 1, imageUrl: "/hair-blowout.jpg" },
    { id: "blowout", nameEn: "Luxury Blowout", namePa: "ਲਗਜ਼ਰੀ ਬਲੋਆਉਟ", descEn: "Wash, blow-dry and finishing style.", descPa: "ਵਾਸ਼, ਬਲੋ-ਡਰਾਈ ਅਤੇ ਫਿਨਿਸ਼ਿੰਗ.", category: "HAIR", priceInr: 999, durationMin: 60, active: true, featured: false, sortOrder: 2, imageUrl: "/hair-blowout.jpg" },
    { id: "groom", nameEn: "Executive Grooming", namePa: "ਐਗਜ਼ੀਕਿਊਟਿਵ ਗਰੂਮਿੰਗ", descEn: "Haircut, beard design and finishing.", descPa: "ਹੇਅਰਕਟ, ਬੀਅਰਡ ਡਿਜ਼ਾਈਨ ਅਤੇ ਫਿਨਿਸ਼ਿੰਗ.", category: "GROOMING", priceInr: 699, durationMin: 40, active: true, featured: true, sortOrder: 3, imageUrl: "/royal-grooming.jpg" },
    { id: "facial", nameEn: "Gold Radiance Facial", namePa: "ਗੋਲਡ ਰੇਡੀਅਨਸ ਫੇਸ਼ੀਅਲ", descEn: "Deep cleanse and luminous glow ritual.", descPa: "ਡੀਪ ਕਲੀਨਜ਼ ਅਤੇ ਚਮਕਦਾਰ ਗਲੋ ਰਿਚੁਅਲ.", category: "SKIN", priceInr: 1499, durationMin: 75, active: true, featured: true, sortOrder: 4, imageUrl: "/gold-facial.jpg" },
    { id: "bridal", nameEn: "Bridal Styling", namePa: "ਦੁਲਹਨ ਸਟਾਇਲਿੰਗ", descEn: "Complete bridal hair and makeup styling.", descPa: "ਪੂਰੀ ਦੁਲਹਨ ਹੇਅਰ ਅਤੇ ਮੇਕਅਪ ਸਟਾਇਲਿੰਗ.", category: "BRIDAL", priceInr: 4999, durationMin: 180, active: true, featured: true, sortOrder: 5, imageUrl: "/luxury-nails.jpg" },
  ],
  signatureLooks: [
    { id: "look-1", num: "01", tag: "TEXTURED", titleEn: "Modern Volume", titlePa: "ਮਾਡਰਨ ਵਾਲਿਯਮ", imageUrl: "/hair-blowout.jpg", pos: "object-center", sortOrder: 1 },
    { id: "look-2", num: "02", tag: "CLASSIC", titleEn: "Sharp Groom", titlePa: "ਸ਼ਾਰਪ ਗਰੂਮ", imageUrl: "/royal-grooming.jpg", pos: "object-[50%_35%]", sortOrder: 2 },
    { id: "look-3", num: "03", tag: "GLOW", titleEn: "Golden Radiance", titlePa: "ਸੁਨਹਿਰੀ ਚਮਕ", imageUrl: "/gold-facial.jpg", pos: "object-center", sortOrder: 3 },
  ],
};

export async function loadSalonContent(): Promise<SalonContent> {
  return defaultContent;
}
