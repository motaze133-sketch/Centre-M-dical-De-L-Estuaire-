import type { Locale } from "@/lib/i18n/config";

export interface ExaminationItem {
  id: string;
  featuredOnHome?: boolean;
  category: "endoscopy" | "imaging" | "functional" | "therapeutic";
  image: string;
  imageAlt: Record<Locale, string>;
  name: Record<Locale, string>;
  shortSummary: Record<Locale, string>;
  definition: Record<Locale, string>;
  objective: Record<Locale, string>;
  indications: Record<Locale, string[]>;
  procedure: Record<Locale, string>;
  preparation: Record<Locale, string>;
  postExam: Record<Locale, string>;
}

export const examinations: ExaminationItem[] = [
  {
    id: "fibroscopie",
    featuredOnHome: true,
    category: "endoscopy",
    image: "/images/examinations/fibroscopie.webp",
    imageAlt: {
      fr: "Endoscope souple utilisé pour la fibroscopie digestive haute",
      en: "Flexible endoscope used for upper gastrointestinal endoscopy",
    },
    name: {
      fr: "Fibroscopie digestive haute",
      en: "Upper GI Endoscopy (Gastroscopy)",
    },
    shortSummary: {
      fr: "Exploration visuelle de l'œsophage, de l'estomac et du duodénum à l'aide d'un endoscope souple.",
      en: "Visual examination of the esophagus, stomach and duodenum using a flexible endoscope.",
    },
    definition: {
      fr: "La fibroscopie digestive haute (ou œso-gastro-duodénoscopie) est un examen endoscopique permettant d'observer directement la muqueuse de l'œsophage, de l'estomac et du début de l'intestin grêle (duodénum).",
      en: "Upper gastrointestinal endoscopy (esophagogastroduodenoscopy) is an endoscopic procedure that allows direct visualization of the lining of the esophagus, stomach and upper small intestine (duodenum).",
    },
    objective: {
      fr: "Identifier d'éventuelles lésions inflammatoires, ulcéreuses ou muqueuses et, si nécessaire, réaliser des prélèvements (biopsies) indolores pour analyse.",
      en: "To identify inflammatory, ulcerative or mucosal lesions and, when necessary, take painless tissue samples (biopsies) for laboratory analysis.",
    },
    indications: {
      fr: [
        "Brûlures d'estomac ou reflux gastro-œsophagien persistant",
        "Douleurs épigastriques ou troubles de la déglutition",
        "Recherche d'ulcères ou d'infection à Helicobacter pylori",
        "Bilan d'une anémie inexpliquée",
      ],
      en: [
        "Persistent heartburn or gastroesophageal reflux",
        "Upper abdominal pain or difficulty swallowing",
        "Evaluation of ulcers or Helicobacter pylori infection",
        "Investigation of unexplained anemia",
      ],
    },
    procedure: {
      fr: "Un tube fin et souple muni d'une caméra miniature est introduit par la bouche après une anesthésie locale pharyngée ou une sédation adaptée. L'examen dure généralement quelques minutes.",
      en: "A thin, flexible tube equipped with a miniature camera is gently passed through the mouth after local throat anesthesia or appropriate sedation. The procedure usually takes only a few minutes.",
    },
    preparation: {
      fr: "Il est généralement demandé d'être strictement à jeun (sans manger ni boire) durant les 6 à 8 heures précédant l'examen. Les consignes précises sont confirmées lors de la prise de rendez-vous.",
      en: "Patients are generally asked to fast strictly (no food or drink) for 6 to 8 hours prior to the procedure. Exact instructions are confirmed when scheduling your appointment.",
    },
    postExam: {
      fr: "Une brève période de repos est observée. Il convient d'attendre la disparition complète de l'engourdissement de la gorge avant de boire ou de manger. En cas de sédation, il est recommandé d'être accompagné.",
      en: "A brief rest period is observed. You should wait until throat numbness wears off completely before eating or drinking. If sedation was used, having someone accompany you home is recommended.",
    },
  },
  {
    id: "coloscopie",
    featuredOnHome: true,
    category: "endoscopy",
    image: "/images/examinations/coloscopie.webp",
    imageAlt: {
      fr: "Salle et colonne vidéo d'endoscopie pour coloscopie",
      en: "Endoscopy video tower and examination room for colonoscopy",
    },
    name: {
      fr: "Coloscopie",
      en: "Colonoscopy",
    },
    shortSummary: {
      fr: "Examen complet de la muqueuse du gros intestin (côlon) et du rectum, à visée diagnostique ou préventive.",
      en: "Complete examination of the lining of the large intestine (colon) and rectum for diagnosis or prevention.",
    },
    definition: {
      fr: "La coloscopie est une exploration endoscopique qui permet d'examiner l'ensemble de la paroi interne du rectum, du côlon et, le cas échéant, de la partie terminale de l'intestin grêle.",
      en: "Colonoscopy is an endoscopic examination that visualizes the entire inner lining of the rectum, colon and, when needed, the terminal portion of the small intestine.",
    },
    objective: {
      fr: "Dépister et prévenir les lésions colorectales, diagnostiquer l'origine de troubles du transit ou de saignements, et retirer d'éventuels polypes.",
      en: "To screen for and prevent colorectal lesions, diagnose the cause of bowel habit changes or bleeding, and remove polyps when present.",
    },
    indications: {
      fr: [
        "Dépistage du cancer colorectal et des polypes intestinaux",
        "Saignements digestifs bas ou présence de sang dans les selles",
        "Diarrhée chronique ou modification récente du transit",
        "Suivi des maladies inflammatoires chroniques de l'intestin",
      ],
      en: [
        "Screening for colorectal cancer and intestinal polyps",
        "Lower gastrointestinal bleeding or blood in the stool",
        "Chronic diarrhea or recent changes in bowel habits",
        "Monitoring of chronic inflammatory bowel diseases",
      ],
    },
    procedure: {
      fr: "L'endoscope souple est introduit par voie naturelle basse, le plus souvent sous sédation pour assurer le confort du patient. L'examen dure en moyenne 20 à 30 minutes.",
      en: "The flexible colonoscope is gently guided through the rectum, usually under sedation for patient comfort. The examination typically lasts 20 to 30 minutes.",
    },
    preparation: {
      fr: "Une préparation colique rigoureuse (régime sans résidus suivi d'une solution de lavage intestinal) est indispensable afin que le côlon soit parfaitement propre. Le protocole détaillé est remis à l'avance.",
      en: "Thorough bowel preparation (a low-residue diet followed by a cleansing solution) is essential so the colon is completely clean. Detailed instructions are provided in advance.",
    },
    postExam: {
      fr: "Après une courte surveillance, le patient peut rentrer accompagné si une sédation a été réalisée. De légers ballonnements transitoires sont possibles dans les heures suivantes.",
      en: "After brief monitoring, patients may return home accompanied if sedation was administered. Mild, temporary bloating may occur for a few hours afterward.",
    },
  },
  {
    id: "echographie-abdominale",
    featuredOnHome: true,
    category: "imaging",
    image: "/images/examinations/echographie-abdominale.webp",
    imageAlt: {
      fr: "Système d'échographie abdominale avec sonde et écran d'imagerie",
      en: "Abdominal ultrasound system with transducer probe and imaging screen",
    },
    name: {
      fr: "Échographie abdominale",
      en: "Abdominal Ultrasound",
    },
    shortSummary: {
      fr: "Imagerie non invasive et indolore utilisant les ultrasons pour explorer les organes abdominaux.",
      en: "Non-invasive, painless ultrasound imaging to evaluate the abdominal organs.",
    },
    definition: {
      fr: "L'échographie abdominale est un examen d'imagerie médicale reposant sur l'utilisation d'ultrasons, sans rayons X, permettant d'observer en temps réel les organes pleins de l'abdomen.",
      en: "Abdominal ultrasound is a radiation-free medical imaging test using sound waves to visualize solid organs inside the abdomen in real time.",
    },
    objective: {
      fr: "Évaluer la morphologie du foie, de la vésicule biliaire, des voies biliaires, du pancréas, de la rate et des reins.",
      en: "To assess the structure of the liver, gallbladder, bile ducts, pancreas, spleen and kidneys.",
    },
    indications: {
      fr: [
        "Douleurs abdominales aiguës ou chroniques",
        "Bilan hépatique perturbé ou suspicion de stéatose",
        "Recherche de calculs biliaires",
        "Surveillance des pathologies chroniques du foie",
      ],
      en: [
        "Acute or chronic abdominal pain",
        "Abnormal liver tests or suspected fatty liver",
        "Evaluation for gallstones",
        "Monitoring of chronic liver conditions",
      ],
    },
    procedure: {
      fr: "Un gel conducteur est appliqué sur la peau de l'abdomen et une sonde est déplacée doucement par le médecin. L'examen est totalement indolore et dure environ 15 à 20 minutes.",
      en: "A conductive gel is applied to the abdomen and a handheld probe is gently moved across the skin. The exam is completely painless and lasts about 15 to 20 minutes.",
    },
    preparation: {
      fr: "Il est souvent recommandé de venir à jeun depuis 4 à 6 heures pour optimiser la visualisation de la vésicule biliaire et limiter les gaz intestinaux.",
      en: "Fasting for 4 to 6 hours prior to the exam is often recommended to optimize visualization of the gallbladder and reduce intestinal gas.",
    },
    postExam: {
      fr: "Aucune précaution particulière n'est requise : le patient peut reprendre immédiatement ses activités et son alimentation habituelles.",
      en: "No special precautions are required; you may immediately resume your normal diet and daily activities.",
    },
  },
  {
    id: "fibroscan",
    featuredOnHome: true,
    category: "imaging",
    image: "/images/examinations/fibroscan.webp",
    imageAlt: {
      fr: "Appareil FibroScan avec sondes M et XL pour l'évaluation non invasive du foie",
      en: "FibroScan device with M and XL probes for non-invasive liver assessment",
    },
    name: {
      fr: "FibroScan",
      en: "FibroScan (Transient Elastography)",
    },
    shortSummary: {
      fr: "Mesure non invasive, rapide et indolore de l'élasticité du foie et de la stéatose hépatique.",
      en: "Non-invasive, rapid and painless measurement of liver stiffness and hepatic steatosis.",
    },
    definition: {
      fr: "Le FibroScan (élastométrie impulsionnelle) est une technologie spécialisée qui mesure la dureté du tissu hépatique par propagation d'une onde mécanique indolore à travers la peau.",
      en: "FibroScan (vibration-controlled transient elastography) is a specialized technology that measures liver tissue stiffness by sending a painless mechanical pulse through the skin.",
    },
    objective: {
      fr: "Quantifier la fibrose hépatique et évaluer le degré de stéatose sans recourir systématiquement à une biopsie du foie.",
      en: "To quantify liver fibrosis and assess steatosis without routinely needing an invasive liver biopsy.",
    },
    indications: {
      fr: [
        "Suivi des hépatites virales B et C",
        "Évaluation de la stéatose hépatique métabolique",
        "Surveillance de la fibrose et dépistage de la cirrhose",
        "Contrôle de l'évolution hépatique au cours d'un traitement",
      ],
      en: [
        "Monitoring of viral hepatitis B and C",
        "Assessment of metabolic fatty liver disease",
        "Fibrosis staging and cirrhosis screening",
        "Tracking liver changes during medical follow-up",
      ],
    },
    procedure: {
      fr: "Le patient est allongé sur le dos, le bras droit relevé. Une sonde est posée entre les côtes au niveau du foie. Une dizaine de mesures rapides sont réalisées en 5 à 10 minutes.",
      en: "The patient lies on their back with the right arm raised. A probe is placed gently between the ribs over the liver. About ten quick measurements are taken in 5 to 10 minutes.",
    },
    preparation: {
      fr: "Un jeûne d'environ 3 heures avant l'examen est recommandé afin d'assurer la fiabilité des mesures.",
      en: "Fasting for approximately 3 hours before the exam is recommended to ensure accurate measurements.",
    },
    postExam: {
      fr: "Examen totalement indolore sans effet secondaire ; la reprise des activités est immédiate.",
      en: "Completely painless with no side effects; normal activities can be resumed immediately.",
    },
  },
  {
    id: "capsule-endoscopique",
    featuredOnHome: true,
    category: "endoscopy",
    image: "/images/examinations/capsule-endoscopique.svg",
    imageAlt: {
      fr: "Illustration pédagogique d'une vidéocapsule endoscopique",
      en: "Educational illustration of a wireless video capsule endoscope",
    },
    name: {
      fr: "Capsule endoscopique",
      en: "Capsule Endoscopy",
    },
    shortSummary: {
      fr: "Exploration de l'intestin grêle par ingestion d'une micro-caméra de la taille d'une gélule.",
      en: "Investigation of the small intestine by swallowing a pill-sized wireless camera.",
    },
    definition: {
      fr: "La vidéocapsule endoscopique est un dispositif miniaturisé contenant une caméra sans fil qui photographie le tube digestif, en particulier l'intestin grêle, difficile d'accès en endoscopie classique.",
      en: "Video capsule endoscopy is a miniaturized wireless camera inside a swallowable capsule that captures images of the digestive tract, especially the small intestine.",
    },
    objective: {
      fr: "Rechercher des saignements occultes, des ulcérations, des lésions vasculaires ou des signes inflammatoires de l'intestin grêle.",
      en: "To investigate obscure GI bleeding, mucosal ulcers, vascular lesions or inflammatory changes in the small bowel.",
    },
    indications: {
      fr: [
        "Anémie ferriprive ou saignement digestif inexpliqué après fibroscopie et coloscopie",
        "Suspicion ou suivi d'une maladie de Crohn de l'intestin grêle",
        "Bilan de certaines maladies cœliaques ou lésions grêliques",
      ],
      en: [
        "Unexplained iron-deficiency anemia or GI bleeding after normal upper/lower endoscopy",
        "Suspected or known small-bowel Crohn's disease",
        "Selected cases of celiac disease or small-bowel lesions",
      ],
    },
    procedure: {
      fr: "La capsule est avalée avec un verre d'eau et transmet des images à un boîtier enregistreur porté à la ceinture pendant plusieurs heures, avant d'être éliminée naturellement.",
      en: "The capsule is swallowed with water and transmits images to a small belt-worn recorder over several hours before being passed naturally.",
    },
    preparation: {
      fr: "Un jeûne et parfois une préparation légère sont nécessaires la veille et le matin de l'examen selon le protocole médical remis.",
      en: "Fasting and sometimes a light bowel preparation are required the day before and morning of the exam according to the medical protocol.",
    },
    postExam: {
      fr: "Une alimentation légère est reprise progressivement selon les consignes. L'enregistreur est restitué au centre pour analyse des images.",
      en: "A light diet is resumed gradually as instructed. The recorder is returned to the center for image interpretation.",
    },
  },
  {
    id: "manometrie-oesophagienne",
    featuredOnHome: true,
    category: "functional",
    image: "/images/examinations/manometrie-oesophagienne.webp",
    imageAlt: {
      fr: "Équipement de manométrie œsophagienne haute résolution",
      en: "High-resolution esophageal manometry equipment",
    },
    name: {
      fr: "Manométrie œsophagienne",
      en: "Esophageal Manometry",
    },
    shortSummary: {
      fr: "Évaluation précise des contractions musculaires de l'œsophage et de ses sphincters.",
      en: "Precise assessment of esophageal muscle contractions and sphincter function.",
    },
    definition: {
      fr: "La manométrie œsophagienne est une exploration fonctionnelle qui mesure les pressions exercées tout au long de l'œsophage lors de la déglutition.",
      en: "Esophageal manometry is a functional test that measures the pressure and coordination of esophageal muscle contractions during swallowing.",
    },
    objective: {
      fr: "Analyser la motricité œsophagienne et le fonctionnement du sphincter inférieur de l'œsophage.",
      en: "To evaluate esophageal motility and the function of the lower esophageal sphincter.",
    },
    indications: {
      fr: [
        "Difficultés à avaler (dysphagie) sans obstacle visible à la fibroscopie",
        "Douleurs thoraciques d'origine non cardiaque",
        "Bilan préopératoire d'un reflux gastro-œsophagien",
        "Suspicion d'achalasie ou de troubles moteurs de l'œsophage",
      ],
      en: [
        "Difficulty swallowing (dysphagia) without a visible obstruction on endoscopy",
        "Non-cardiac chest pain",
        "Pre-operative evaluation of gastroesophageal reflux",
        "Suspected achalasia or esophageal motility disorders",
      ],
    },
    procedure: {
      fr: "Une sonde fine équipée de capteurs de pression est introduite par une narine jusqu'à l'estomac après anesthésie locale. Le patient avale de petites gorgées d'eau pendant l'enregistrement.",
      en: "A thin catheter with pressure sensors is gently passed through the nose into the stomach after local anesthesia. The patient swallows small sips of water during recording.",
    },
    preparation: {
      fr: "Il est demandé d'être à jeun depuis au moins 6 heures et d'adapter certains traitements selon l'avis du médecin.",
      en: "Fasting for at least 6 hours is required, and certain medications may be adjusted as advised by the physician.",
    },
    postExam: {
      fr: "La sonde est retirée dès la fin de l'examen. Le patient peut reprendre immédiatement ses activités habituelles.",
      en: "The catheter is removed immediately after the test. Normal activities can be resumed right away.",
    },
  },
  {
    id: "ph-metrie-oesophagienne",
    category: "functional",
    image: "/images/examinations/ph-metrie-oesophagienne.svg",
    imageAlt: {
      fr: "Illustration pédagogique du dispositif de pH-métrie œsophagienne 24h",
      en: "Educational illustration of 24-hour esophageal pH monitoring",
    },
    name: {
      fr: "pH-métrie œsophagienne",
      en: "Esophageal pH Monitoring",
    },
    shortSummary: {
      fr: "Mesure continue de l'acidité dans l'œsophage pour caractériser le reflux gastro-œsophagien.",
      en: "Continuous measurement of esophageal acidity to evaluate gastroesophageal reflux.",
    },
    definition: {
      fr: "La pH-métrie œsophagienne consiste à enregistrer les variations du pH dans le bas de l'œsophage sur une durée prolongée (généralement 24 heures).",
      en: "Esophageal pH monitoring records acid exposure in the lower esophagus over an extended period (typically 24 hours).",
    },
    objective: {
      fr: "Quantifier la fréquence et la durée des épisodes de reflux acide et vérifier leur correspondance avec les symptômes ressentis.",
      en: "To quantify the frequency and duration of acid reflux episodes and correlate them with symptoms.",
    },
    indications: {
      fr: [
        "Symptômes de reflux persistants malgré un traitement",
        "Manifestations atypiques (toux chronique, gêne pharyngée)",
        "Bilan avant une éventuelle chirurgie anti-reflux",
      ],
      en: [
        "Persistent reflux symptoms despite medication",
        "Atypical symptoms (chronic cough, throat discomfort)",
        "Evaluation prior to potential anti-reflux surgery",
      ],
    },
    procedure: {
      fr: "Un capteur très fin est positionné dans l'œsophage par voie nasale et relié à un boîtier discret porté pendant 24 heures pendant les activités quotidiennes normales.",
      en: "A very thin sensor is placed in the esophagus via the nose and connected to a compact recorder worn for 24 hours during normal daily activities.",
    },
    preparation: {
      fr: "Un jeûne de 6 heures est nécessaire avant la pose. Certains médicaments antiacides peuvent être interrompus temporairement sur indication médicale.",
      en: "A 6-hour fast is needed before placement. Certain acid-suppressing medications may be paused temporarily per medical instructions.",
    },
    postExam: {
      fr: "Le retrait du capteur est rapide et indolore après 24 heures, avec reprise immédiate de la vie normale.",
      en: "Removal after 24 hours is quick and painless, with immediate return to normal routine.",
    },
  },
  {
    id: "echo-endoscopie",
    category: "endoscopy",
    image: "/images/examinations/echo-endoscopie.webp",
    imageAlt: {
      fr: "Unité d'écho-endoscopie médicale et sonde radiale",
      en: "Medical endoscopic ultrasound processor and radial probe",
    },
    name: {
      fr: "Écho-endoscopie",
      en: "Endoscopic Ultrasound (EUS)",
    },
    shortSummary: {
      fr: "Association de l'endoscopie et de l'échographie haute résolution pour explorer parois et pancréas.",
      en: "Combination of endoscopy and high-resolution ultrasound to examine digestive walls and the pancreas.",
    },
    definition: {
      fr: "L'écho-endoscopie couple un endoscope souple et une sonde d'échographie miniature placée directement à l'intérieur du tube digestif.",
      en: "Endoscopic ultrasound combines a flexible endoscope with a miniature ultrasound probe positioned directly inside the digestive tract.",
    },
    objective: {
      fr: "Obtenir des images très précises des couches de la paroi digestive, des voies biliaires, du pancréas et des ganglions voisins.",
      en: "To obtain high-resolution images of the digestive tract wall layers, bile ducts, pancreas and nearby lymph nodes.",
    },
    indications: {
      fr: [
        "Exploration des pathologies pancréatiques",
        "Bilan des voies biliaires et recherche de micro-calculs",
        "Caractérisation de lésions sous-muqueuses de l'œsophage, de l'estomac ou du rectum",
      ],
      en: [
        "Investigation of pancreatic conditions",
        "Assessment of the bile ducts and small stones",
        "Characterization of submucosal lesions of the esophagus, stomach or rectum",
      ],
    },
    procedure: {
      fr: "L'examen se déroule sous sédation dans des conditions proches d'une fibroscopie ou d'une coloscopie selon la zone explorée.",
      en: "The procedure is performed under sedation in conditions similar to an upper endoscopy or colonoscopy depending on the area examined.",
    },
    preparation: {
      fr: "Un jeûne strict d'au moins 6 à 8 heures est indispensable avant une exploration haute.",
      en: "Strict fasting for at least 6 to 8 hours is required prior to an upper GI EUS.",
    },
    postExam: {
      fr: "Une surveillance post-sédation est assurée avant la sortie accompagnée.",
      en: "Post-sedation monitoring is provided before discharge with an accompanying adult.",
    },
  },
  {
    id: "test-respiratoire-hydrogene",
    category: "functional",
    image: "/images/examinations/test-respiratoire-hydrogene.webp",
    imageAlt: {
      fr: "Analyseur médical pour test respiratoire à l'hydrogène",
      en: "Medical analyzer for hydrogen breath testing",
    },
    name: {
      fr: "Test respiratoire à l'hydrogène",
      en: "Hydrogen Breath Test",
    },
    shortSummary: {
      fr: "Test non invasif d'analyse de l'air expiré pour explorer intolérances et pullulation bactérienne.",
      en: "Non-invasive breath analysis to investigate food intolerances and bacterial overgrowth.",
    },
    definition: {
      fr: "Le test respiratoire à l'hydrogène mesure la concentration d'hydrogène dans l'air expiré après l'ingestion d'un substrat sucré spécifique.",
      en: "The hydrogen breath test measures hydrogen levels in exhaled breath after ingesting a specific sugar solution.",
    },
    objective: {
      fr: "Détecter une malabsorption (comme l'intolérance au lactose) ou une pullulation bactérienne de l'intestin grêle.",
      en: "To detect carbohydrate malabsorption (such as lactose intolerance) or small intestinal bacterial overgrowth (SIBO).",
    },
    indications: {
      fr: [
        "Ballonnements abdominaux chroniques",
        "Suspicion d'intolérance au lactose ou au fructose",
        "Troubles du transit inexpliqués",
      ],
      en: [
        "Chronic abdominal bloating",
        "Suspected lactose or fructose intolerance",
        "Unexplained bowel habit disturbances",
      ],
    },
    procedure: {
      fr: "Le patient souffle dans un appareil à intervalles réguliers pendant 2 à 3 heures après avoir bu la solution test.",
      en: "The patient breathes into a collection device at regular intervals over 2 to 3 hours after drinking the test solution.",
    },
    preparation: {
      fr: "Un jeûne strict depuis la veille au soir, un régime pauvre en fibres fermentescibles la veille et l'absence d'antibiotiques récents sont requis.",
      en: "Overnight fasting, a low-fermentable diet the day before, and avoiding recent antibiotics are required.",
    },
    postExam: {
      fr: "Aucune restriction particulière après la fin du test.",
      en: "No special restrictions once the test is completed.",
    },
  },
  {
    id: "biopsies-digestives",
    category: "therapeutic",
    image: "/images/examinations/biopsies-digestives.svg",
    imageAlt: {
      fr: "Illustration pédagogique de pince à biopsie et flacons de prélèvement",
      en: "Educational illustration of biopsy forceps and specimen vials",
    },
    name: {
      fr: "Biopsies digestives",
      en: "Digestive Biopsies",
    },
    shortSummary: {
      fr: "Prélèvements ciblés et indolores de la muqueuse digestive réalisés au cours d'une endoscopie.",
      en: "Targeted, painless tissue sampling of the digestive lining performed during endoscopy.",
    },
    definition: {
      fr: "Les biopsies digestives consistent à prélever de très petits fragments de muqueuse à l'aide d'une pince passant à travers l'endoscope.",
      en: "Digestive biopsies involve taking tiny mucosal tissue samples using forceps passed through the endoscope.",
    },
    objective: {
      fr: "Permettre une analyse anatomopathologique microscopique afin de poser un diagnostic précis (inflammation, infection, maladie cœliaque, lésion cellulaire).",
      en: "To allow microscopic pathology analysis for accurate diagnosis (inflammation, infection, celiac disease, cellular changes).",
    },
    indications: {
      fr: [
        "Recherche d'Helicobacter pylori",
        "Diagnostic de la maladie cœliaque ou des maladies inflammatoires",
        "Analyse de toute anomalie muqueuse ou polype",
      ],
      en: [
        "Testing for Helicobacter pylori",
        "Diagnosis of celiac disease or inflammatory bowel conditions",
        "Evaluation of mucosal abnormalities or polyps",
      ],
    },
    procedure: {
      fr: "Réalisées directement pendant la fibroscopie ou la coloscopie, les biopsies sont totalement indolores car la muqueuse digestive est insensible à la pince.",
      en: "Performed directly during gastroscopy or colonoscopy, biopsies are painless because the digestive lining lacks pain fibers for superficial sampling.",
    },
    preparation: {
      fr: "La préparation est celle de l'examen endoscopique associé ; la gestion éventuelle des traitements anticoagulants est vérifiée au préalable.",
      en: "Preparation matches that of the associated endoscopic procedure; any blood-thinning medications are reviewed beforehand.",
    },
    postExam: {
      fr: "Les consignes suivent celles de l'endoscopie pratiquée. Les résultats d'analyse sont transmis dès réception par le laboratoire.",
      en: "Post-procedure instructions follow those of the endoscopy performed. Pathology results are shared as soon as available.",
    },
  },
  {
    id: "polypectomie",
    category: "therapeutic",
    image: "/images/examinations/polypectomie.svg",
    imageAlt: {
      fr: "Illustration pédagogique de l'ablation endoscopique d'un polype",
      en: "Educational illustration of endoscopic polyp removal",
    },
    name: {
      fr: "Polypectomie",
      en: "Polypectomy",
    },
    shortSummary: {
      fr: "Ablation endoscopique de polypes digestifs afin de prévenir leur évolution.",
      en: "Endoscopic removal of digestive polyps to prevent progression.",
    },
    definition: {
      fr: "La polypectomie est un acte endoscopique thérapeutique qui permet de sectionner et de retirer un polype présent sur la paroi du tube digestif (le plus souvent du côlon).",
      en: "Polypectomy is a therapeutic endoscopic procedure used to remove a polyp from the lining of the digestive tract (most commonly the colon).",
    },
    objective: {
      fr: "Retirer intégralement les polypes détectés et les analyser en laboratoire pour prévenir le risque de transformation.",
      en: "To completely remove detected polyps and submit them for pathology analysis to reduce future cancer risk.",
    },
    indications: {
      fr: [
        "Découverte d'un ou plusieurs polypes lors d'une coloscopie ou d'une fibroscopie",
        "Prévention secondaire du cancer colorectal",
      ],
      en: [
        "Discovery of one or more polyps during colonoscopy or upper endoscopy",
        "Prevention of colorectal cancer",
      ],
    },
    procedure: {
      fr: "Le geste est effectué durant l'endoscopie à l'aide d'une pince ou d'une anse diathermique sans aucune incision chirurgicale.",
      en: "Performed during the endoscopy using forceps or a wire snare without any surgical incision.",
    },
    preparation: {
      fr: "Identique à celle de l'endoscopie. Une attention particulière est portée aux antécédents hémorragiques et aux traitements anticoagulants ou antiagrégants.",
      en: "Same as the underlying endoscopy. Special attention is given to bleeding history and blood-thinning medications.",
    },
    postExam: {
      fr: "Une surveillance adaptée et des consignes alimentaires ou de reprise d'effort sont précisées selon la taille et le nombre de polypes retirés.",
      en: "Tailored monitoring and dietary or activity guidance are provided depending on the size and number of polyps removed.",
    },
  },
  {
    id: "dilatation-endoscopique",
    category: "therapeutic",
    image: "/images/examinations/dilatation-endoscopique.svg",
    imageAlt: {
      fr: "Illustration pédagogique d'une dilatation endoscopique par ballonnet",
      en: "Educational illustration of endoscopic balloon dilation",
    },
    name: {
      fr: "Dilatation endoscopique",
      en: "Endoscopic Dilation",
    },
    shortSummary: {
      fr: "Élargissement ciblé d'un rétrécissement (sténose) du tube digestif par voie endoscopique.",
      en: "Targeted widening of a narrowing (stricture) in the digestive tract via endoscopy.",
    },
    definition: {
      fr: "La dilatation endoscopique est une intervention utilisant un ballonnet ou une bougie introduite sous contrôle endoscopique pour élargir un segment digestif rétréci.",
      en: "Endoscopic dilation uses a specialized balloon or dilator guided via endoscopy to widen a narrowed segment of the digestive tract.",
    },
    objective: {
      fr: "Restaurer un passage alimentaire ou digestif confortable et soulager les symptômes d'obstruction.",
      en: "To restore comfortable passage of food or digestive contents and relieve obstruction symptoms.",
    },
    indications: {
      fr: [
        "Sténose œsophagienne bénigne ou post-inflammatoire",
        "Rétrécissement digestif entraînant une gêne à la déglutition ou au transit",
      ],
      en: [
        "Benign or post-inflammatory esophageal stricture",
        "Digestive narrowing causing swallowing or transit difficulties",
      ],
    },
    procedure: {
      fr: "Réalisée sous sédation au cours d'une endoscopie, la dilatation est contrôlée visuellement en temps réel.",
      en: "Performed under sedation during endoscopy, the dilation is visually monitored in real time.",
    },
    preparation: {
      fr: "Jeûne strict et bilan médical préalable selon la localisation du rétrécissement.",
      en: "Strict fasting and prior medical assessment depending on the stricture location.",
    },
    postExam: {
      fr: "Une reprise progressive de l'alimentation liquide puis molle est généralement conseillée après surveillance.",
      en: "A gradual return to liquids and then soft foods is generally advised following observation.",
    },
  },
  {
    id: "hemostase-endoscopique",
    category: "therapeutic",
    image: "/images/examinations/hemostase-endoscopique.svg",
    imageAlt: {
      fr: "Illustration pédagogique d'une hémostase endoscopique par clip",
      en: "Educational illustration of endoscopic hemostasis clip application",
    },
    name: {
      fr: "Hémostase endoscopique",
      en: "Endoscopic Hemostasis",
    },
    shortSummary: {
      fr: "Traitement endoscopique ciblé visant à stopper un saignement actif du tube digestif.",
      en: "Targeted endoscopic treatment to stop active bleeding in the digestive tract.",
    },
    definition: {
      fr: "L'hémostase endoscopique regroupe différentes techniques (pose de clips, coagulation ou injection locale) réalisées par endoscopie pour contrôler une hémorragie digestive.",
      en: "Endoscopic hemostasis encompasses techniques (clips, thermal coagulation or local injection) performed via endoscopy to control gastrointestinal bleeding.",
    },
    objective: {
      fr: "Arrêter rapidement un saignement muqueux ou vasculaire et prévenir sa récidive.",
      en: "To rapidly stop mucosal or vascular bleeding and prevent rebleeding.",
    },
    indications: {
      fr: [
        "Ulcère hémorragique gastrique ou duodénal",
        "Saignement après polypectomie ou lésion vasculaire digestive",
      ],
      en: [
        "Bleeding gastric or duodenal ulcer",
        "Post-polypectomy bleeding or digestive vascular lesions",
      ],
    },
    procedure: {
      fr: "Le médecin applique le traitement hémostatique directement sur la zone qui saigne à travers le canal de l'endoscope.",
      en: "The physician applies hemostatic therapy directly to the bleeding site through the endoscope channel.",
    },
    preparation: {
      fr: "Selon le contexte clinique, la préparation et la stabilisation du patient sont assurées avant l'acte.",
      en: "Depending on the clinical context, preparation and patient stabilization are ensured prior to the procedure.",
    },
    postExam: {
      fr: "Une surveillance clinique attentive et des consignes spécifiques sont communiquées au patient et à son entourage.",
      en: "Close clinical monitoring and specific follow-up instructions are provided to the patient and family.",
    },
  },
];
