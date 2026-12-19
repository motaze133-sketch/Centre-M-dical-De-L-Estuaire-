import type { Locale } from "@/lib/i18n/config";
import { centerInfo } from "@/data/center";
import { SITE_URL } from "@/lib/seo/metadata";

export function MedicalJsonLd({ locale }: { locale: Locale }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: centerInfo.name[locale],
    legalName: centerInfo.legalName,
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}${centerInfo.logo}`,
    telephone: centerInfo.phone,
    medicalSpecialty: [
      "Gastroenterology",
      "Hepatology",
      "Digestive Endoscopy",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: centerInfo.address.street,
      addressLocality: centerInfo.address.city,
      addressRegion: "Littoral",
      addressCountry: "CM",
    },
    founder: {
      "@type": "Physician",
      name: centerInfo.founder.name,
      medicalSpecialty: centerInfo.founder.specialty[locale],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "12:30",
      },
    ],
    paymentAccepted: centerInfo.paymentMethods.map((p) => p.label[locale]).join(", "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
