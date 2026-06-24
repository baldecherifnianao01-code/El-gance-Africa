import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { IMAGES } from '../imageHelper';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  return (
    <section id="hero-section" className="relative min-h-[calc(100vh-5rem)] bg-stone-950 text-stone-100 flex flex-col justify-center overflow-hidden">
      
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-amber-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Brand Introduction Text (Left Column) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center lg:justify-start space-x-2 text-amber-500 font-mono text-xs tracking-[0.3em] uppercase bg-amber-500/10 px-4 py-2 rounded-full self-center lg:self-start border border-amber-500/20"
            >
              <Sparkles size={12} className="animate-spin" />
              <span>Projet de Fin d’Études • Excellence</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light tracking-[0.08em] leading-[1.15] text-stone-50">
                L’Allure de <br />
                <span className="font-semibold text-amber-500 italic">l'Afrique Moderne</span>
              </h1>
              <div className="h-1 w-20 bg-amber-500/40 rounded mx-auto lg:mx-0 mt-2" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-stone-400 font-sans text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-light"
            >
              Elegance Africa redéfinit le prêt-à-porter de luxe en mariant les lignes pures du minimalisme contemporain à la richesse narrative des textiles traditionnels d'Afrique. De la géométrie mystique du Bogolan malien à la noblesse impériale du Kente ghanéen, chaque silhouette célèbre un patrimoine éternel.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                id="btn-hero-collections"
                onClick={() => setActiveTab('collections')}
                className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 shadow-lg shadow-amber-950/20 flex items-center justify-center space-x-2"
              >
                <span>Explorer les Collections</span>
                <ChevronRight size={14} />
              </button>
              
              <button
                id="btn-hero-atelier"
                onClick={() => setActiveTab('atelier')}
                className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-stone-900 text-stone-200 hover:text-stone-50 border border-stone-700 hover:border-stone-500 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 flex items-center justify-center"
              >
                Atelier Sur-Mesure
              </button>
            </motion.div>

            {/* Cultural Footnote */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="pt-6 border-t border-stone-850/50 text-stone-500 font-mono text-[10px] tracking-wider leading-relaxed"
            >
              Conçu sans images de style européen pour honorer l'authenticité et la splendeur des coupes et visages du continent.
            </motion.div>
          </div>

          {/* Splendid Brand Artwork (Right Column) */}
          <div className="lg:col-span-7 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative w-full max-w-2xl h-[450px] sm:h-[550px] rounded-lg overflow-hidden border border-stone-800 shadow-2xl shadow-black/80"
            >
              {/* Geometric African Frame Borders */}
              <div className="absolute inset-4 border border-amber-500/20 rounded pointer-events-none z-20" />
              <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-amber-500/60 pointer-events-none z-20" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-amber-500/60 pointer-events-none z-20" />

              {/* The Master Image Asset */}
              <img
                src={IMAGES.hero}
                alt="Elegance Africa Luxury Model Haute Couture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter saturate-[1.1] hover:scale-105 transition-transform duration-1000"
              />

              {/* Elegant floating badge on image */}
              <div className="absolute bottom-8 left-8 right-8 bg-stone-950/85 backdrop-blur-md p-5 border border-stone-800 rounded z-30">
                <p className="text-amber-500 font-mono text-[10px] tracking-[0.3em] uppercase mb-1">Look de Défilé</p>
                <h3 className="font-serif text-base text-stone-100 uppercase tracking-widest">Robe Impériale "Or d'Ashanti"</h3>
                <p className="text-xs text-stone-400 mt-1 font-light font-sans">Fusion d'un corset structuré minimaliste et d'un plissé Kente tissé d'or.</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
