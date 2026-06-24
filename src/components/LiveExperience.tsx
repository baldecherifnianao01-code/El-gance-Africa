import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Flame, 
  TrendingUp, 
  Mail, 
  Sparkles, 
  Check, 
  Compass, 
  ArrowRight,
  Clock
} from 'lucide-react';

export default function LiveExperience() {
  // Visitor counter state to simulate dynamic live changes
  const [onlineCount, setOnlineCount] = useState(128);
  const [currentPageCount, setCurrentPageCount] = useState(18);
  const [todayViews, setTodayViews] = useState(2453);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Fluctuating counters simulating real active traffic with natural cycles
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(prev => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + delta;
        return next < 110 ? 110 : next > 145 ? 145 : next;
      });

      setCurrentPageCount(prev => {
        const delta = Math.floor(Math.random() * 3) - 1; // -1 to +1
        const next = prev + delta;
        return next < 12 ? 12 : next > 25 ? 25 : next;
      });

      setTodayViews(prev => {
        const delta = Math.floor(Math.random() * 2); // 0 or 1 increment
        return prev + delta;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setEmail('');
    
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <div id="live-experience-container" className="bg-[#FAF8F5] pb-24 sm:pb-28">
      
      {/* 1. Live Visitor Counter Section */}
      <section id="live-traffic-section" className="py-12 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Subtle Live Badge Indicator */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/60 shadow-sm text-xs font-mono font-medium text-amber-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>ACTIVITÉ DE L'ATELIER EN DIRECT</span>
            </div>
          </div>

          {/* Counters Grid with exquisite soft shadows, light backgrounds, and colored accents */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            
            {/* Counter 1: Online Visitors */}
            <motion.div
              id="live-online-visitors"
              className="bg-white border border-stone-200/60 rounded-xl p-6 flex items-center gap-5 shadow-[0_4px_20px_rgba(40,30,20,0.03)] hover:shadow-[0_8px_25px_rgba(40,30,20,0.06)] transition-shadow duration-300 border-l-4 border-l-amber-600"
              whileHover={{ y: -2 }}
            >
              <div className="p-3 bg-amber-50 text-amber-700 rounded-lg shrink-0">
                <Users size={24} className="stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-serif font-bold text-stone-900 tracking-tight">
                    {onlineCount}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase tracking-wider">
                    En ligne
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-light font-sans">
                  Collectionneurs et passionnés parcourent actuellement notre maison d'art.
                </p>
              </div>
            </motion.div>

            {/* Counter 2: Product Views Today */}
            <motion.div
              id="live-today-views"
              className="bg-white border border-stone-200/60 rounded-xl p-6 flex items-center gap-5 shadow-[0_4px_20px_rgba(40,30,20,0.03)] hover:shadow-[0_8px_25px_rgba(40,30,20,0.06)] transition-shadow duration-300 border-l-4 border-l-orange-600"
              whileHover={{ y: -2 }}
            >
              <div className="p-3 bg-orange-50 text-orange-700 rounded-lg shrink-0">
                <Flame size={24} className="stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-[10px] font-mono text-stone-400 font-medium uppercase tracking-wider mr-1">Plus de</span>
                  <span className="text-3xl font-serif font-bold text-stone-900 tracking-tight">
                    {todayViews.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-light font-sans">
                  Personnes ont consulté nos créations haute couture aujourd'hui.
                </p>
              </div>
            </motion.div>

            {/* Counter 3: Current Page Viewers */}
            <motion.div
              id="live-current-viewers"
              className="bg-white border border-stone-200/60 rounded-xl p-6 flex items-center gap-5 shadow-[0_4px_20px_rgba(40,30,20,0.03)] hover:shadow-[0_8px_25px_rgba(40,30,20,0.06)] transition-shadow duration-300 border-l-4 border-l-emerald-600"
              whileHover={{ y: -2 }}
            >
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg shrink-0">
                <TrendingUp size={24} className="stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-serif font-bold text-stone-900 tracking-tight">
                    {currentPageCount}
                  </span>
                  <span className="text-[10px] font-mono text-amber-700 font-bold uppercase tracking-wider">
                    Actifs
                  </span>
                </div>
                <p className="text-xs text-stone-500 font-light font-sans">
                  Utilisateurs consultent actuellement cette page d'exception.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Beautiful Newsletter Subscription Section */}
      <section id="dedicated-newsletter-section" className="mt-12 sm:mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-stone-900 to-stone-950 rounded-2xl p-8 sm:p-12 lg:p-16 text-stone-100 shadow-xl border border-stone-850/60 relative overflow-hidden">
            
            {/* Fine Golden Deco Patterns */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-amber-500/[0.015] rounded-full pointer-events-none" />
            
            <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
              
              {/* Icon Badge */}
              <div className="inline-flex p-3 rounded-full bg-stone-900 border border-stone-800 text-amber-500 mb-2">
                <Mail size={24} className="stroke-[1.5]" />
              </div>

              {/* Catchy Title */}
              <span className="text-amber-500 font-mono text-xs tracking-[0.35em] uppercase block">
                Lettre d'Information Exclusive
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-widest uppercase text-white font-medium">
                La Lettre de l'Atelier
              </h2>
              
              <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
              
              {/* Short engaging description */}
              <p className="text-sm sm:text-base text-stone-400 font-light leading-relaxed max-w-2xl mx-auto">
                Rejoignez notre cercle restreint d'ambassadeurs de la mode. Soyez informé en priorité du lancement de nos nouvelles collections de prestige, recevez des invitations exclusives pour nos défilés privés et découvrez les récits secrets de nos artisans d’Afrique.
              </p>

              {/* Form container */}
              <div className="max-w-md mx-auto pt-4">
                <AnimatePresence mode="wait">
                  {subscribed ? (
                    <motion.div
                      key="success-newsletter"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-stone-900/80 border border-emerald-500/30 rounded-lg p-5 flex items-center justify-center gap-3 text-emerald-400 font-mono text-xs shadow-lg"
                    >
                      <Check size={18} className="shrink-0 stroke-[2.5]" />
                      <span>Votre abonnement de prestige a été enregistré avec succès !</span>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form-newsletter"
                      onSubmit={handleSubscribe}
                      className="flex flex-col sm:flex-row gap-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-500">
                          <Compass size={15} />
                        </div>
                        <input
                          id="newsletter-email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="votre.adresse@prestige.com"
                          className="w-full h-12 pl-10 pr-4 bg-stone-950 border border-stone-850 rounded text-stone-100 text-xs sm:text-sm placeholder-stone-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 font-sans transition-all duration-300"
                        />
                      </div>
                      
                      <button
                        id="newsletter-subscribe-btn"
                        type="submit"
                        className="h-12 px-6 bg-amber-600 hover:bg-amber-500 active:bg-amber-700 text-stone-950 font-serif font-bold text-xs tracking-[0.18em] uppercase rounded shadow-lg shadow-amber-600/10 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span>S'abonner</span>
                        <ArrowRight size={13} className="stroke-[2.5]" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
                
                <p className="text-[10px] text-stone-500 font-mono mt-3">
                  Aucun message indésirable. Désabonnement possible en un clic à tout moment.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
