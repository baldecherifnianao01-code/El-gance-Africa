import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Users, Shirt, Heart, Clock, Sparkles } from 'lucide-react';

interface StatItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  targetValue: number;
  prefix: string;
  suffix: string;
  label: string;
  description: string;
  colorClass: string;
  bgGlow: string;
}

export default function StatsCounter() {
  const [clientsCount, setClientsCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [satisfactionCount, setSatisfactionCount] = useState(0);

  // Run a smooth counter animation on mount
  useEffect(() => {
    // Clients: 0 -> 500
    const clientsTimer = setInterval(() => {
      setClientsCount(prev => {
        if (prev >= 500) {
          clearInterval(clientsTimer);
          return 500;
        }
        return prev + 10;
      });
    }, 20);

    // Products: 0 -> 1200
    const productsTimer = setInterval(() => {
      setProductsCount(prev => {
        if (prev >= 1200) {
          clearInterval(productsTimer);
          return 1200;
        }
        return prev + 25;
      });
    }, 20);

    // Satisfaction: 0 -> 98
    const satisfactionTimer = setInterval(() => {
      setSatisfactionCount(prev => {
        if (prev >= 98) {
          clearInterval(satisfactionTimer);
          return 98;
        }
        return prev + 2;
      });
    }, 20);

    return () => {
      clearInterval(clientsTimer);
      clearInterval(productsTimer);
      clearInterval(satisfactionTimer);
    };
  }, []);

  const stats = [
    {
      id: 'stat-clients',
      icon: Users,
      value: `+${clientsCount}`,
      label: 'Clients de Prestige',
      description: 'Célébrités, collectionneurs et passionnés à travers le monde.',
      colorClass: 'text-amber-700',
      bgGlow: 'from-amber-500/5 to-transparent',
      borderColor: 'hover:border-amber-500/30'
    },
    {
      id: 'stat-produits',
      icon: Shirt,
      value: `+${productsCount}`,
      label: 'Créations d’Art',
      description: 'Pièces uniques haute couture façonnées entièrement à la main.',
      colorClass: 'text-orange-700',
      bgGlow: 'from-orange-500/5 to-transparent',
      borderColor: 'hover:border-orange-500/30'
    },
    {
      id: 'stat-satisfaction',
      icon: Heart,
      value: `${satisfactionCount}%`,
      label: 'Satisfaction Absolue',
      description: 'L’excellence de nos broderies et l’ajustement sur-mesure parfait.',
      colorClass: 'text-emerald-700',
      bgGlow: 'from-emerald-500/5 to-transparent',
      borderColor: 'hover:border-emerald-500/30'
    },
    {
      id: 'stat-support',
      icon: Clock,
      value: '24h/7',
      label: 'Service d’Exception',
      description: 'Stylistes et conseillers personnels à votre écoute à tout instant.',
      colorClass: 'text-stone-800',
      bgGlow: 'from-stone-500/5 to-transparent',
      borderColor: 'hover:border-stone-500/30'
    }
  ];

  return (
    <section id="statistics-counter-section" className="py-16 sm:py-20 bg-stone-50 border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Decorative subtle header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-amber-700 animate-pulse" />
            <span className="text-amber-700 font-mono text-[10px] tracking-[0.35em] uppercase font-bold">
              LES CHIFFRES DE NOTRE MAISON
            </span>
            <Sparkles size={14} className="text-amber-700 animate-pulse" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif tracking-widest uppercase text-stone-950">
            Un Savoir-Faire Éprouvé
          </h2>
          <div className="h-[1px] w-16 bg-amber-700/30 mx-auto" />
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                id={stat.id}
                className={`bg-white rounded-2xl border border-stone-200/60 p-6 sm:p-8 shadow-[0_4px_18px_rgba(40,30,20,0.02)] transition-all duration-500 flex flex-col justify-between hover:shadow-[0_8px_25px_rgba(40,30,20,0.05)] bg-gradient-to-br ${stat.bgGlow} ${stat.borderColor}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center border border-stone-100 ${stat.colorClass} transition-colors duration-300`}>
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>

                  {/* Value */}
                  <div className="space-y-1">
                    <span className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight block">
                      {stat.value}
                    </span>
                    <h4 className="text-xs font-mono font-bold text-stone-850 uppercase tracking-wider">
                      {stat.label}
                    </h4>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-500 font-light mt-4 leading-relaxed font-sans border-t border-stone-100/60 pt-3">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
