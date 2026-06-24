import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Comment commander ?',
    answer: "Pour commander une de nos créations exclusives ou concevoir une pièce sur-mesure, vous pouvez soit utiliser notre formulaire de contact ci-dessus, soit nous contacter directement via notre bouton WhatsApp pour planifier un appel. Un styliste dédié étudiera vos mesures, vos préférences de textiles sacrés (Kente, Bogolan, Lin royal) et co-créera avec vous votre silhouette idéale lors d'un rendez-vous privé."
  },
  {
    id: 'faq-2',
    question: 'Quels sont les tarifs ?',
    answer: "Nos créations célèbrent le savoir-faire artisanal de haute couture d'Afrique. Nos tuniques et chemises de prêt-à-porter de prestige débutent à partir de 1 200 DH, tandis que nos ensembles de cérémonie, grands boubous asymétriques et robes d'apparat sur-mesure font l'objet d'un devis personnalisé gratuit suite à notre première consultation privée."
  },
  {
    id: 'faq-3',
    question: 'Combien de temps ?',
    answer: "Chaque pièce demande un travail d'orfèvre minutieux (tissage à la main, broderies artisanales traditionnelles et ajustements de coupe). Pour les modèles de nos collections courantes, comptez 7 à 10 jours de confection. Pour les pièces de haute couture sur-mesure les plus complexes ou de cérémonie, le délai de création est généralement de 3 à 4 semaines."
  },
  {
    id: 'faq-4',
    question: 'Paiement disponible ?',
    answer: "Nous acceptons plusieurs modes de paiement sécurisés pour faciliter vos acquisitions prestigieuses : virements bancaires, cartes de crédit nationales et internationales, ainsi que les règlements sécurisés par virement direct ou en espèces lors de la validation finale de vos essayages au sein de notre atelier physique."
  }
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const handleWhatsAppHelp = () => {
    const text = encodeURIComponent("Bonjour, j'ai lu votre FAQ et j'ai une question supplémentaire concernant les créations de l'Atelier.");
    window.open(`https://wa.me/212688789184?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="faq-section" className="py-20 sm:py-24 bg-[#FAF8F5] border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="text-amber-700 font-mono text-xs tracking-[0.35em] uppercase block">
            Questions Fréquentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase text-stone-950 flex items-center justify-center gap-3">
            <HelpCircle size={24} className="text-amber-700 stroke-[1.5]" /> Guide de l’Atelier
          </h2>
          <div className="h-[1px] w-24 bg-amber-700/30 mx-auto" />
          <p className="text-sm text-stone-600 font-light leading-relaxed">
            Trouvez les réponses clés pour acquérir vos créations de prestige ou planifier votre prochaine séance de co-création sur-mesure.
          </p>
        </div>

        {/* Accordion Layout */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id}
                id={item.id}
                className="bg-white rounded-xl border border-stone-200/60 shadow-[0_3px_15px_rgba(40,30,20,0.02)] overflow-hidden transition-all duration-300"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left transition-colors duration-200 hover:bg-stone-50/50"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg text-stone-900 font-medium tracking-wide">
                    {item.question}
                  </span>
                  
                  {/* Circle wrapped chevron */}
                  <div className={`w-8 h-8 rounded-full border border-stone-150 flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen ? 'bg-amber-600 border-amber-600 text-white rotate-180' : 'text-stone-500 hover:border-stone-300'
                  }`}>
                    <ChevronDown size={16} />
                  </div>
                </button>

                {/* Animated Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed font-light border-t border-stone-100 font-sans">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Dynamic CTA Footer Card */}
        <div className="mt-14 bg-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 border border-stone-850/60 shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/[0.03] rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-2 text-center sm:text-left relative z-10">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-amber-500 font-mono text-[10px] tracking-wider uppercase">
              <Sparkles size={12} className="animate-pulse" />
              <span>Une Question Particulière ?</span>
            </div>
            <h4 className="text-lg sm:text-xl font-serif text-white tracking-wide uppercase">
              Notre équipe est à votre service
            </h4>
            <p className="text-xs text-stone-400 font-light max-w-md leading-relaxed">
              Vous avez un projet couture complexe ou une demande d’événement ? Obtenez une réponse directe de nos stylistes.
            </p>
          </div>

          <button
            onClick={handleWhatsAppHelp}
            className="px-5 py-3.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-serif font-bold text-xs tracking-widest uppercase rounded shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2.5 shrink-0 transform hover:-translate-y-0.5"
          >
            <MessageCircle size={14} className="fill-current stroke-none" />
            <span>Poser ma question</span>
            <ArrowRight size={12} />
          </button>
        </div>

      </div>
    </section>
  );
}
