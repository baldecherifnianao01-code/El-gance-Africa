import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, ShoppingBag, Scissors } from 'lucide-react';
import { traditionalFabrics, mockGarments } from '../data';
import { IMAGES } from '../imageHelper';

interface AtelierConfiguratorProps {
  addToCart: (item: { id: string; name: string; price: number; fabricName?: string; size?: string }) => void;
}

export default function AtelierConfigurator({ addToCart }: AtelierConfiguratorProps) {
  const [selectedGarmentId, setSelectedGarmentId] = useState(mockGarments[0].id);
  const [selectedFabricId, setSelectedFabricId] = useState(traditionalFabrics[0].id);
  const [placement, setPlacement] = useState<'revers' | 'manchettes' | 'poche' | 'doublure'>('revers');
  const [selectedSize, setSelectedSize] = useState('M');
  const [customNotes, setCustomNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Find active data objects
  const selectedGarment = mockGarments.find(g => g.id === selectedGarmentId) || mockGarments[0];
  const selectedFabric = traditionalFabrics.find(f => f.id === selectedFabricId) || traditionalFabrics[0];

  // Pricing Calculation
  const getPlacementExtraPrice = (place: typeof placement) => {
    switch (place) {
      case 'revers': return 110;
      case 'manchettes': return 60;
      case 'poche': return 40;
      case 'doublure': return 150;
      default: return 0;
    }
  };

  const getPlacementLabel = (place: typeof placement) => {
    switch (place) {
      case 'revers': return 'Col & Revers de Veste';
      case 'manchettes': return 'Manchettes & Poignets';
      case 'poche': return 'Poche Poitrine Plaquée';
      case 'doublure': return 'Doublure Intérieure Complète';
      default: return '';
    }
  };

  const extraPrice = getPlacementExtraPrice(placement);
  const totalPrice = selectedGarment.basePrice + extraPrice;

  const handleCreateOutfit = () => {
    addToCart({
      id: `custom_${selectedGarment.id}_${selectedFabric.id}`,
      name: `Bespoke : ${selectedGarment.name} (${getPlacementLabel(placement)})`,
      price: totalPrice,
      fabricName: selectedFabric.name,
      size: selectedSize
    });
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <section id="atelier-section" className="py-16 sm:py-24 bg-stone-950 text-stone-100 relative overflow-hidden">
      
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d2722_1px,transparent_1px),linear-gradient(to_bottom,#2d2722_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-500 font-mono text-xs tracking-[0.35em] uppercase block">Atelier de Co-Création</span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase flex items-center justify-center gap-3">
            <Scissors size={24} className="text-amber-500 stroke-[1.5]" /> Créez Votre Silhouette
          </h2>
          <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
          <p className="text-sm text-stone-400 font-light leading-relaxed">
            Associez la structure du tailoring de luxe contemporain aux accents vibrants de nos étoffes d’art africaines. Choisissez vos coupes, vos tissus et l'emplacement de vos revers.
          </p>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT PANEL: Interactive Visual Canvas (Cols 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-stone-900 border border-stone-800 rounded-lg p-6 relative aspect-square flex flex-col items-center justify-center shadow-xl">
              
              {/* Grid Background in drafting canvas */}
              <div className="absolute inset-4 border border-stone-800/80 rounded border-dashed pointer-events-none" />
              <span className="absolute top-8 left-8 text-[9px] font-mono text-stone-600 tracking-widest">ÉCHANTILLON DU TISSU</span>
              <span className="absolute bottom-8 right-8 text-[9px] font-mono text-stone-600 tracking-widest">CO-CRÉATION</span>

              {/* Garment Skeleton Illustration / Pattern Overlay */}
              <div className="relative w-full max-w-[280px] h-full max-h-[280px] flex items-center justify-center">
                
                {/* Textile pattern circle in background */}
                <motion.div
                  key={selectedFabricId}
                  initial={{ opacity: 0, rotate: -10, scale: 0.9 }}
                  animate={{ opacity: 0.85, rotate: 0, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-amber-500/30 shadow-inner"
                >
                  <img
                    src={IMAGES.fabricTexture}
                    alt={selectedFabric.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter saturate-[1.15]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/30" />
                </motion.div>

                {/* Garment Line Overlay - Stylized minimal garment silhouette overlaying the pattern circle */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4">
                  <div className="bg-stone-950/90 border border-stone-800 p-4 rounded-md shadow-2xl backdrop-blur-sm space-y-2">
                    <p className="text-[10px] font-mono text-amber-500 tracking-widest uppercase">ÉBAUCHE CONTEXTUELLE</p>
                    <h4 className="font-serif text-sm uppercase text-stone-100 tracking-wider">
                      {selectedGarment.name}
                    </h4>
                    <p className="text-stone-400 text-xs font-light font-sans leading-relaxed">
                      L'étoffe <strong className="text-stone-200">{selectedFabric.name}</strong> sera intégrée avec précision au niveau du <strong className="text-stone-200">{getPlacementLabel(placement).toLowerCase()}</strong>.
                    </p>
                  </div>
                </div>

                {/* Simulated visual target markers based on selected placement */}
                <div className="absolute inset-0 pointer-events-none z-20">
                  {placement === 'revers' && (
                    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full animate-ping" />
                  )}
                  {placement === 'manchettes' && (
                    <div className="absolute bottom-1/4 left-12 w-4 h-4 bg-amber-500 rounded-full animate-ping" />
                  )}
                  {placement === 'poche' && (
                    <div className="absolute top-1/3 left-1/3 w-4 h-4 bg-amber-500 rounded-full animate-ping" />
                  )}
                  {placement === 'doublure' && (
                    <div className="absolute inset-0 border-2 border-amber-500 rounded-lg animate-pulse" />
                  )}
                </div>

              </div>

              {/* Cultural Meaning Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-stone-950/90 border border-stone-850 p-3 rounded text-[11px] leading-relaxed text-stone-400">
                <span className="font-bold text-amber-500 block mb-0.5 font-mono tracking-wider uppercase text-[10px]">Signification Ancestrale :</span>
                {selectedFabric.symbolism}
              </div>

            </div>
          </div>

          {/* RIGHT PANEL: Interactive Controls (Cols 7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Selection of Garment Cut */}
            <div className="space-y-3">
              <label className="text-xs font-mono text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="text-amber-500">01.</span> Sélection du Modèle
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mockGarments.map((garment) => (
                  <button
                    id={`btn-select-garment-${garment.id}`}
                    key={garment.id}
                    onClick={() => setSelectedGarmentId(garment.id)}
                    className={`p-4 text-left border rounded transition-all duration-300 focus:outline-none flex flex-col justify-between ${
                      selectedGarmentId === garment.id
                        ? 'bg-stone-900 border-amber-500 text-stone-50'
                        : 'bg-stone-950/40 border-stone-850 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                    }`}
                  >
                    <span className="font-serif text-sm tracking-wide uppercase font-semibold text-stone-100">{garment.name}</span>
                    <span className="text-xs text-stone-400 font-light mt-1.5 leading-relaxed">{garment.description}</span>
                    <span className="text-xs font-mono text-amber-500 mt-3 font-semibold">Dès {garment.basePrice} €</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Traditional African Fabric Selection */}
            <div className="space-y-3">
              <label className="text-xs font-mono text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="text-amber-500">02.</span> Choix de l'Étoffe d'Art
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {traditionalFabrics.map((fabric) => (
                  <button
                    id={`btn-select-fabric-${fabric.id}`}
                    key={fabric.id}
                    onClick={() => setSelectedFabricId(fabric.id)}
                    className={`p-4 text-left border rounded transition-all duration-300 focus:outline-none flex flex-col ${
                      selectedFabricId === fabric.id
                        ? 'bg-stone-900 border-amber-500 text-stone-50'
                        : 'bg-stone-950/40 border-stone-850 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                    }`}
                  >
                    <span className="font-serif text-sm tracking-wide uppercase font-semibold text-stone-100">{fabric.name}</span>
                    <span className="text-[10px] text-amber-500/80 font-mono mt-0.5">{fabric.origin}</span>
                    <span className="text-xs text-stone-400 font-light mt-2 line-clamp-2 leading-relaxed">{fabric.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Location of Accent Fabric Placement */}
            <div className="space-y-3">
              <label className="text-xs font-mono text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="text-amber-500">03.</span> Emplacement de l'Accent Culturel
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(['revers', 'manchettes', 'poche', 'doublure'] as const).map((place) => (
                  <button
                    id={`btn-accent-placement-${place}`}
                    key={place}
                    onClick={() => setPlacement(place)}
                    className={`p-3 text-center border rounded transition-all duration-300 focus:outline-none flex flex-col items-center justify-center space-y-1 ${
                      placement === place
                        ? 'bg-stone-900 border-amber-500 text-stone-50 font-medium'
                        : 'bg-stone-950/40 border-stone-850 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    <span className="text-xs font-serif uppercase tracking-wider">{place}</span>
                    <span className="text-[10px] font-mono text-amber-500 font-semibold">+{getPlacementExtraPrice(place)} €</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Cultural Education Details block */}
            <div className="p-5 bg-stone-900 border border-stone-850 rounded-lg space-y-3">
              <h4 className="text-xs font-mono text-amber-500 tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles size={12} /> Signification des Couleurs & Motifs
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed font-sans font-light">
                {selectedFabric.colorsMeaning}
              </p>
            </div>

            {/* Size & Personal Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              
              {/* Size Selector */}
              <div className="sm:col-span-4 space-y-2">
                <label className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Taille :</label>
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      id={`btn-config-size-${size}`}
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`flex-1 h-10 border rounded text-xs font-mono transition-all ${
                        selectedSize === size
                          ? 'bg-amber-600/10 border-amber-500 text-amber-500 font-bold'
                          : 'bg-transparent border-stone-850 text-stone-400 hover:border-stone-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Measurements notes */}
              <div className="sm:col-span-8 space-y-2">
                <label className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Mesures ou requêtes spécifiques (Optionnel) :</label>
                <input
                  id="input-config-notes"
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Ex: Longueur de manches ajustée à 64cm, carrure cintrée..."
                  className="w-full h-10 px-3 bg-stone-900 border border-stone-850 rounded text-stone-100 text-xs focus:outline-none focus:border-amber-500 placeholder-stone-600"
                />
              </div>

            </div>

            {/* Final Cost Summary & CTA */}
            <div className="pt-6 border-t border-stone-850 flex flex-col sm:flex-row items-center justify-between gap-6 bg-stone-900/40 p-6 rounded-lg border border-stone-850/80">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">DEVIS POUR CRÉATION UNIQUE</span>
                <div className="flex items-baseline justify-center sm:justify-start space-x-3">
                  <span className="text-3xl font-mono text-amber-500 font-bold">{totalPrice} €</span>
                  <span className="text-xs text-stone-500 font-sans">({selectedGarment.basePrice}€ base + {extraPrice}€ options)</span>
                </div>
              </div>

              <button
                id="btn-add-custom-outfit"
                onClick={handleCreateOutfit}
                className={`w-full sm:w-auto px-8 py-4 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 flex items-center justify-center space-x-2 ${
                  showSuccess
                    ? 'bg-green-700 text-stone-100 shadow-lg shadow-green-950/20'
                    : 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-lg shadow-amber-950/20'
                }`}
              >
                <ShoppingBag size={14} />
                <span>{showSuccess ? 'Création ajoutée !' : 'Commander cette œuvre'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
