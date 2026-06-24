import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Map, Sparkles, Navigation } from 'lucide-react';

export default function MapSection() {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '0688789184';
  const displayPhone = '06 88 78 91 84';
  const address = 'Riad Oulfa, Casablanca, Maroc';

  // Open WhatsApp Link
  const handleWhatsApp = () => {
    const text = encodeURIComponent("Bonjour, j'aimerais prendre rendez-vous pour découvrir les créations de prestige de l'Atelier Elegance Africa.");
    window.open(`https://wa.me/212688789184?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="map-location-section" className="py-20 sm:py-24 bg-[#FAF8F5] border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-700 font-mono text-xs tracking-[0.35em] uppercase block">
            Notre Atelier Physique
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase text-stone-950 flex items-center justify-center gap-3">
            <Map size={24} className="text-amber-700 stroke-[1.5]" /> Rendez-nous Visite
          </h2>
          <div className="h-[1px] w-24 bg-amber-700/30 mx-auto" />
          <p className="text-sm text-stone-600 font-light leading-relaxed">
            Venez essayer nos créations de prestige au cœur de notre salon d'exception. Nos stylistes et tailleurs vous y accueillent pour façonner vos silhouettes sur-mesure.
          </p>
        </div>

        {/* Visual Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column: Interactive Contact & WhatsApp Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-2xl border border-stone-200/60 p-6 sm:p-8 shadow-[0_4px_25px_rgba(40,30,20,0.03)] hover:shadow-[0_8px_30px_rgba(40,30,20,0.06)] transition-all duration-300 relative border-l-4 border-l-amber-600">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.02] rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-amber-700 uppercase block font-semibold">
                  Maison d'Art & Salon
                </span>
                <h3 className="text-2xl font-serif text-stone-950 tracking-wide uppercase mt-1">
                  Elegance Casablanca
                </h3>
              </div>

              <div className="space-y-4 pt-2">
                {/* Address Row */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-amber-50 text-amber-700 rounded-lg shrink-0">
                    <MapPin size={18} className="stroke-[1.5]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase text-stone-400 tracking-wider">Adresse de Prestige</p>
                    <p className="text-sm text-stone-800 font-medium font-sans">{address}</p>
                    <button 
                      onClick={copyAddress}
                      className="text-xs text-amber-700 hover:text-amber-600 font-mono underline underline-offset-2 transition-colors block pt-0.5"
                    >
                      {copied ? 'Adresse copiée !' : "Copier l'adresse"}
                    </button>
                  </div>
                </div>

                {/* Telephone Row */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-orange-50 text-orange-700 rounded-lg shrink-0">
                    <Phone size={18} className="stroke-[1.5]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase text-stone-400 tracking-wider">Ligne Directe</p>
                    <a 
                      href={`tel:${phoneNumber}`} 
                      className="text-sm text-stone-800 font-bold hover:text-amber-700 transition-colors font-sans block"
                    >
                      {displayPhone}
                    </a>
                    <p className="text-xs text-stone-500 font-light font-sans">Appel direct pour rendez-vous d'essayage</p>
                  </div>
                </div>

                {/* Hours Row */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-stone-50 text-stone-700 rounded-lg shrink-0">
                    <Clock size={18} className="stroke-[1.5]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase text-stone-400 tracking-wider">Heures d'Ouverture</p>
                    <p className="text-sm text-stone-800 font-medium font-sans">Mardi au Samedi : 10h00 — 20h00</p>
                    <p className="text-xs text-stone-500 font-light font-sans">Dimanche : 14h00 — 19h00 (Sur rdv uniquement)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium WhatsApp Button */}
            <div className="pt-8 border-t border-stone-100 mt-8 space-y-4">
              <div className="flex items-center gap-2 text-xs text-stone-500 font-light">
                <Sparkles size={14} className="text-amber-500 animate-pulse" />
                <span>Conseils couture instantanés via messagerie</span>
              </div>
              
              <button
                onClick={handleWhatsApp}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-serif font-bold text-xs tracking-[0.2em] uppercase rounded-xl transition-all duration-300 shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 flex items-center justify-center gap-3 transform hover:-translate-y-0.5"
              >
                <MessageSquare size={16} className="fill-current stroke-none" />
                <span>Discuter sur WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Right Column: Google Maps IFrame */}
          <div className="lg:col-span-7 bg-stone-100 rounded-2xl border border-stone-200 overflow-hidden shadow-[0_4px_25px_rgba(40,30,20,0.02)] min-h-[400px] flex flex-col relative group">
            
            {/* Elegant Floating Badge */}
            <div className="absolute top-4 left-4 z-10 bg-stone-900/90 text-stone-100 px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-wider flex items-center gap-2 shadow-lg backdrop-blur-sm">
              <Navigation size={12} className="text-amber-500 animate-bounce" />
              <span>CASABLANCA, MAROC</span>
            </div>

            {/* Encoded responsive map container centered on Riad Oulfa, Casablanca */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13303.404285813354!2d-7.669894982633056!3d33.53123896172671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d332612745bf%3A0xe108bc50d2f0995c!2sOulfa%2C%20Casablanca!5e0!3m2!1sfr!2sma!4v1719236100000!5m2!1sfr!2sma"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px', flex: 1 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Plan d'accès Riad Oulfa"
              className="w-full h-full filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
