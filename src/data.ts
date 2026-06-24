import { Fabric, Garment, Product } from './types';

export const traditionalFabrics: Fabric[] = [
  {
    id: 'bogolan',
    name: 'Bogolanfini du Mali',
    origin: 'Mali (Peuple Bamana)',
    symbolism: 'Lien sacré avec la Terre et Protection',
    colorsMeaning: 'Le fond noir profond provient d\'une réaction chimique entre la décoction de feuilles de n\'galama et l\'argile ferrugineuse des rivières. Les motifs blancs d\'argile pure révèlent des messages codés protecteurs.',
    description: 'Tissu de coton lourd filé à la main, teint naturellement à base de décoctions végétales et d\'argile fermentée.',
    history: 'Le Bogolan est historiquement porté par les chasseurs pour la protection spirituelle et les femmes lors des transitions de vie majeures. Ses graphismes abstraits constituent une écriture sacrée.'
  },
  {
    id: 'kente',
    name: 'Kente Impérial de Kumasi',
    origin: 'Ghana / Côte d\'Ivoire (Royaume Ashanti)',
    symbolism: 'Royauté, Prestige et Pouvoir Spirituel',
    colorsMeaning: 'L\'Or symbolise la noblesse et la richesse matérielle ; le Bleu incarne la paix, l\'harmonie et l\'amour ; le Vert symbolise le renouveau, la fertilité et les herbes médicinales.',
    description: 'Tissage haut de gamme réalisé sur des métiers à tisser traditionnels étroits, assemblant des bandes de soie et de coton aux motifs géométriques complexes.',
    history: 'Autrefois réservé uniquement aux rois (les Ashantihenes), le Kente est une étoffe d\'apparat portée comme une toge romaine. Chaque motif tissé porte un nom lié à un proverbe philosophique.'
  },
  {
    id: 'kuba',
    name: 'Velours Kuba de RDC',
    origin: 'R.D. Congo (Royaume Kuba)',
    symbolism: 'Prestige Royal, Patience et Modernité Absolue',
    colorsMeaning: 'Les nuances chaudes de terre cuite, de beige ocre et de noir charbon s\'entrelacent dans des schémas géométriques asymétriques rappelant les syncopes du jazz africain.',
    description: 'Etoffe luxueuse faite de fibres de palmier raphia peignées, tissée puis brodée à l\'aiguille avec des fils coupés courts pour former une texture semblable à du velours.',
    history: 'Considéré comme l\'un des textiles les plus complexes au monde, le velours Kuba exigeait des mois de patience. Ses designs novateurs asymétriques ont fasciné les grands peintres modernes comme Matisse.'
  },
  {
    id: 'wax_ankara',
    name: 'Wax & Ankara de Prestige',
    origin: 'Afrique de l\'Ouest & Centrale',
    symbolism: 'Expression Sociale, Joie de Vivre et Identité',
    colorsMeaning: 'Les motifs expriment des messages sociaux explicites. Par exemple, le motif "Hirondelle" symbolise la liberté et la réussite commerciale, tandis que le "Si tu sors, je sors" parle de loyauté de couple.',
    description: 'Coton peigné de haute qualité, imprimé à la cire pour créer des motifs aux teintes éclatantes résistant parfaitement au temps.',
    history: 'Introduit au XIXe siècle, le Wax a été réapproprié par les négociants d\'Afrique de l\'Ouest (notamment les célèbres "Nana Benz" de Lomé) pour devenir un puissant vecteur d\'affirmation culturelle moderne.'
  }
];

export const mockGarments: Garment[] = [
  {
    id: 'suit_male',
    name: 'Veste Croisée Tailleur de Luxe',
    category: 'Homme',
    basePrice: 590,
    description: 'Une veste de costume croisée moderne, coupée avec précision dans une flanelle de laine ou un lin de premier choix. Silhouette structurée et épurée.'
  },
  {
    id: 'dress_female',
    name: 'Robe Fourreau Haute Couture',
    category: 'Femme',
    basePrice: 650,
    description: 'Une robe élégante au tombé impeccable, sculptant les lignes du corps avec sobriété. Minimalisme de luxe parfait pour les soirées de gala.'
  },
  {
    id: 'blazer_unisex',
    name: 'Blazer Signature "Atelier"',
    category: 'Unisexe',
    basePrice: 420,
    description: 'Un blazer décontracté chic, souple et structuré, idéal pour associer tradition et modernité professionnelle au quotidien.'
  },
  {
    id: 'kimono_chic',
    name: 'Manteau Kimono Fluide',
    category: 'Unisexe',
    basePrice: 480,
    description: 'Une coupe fluide et drapée d\'inspiration contemporaine, offrant une liberté de mouvement majestueuse.'
  }
];

export const productsList: Product[] = [
  {
    id: 'prod_agbada',
    name: 'Le Grand Agbada Souffle d\'Indigo',
    collection: 'heritage',
    price: 890,
    image: 'collection_heritage', // mapped to our generated image
    material: 'Coton de Damas brodé & Soie sauvage d\'Afrique',
    culturalOrigin: 'Afrique de l\'Ouest (Yoruba)',
    description: 'Une réinterprétation grandiose du vêtement de cour traditionnel. Brodé de fils de soie d\'or véritable sur un damas bleu profond d\'indigo royal. Un symbole de stature impériale adapté aux salons modernes.',
    sizes: ['M', 'L', 'XL']
  },
  {
    id: 'prod_suit_bogolan',
    name: 'Tailleur Blanc d\'Ivoire & Revers Bogolan',
    collection: 'modern',
    price: 720,
    image: 'collection_modern', // mapped to our generated image
    material: 'Lin d\'Égypte de qualité supérieure & Bogolan Bamana authentique',
    culturalOrigin: 'Mali / Égypte',
    description: 'L\'incarnation parfaite du minimalisme moderne de luxe. Ce costume deux pièces en lin d\'ivoire présente des revers d\'un Bogolan fin brodé de motifs géométriques noirs et blancs peints à l\'argile. Alliance de pureté et d\'histoire.',
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'prod_accessories_set',
    name: 'Sac Cabas Bogolan & Bijoux Or Filigrane',
    collection: 'accessories',
    price: 340,
    image: 'collection_accessories', // mapped to our generated image
    material: 'Cuir pleine fleur brossé à la main, Bogolan tissé serré & Bronze filigrané',
    culturalOrigin: 'Sénégal / Mali / Côte d\'Ivoire',
    description: 'Un duo d\'accessoires d\'exception. Le sac associe le cuir de luxe à un empiècement en Bogolan malien imperméabilisé. Il est accompagné d\'un pendentif en bronze coulé à la cire perdue par les maîtres orfèvres d\'Abidjan.',
    sizes: ['Unique']
  }
];
