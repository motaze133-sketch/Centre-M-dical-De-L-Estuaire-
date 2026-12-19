import type { Locale } from "@/lib/i18n/config";

export type AdviceCategoryKey =
  | "digestive-health"
  | "liver-health"
  | "exam-prep"
  | "prevention"
  | "understanding-conditions";

export interface AdviceCategory {
  id: AdviceCategoryKey;
  label: Record<Locale, string>;
}

export interface AdviceArticle {
  id: string;
  category: AdviceCategoryKey;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  keyPoints: Record<Locale, string[]>;
  readTime: Record<Locale, string>;
}

export const adviceCategories: AdviceCategory[] = [
  {
    id: "digestive-health",
    label: { fr: "Santé digestive", en: "Digestive Health" },
  },
  {
    id: "liver-health",
    label: { fr: "Santé hépatique", en: "Liver Health" },
  },
  {
    id: "exam-prep",
    label: { fr: "Préparation aux examens", en: "Exam Preparation" },
  },
  {
    id: "prevention",
    label: { fr: "Prévention", en: "Prevention" },
  },
  {
    id: "understanding-conditions",
    label: { fr: "Comprendre les pathologies", en: "Understanding Conditions" },
  },
];

export const adviceArticles: AdviceArticle[] = [
  {
    id: "when-to-consult-gastro",
    category: "digestive-health",
    title: {
      fr: "Quand consulter un hépato-gastro-entérologue ?",
      en: "When should you consult a hepato-gastroenterologist?",
    },
    summary: {
      fr: "Certains signes digestifs persistants méritent une évaluation médicale spécialisée plutôt qu'une automédication prolongée.",
      en: "Persistent digestive symptoms deserve specialized medical evaluation rather than prolonged self-medication.",
    },
    keyPoints: {
      fr: [
        "Brûlures d'estomac ou reflux fréquents malgré les mesures habituelles",
        "Douleurs abdominales récurrentes ou difficultés à avaler",
        "Modification durable du transit intestinal (diarrhée ou constipation inhabituelle)",
        "Présence de sang dans les selles ou anémie inexpliquée",
      ],
      en: [
        "Frequent heartburn or reflux despite standard measures",
        "Recurrent abdominal pain or difficulty swallowing",
        "Lasting changes in bowel habits (unusual diarrhea or constipation)",
        "Blood in the stool or unexplained anemia",
      ],
    },
    readTime: { fr: "3 min de lecture", en: "3 min read" },
  },
  {
    id: "protecting-liver-health",
    category: "liver-health",
    title: {
      fr: "Dépistage et surveillance des hépatites virales et de la stéatose",
      en: "Screening and monitoring of viral hepatitis and fatty liver",
    },
    summary: {
      fr: "Les affections du foie évoluent souvent de manière silencieuse. Un bilan précoce permet d'agir avant l'apparition de complications.",
      en: "Liver conditions often progress silently. Early evaluation helps take action before complications develop.",
    },
    keyPoints: {
      fr: [
        "Le dépistage des hépatites virales B et C est un geste simple et essentiel",
        "L'échographie abdominale et le FibroScan permettent une évaluation indolore du foie",
        "Un suivi médical régulier permet de surveiller l'évolution de la fibrose hépatique",
      ],
      en: [
        "Screening for viral hepatitis B and C is simple and essential",
        "Abdominal ultrasound and FibroScan offer painless liver evaluation",
        "Regular medical follow-up tracks liver fibrosis progression over time",
      ],
    },
    readTime: { fr: "3 min de lecture", en: "3 min read" },
  },
  {
    id: "preparing-for-endoscopy",
    category: "exam-prep",
    title: {
      fr: "Bien préparer une fibroscopie ou une coloscopie",
      en: "Preparing properly for an upper endoscopy or colonoscopy",
    },
    summary: {
      fr: "La qualité de la préparation conditionne la précision et la sécurité de votre exploration endoscopique.",
      en: "Proper preparation directly supports the accuracy and safety of your endoscopic examination.",
    },
    keyPoints: {
      fr: [
        "Respecter scrupuleusement la durée de jeûne indiquée avant l'examen",
        "Suivre le protocole de préparation colique remis par l'équipe médicale pour la coloscopie",
        "Signaler systématiquement vos traitements en cours (notamment anticoagulants)",
        "Prévoir d'être accompagné pour le retour si une sédation est prévue",
      ],
      en: [
        "Strictly follow the fasting duration indicated before the exam",
        "Follow the bowel cleansing protocol provided for colonoscopy",
        "Always inform the medical team of current medications (especially blood thinners)",
        "Arrange for someone to accompany you home if sedation is planned",
      ],
    },
    readTime: { fr: "4 min de lecture", en: "4 min read" },
  },
  {
    id: "colorectal-prevention",
    category: "prevention",
    title: {
      fr: "Prévention du cancer colorectal et intérêt de la coloscopie",
      en: "Colorectal cancer prevention and the role of colonoscopy",
    },
    summary: {
      fr: "Le dépistage précoce permet de repérer et de retirer des polypes intestinaux avant qu'ils n'évoluent.",
      en: "Early screening helps detect and remove intestinal polyps before they progress.",
    },
    keyPoints: {
      fr: [
        "Les polypes intestinaux sont le plus souvent asymptomatiques",
        "La coloscopie permet à la fois de les visualiser et de les retirer par polypectomie",
        "Un avis spécialisé est recommandé en cas d'antécédents familiaux ou de symptômes digestifs",
      ],
      en: [
        "Intestinal polyps are most often asymptomatic",
        "Colonoscopy allows both visualization and removal via polypectomy",
        "Specialized advice is recommended in case of family history or digestive symptoms",
      ],
    },
    readTime: { fr: "3 min de lecture", en: "3 min read" },
  },
  {
    id: "understanding-gerd-ulcers",
    category: "understanding-conditions",
    title: {
      fr: "Comprendre le reflux gastro-œsophagien et les ulcères",
      en: "Understanding gastroesophageal reflux and ulcers",
    },
    summary: {
      fr: "Distinguer un reflux fonctionnel d'une atteinte muqueuse nécessite parfois une exploration ciblée.",
      en: "Distinguishing functional reflux from mucosal lesions sometimes requires targeted investigation.",
    },
    keyPoints: {
      fr: [
        "Le RGO se manifeste typiquement par des remontées acides ou des brûlures",
        "Les ulcères gastriques et duodénaux sont confirmés par fibroscopie digestive haute",
        "Des examens fonctionnels (manométrie, pH-métrie) peuvent compléter le bilan si besoin",
      ],
      en: [
        "GERD typically presents with acid regurgitation or heartburn",
        "Gastric and duodenal ulcers are confirmed by upper GI endoscopy",
        "Functional tests (manometry, pH monitoring) can complement the workup when needed",
      ],
    },
    readTime: { fr: "3 min de lecture", en: "3 min read" },
  },
];
