import type { Locale } from "@/lib/i18n/config";

export interface CenterHoursItem {
  day: Record<Locale, string>;
  hours: Record<Locale, string>;
  isOpen: boolean;
}

export const centerInfo = {
  name: {
    fr: "Centre Médical de l'Estuaire",
    en: "Estuaire Medical Center",
  },
  legalName: "Centre Hospitalier de l'Estuaire",
  experienceYears: 10,
  founder: {
    name: "Dr Hubert Leundji",
    role: {
      fr: "Fondateur et Directeur",
      en: "Founder and Director",
    },
    specialty: {
      fr: "Hépato-gastro-entérologie",
      en: "Hepato-gastroenterology",
    },
    image: "/images/dr-hubert-leundji.webp",
  },
  logo: "/logo/logo-centre-medical-estuaire.png",
  phone: "+237 679 79 70 66",
  phoneHref: "tel:+237679797066",
  whatsappNumber: "237679797066",
  whatsappBaseUrl: "https://wa.me/237679797066",
  whatsappDefaultMessage: {
    fr: "Bonjour, je souhaite prendre un rendez-vous au Centre Médical de l'Estuaire. Pourriez-vous m'indiquer les disponibilités et les modalités de consultation ?",
    en: "Hello, I would like to book an appointment at the Estuaire Medical Center. Could you please provide information about availability and consultation arrangements?",
  },
  address: {
    street: "689 Rue Joffre",
    district: "Akwa",
    city: "Douala",
    country: {
      fr: "Cameroun",
      en: "Cameroon",
    },
    full: {
      fr: "689 Rue Joffre, Akwa, Douala, Cameroun",
      en: "689 Rue Joffre, Akwa, Douala, Cameroon",
    },
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=689+Rue+Joffre,+Akwa,+Douala,+Cameroun",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=689+Rue+Joffre,+Akwa,+Douala,+Cameroun&output=embed",
  hours: [
    {
      day: { fr: "Lundi", en: "Monday" },
      hours: { fr: "08h00 – 17h00", en: "08:00 – 17:00" },
      isOpen: true,
    },
    {
      day: { fr: "Mardi", en: "Tuesday" },
      hours: { fr: "08h00 – 17h00", en: "08:00 – 17:00" },
      isOpen: true,
    },
    {
      day: { fr: "Mercredi", en: "Wednesday" },
      hours: { fr: "08h00 – 17h00", en: "08:00 – 17:00" },
      isOpen: true,
    },
    {
      day: { fr: "Jeudi", en: "Thursday" },
      hours: { fr: "08h00 – 17h00", en: "08:00 – 17:00" },
      isOpen: true,
    },
    {
      day: { fr: "Vendredi", en: "Friday" },
      hours: { fr: "08h00 – 17h00", en: "08:00 – 17:00" },
      isOpen: true,
    },
    {
      day: { fr: "Samedi", en: "Saturday" },
      hours: { fr: "08h00 – 12h30", en: "08:00 – 12:30" },
      isOpen: true,
    },
    {
      day: { fr: "Dimanche", en: "Sunday" },
      hours: { fr: "Non renseigné", en: "Not specified" },
      isOpen: false,
    },
  ] as CenterHoursItem[],
  paymentMethods: [
    {
      id: "cash",
      label: { fr: "Espèces", en: "Cash" },
    },
    {
      id: "mtn-momo",
      label: { fr: "MTN Mobile Money", en: "MTN Mobile Money" },
    },
    {
      id: "orange-money",
      label: { fr: "Orange Money", en: "Orange Money" },
    },
    {
      id: "bank-transfer",
      label: { fr: "Virement bancaire", en: "Bank transfer" },
    },
  ],
} as const;

export function getWhatsAppUrl(locale: Locale, customMessage?: string): string {
  const message = customMessage ?? centerInfo.whatsappDefaultMessage[locale];
  return `${centerInfo.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
