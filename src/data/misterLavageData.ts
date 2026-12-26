export type VehicleSizeId = 'citadine' | 'berline' | 'suv' | 'utilitaire';

export interface VehicleSize {
  id: VehicleSizeId;
  label: string;
  examples: string;
  durationOffsetMin: number;
}

export interface ServicePackage {
  id: string;
  index: string;
  name: string;
  tagline: string;
  recommended?: boolean;
  duration: Record<VehicleSizeId, string>;
  prices: Record<VehicleSizeId, number>;
  includes: string[];
  idealFor: string;
}

export interface ServiceOption {
  id: string;
  name: string;
  description: string;
  price: number;
  priceUnit?: string;
}

export interface RealVideoItem {
  id: string;
  title: string;
  category: string;
  durationLabel: string;
  description: string;
  resultHighlight: string;
  src: string;
  aspectClass: 'vertical' | 'square';
}

export interface RouenCommune {
  name: string;
  postalCode: string;
  zone: 'centre' | 'metropole' | 'elargie';
  distanceKm: number;
  travelFeeLabel: string;
  x: number;
  y: number;
}

export interface ComplementaryService {
  index: string;
  title: string;
  description: string;
}

export const BRAND_INFO = {
  name: 'Mister Lavage',
  phoneDisplay: '07 80 59 23 71',
  phoneRaw: '0780592371',
  whatsappNumber: '33780592371',
  city: 'Rouen & alentours',
  region: 'Seine-Maritime (76)',
  hours: '7j/7 (Lundi – Dimanche) · 8h30 à 19h30',
  subtitle: 'Nettoyage intérieur automobile professionnel à domicile',
};

export const BRAND_ASSETS = {
  logoAuto: '/assets/aistudio/file_0000000009dc820a8c11ee8939715d5e_4b23c8a3.png',
  logoPro: '/assets/aistudio/file_0000000078808243ad60ed66df0de6fb_839f3d5f.png',
  vanHome: '/assets/aistudio/file_000000009bbc81f49102440640de09c0_6f2fbf56.png',
  vanEquipped: '/assets/aistudio/file_0000000038948246b12019246b0d9a9b_20e77efc.png',
  bannerHero: '/assets/aistudio/file_00000000afec8246be140c6f0ffdedf1_82af467a.png',
  mascotServices: '/assets/aistudio/file_00000000a13c82438d2842efddc851e4_988259ed.png',
};

export const VEHICLE_SIZES: VehicleSize[] = [
  {
    id: 'citadine',
    label: 'Citadine',
    examples: 'Clio, 208, Yaris, Fiat 500',
    durationOffsetMin: 0,
  },
  {
    id: 'berline',
    label: 'Berline / Compacte',
    examples: 'Mégane, 308, Golf, Série 3',
    durationOffsetMin: 20,
  },
  {
    id: 'suv',
    label: 'SUV / Monospace',
    examples: '3008, Captur, Tiguan, Qashqai',
    durationOffsetMin: 40,
  },
  {
    id: 'utilitaire',
    label: 'Utilitaire',
    examples: 'Kangoo, Trafic, Master, Boxer',
    durationOffsetMin: 45,
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'essentiel',
    index: '01',
    name: 'Formule Essentiel Intérieur',
    tagline: 'Remise au propre complète du quotidien',
    duration: {
      citadine: '1h15 – 1h30',
      berline: '1h30 – 1h45',
      suv: '1h45 – 2h00',
      utilitaire: '1h30 – 2h00',
    },
    prices: {
      citadine: 45,
      berline: 55,
      suv: 65,
      utilitaire: 60,
    },
    includes: [
      'Aspiration approfondie habitacle, tapis, recoins et coffre',
      'Dépoussiérage et nettoyage des plastiques, console et aérateurs',
      'Brossage doux du tableau de bord et des panneaux de portes',
      'Nettoyage des vitres intérieures et rétroviseurs sans traces',
      'Désodorisation fraîche finale',
    ],
    idealFor: 'Entretien régulier ou véhicule poussiéreux',
  },
  {
    id: 'integral',
    index: '02',
    name: 'Formule Intégrale Pressing',
    tagline: 'Le nettoyage en profondeur le plus demandé à Rouen',
    recommended: true,
    duration: {
      citadine: '2h30 – 3h00',
      berline: '2h45 – 3h15',
      suv: '3h00 – 3h45',
      utilitaire: '2h45 – 3h30',
    },
    prices: {
      citadine: 85,
      berline: 95,
      suv: 110,
      utilitaire: 99,
    },
    includes: [
      'Tout le contenu de la Formule Essentiel',
      'Shampouinage et injection-extraction des sièges tissu (ou soin cuirs)',
      'Extraction profonde des tapis et moquettes de sol',
      'Dégraissage complet des plastiques, seuils et contours de portes',
      'Assainissement vapeur des surfaces sensibles et odeurs tenaces',
    ],
    idealFor: 'Taches incrustées, familles, enfants ou véhicule d’occasion',
  },
  {
    id: 'renovation',
    index: '03',
    name: 'Formule Rénovation Intérieure',
    tagline: 'Remise à neuf complète de l’habitacle avant vente ou restitution',
    duration: {
      citadine: '3h00 – 3h30',
      berline: '3h30 – 4h00',
      suv: '3h45 – 4h30',
      utilitaire: '3h30 – 4h15',
    },
    prices: {
      citadine: 115,
      berline: 129,
      suv: 145,
      utilitaire: 135,
    },
    includes: [
      'Tout le contenu de la Formule Intégrale Pressing',
      'Nettoyage délicat du ciel de toit et des pare-soleil',
      'Soin complet des plastiques, joints et intérieurs de portes',
      'Désinfection vapeur haute température et neutralisation des odeurs',
      'Finition détaillée des rails de sièges, vide-poches et coffre complet',
    ],
    idealFor: 'Remise à neuf complète de l’habitacle, revente ou fin de leasing',
  },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'poils-animaux',
    name: 'Traitement poils d’animaux',
    description: 'Brossage électrostatique et extraction haute puissance sur moquettes et banquette.',
    price: 15,
  },
  {
    id: 'ciel-de-toit',
    name: 'Nettoyage ciel de toit',
    description: 'Intervention délicate à faible humidité pour éliminer traces et jaunissement.',
    price: 25,
  },
  {
    id: 'odeurs-vapeur',
    name: 'Neutralisation odeurs & vapeur',
    description: 'Assainissement vapeur haute température (tabac, humidité, lait, chien).',
    price: 20,
  },
  {
    id: 'soin-cuir',
    name: 'Nettoyage & baume cuir',
    description: 'Brossage doux savon spécial cuir puis nutrition mate protectrice anti-craquelure.',
    price: 20,
  },
  {
    id: 'tres-sale',
    name: 'Véhicule très encrassé',
    description: 'Supplément pour boue épaisse, chantier, moisissures ou fort encrassement.',
    price: 25,
  },
  {
    id: 'siege-unite',
    name: 'Extraction siège à l’unité',
    description: 'Détachage ciblé d’un siège ou d’une zone tachée (café, boisson, etc.).',
    price: 15,
    priceUnit: '/ siège',
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Aspiration & soufflage',
    description:
      'Élimination minutieuse de la poussière, du sable, des miettes et des poils d’animaux sous les sièges, dans les rails, tapis et recoins.',
  },
  {
    index: '02',
    title: 'Brossage & injection-extraction',
    description:
      'Application de produits adaptés aux fibres, brossage mécanique en douceur et extraction à l’eau claire pour décrocher les saletés incrustées.',
  },
  {
    index: '03',
    title: 'Finition & contrôle netteté',
    description:
      'Essuyage microfibre des plastiques et tableaux de bord, vitres transparentes sans traces, désinfection et rendu propre et frais.',
  },
];

export const REAL_VIDEOS: RealVideoItem[] = [
  {
    id: 'promo-rouen',
    title: 'Mister Lavage à Rouen en images',
    category: 'Présentation',
    durationLabel: 'Vidéo officielle',
    description:
      'Découvrez notre méthode en 3 étapes (aspiration, brossage, finition), nos résultats sur banquette et notre intervention mobile dans tout le secteur rouennais.',
    resultHighlight: 'Intérieur complet remis au propre directement chez le client',
    src: '/assets/aistudio/Mister_Lavage___Nettoyage_auto___Rouen_1080p_caption_03ea9732.mp4',
    aspectClass: 'vertical',
  },
  {
    id: 'moquette-beige',
    title: 'Pressing moquette beige par injection-extraction',
    category: 'Injection-extraction',
    durationLabel: 'Résultat avant / après',
    description:
      'Brossage actif de la mousse détachante puis aspiration par buse transparente : la différence de teinte est immédiate sur la moquette claire.',
    resultHighlight: 'Fibres éclaircies, taches noires et auréoles éliminées',
    src: '/assets/aistudio/AQNy4ElDjGGhtqKXkczG_uMM6onENHC-hyDrbvwrrUslgeqtBrp9Vv5EwO16C2HYtl2nGGyI3uFOOLoxdVdAphjp8JDo7jp7QDVsoWjCCxV7iQ_bd7dda70.mp4',
    aspectClass: 'square',
  },
  {
    id: 'poils-animaux',
    title: 'Retrait intensif des poils d’animaux',
    category: 'Poils d’animaux',
    durationLabel: 'Tapis & moquette',
    description:
      'Un tapis noir entièrement recouvert de poils incrustés redevient net et homogène grâce à notre aspiration combinée au décollage mécanique.',
    resultHighlight: 'Poils incrustés retirés du tapis et de la moquette d’origine',
    src: '/assets/aistudio/AQM8M0_m8uVCG4JbH_oUSOAEfaU9VDKuxVlxNd2Zz4WsbHTZsbLmatLLlU3UJ4MGICs4BQ4RNXI3teIHT7MDDbOLaE7k5HXVTTQZDcMaJpvKnQ_75322449.mp4',
    aspectClass: 'vertical',
  },
  {
    id: 'tapis-decontamination',
    title: 'Aspiration et décontamination de tapis',
    category: 'Habitacle',
    durationLabel: 'Zone passager',
    description:
      'Pulvérisation ciblée et brossage-aspiration rapide sous le siège et dans les feuillures pour un sol parfaitement décontaminé.',
    resultHighlight: 'Débris, poussières fines et miettes évacués jusqu’au fond des fibres',
    src: '/assets/aistudio/AQOauxCmNxo0g8buakYbpxg9tF0L9lBRQv_IX0Ehy9Y5T6VS2R-8GHrLlMNkqVYV3ANOmo8uXekSbBVNfpcOLEF6LxH0UuLWrw4DcgIWQ8Ry-w_8e99f234.mp4',
    aspectClass: 'vertical',
  },
];

export const ROUEN_COMMUNES: RouenCommune[] = [
  {
    name: 'Rouen',
    postalCode: '76000',
    zone: 'centre',
    distanceKm: 0,
    travelFeeLabel: 'Déplacement inclus',
    x: 50,
    y: 48,
  },
  {
    name: 'Mont-Saint-Aignan',
    postalCode: '76130',
    zone: 'metropole',
    distanceKm: 4,
    travelFeeLabel: 'Déplacement inclus',
    x: 42,
    y: 34,
  },
  {
    name: 'Bois-Guillaume',
    postalCode: '76230',
    zone: 'metropole',
    distanceKm: 5,
    travelFeeLabel: 'Déplacement inclus',
    x: 56,
    y: 30,
  },
  {
    name: 'Bihorel',
    postalCode: '76420',
    zone: 'metropole',
    distanceKm: 4,
    travelFeeLabel: 'Déplacement inclus',
    x: 59,
    y: 37,
  },
  {
    name: 'Darnétal',
    postalCode: '76160',
    zone: 'metropole',
    distanceKm: 5,
    travelFeeLabel: 'Déplacement inclus',
    x: 68,
    y: 45,
  },
  {
    name: 'Bonsecours',
    postalCode: '76240',
    zone: 'metropole',
    distanceKm: 5,
    travelFeeLabel: 'Déplacement inclus',
    x: 64,
    y: 56,
  },
  {
    name: 'Sotteville-lès-Rouen',
    postalCode: '76300',
    zone: 'metropole',
    distanceKm: 5,
    travelFeeLabel: 'Déplacement inclus',
    x: 52,
    y: 62,
  },
  {
    name: 'Le Petit-Quevilly',
    postalCode: '76140',
    zone: 'metropole',
    distanceKm: 4,
    travelFeeLabel: 'Déplacement inclus',
    x: 40,
    y: 59,
  },
  {
    name: 'Le Grand-Quevilly',
    postalCode: '76120',
    zone: 'metropole',
    distanceKm: 7,
    travelFeeLabel: 'Déplacement inclus',
    x: 34,
    y: 68,
  },
  {
    name: 'Saint-Étienne-du-Rouvray',
    postalCode: '76800',
    zone: 'metropole',
    distanceKm: 9,
    travelFeeLabel: 'Déplacement inclus',
    x: 55,
    y: 74,
  },
  {
    name: 'Canteleu',
    postalCode: '76380',
    zone: 'metropole',
    distanceKm: 6,
    travelFeeLabel: 'Déplacement inclus',
    x: 30,
    y: 44,
  },
  {
    name: 'Déville-lès-Rouen',
    postalCode: '76250',
    zone: 'metropole',
    distanceKm: 5,
    travelFeeLabel: 'Déplacement inclus',
    x: 32,
    y: 34,
  },
  {
    name: 'Maromme',
    postalCode: '76150',
    zone: 'metropole',
    distanceKm: 7,
    travelFeeLabel: 'Déplacement inclus',
    x: 28,
    y: 26,
  },
  {
    name: 'Franqueville-Saint-Pierre',
    postalCode: '76520',
    zone: 'metropole',
    distanceKm: 9,
    travelFeeLabel: 'Déplacement inclus',
    x: 74,
    y: 61,
  },
  {
    name: 'Oissel',
    postalCode: '76350',
    zone: 'elargie',
    distanceKm: 13,
    travelFeeLabel: 'Inclus ou +5 € selon créneau',
    x: 61,
    y: 84,
  },
  {
    name: 'Grand-Couronne',
    postalCode: '76530',
    zone: 'elargie',
    distanceKm: 14,
    travelFeeLabel: 'Inclus ou +5 € selon créneau',
    x: 24,
    y: 78,
  },
  {
    name: 'Barentin',
    postalCode: '76360',
    zone: 'elargie',
    distanceKm: 20,
    travelFeeLabel: 'Sur devis (10 € de déplacement)',
    x: 18,
    y: 16,
  },
  {
    name: 'Elbeuf',
    postalCode: '76500',
    zone: 'elargie',
    distanceKm: 23,
    travelFeeLabel: 'Sur devis (10 € de déplacement)',
    x: 36,
    y: 89,
  },
];

export const COMPLEMENTARY_SERVICES: ComplementaryService[] = [
  {
    index: '01',
    title: 'Canapés, tapis & matelas',
    description: 'Injection-extraction à domicile pour rafraîchir vos textiles, éliminer les taches et neutraliser les odeurs.',
  },
  {
    index: '02',
    title: 'Maisons & appartements',
    description: 'Remise en état soignée, ménage ponctuel approfondi ou entretien régulier pour particuliers.',
  },
  {
    index: '03',
    title: 'Bureaux & commerces',
    description: 'Interventions flexibles pour les professionnels de Rouen : locaux, vitrines et véhicules de flotte.',
  },
  {
    index: '04',
    title: 'Vitres & fin de chantier',
    description: 'Nettoyage sans traces des baies vitrées, vérandas et remise au propre après travaux ou événements.',
  },
];

export interface ProOffer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  details: string[];
  pricingNote: string;
}

export interface ProblemHighlight {
  id: string;
  videoId: string;
  title: string;
  symptom: string;
  solution: string;
}

export const PRO_OFFERS: ProOffer[] = [
  {
    id: 'concession-vo',
    index: '01',
    title: 'Garages & revendeurs VO',
    subtitle: 'Préparation esthétique avant mise en vente ou livraison client',
    details: [
      'Remise au propre complète de l’habitacle sur votre parc',
      'Injection-extraction des sièges, moquettes et tapis pour valoriser le véhicule',
      'Tarif dégressif à partir de 3 véhicules préparés sur le même créneau',
      'Facturation professionnelle disponible à l’intervention ou en fin de mois',
    ],
    pricingNote: 'À partir de 70 € HT / véhicule selon lot',
  },
  {
    id: 'vtc-flottes',
    index: '02',
    title: 'Taxis, VTC & véhicules de direction',
    subtitle: 'Entretien régulier sur rendez-vous tôt le matin ou entre deux courses',
    details: [
      'Aspiration soignée, vitres impeccables et plastiques mats sans traces',
      'Désinfection vapeur et neutralisation des odeurs d’habitacle',
      'Intervention directe sur votre lieu de stationnement à Rouen',
      'Formule suivi hebdomadaire ou mensuel sans engagement long',
    ],
    pricingNote: 'Forfait suivi sur devis personnalisé',
  },
  {
    id: 'utilitaires-btp',
    index: '03',
    title: 'Artisans, BTP & flottes d’entreprise',
    subtitle: 'Remise en état d’utilitaires poussiéreux, boueux ou en fin de location',
    details: [
      'Décrassage intensif des cabines, sièges tachés et plastiques de travail',
      'Préparation avant restitution de leasing (LLD / LOA)',
      'Intervention groupée sur le parking de votre entreprise en Seine-Maritime',
      'Devis clair sous 24h avec numéro de WhatsApp dédié',
    ],
    pricingNote: 'À partir de 55 € HT / utilitaire',
  },
];

export const PROBLEM_HIGHLIGHTS: ProblemHighlight[] = [
  {
    id: 'highlight-promo',
    videoId: 'promo-rouen',
    title: 'Remise au propre globale',
    symptom: 'Voiture ternie, poussière incrustée, habitacle fatigué',
    solution: 'Aspiration haute puissance, brossage minutieux et finitions nettes',
  },
  {
    id: 'highlight-moquette',
    videoId: 'moquette-beige',
    title: 'Taches & moquettes claires',
    symptom: 'Auréoles sombres, café, boue, fibres noircies',
    solution: 'Brossage actif et injection-extraction à buse transparente',
  },
  {
    id: 'highlight-poils',
    videoId: 'poils-animaux',
    title: 'Poils d’animaux incrustés',
    symptom: 'Tapis noirs et banquette saturés de poils de chien ou chat',
    solution: 'Décollage mécanique ciblé et aspiration haute puissance',
  },
  {
    id: 'highlight-tapis',
    videoId: 'tapis-decontamination',
    title: 'Tapis & zone passager',
    symptom: 'Sable, miettes, poussières fines sous les sièges et rails',
    solution: 'Pulvérisation, décontamination et remise à niveau complète',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Avez-vous besoin d’eau ou d’électricité chez moi ?',
    answer:
      'Notre véhicule atelier est équipé pour intervenir sur place. Si vous disposez d’une prise électrique à proximité (garage, maison, cour), cela accélère le branchement de nos extracteurs ; pour un parking extérieur ou une rue sans accès, prévenez-nous lors de la réservation afin que nous adaptions l’équipement.',
  },
  {
    question: 'Combien de temps faut-il pour le séchage des sièges après un pressing ?',
    answer:
      'Grâce à l’aspiration puissante de notre injecteur-extracteur, les sièges et moquettes ressortent légèrement humides, jamais détrempés. Comptez en moyenne entre 3 et 6 heures de séchage complet selon la météo et l’aération.',
  },
  {
    question: 'Dans quelles communes intervenez-vous autour de Rouen ?',
    answer:
      'Nous nous déplaçons sans frais supplémentaires dans Rouen et la métropole proche (Mont-Saint-Aignan, Bois-Guillaume, Sotteville, Petit et Grand-Quevilly, Darnétal, Canteleu, Saint-Étienne-du-Rouvray…). Au-delà (Barentin, Elbeuf, Vallée de Seine), nous intervenons avec un petit forfait déplacement précisé avant le rendez-vous.',
  },
  {
    question: 'Travaillez-vous aussi avec les professionnels et proposez-vous des factures ?',
    answer:
      'Oui. Nous intervenons régulièrement pour les garages, VTC, artisans et entreprises de la métropole rouennaise avec tarifs adaptés au volume de véhicules et émission de facture à chaque prestation.',
  },
  {
    question: 'Comment réserver un créneau ou obtenir un devis précis ?',
    answer:
      'Utilisez le formulaire ci-dessus ou écrivez-nous directement sur WhatsApp au 07 80 59 23 71. Envoyez simplement le modèle de votre voiture, votre commune et 1 ou 2 photos de l’intérieur si nécessaire pour recevoir votre tarif définitif rapidement.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
