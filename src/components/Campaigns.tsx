import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, Sparkles, ShoppingBag, X, Check, Heart } from 'lucide-react';

interface CampaignsProps {
  addToCart: (item: { id: string; name: string; price: number; fabricName?: string; size?: string }) => void;
}

interface CampaignItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  price: number;
  outfitDetails: string[];
}

const CAMPAIGNS_DATA: CampaignItem[] = [
  {
    id: 'campaign-1',
    src: '/Africa1.png',
    title: 'Le Souffle d\'Or',
    subtitle: 'Création Signature Homme & Femme',
    tag: 'Prestige & Harmonie',
    description: 'Une fusion suprême d\'une veste saharienne croisée brodée ornementale pour homme et d\'un boubou drapé impérial asymétrique pour femme. Ce duo célèbre l\'alchimie parfaite du prestige de notre maison.',
    price: 1250,
    outfitDetails: ['Tunique brodée main en coton fin', 'Robe d\'apparat asymétrique', 'Bandeau royal assorti']
  },
  {
    id: 'campaign-2',
    src: '/Africa2.png',
    title: 'Dynastie Moderne',
    subtitle: 'La Cour Royale Contemporaine',
    tag: 'Héritage Pluriel',
    description: 'Une fresque vestimentaire réunissant quatre silhouettes emblématiques de notre cour. Des pièces ajustées mariant la pureté du lin ivoire, la profondeur du noir impérial et les damiers dorés de nos métiers à tisser traditionnels.',
    price: 1850,
    outfitDetails: ['Deux ensembles haute couture homme', 'Robe de cocktail drapée', 'Ensemble drapé d\'or fin']
  },
  {
    id: 'campaign-3',
    src: '/Africa3.png',
    title: 'Sagesse d\'Ébène',
    subtitle: 'Collection Crépuscule et Or',
    tag: 'Souveraineté Absolue',
    description: 'Un hommage somptueux au contraste intemporel du noir de jais et de l\'or saharien. Des coupes fluides et asymétriques pour elle, associées à un costume de cérémonie d\'une rigueur architecturale pour lui.',
    price: 980,
    outfitDetails: ['Costume croisé brodé d\'or', 'Grand boubou asymétrique', 'Parures de poignet en lin plissé']
  },
  {
    id: 'campaign-4',
    src: '/Africa4.png',
    title: 'L\'Homme Pur',
    subtitle: 'Monochrome de Coton Sacré',
    tag: 'Épure & Clarté',
    description: 'L\'expression ultime du minimalisme de notre maison. Un ensemble veste d\'officier et pantalon cigarette d\'un blanc immaculé, rehaussé de boutons sculptés en laiton brut d\'artisanat sénégalais.',
    price: 790,
    outfitDetails: ['Veste d\'officier à boutons de bronze', 'Pantalon cigarette en coton lourd', 'Chemise col officier en lin blanc']
  }
];

export default function Campaigns({ addToCart }: CampaignsProps) {
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignItem | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [addedItemIds, setAddedItemIds] = useState<string[]>([]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (campaign: CampaignItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart({
      id: `campaign_${campaign.id}_${Date.now()}`,
      name: `Silhouette Campagne : ${campaign.title}`,
      price: campaign.price,
      fabricName: campaign.tag,
      size: 'Sur-Mesure'
    });
    setAddedItemIds((prev) => [...prev, campaign.id]);
    setTimeout(() => {
      setAddedItemIds((prev) => prev.filter((id) => id !== campaign.id));
    }, 2500);
  };

  return (
    <section id="campaigns-section" className="py-16 sm:py-24 bg-stone-900 text-stone-100 min-h-[calc(100vh-5rem)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-500 font-mono text-xs tracking-[0.35em] uppercase block">Campagnes de Prestige</span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase flex items-center justify-center gap-3">
            <Sparkles size={24} className="text-amber-500 stroke-[1.5]" /> Galerie Éditoriale
          </h2>
          <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
          <p className="text-sm text-stone-400 font-light leading-relaxed">
            Découvrez nos visuels de collection officiels sous forme d'éditoriaux de mode. Chaque œuvre incarne l'alliance parfaite de notre rigueur contemporaine et de l'âme textile d'Afrique.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAMPAIGNS_DATA.map((campaign) => {
            const isFav = favorites.includes(campaign.id);
            const isAdded = addedItemIds.includes(campaign.id);

            return (
              <motion.div
                key={campaign.id}
                id={`campaign-card-${campaign.id}`}
                layoutId={`card-container-${campaign.id}`}
                onClick={() => setSelectedCampaign(campaign)}
                className="group relative bg-stone-950 border border-stone-850 rounded-lg overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:border-amber-500/30 flex flex-col h-[520px]"
                whileHover={{ y: -6 }}
              >
                {/* Poster Image Container */}
                <div className="relative flex-1 overflow-hidden bg-stone-900">
                  <img
                    src={campaign.src}
                    alt={campaign.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Absolute Badge tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-stone-950/80 backdrop-blur-md border border-stone-800 text-[9px] font-mono tracking-widest text-amber-500 uppercase rounded">
                    {campaign.tag}
                  </span>

                  {/* Favorite Button */}
                  <button
                    id={`btn-fav-${campaign.id}`}
                    onClick={(e) => toggleFavorite(campaign.id, e)}
                    className="absolute top-4 right-4 p-2 bg-stone-950/80 backdrop-blur-md border border-stone-800 rounded-full text-stone-400 hover:text-amber-500 transition-colors"
                  >
                    <Heart size={14} className={isFav ? "fill-amber-500 text-amber-500" : ""} />
                  </button>

                  {/* Quick Expand Button in center on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-4 py-2 bg-amber-600 text-stone-950 font-serif font-bold text-[10px] tracking-widest uppercase rounded shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Maximize2 size={12} /> Inspecter le Visuel
                    </span>
                  </div>
                </div>

                {/* Card Content Footer */}
                <div className="p-5 border-t border-stone-850/60 bg-stone-950 space-y-3 z-10">
                  <div>
                    <h3 className="font-serif text-base tracking-wider uppercase text-stone-100 group-hover:text-amber-500 transition-colors">
                      {campaign.title}
                    </h3>
                    <p className="text-[11px] text-stone-400 font-light mt-0.5">
                      {campaign.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-900/60">
                    <span className="font-mono text-sm text-amber-500 font-semibold">
                      {campaign.price} €
                    </span>
                    <button
                      id={`btn-buy-campaign-${campaign.id}`}
                      onClick={(e) => handleAddToCart(campaign, e)}
                      className={`px-3.5 py-2 font-serif font-bold text-[9px] tracking-widest uppercase rounded transition-all duration-300 flex items-center gap-1.5 ${
                        isAdded
                          ? 'bg-green-700 text-stone-100'
                          : 'bg-stone-900 hover:bg-amber-600 text-stone-300 hover:text-stone-950 border border-stone-800 hover:border-amber-600'
                      }`}
                    >
                      <ShoppingBag size={10} />
                      <span>{isAdded ? 'Commandé' : 'Acheter'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Large Immersive Lightbox Modal */}
        <AnimatePresence>
          {selectedCampaign && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
              {/* Backdrop */}
              <motion.div
                id="lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCampaign(null)}
                className="fixed inset-0 bg-stone-950 cursor-pointer"
              />

              {/* Modal Box */}
              <motion.div
                id="lightbox-modal"
                layoutId={`card-container-${selectedCampaign.id}`}
                className="relative bg-stone-900 border border-stone-800 rounded-lg overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 shadow-2xl z-10 max-h-[90vh] md:max-h-[80vh]"
                transition={{ type: 'spring', duration: 0.5 }}
              >
                {/* Left side: High-Res Visual Image (Cols 7) */}
                <div className="md:col-span-7 bg-stone-950 relative flex items-center justify-center overflow-hidden h-[350px] md:h-full">
                  <img
                    src={selectedCampaign.src}
                    alt={selectedCampaign.title}
                    className="w-full h-full object-cover md:object-contain max-h-full"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-4 left-4 px-3.5 py-1 bg-stone-900/90 border border-stone-800 text-[10px] font-mono tracking-widest text-amber-500 uppercase rounded">
                    {selectedCampaign.tag}
                  </span>
                </div>

                {/* Right side: Detailed Information & Achat Options (Cols 5) */}
                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto h-[400px] md:h-full border-t md:border-t-0 md:border-l border-stone-800 bg-stone-950">
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-start border-b border-stone-850 pb-4">
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
                          Éditorial de Mode de Luxe
                        </span>
                        <h3 className="text-2xl font-serif text-stone-50 uppercase tracking-wide">
                          {selectedCampaign.title}
                        </h3>
                        <p className="text-xs text-stone-400 font-light mt-0.5">
                          {selectedCampaign.subtitle}
                        </p>
                      </div>
                      <button
                        id="btn-close-lightbox"
                        onClick={() => setSelectedCampaign(null)}
                        className="p-1 text-stone-400 hover:text-amber-500 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest">
                        Récit de la Campagne :
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-300 font-sans leading-relaxed font-light">
                        {selectedCampaign.description}
                      </p>
                    </div>

                    {/* Outfit details list */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest">
                        Compositions & Pièces Incluses :
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedCampaign.outfitDetails.map((item, idx) => (
                          <li key={idx} className="text-xs text-stone-300 font-sans font-light flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price & Action button footer */}
                  <div className="pt-6 border-t border-stone-850 mt-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-stone-400 uppercase tracking-widest">
                        Tarif Complet Couture
                      </span>
                      <span className="font-mono text-xl text-amber-500 font-semibold">
                        {selectedCampaign.price} €
                      </span>
                    </div>

                    <button
                      id="btn-buy-lightbox-campaign"
                      onClick={() => handleAddToCart(selectedCampaign)}
                      className={`w-full py-3.5 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 flex items-center justify-center gap-2 ${
                        addedItemIds.includes(selectedCampaign.id)
                          ? 'bg-green-700 text-stone-100 shadow-md'
                          : 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-md shadow-amber-950/20'
                      }`}
                    >
                      <ShoppingBag size={14} />
                      <span>
                        {addedItemIds.includes(selectedCampaign.id) ? 'Silhouette Ajoutée au Coffret !' : 'Commander ce duo d\'exception'}
                      </span>
                    </button>
                    <p className="text-[10px] text-stone-500 text-center leading-tight">
                      *Toutes nos silhouettes de campagne sont réalisées sur-mesure dans nos ateliers selon vos mensurations exactes après commande.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
