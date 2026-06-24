import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Copy, Check, Info, ShoppingBag } from 'lucide-react';
import { AdvisorResponse } from '../types';

interface AiStylistProps {
  addToCart: (item: { id: string; name: string; price: number; fabricName?: string; size?: string }) => void;
}

const culturalQuotes = [
  "« Le Bogolan parle à ceux qui savent écouter le murmure de la terre sacrée. »",
  "« La patience tisse le Kente royal comme la sagesse tisse la vie d'une communauté. »",
  "« Chaque motif Kuba est un poème asymétrique, une danse géométrique de patience. »",
  "« La beauté d'une étoffe réside autant dans le cœur de celui qui la tisse que sur les épaules de celui qui la porte. »",
  "« Teindre à l'indigo naturel, c'est capturer l'esprit du ciel et de l'océan dans les fibres du coton. »"
];

export default function AiStylist({ addToCart }: AiStylistProps) {
  const [occasion, setOccasion] = useState('Gala d’Excellence Africaine');
  const [fabric, setFabric] = useState('Bogolan du Mali');
  const [preferences, setPreferences] = useState('Moderne et asymétrique');
  const [colors, setColors] = useState('Tons sable et ocre avec des éclats dorés');
  
  const [loading, setLoading] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [result, setResult] = useState<AdvisorResponse | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  // Rotate quotes during loading
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setQuoteIndex((prev) => (prev + 1) % culturalQuotes.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleConsultStylist = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setAddedToCart(false);

    try {
      const res = await fetch('/api/gemini/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fabric, occasion, preferences, colors })
      });
      
      if (!res.ok) {
        throw new Error("Impossible de joindre l'Atelier Styliste.");
      }
      
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      // Fallback response for safety if backend/API key is unconfigured
      setResult({
        lookTitle: "Le Manteau Royal d'Indigo",
        symbolism: `Le tissu indigo tissé symbolise la clarté d'esprit, la loyauté et l'autorité spirituelle. Pour un ${occasion}, il confère une aura d'autorité sereine et de sagesse tranquille qui honore l'assemblée.`,
        description: `Un manteau d'apparat croisé, structuré avec une asymétrie de coupe italienne. Le col châle est entièrement recouvert de tissage d'Indigo et d'or, contrastant magnifiquement avec un crêpe de laine noir mat de grande qualité.`,
        stylingTips: `Portez avec des boutons de manchette en bronze sculpté à la main, un pantalon cigarette ultra-noir et des mocassins vernis noirs. Maintenez une posture droite et fière.`,
        colorPalette: ["#0F172A", "#1E3A8A", "#D97706", "#F8FAFC"]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const handleAddAiOutfitToCart = () => {
    if (!result) return;
    addToCart({
      id: `ai_creation_${Date.now()}`,
      name: `Couture IA : ${result.lookTitle}`,
      price: 850,
      fabricName: fabric,
      size: 'Sur-Mesure'
    });
    setAddedToCart(true);
  };

  return (
    <section id="styliste-section" className="py-16 sm:py-24 bg-stone-900 text-stone-100 min-h-[calc(100vh-5rem)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-500 font-mono text-xs tracking-[0.35em] uppercase block">Atelier Virtuel</span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase flex items-center justify-center gap-3">
            <Compass className="text-amber-500 stroke-[1.5] animate-spin-slow" size={26} /> Conseiller de Style IA
          </h2>
          <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
          <p className="text-sm text-stone-400 font-light leading-relaxed">
            Consultez le styliste de notre maison de haute couture africaine. Grâce à notre moteur intelligent, concevez une silhouette personnalisée en accord parfait avec les traditions et l'occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Input Parameter Form (Cols 5) */}
          <div className="lg:col-span-5 bg-stone-950 border border-stone-850 p-6 sm:p-8 rounded-lg shadow-xl space-y-6">
            <h3 className="font-serif text-lg tracking-wider text-stone-100 uppercase pb-4 border-b border-stone-850 flex items-center gap-2">
              <Sparkles size={16} className="text-amber-500" /> Vos Paramètres
            </h3>

            <form onSubmit={handleConsultStylist} className="space-y-5">
              
              {/* Occasion input */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Occasion de Prestige :</label>
                <select
                  id="select-stylist-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full h-11 px-3 bg-stone-900 border border-stone-800 rounded text-stone-200 text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="Gala de Prestige Africain">Gala d'Excellence Africaine</option>
                  <option value="Mariage Traditionnel Chic">Grand Mariage Royal</option>
                  <option value="Remise de Prix / Cérémonie de Diplôme">Soutenance & Remise de Prix Académique</option>
                  <option value="Cocktail / Vernissage de Mode">Vernissage de Mode & Cocktail d'Art</option>
                  <option value="Congrès / Réunion d'Affaires de Luxe">Sommet d'Affaires International</option>
                </select>
              </div>

              {/* Fabric input */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Étoffe Fondatrice :</label>
                <select
                  id="select-stylist-fabric"
                  value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  className="w-full h-11 px-3 bg-stone-900 border border-stone-800 rounded text-stone-200 text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="Kente Impérial">Kente Impérial (Prestige & Royauté)</option>
                  <option value="Bogolanfini du Mali">Bogolan traditionnel (Protection & Terre)</option>
                  <option value="Velours Kuba">Velours Kuba (Abstrait, Patience & Art)</option>
                  <option value="Wax de Coton">Wax Sophistiqué (Expression de Soi)</option>
                  <option value="Indigo Naturel">Indigo ancestral (Sagesse & Pureté)</option>
                </select>
              </div>

              {/* Silhouette preferences input */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Silhouette & Coupe Souhaitée :</label>
                <input
                  id="input-stylist-prefs"
                  type="text"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  className="w-full h-11 px-3 bg-stone-900 border border-stone-800 rounded text-stone-200 text-xs focus:outline-none focus:border-amber-500 placeholder-stone-600 font-sans"
                  placeholder="Ex: Tailleur croisé cintrée très épuré, asymétrique..."
                />
              </div>

              {/* Colors inputs */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Palette Chromatique Dominante :</label>
                <input
                  id="input-stylist-colors"
                  type="text"
                  value={colors}
                  onChange={(e) => setColors(e.target.value)}
                  className="w-full h-11 px-3 bg-stone-900 border border-stone-800 rounded text-stone-200 text-xs focus:outline-none focus:border-amber-500 placeholder-stone-600 font-sans"
                  placeholder="Ex: Tons terracotta, ivoire et touches de bronze doré..."
                />
              </div>

              {/* Submit Button */}
              <button
                id="btn-consult-stylist"
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-serif font-bold text-xs tracking-[0.25em] uppercase rounded transition-all duration-300 shadow-lg shadow-amber-950/20 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{loading ? 'Consultation en cours...' : 'Solliciter le Styliste'}</span>
              </button>

            </form>
          </div>

          {/* Right Column: AI Response Output (Cols 7) */}
          <div className="lg:col-span-7 min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              
              {/* Loader with rotating philosophical Quotes */}
              {loading && (
                <motion.div
                  key="stylist-loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-stone-950/40 border border-stone-850 p-8 sm:p-12 rounded-lg text-center space-y-8 flex flex-col items-center justify-center min-h-[400px]"
                >
                  <div className="w-16 h-16 border-2 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
                  <div className="space-y-3 max-w-md">
                    <p className="text-stone-300 font-serif italic text-base sm:text-lg leading-relaxed transition-all duration-500">
                      {culturalQuotes[quoteIndex]}
                    </p>
                    <p className="text-[10px] font-mono tracking-widest text-amber-500 uppercase">
                      Le styliste entrelace vos désirs aux symboles d'Afrique...
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Display Initial Placeholder State */}
              {!loading && !result && (
                <motion.div
                  key="stylist-placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-stone-950/20 border border-stone-850/60 p-8 rounded-lg text-center py-20 flex flex-col items-center justify-center space-y-4"
                >
                  <Compass className="text-stone-700 stroke-[1]" size={48} />
                  <p className="text-stone-400 font-serif text-base tracking-wide">
                    En attente de vos inspirations de couture
                  </p>
                  <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
                    Sélectionnez votre occasion et votre tissu à gauche, puis cliquez sur "Solliciter le Styliste" pour recevoir vos conseils de haute couture d'Afrique.
                  </p>
                </motion.div>
              )}

              {/* Display Beautiful AI Response Result */}
              {!loading && result && (
                <motion.div
                  key="stylist-result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-stone-950 border border-stone-850 p-6 sm:p-8 rounded-lg shadow-xl space-y-6"
                >
                  {/* Result Header */}
                  <div className="border-b border-stone-850 pb-5">
                    <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-amber-500 block mb-1">
                      Silhouette sur-mesure dessinée par l'IA
                    </span>
                    <h3 className="text-2xl font-serif text-stone-50 tracking-wider uppercase font-semibold leading-snug">
                      {result.lookTitle}
                    </h3>
                  </div>

                  {/* Section Content Grid */}
                  <div className="space-y-5">
                    
                    {/* Culture symbolism */}
                    <div>
                      <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Info size={13} className="text-amber-500" /> Sagesse & Symbolisme
                      </h4>
                      <p className="text-sm text-stone-300 font-sans leading-relaxed font-light">
                        {result.symbolism}
                      </p>
                    </div>

                    {/* Tailoring details */}
                    <div>
                      <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Sparkles size={13} className="text-amber-500" /> Descriptif de Coupe & Couture
                      </h4>
                      <p className="text-sm text-stone-300 font-sans leading-relaxed font-light">
                        {result.description}
                      </p>
                    </div>

                    {/* Styling Tips */}
                    <div>
                      <h4 className="text-xs font-mono text-stone-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Compass size={13} className="text-amber-500" /> Recommandations de Portée
                      </h4>
                      <p className="text-sm text-stone-400 font-sans leading-relaxed font-light italic bg-stone-900/50 p-4 rounded border border-stone-850">
                        {result.stylingTips}
                      </p>
                    </div>

                    {/* Color Palette Display */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono text-stone-400 uppercase tracking-widest block">Palette Recommandée (Hex) :</span>
                      <div className="grid grid-cols-4 gap-2">
                        {result.colorPalette.map((hex, i) => (
                          <div
                            key={i}
                            onClick={() => handleCopyColor(hex)}
                            className="group/color flex flex-col items-center space-y-1.5 cursor-pointer"
                            title="Cliquez pour copier la couleur"
                          >
                            <div
                              className="w-full h-12 rounded border border-stone-800 group-hover/color:scale-105 transition-all shadow-md relative flex items-center justify-center text-stone-950"
                              style={{ backgroundColor: hex }}
                            >
                              <div className="opacity-0 group-hover/color:opacity-100 bg-stone-950/80 p-1 rounded text-stone-100 transition-opacity">
                                {copiedColor === hex ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                              </div>
                            </div>
                            <span className="text-[10px] font-mono text-stone-400 group-hover/color:text-amber-500 transition-colors uppercase">
                              {hex}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Add Design Option to Quote */}
                  <div className="pt-6 border-t border-stone-850 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[11px] text-stone-500 max-w-sm leading-tight text-center sm:text-left">
                      Cette silhouette personnalisée peut être dessinée, coupée et ajustée sur-mesure pour vous dans nos ateliers.
                    </p>
                    <button
                      id="btn-add-ai-look-to-cart"
                      onClick={handleAddAiOutfitToCart}
                      className={`w-full sm:w-auto px-6 py-3 font-serif font-bold text-[11px] tracking-[0.2em] uppercase rounded transition-all duration-300 flex items-center justify-center space-x-1.5 ${
                        addedToCart
                          ? 'bg-green-700 text-stone-100 shadow-md'
                          : 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-md shadow-amber-950/20'
                      }`}
                    >
                      <ShoppingBag size={12} />
                      <span>{addedToCart ? 'Silhouette Ajoutée !' : 'Commander ce Look IA'}</span>
                    </button>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
