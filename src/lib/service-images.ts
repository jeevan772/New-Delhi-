import type { ServiceItem } from "./types";

export const STUDIO_INTERIOR_IMAGE = "/salon-interior.jpg";

export function getServiceImage(service: ServiceItem) {
  return service.imageUrl || {
    HAIR: "/hair-blowout.jpg",
    GROOMING: "/royal-grooming.jpg",
    SKIN: "/gold-facial.jpg",
    BRIDAL: "/luxury-nails.jpg",
    NAILS: "/luxury-nails.jpg",
  }[service.category];
}

export function getServiceImagePosition(imageUrl: string) {
  if (imageUrl.includes("royal-grooming")) return "object-[50%_35%]";
  if (imageUrl.includes("gold-facial")) return "object-[50%_40%]";
  return "object-center";
}
