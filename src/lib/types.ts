export type Lang = "en" | "pa";

export interface StatItem {
  value: string;
  label: string;
}

export interface BeforeAfterPair {
  id: string;
  labelEn: string;
  labelPa: string;
  beforeImageUrl: string;
  afterImageUrl: string;
}

export interface SalonInfo {
  name: string;
  phoneDisplay: string;
  whatsappDigits: string;
  addressEn: string;
  addressPa: string;
  hoursEn: string;
  hoursPa: string;
  taglineEn: string;
  taglinePa: string;
  announcementEn?: string;
  announcementPa?: string;
  studioImageUrl?: string;
  studioEyebrowEn: string;
  studioEyebrowPa: string;
  studioTitleEn: string;
  studioTitlePa: string;
  studioDescEn: string;
  studioDescPa: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  transformations?: BeforeAfterPair[];
  mapsUrl?: string;
  instagramUrl?: string;
  statsEn: StatItem[];
  statsPa: StatItem[];
}

export interface ServiceItem {
  id: string;
  nameEn: string;
  namePa: string;
  descEn: string;
  descPa: string;
  category: "HAIR" | "GROOMING" | "SKIN" | "BRIDAL" | "NAILS";
  priceInr: number;
  durationMin: number;
  active: boolean;
  featured: boolean;
  sortOrder: number;
  imageUrl?: string;
  imagePosition?: string;
}

export interface LookCardItem {
  id: string;
  num: string;
  tag: string;
  titleEn: string;
  titlePa: string;
  imageUrl?: string;
  pos: string;
  sortOrder: number;
}

export interface SalonContent {
  salon: SalonInfo;
  services: ServiceItem[];
  signatureLooks: LookCardItem[];
}
