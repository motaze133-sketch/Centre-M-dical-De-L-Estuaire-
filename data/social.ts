import type { Locale } from "@/lib/i18n/config";

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "x";

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  url: string | null;
  enabled: boolean;
  ariaLabel: Record<Locale, string>;
}

export const socialLinks: Record<SocialPlatform, SocialLinkItem> = {
  facebook: {
    id: "facebook",
    label: "Facebook",
    url: null,
    enabled: false,
    ariaLabel: {
      fr: "Visiter notre page Facebook",
      en: "Visit our Facebook page",
    },
  },
  instagram: {
    id: "instagram",
    label: "Instagram",
    url: null,
    enabled: false,
    ariaLabel: {
      fr: "Visiter notre compte Instagram",
      en: "Visit our Instagram account",
    },
  },
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    url: null,
    enabled: false,
    ariaLabel: {
      fr: "Visiter notre page LinkedIn",
      en: "Visit our LinkedIn page",
    },
  },
  x: {
    id: "x",
    label: "X",
    url: null,
    enabled: false,
    ariaLabel: {
      fr: "Suivre notre compte X",
      en: "Follow us on X",
    },
  },
};

export const socialLinksList: SocialLinkItem[] = [
  socialLinks.facebook,
  socialLinks.instagram,
  socialLinks.linkedin,
  socialLinks.x,
];
