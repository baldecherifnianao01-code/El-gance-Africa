import React, { useState } from 'react';
import { BookOpen, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { traditionalFabrics } from '../data';

export default function CulturalGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="culture-section" className="py-16 sm:py-24 bg-stone-950 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-500 font-mono text-xs tracking-[0.35em] uppercase block">Patrimoine Éternel</span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase flex items-center justify-center gap-3">
            <BookOpen size={24} className="text-amber-500 stroke-[1.5]" /> Les Étoffes d'Afrique
          </h2>
          <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
          <p className="text-sm text-stone-400 font-light leading-relaxed">
            Derrière chaque couleur, chaque torsion de fil et chaque motif géométrique se cache une cosmogonie, une philosophie ou un récit historique. Découvrez l'écriture sacrée de nos textiles.
          </p>
        </div>

        {/* Culture Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {traditionalFabrics.map((fabric) => {
            const isExpanded = expandedId === fabric.id;

            return (
              <div
                id={`culture-card-${fabric.id}`}
                key={fabric.id}
                className="bg-stone-900 border border-stone-850 p-6 sm:p-8 rounded-lg shadow-xl hover:border-amber-500/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  {/* Card Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block">
                        {fabric.origin}
                      </span>
                      <h3 className="text-lg font-serif tracking-wide uppercase text-stone-100 mt-1">
                        {fabric.name}
                      </h3>
                    </div>
                    <span className="p-2 bg-stone-950 rounded text-amber-500/80 border border-stone-850">
                      <Sparkles size={14} />
                    </span>
                  </div>

                  {/* Core Symbolism highlight */}
                  <div className="p-4 bg-stone-950 border border-stone-850 rounded">
                    <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
                      Symbolique Majeure :
                    </span>
                    <p className="text-xs text-stone-300 font-medium font-serif italic">
                      "{fabric.symbolism}"
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-stone-400 font-sans leading-relaxed font-light">
                    {fabric.description}
                  </p>

                  {/* Expandable Historical Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        id={`expanded-details-${fabric.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden space-y-4 pt-4 border-t border-stone-850"
                      >
                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-mono text-amber-500 tracking-widest uppercase">
                            Histoire & Genèse :
                          </h4>
                          <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
                            {fabric.history}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-mono text-amber-500 tracking-widest uppercase">
                            Sémantique des Couleurs :
                          </h4>
                          <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
                            {fabric.colorsMeaning}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Expand Toggle Button */}
                <button
                  id={`btn-expand-culture-${fabric.id}`}
                  onClick={() => toggleExpand(fabric.id)}
                  className="mt-6 w-full py-2.5 bg-stone-950 hover:bg-stone-850 border border-stone-850 hover:border-stone-700 text-stone-400 hover:text-stone-200 transition-all text-[11px] font-mono tracking-widest uppercase rounded flex items-center justify-center gap-1 focus:outline-none"
                >
                  <span>{isExpanded ? 'Masquer les détails' : 'Lire le récit complet'}</span>
                  {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>

              </div>
            );
          })}
        </div>

        {/* Decorative Wisdom Banner */}
        <div className="mt-16 bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 border border-stone-850 p-8 sm:p-10 rounded-lg max-w-4xl mx-auto text-center space-y-4">
          <p className="font-serif italic text-base sm:text-lg text-stone-200 max-w-2xl mx-auto leading-relaxed">
            « Jusqu'à ce que les lions aient leurs propres historiens, les récits de chasse tourneront toujours à la gloire du chasseur. »
          </p>
          <div className="h-[1px] w-12 bg-amber-500/40 mx-auto" />
          <span className="text-[10px] font-mono tracking-[0.2em] text-amber-500 uppercase block">Proverbe Africain éternel</span>
        </div>

      </div>
    </section>
  );
}
