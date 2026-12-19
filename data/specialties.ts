import type { Locale } from "@/lib/i18n/config";

export interface SpecialtyItem {
  id: string;
  icon: "stethoscope" | "activity" | "shield" | "microscope";
  image: string;
  imageAlt: Record<Locale, string>;
  title: Record<Locale, string>;
  shortDescription: Record<Locale, string>;
  fullDescription: Record<Locale, string>;
  focusAreas: Record<Locale, string[]>;
}

export interface PathologyItem {
  id: string;
  category: "digestive" | "hepatic" | "inflammatory" | "preventive";
  name: Record<Locale, string>;
  summary: Record<Locale, string>;
}

export const specialties: SpecialtyItem[] = [
  {
    id: "gastroenterology",
    icon: "stethoscope",
    image: "/images/specialties/gastroenterologie.svg",
    imageAlt: {
      fr: "Illustration pédagogique de l'appareil digestif — Gastro-entérologie",
      en: "Educational illustration of the digestive tract — Gastroenterology",
    },
    title: {
      fr: "Gastro-entérologie",
      en: "Gastroenterology",
    },
    shortDescription: {
      fr: "Prévention, diagnostic et prise en charge des affections de l'œsophage, de l'estomac, de l'intestin grêle et du côlon.",
      en: "Prevention, diagnosis and management of conditions affecting the esophagus, stomach, small intestine and colon.",
    },
    fullDescription: {
      fr: "La gastro-entérologie couvre l'ensemble des troubles fonctionnels et organiques du tube digestif. Au Centre Médical de l'Estuaire, chaque patient bénéficie d'une évaluation clinique rigoureuse visant à identifier l'origine des symptômes digestifs et à proposer un suivi adapté.",
      en: "Gastroenterology covers functional and organic disorders of the digestive tract. At the Estuaire Medical Center, each patient receives a thorough clinical evaluation to identify the cause of digestive symptoms and establish an appropriate care plan.",
    },
    focusAreas: {
      fr: [
        "Troubles œsophagiens et reflux gastro-œsophagien",
        "Pathologies gastriques et duodénales",
        "Troubles fonctionnels intestinaux",
        "Maladies inflammatoires chroniques de l'intestin",
      ],
      en: [
        "Esophageal disorders and gastroesophageal reflux",
        "Gastric and duodenal conditions",
        "Functional bowel disorders",
        "Chronic inflammatory bowel diseases",
      ],
    },
  },
  {
    id: "hepatology",
    icon: "activity",
    image: "/images/specialties/hepatologie.webp",
    imageAlt: {
      fr: "Illustration anatomique pédagogique du foie et des voies biliaires — Hépatologie",
      en: "Educational anatomical illustration of the liver and biliary tract — Hepatology",
    },
    title: {
      fr: "Hépatologie",
      en: "Hepatology",
    },
    shortDescription: {
      fr: "Exploration, dépistage et suivi spécialisé des maladies du foie et des voies biliaires.",
      en: "Investigation, screening and specialized follow-up of liver and biliary tract diseases.",
    },
    fullDescription: {
      fr: "L'hépatologie s'intéresse aux affections aiguës et chroniques du foie. Le centre assure le bilan, la surveillance biologique et morphologique — notamment grâce au FibroScan et à l'échographie abdominale — ainsi que l'accompagnement thérapeutique des pathologies hépatiques.",
      en: "Hepatology focuses on acute and chronic liver conditions. The center provides diagnostic workup, laboratory and imaging follow-up—including FibroScan and abdominal ultrasound—as well as therapeutic monitoring of liver diseases.",
    },
    focusAreas: {
      fr: [
        "Hépatites virales A, B et C",
        "Stéatose hépatique et troubles métaboliques du foie",
        "Évaluation de la fibrose hépatique par FibroScan",
        "Suivi de la cirrhose et prévention des complications",
      ],
      en: [
        "Viral hepatitis A, B and C",
        "Hepatic steatosis and metabolic liver disorders",
        "Liver fibrosis assessment by FibroScan",
        "Cirrhosis follow-up and complication prevention",
      ],
    },
  },
  {
    id: "pancreatology",
    icon: "shield",
    image: "/images/specialties/pancreatologie.webp",
    imageAlt: {
      fr: "Illustration anatomique pédagogique du pancréas et du duodénum — Pancréatologie",
      en: "Educational anatomical illustration of the pancreas and duodenum — Pancreatology",
    },
    title: {
      fr: "Pancréatologie",
      en: "Pancreatology",
    },
    shortDescription: {
      fr: "Évaluation clinique et exploration des pathologies du pancréas et des douleurs abdominales complexes.",
      en: "Clinical evaluation and investigation of pancreatic conditions and complex abdominal pain.",
    },
    fullDescription: {
      fr: "La pancréatologie prend en charge les atteintes inflammatoires, fonctionnelles ou lésionnelles du pancréas. L'approche diagnostique repose sur une analyse clinique précise associée aux examens d'imagerie et d'écho-endoscopie adaptés.",
      en: "Pancreatology addresses inflammatory, functional or structural conditions of the pancreas. Our diagnostic approach combines precise clinical assessment with appropriate imaging and endoscopic ultrasound examinations.",
    },
    focusAreas: {
      fr: [
        "Bilan des douleurs pancréatiques",
        "Suivi des pancréatites aiguës et chroniques",
        "Exploration par échographie et écho-endoscopie",
        "Prise en charge de l'insuffisance pancréatique",
      ],
      en: [
        "Assessment of pancreatic pain",
        "Monitoring of acute and chronic pancreatitis",
        "Investigation via ultrasound and endoscopic ultrasound",
        "Management of pancreatic insufficiency",
      ],
    },
  },
  {
    id: "digestive-endoscopy",
    icon: "microscope",
    image: "/images/specialties/endoscopie-digestive.webp",
    imageAlt: {
      fr: "Exploration par endoscopie digestive avec colonne vidéo médicale",
      en: "Digestive endoscopy exploration with medical video tower",
    },
    title: {
      fr: "Endoscopie digestive",
      en: "Digestive Endoscopy",
    },
    shortDescription: {
      fr: "Explorations diagnostiques et gestes endoscopiques thérapeutiques réalisés dans un cadre spécialisé.",
      en: "Diagnostic explorations and therapeutic endoscopic procedures performed in a specialized setting.",
    },
    fullDescription: {
      fr: "L'endoscopie digestive permet d'observer directement la muqueuse du tube digestif, de réaliser des prélèvements (biopsies) et d'effectuer des actes interventionnels ciblés tels que la polypectomie, la dilatation ou l'hémostase endoscopique.",
      en: "Digestive endoscopy allows direct visualization of the gastrointestinal mucosa, targeted tissue sampling (biopsies), and interventional procedures such as polypectomy, endoscopic dilation and endoscopic hemostasis.",
    },
    focusAreas: {
      fr: [
        "Fibroscopie digestive haute et coloscopie",
        "Capsule endoscopique et écho-endoscopie",
        "Biopsies digestives ciblées",
        "Actes thérapeutiques : polypectomie, dilatation, hémostase",
      ],
      en: [
        "Upper GI endoscopy and colonoscopy",
        "Capsule endoscopy and endoscopic ultrasound",
        "Targeted digestive biopsies",
        "Therapeutic procedures: polypectomy, dilation, hemostasis",
      ],
    },
  },
];

export const pathologies: PathologyItem[] = [
  {
    id: "gerd",
    category: "digestive",
    name: {
      fr: "Reflux gastro-œsophagien (RGO)",
      en: "Gastroesophageal Reflux Disease (GERD)",
    },
    summary: {
      fr: "Remontée du contenu gastrique vers l'œsophage provoquant brûlures rétrosternales ou régurgitations.",
      en: "Backflow of stomach contents into the esophagus causing heartburn or regurgitation.",
    },
  },
  {
    id: "gastric-ulcer",
    category: "digestive",
    name: {
      fr: "Ulcères gastriques",
      en: "Gastric Ulcers",
    },
    summary: {
      fr: "Lésions de la paroi de l'estomac nécessitant une exploration endoscopique et un traitement ciblé.",
      en: "Lesions of the stomach lining requiring endoscopic evaluation and targeted treatment.",
    },
  },
  {
    id: "duodenal-ulcer",
    category: "digestive",
    name: {
      fr: "Ulcères duodénaux",
      en: "Duodenal Ulcers",
    },
    summary: {
      fr: "Atteintes de la muqueuse du duodénum souvent liées à Helicobacter pylori ou à certains facteurs irritants.",
      en: "Lesions of the duodenal mucosa often associated with Helicobacter pylori or irritating factors.",
    },
  },
  {
    id: "crohn",
    category: "inflammatory",
    name: {
      fr: "Maladie de Crohn",
      en: "Crohn's Disease",
    },
    summary: {
      fr: "Maladie inflammatoire chronique pouvant toucher tout segment du tube digestif et nécessitant un suivi régulier.",
      en: "Chronic inflammatory bowel disease that can affect any part of the digestive tract and requires regular monitoring.",
    },
  },
  {
    id: "ulcerative-colitis",
    category: "inflammatory",
    name: {
      fr: "Rectocolite hémorragique",
      en: "Ulcerative Colitis",
    },
    summary: {
      fr: "Inflammation chronique de la muqueuse du rectum et du côlon prise en charge par un suivi spécialisé.",
      en: "Chronic inflammation of the lining of the rectum and colon managed through specialized care.",
    },
  },
  {
    id: "colorectal-cancer",
    category: "preventive",
    name: {
      fr: "Cancer colorectal",
      en: "Colorectal Cancer",
    },
    summary: {
      fr: "Dépistage précoce, diagnostic par coloscopie avec biopsies et orientation thérapeutique adaptée.",
      en: "Early screening, diagnosis via colonoscopy with biopsies and coordinated care.",
    },
  },
  {
    id: "ibs",
    category: "digestive",
    name: {
      fr: "Syndrome de l'intestin irritable",
      en: "Irritable Bowel Syndrome (IBS)",
    },
    summary: {
      fr: "Trouble fonctionnel intestinal associant douleurs abdominales, ballonnements et troubles du transit.",
      en: "Functional bowel disorder combining abdominal pain, bloating and altered bowel habits.",
    },
  },
  {
    id: "viral-hepatitis",
    category: "hepatic",
    name: {
      fr: "Hépatites virales A, B et C",
      en: "Viral Hepatitis A, B and C",
    },
    summary: {
      fr: "Dépistage, évaluation de l'atteinte hépatique et suivi médical spécialisé des infections virales du foie.",
      en: "Screening, liver assessment and specialized medical follow-up of viral liver infections.",
    },
  },
  {
    id: "cirrhosis",
    category: "hepatic",
    name: {
      fr: "Cirrhose",
      en: "Cirrhosis",
    },
    summary: {
      fr: "Évaluation non invasive par FibroScan, surveillance endoscopique et prévention des complications hépatiques.",
      en: "Non-invasive assessment via FibroScan, endoscopic surveillance and prevention of liver complications.",
    },
  },
  {
    id: "steatosis",
    category: "hepatic",
    name: {
      fr: "Stéatose hépatique",
      en: "Hepatic Steatosis (Fatty Liver)",
    },
    summary: {
      fr: "Accumulation de graisses dans le foie évaluée par échographie et FibroScan pour prévenir l'évolution vers la fibrose.",
      en: "Fat accumulation in the liver assessed by ultrasound and FibroScan to prevent progression to fibrosis.",
    },
  },
  {
    id: "celiac",
    category: "digestive",
    name: {
      fr: "Maladie cœliaque",
      en: "Celiac Disease",
    },
    summary: {
      fr: "Intolérance auto-immune au gluten explorée par bilan sérologique et biopsies duodénales.",
      en: "Autoimmune gluten intolerance investigated through serology and duodenal biopsies.",
    },
  },
  {
    id: "diverticulosis",
    category: "digestive",
    name: {
      fr: "Diverticulose",
      en: "Diverticulosis",
    },
    summary: {
      fr: "Présence de petites hernies de la paroi colique nécessitant des conseils diététiques et une surveillance adaptée.",
      en: "Presence of small pouches in the colon wall requiring dietary guidance and appropriate monitoring.",
    },
  },
  {
    id: "diverticulitis",
    category: "inflammatory",
    name: {
      fr: "Diverticulite",
      en: "Diverticulitis",
    },
    summary: {
      fr: "Inflammation ou infection d'un diverticule colique nécessitant une prise en charge médicale rapide.",
      en: "Inflammation or infection of a colonic diverticulum requiring prompt medical management.",
    },
  },
  {
    id: "intestinal-polyps",
    category: "preventive",
    name: {
      fr: "Polypes intestinaux",
      en: "Intestinal Polyps",
    },
    summary: {
      fr: "Excroissances de la muqueuse intestinale dépistées et retirées par polypectomie lors de la coloscopie.",
      en: "Growths of the intestinal lining detected and removed by polypectomy during colonoscopy.",
    },
  },
];
