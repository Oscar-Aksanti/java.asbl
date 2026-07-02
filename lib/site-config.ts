export const siteConfig = {
  name: "JAVA",
  fullName: "Jeune Amour Vision Actions (JAVA)",
  legalForm:
    "Association Sans But Lucratif (ASBL), apolitique, à durée indéterminée",
  founded: "09 novembre 2018",
  slogan: "Sauvons des vies",
  mission:
    "Créer une dynamique multisectorielle pour la promotion d'un environnement sain, et contribuer au développement social, économique, intellectuel, moral et culturel des communautés du Kasaï-Central.",
  url: "https://java-asbl.org",
  email: "javaasbl@gmail.com",
  emailSecondary: "noelbaleke@gmail.com",
  phone: "+243 991 511 142",
  phoneHref: "+243991511142",
  facebook:
    "https://web.facebook.com/profile.php?id=61583362088423",
  address: {
    street: "Avenue Likasi",
    city: "Kananga",
    province: "Kasaï-Central",
    country: "République Démocratique du Congo",
    lat: -5.895173,
    lng: 22.408588,
  },
} as const;

export const objectifs = [
  "Encadrer, former et accompagner les jeunes dans tous les domaines de la vie",
  "Promouvoir le civisme et l'engagement citoyen",
  "Lutter contre toute forme de discrimination pour la paix et le changement social",
  "Renforcer les partenariats avec les ONG et les autorités locales",
  "Prévenir les violences basées sur le genre et promouvoir les droits des femmes",
  "Faire avancer une éducation de qualité pour tous",
  "Renforcer la sécurité alimentaire et la gestion environnementale",
  "Assister les populations vulnérables",
  "Contribuer au développement durable des communautés",
];

export type ValeurItem = {
  slug: string;
  titre: string;
  description: string;
  icon:
    | "Landmark"
    | "Heart"
    | "HandHeart"
    | "Users"
    | "Rocket"
    | "Hammer"
    | "Sparkles"
    | "ShieldCheck";
};

export const valeurs: ValeurItem[] = [
  {
    slug: "civisme",
    titre: "Le civisme",
    description:
      "Le respect des lois, des institutions et du bien commun, pour bâtir des communautés responsables et engagées dans la vie citoyenne du Kasaï-Central.",
    icon: "Landmark",
  },
  {
    slug: "amour",
    titre: "L'amour",
    description:
      "Le socle de l'action de JAVA : un attachement sincère au bien-être d'autrui, qui guide chaque intervention auprès des communautés accompagnées.",
    icon: "Heart",
  },
  {
    slug: "esprit-de-partage",
    titre: "L'esprit de partage",
    description:
      "La mise en commun des savoirs, des ressources et des expériences, pour que chaque avancée profite au plus grand nombre.",
    icon: "HandHeart",
  },
  {
    slug: "inclusion",
    titre: "L'inclusion",
    description:
      "Aucune personne n'est laissée de côté : femmes, jeunes, populations vulnérables sont associés à la conception et à la mise en œuvre des actions.",
    icon: "Users",
  },
  {
    slug: "esprit-entrepreneuriat",
    titre: "L'esprit d'entrepreneuriat",
    description:
      "L'encouragement à l'initiative économique et à l'autonomisation, pour transformer les idées en activités durables et génératrices de revenus.",
    icon: "Rocket",
  },
  {
    slug: "travail",
    titre: "Le travail",
    description:
      "La rigueur et la persévérance dans l'effort collectif, condition indispensable à des résultats durables sur le terrain.",
    icon: "Hammer",
  },
  {
    slug: "bienveillance",
    titre: "La bienveillance",
    description:
      "Une attention sincère portée à chaque personne rencontrée, dans l'écoute et le respect de sa dignité.",
    icon: "Sparkles",
  },
  {
    slug: "integrite",
    titre: "L'intégrité",
    description:
      "La transparence et l'honnêteté dans la gestion de l'association et de ses partenariats, gages de confiance durable.",
    icon: "ShieldCheck",
  },
];

export type Programme = {
  slug: string;
  titre: string;
  resume: string;
  contenu: string[];
  coverImage: string;
  images: { src: string; alt: string }[];
};

export const programmes: Programme[] = [
  {
    slug: "entrepreneuriat",
    titre: "Entrepreneuriat",
    resume:
      "Lancement du programme AVECJAVA2026, une Association Villageoise d'Épargne et de Crédit pour renforcer l'autonomie économique des communautés.",
    contenu: [
      "JAVA a lancé le programme AVECJAVA2026, une Association Villageoise d'Épargne et de Crédit (AVEC), avec pour objectif de transformer les activités génératrices de revenus (AGR) en véritables fondations économiques.",
      "Le programme vise à renforcer les capacités financières des participants, à instaurer une discipline d'épargne et une gestion financière rigoureuse, et à former des relais experts en inclusion financière au sein des communautés.",
      "La vision de JAVA est de faire passer les communautés d'une économie de subsistance à une économie formelle, en les préparant à comprendre les mécanismes de crédit, la rentabilité et la gestion de fonds.",
    ],
    coverImage: "/images/programs/entrepreneuriat/avecjava2026.jpg",
    images: [
      {
        src: "/images/programs/entrepreneuriat/avecjava2026.jpg",
        alt: "Lancement du programme AVECJAVA2026, association villageoise d'épargne et de crédit",
      },
      {
        src: "/images/programs/entrepreneuriat/avec-2023.jpg",
        alt: "Réunion d'une association villageoise d'épargne et de crédit soutenue par JAVA",
      },
      {
        src: "/images/programs/entrepreneuriat/bureau-avec-2023.jpg",
        alt: "Bureau d'une association villageoise d'épargne et de crédit (AVEC) accompagnée par JAVA",
      },
    ],
  },
  {
    slug: "secal",
    titre: "SECAL — Sécurité Alimentaire",
    resume:
      "Programme intégré de lutte contre l'insécurité alimentaire et de renforcement de la résilience des communautés vulnérables de Kananga, Luiza, Tshilumba, Idjwi et Kalehe.",
    contenu: [
      "SECAL est un programme intégré de lutte contre l'insécurité alimentaire et de renforcement de la résilience des communautés vulnérables, à travers des approches participatives centrées sur les moyens de subsistance.",
      "Les activités couvrent la production agricole (cultures vivrières, maraîchage) et l'élevage de petit et moyen bétail, dans les zones d'intervention de Kananga, Luiza, Tshilumba, Idjwi et Kalehe.",
      "Le programme renforce les capacités techniques, pratiques et organisationnelles des organisations paysannes (OP) et associations d'éleveurs : agriculture durable, santé animale, conservation des produits et gestion communautaire, à travers une formation en cascade assurant un transfert de compétences durable.",
      "L'objectif est de réduire l'insécurité alimentaire à court terme tout en s'attaquant aux causes structurelles à long terme, contribuant ainsi à l'Objectif de Développement Durable n°2 « Faim Zéro ».",
    ],
    coverImage: "/images/programs/secal/terrain-1.jpg",
    images: [
      {
        src: "/images/programs/secal/dibaya-1.jpg",
        alt: "Activité de sécurité alimentaire du programme SECAL à Dibaya",
      },
      {
        src: "/images/programs/secal/dibaya-2.jpg",
        alt: "Membres d'une organisation paysanne à Dibaya dans le cadre du programme SECAL",
      },
      {
        src: "/images/programs/secal/kazumbu-formation-1.jpg",
        alt: "Formation des organisations paysannes à Kazumbu, programme SECAL",
      },
      {
        src: "/images/programs/secal/kazumbu-formation-2.jpg",
        alt: "Séance de formation en agriculture durable à Kazumbu",
      },
      {
        src: "/images/programs/secal/terrain-1.jpg",
        alt: "Visite de terrain du programme SECAL dans une zone d'intervention",
      },
      {
        src: "/images/programs/secal/terrain-2.jpg",
        alt: "Champ cultivé dans le cadre du programme de sécurité alimentaire SECAL",
      },
      {
        src: "/images/programs/secal/terrain-3.jpg",
        alt: "Membres d'une association d'éleveurs accompagnée par le programme SECAL",
      },
      {
        src: "/images/programs/secal/terrain-4.jpg",
        alt: "Activité communautaire de production agricole soutenue par SECAL",
      },
      {
        src: "/images/programs/secal/terrain-5.jpg",
        alt: "Encadrement technique d'une organisation paysanne sur le terrain",
      },
    ],
  },
  {
    slug: "education",
    titre: "Éducation",
    resume:
      "JAVA participe activement au cluster éducation de la région pour améliorer l'accès et la qualité de l'éducation au Kasaï-Central.",
    contenu: [
      "JAVA participe activement au cluster éducation de la région, avec des réunions de coordination régulières visant à améliorer l'accès et la qualité de l'éducation pour les enfants et les jeunes du Kasaï-Central.",
      "Ces rencontres rassemblent les acteurs de l'éducation autour d'objectifs communs et permettent de partager les bonnes pratiques et les besoins identifiés sur le terrain.",
      "Un rapport de réunion du cluster éducation, retraçant les échanges et les décisions prises, est disponible auprès de JAVA.",
    ],
    coverImage: "/images/programs/education/education-1.jpg",
    images: [
      {
        src: "/images/programs/education/education-1.jpg",
        alt: "Réunion de coordination du cluster éducation à laquelle participe JAVA",
      },
      {
        src: "/images/programs/education/education-2.jpg",
        alt: "Participants à une session du cluster éducation du Kasaï-Central",
      },
      {
        src: "/images/programs/education/education-3.jpg",
        alt: "Échanges entre acteurs de l'éducation lors d'une réunion du cluster",
      },
    ],
  },
  {
    slug: "sante-nutrition-wash",
    titre: "Santé, Nutrition & WASH",
    resume:
      "Sensibilisation à l'hygiène des mains et à la prévention des maladies diarrhéiques au Centre de santé méthodiste de Kananga.",
    contenu: [
      "Le 26 mars 2026, JAVA a organisé une séance de sensibilisation à l'hygiène des mains et à la prévention des maladies diarrhéiques au Centre de santé méthodiste de Kananga, à destination des mamans venues en consultation préscolaire avec leurs enfants.",
      "La séance a été animée par le Dr Bernard, avec l'appui de Mmes Laurène Pelenge et Florence. Les moments clés du lavage des mains ont été rappelés : avant de préparer les repas, avant de nourrir les enfants, après être allé aux toilettes, après avoir nettoyé un enfant et après avoir manipulé des déchets.",
      "Les mamans présentes ont activement participé, posé des questions et partagé leurs expériences ; des démonstrations pratiques de lavage des mains ont également été réalisées.",
    ],
    coverImage: "/images/programs/sante/hygiene-1.jpg",
    images: Array.from({ length: 13 }, (_, i) => ({
      src: `/images/programs/sante/hygiene-${i + 1}.jpg`,
      alt: "Séance de sensibilisation à l'hygiène des mains au Centre de santé méthodiste de Kananga",
    })),
  },
  {
    slug: "environnement",
    titre: "Environnement",
    resume:
      "Sensibilisation des communautés à la protection de leur cadre de vie naturel, dans le cadre de la mission de développement durable de JAVA.",
    contenu: [
      "L'environnement désigne l'ensemble des éléments naturels, culturels et sociaux qui entourent un individu ou une espèce et influencent leur vie et leurs activités.",
      "JAVA sensibilise les communautés du Kasaï-Central à la protection de leur cadre de vie naturel, dans le cadre de sa mission de développement durable et de renforcement de la gestion environnementale.",
    ],
    coverImage: "/images/about/fleur-environnement.jpg",
    images: [
      {
        src: "/images/about/fleur-environnement.jpg",
        alt: "Fleur illustrant la sensibilisation à la protection de l'environnement menée par JAVA",
      },
    ],
  },
];

export type Actualite = {
  slug: string;
  titre: string;
  date: string;
  resume: string;
  contenu: string[];
  image: string;
  imageAlt: string;
};

export const actualites: Actualite[] = [
  {
    slug: "lancement-avecjava2026",
    titre: "Lancement du programme AVECJAVA2026",
    date: "2026-01-15",
    resume:
      "JAVA lance AVECJAVA2026, une Association Villageoise d'Épargne et de Crédit pour renforcer l'autonomie économique des communautés.",
    contenu: [
      "JAVA a lancé le programme AVECJAVA2026, une Association Villageoise d'Épargne et de Crédit (AVEC), avec pour objectif de transformer les activités génératrices de revenus (AGR) en véritables fondations économiques.",
      "Le programme vise à renforcer les capacités financières des participants, instaurer une discipline d'épargne et une gestion financière rigoureuse, et former des relais experts en inclusion financière.",
      "À terme, JAVA souhaite faire passer les communautés d'une économie de subsistance à une économie formelle, en les préparant à comprendre les mécanismes de crédit, la rentabilité et la gestion de fonds.",
    ],
    image: "/images/programs/entrepreneuriat/avecjava2026.jpg",
    imageAlt: "Lancement du programme AVECJAVA2026, association villageoise d'épargne et de crédit",
  },
  {
    slug: "signature-charte-coa-hdp",
    titre: "Signature de la charte COA-HDP",
    date: "2026-02-03",
    resume:
      "JAVA a signé la charte COA-HDP le 3 février 2026 à Kananga, formalisant son engagement collaboratif avec les acteurs humanitaires et de développement.",
    contenu: [
      "Le 3 février 2026, JAVA a signé la charte COA-HDP à Kananga, une étape importante dans le renforcement de ses partenariats avec les acteurs humanitaires et de développement.",
      "Le Coordinateur et l'Assistant de JAVA ont participé aux sessions de travail collaboratif portant sur l'élaboration et la formalisation de la charte.",
      "Cette signature illustre la volonté de JAVA de s'inscrire dans une dynamique de coordination et de collaboration au service des communautés du Kasaï-Central.",
    ],
    image: "/images/partners/coa-hdp-signature-1.jpg",
    imageAlt: "Signature de la charte COA-HDP par les représentants de JAVA à Kananga",
  },
  {
    slug: "sensibilisation-hygiene-des-mains",
    titre: "Séance de sensibilisation à l'hygiène des mains",
    date: "2026-03-26",
    resume:
      "JAVA a organisé une séance de sensibilisation à l'hygiène des mains au Centre de santé méthodiste de Kananga pour les mamans en consultation préscolaire.",
    contenu: [
      "Le 26 mars 2026, JAVA a organisé une séance de sensibilisation à l'hygiène des mains et à la prévention des maladies diarrhéiques au Centre de santé méthodiste de Kananga, à destination des mamans venues en consultation préscolaire avec leurs enfants.",
      "Animée par le Dr Bernard, avec l'appui de Mmes Laurène Pelenge et Florence, la séance a rappelé les moments clés du lavage des mains : avant de préparer les repas, avant de nourrir les enfants, après être allé aux toilettes, après avoir nettoyé un enfant, et après avoir manipulé des déchets.",
      "Les mamans présentes ont activement participé, posé des questions et partagé leurs expériences ; des démonstrations pratiques ont également été réalisées.",
    ],
    image: "/images/programs/sante/hygiene-1.jpg",
    imageAlt: "Séance de sensibilisation à l'hygiène des mains au Centre de santé méthodiste de Kananga",
  },
  {
    slug: "reunion-cluster-education",
    titre: "Réunion du cluster éducation",
    date: "2026-04-10",
    resume:
      "JAVA participe activement au cluster éducation de la région, avec des réunions de coordination régulières pour améliorer l'accès à l'éducation.",
    contenu: [
      "JAVA a pris part à une nouvelle réunion du cluster éducation de la région, un espace de coordination régulier entre les acteurs engagés pour l'accès et la qualité de l'éducation au Kasaï-Central.",
      "Ces rencontres permettent d'harmoniser les interventions, de partager les bonnes pratiques et d'identifier les besoins prioritaires des écoles et communautés.",
      "Un rapport de cette réunion est disponible auprès de JAVA pour les partenaires intéressés.",
    ],
    image: "/images/programs/education/education-1.jpg",
    imageAlt: "Réunion de coordination du cluster éducation à laquelle participe JAVA",
  },
];

export const partenaires = [
  {
    nom: "FAO",
    description:
      "Organisation des Nations Unies pour l'alimentation et l'agriculture. Le partenariat « FAO-JAVA » soutient les actions de sécurité alimentaire et de développement agricole menées par JAVA au Kasaï-Central.",
    image: "/images/partners/fao-visite.jpg",
    imageAlt: "Visite d'une délégation de la FAO dans le cadre du partenariat FAO-JAVA",
  },
  {
    nom: "COA-HDP",
    description:
      "JAVA a signé la charte COA-HDP le 3 février 2026 à Kananga. Le Coordinateur et l'Assistant de JAVA ont participé aux sessions de travail collaboratif portant sur l'élaboration et la formalisation de la charte.",
    logo: "/images/partners/logo-coa-hdp.jpg",
    images: [
      "/images/partners/coa-hdp-signature-1.jpg",
      "/images/partners/coa-hdp-signature-2.jpg",
      "/images/partners/coa-hdp-signature-3.jpg",
      "/images/partners/coa-hdp-signature-4.jpg",
    ],
  },
];

export const bureaux = [
  {
    nom: "Bureau de Kananga (siège social)",
    description:
      "Siège social de JAVA, situé Avenue Likasi à Kananga, dans la province du Kasaï-Central.",
    image: "/images/offices/bureau-general.jpg",
    imageAlt: "Bureau du siège social de JAVA à Kananga",
  },
  {
    nom: "Bureau de Luiza",
    description:
      "Bureau secondaire de JAVA à Luiza, appuyant la mise en œuvre des programmes dans la région.",
    image: "/images/offices/bureau-luiza.jpg",
    imageAlt: "Bureau de JAVA à Luiza",
  },
];

export const gouvernance = [
  {
    niveau: "Assemblée Générale",
    description:
      "Instance suprême de l'association, elle définit les grandes orientations de JAVA et veille au respect de sa mission et de ses valeurs.",
  },
  {
    niveau: "Conseil d'Administration",
    description:
      "Organe de pilotage stratégique, il supervise la mise en œuvre des décisions de l'Assemblée Générale et la gestion globale de l'association.",
  },
  {
    niveau: "Direction / Coordination",
    description:
      "Responsable de la gestion opérationnelle quotidienne, elle coordonne les programmes et les équipes de terrain à Kananga et à Luiza.",
  },
  {
    niveau: "Conseil des Sages",
    description:
      "Instance consultative garante des valeurs et de la mémoire de l'association, elle conseille les autres organes dans les décisions importantes.",
  },
];

export const galleryImages = Array.from({ length: 17 }, (_, i) => ({
  src: `/images/gallery/home-${i + 1}.jpg`,
  alt: `Photo de terrain des activités de JAVA au Kasaï-Central (${i + 1})`,
}));
