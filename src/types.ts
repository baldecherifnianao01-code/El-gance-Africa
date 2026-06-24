export interface Fabric {
  id: string;
  name: string;
  origin: string;
  symbolism: string;
  colorsMeaning: string;
  description: string;
  history: string;
}

export interface Garment {
  id: string;
  name: string;
  category: 'Homme' | 'Femme' | 'Unisexe';
  basePrice: number;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  collection: 'heritage' | 'modern' | 'accessories';
  price: number;
  image: string;
  material: string;
  culturalOrigin: string;
  description: string;
  sizes: string[];
}

export interface CustomizationConfig {
  garmentId: string;
  fabricId: string;
  placement: 'revers' | 'manchettes' | 'poche' | 'doublure' | 'complet';
  notes?: string;
}

export interface AdvisorResponse {
  lookTitle: string;
  symbolism: string;
  description: string;
  stylingTips: string;
  colorPalette: string[];
}
