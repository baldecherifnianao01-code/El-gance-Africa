import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  Instagram, 
  Facebook, 
  Youtube,
  Sparkles,
  ArrowRight
} from 'lucide-react';

// Custom TikTok SVG Icon as fallback in case lucide's Tiktok varies, or to make it perfectly branded
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function ContactSocials() {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Social Stats with interactive states
  const [socialStats, setSocialStats] = useState([
    {
      name: 'Instagram',
      handle: '@elegance_africa',
      followers: '428K',
      followersLabel: 'Abonnés de Prestige',
      icon: Instagram,
      color: 'hover:text-pink-600 hover:border-pink-500/30 hover:bg-pink-50/40',
      accentColor: 'text-pink-600',
      bgGlow: 'rgba(219,39,119,0.03)',
      url: 'https://instagram.com'
    },
    {
      name: 'TikTok',
      handle: '@elegance.africa',
      followers: '615K',
      followersLabel: 'Créateurs & Passionnés',
      icon: TikTokIcon,
      color: 'hover:text-stone-100 hover:border-stone-700 hover:bg-stone-900',
      accentColor: 'text-teal-400',
      bgGlow: 'rgba(20,184,166,0.03)',
      url: 'https://tiktok.com',
      darkThemeOnHover: true
    },
    {
      name: 'Facebook',
      handle: 'Elegance Africa Couture',
      followers: '195K',
      followersLabel: 'Membres Communauté',
      icon: Facebook,
      color: 'hover:text-blue-600 hover:border-blue-500/30 hover:bg-blue-50/40',
      accentColor: 'text-blue-600',
      bgGlow: 'rgba(37,99,235,0.03)',
      url: 'https://facebook.com'
    },
    {
      name: 'YouTube',
      handle: 'Elegance Africa Atelier',
      followers: '89K',
      followersLabel: 'Lecteurs & Coulisses',
      icon: Youtube,
      color: 'hover:text-red-600 hover:border-red-500/30 hover:bg-red-50/40',
      accentColor: 'text-red-600',
      bgGlow: 'rgba(220,38,38,0.03)',
      url: 'https://youtube.com'
    }
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate API request send
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Auto-dismiss success message
      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div id="contact-and-socials-container" className="bg-[#FAF8F5]">
      
      {/* 1. Contact Form Section */}
      <section id="contact-section" className="py-20 sm:py-24 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-amber-700 font-mono text-xs tracking-[0.35em] uppercase block">
              Contact d'Exception
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase text-stone-950 flex items-center justify-center gap-3">
              <Sparkles size={24} className="text-amber-700 stroke-[1.5] animate-pulse" /> Écrivez à l'Atelier
            </h2>
            <div className="h-[1px] w-24 bg-amber-700/30 mx-auto" />
            <p className="text-sm text-stone-600 font-light leading-relaxed">
              Pour des demandes de sur-mesure couture, des partenariats de prestige ou des essayages privés, nos maîtres tailleurs et stylistes sont à votre entière disposition.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Elegant Form Card with light background, subtle shadows, and colored accents */}
            <div className="bg-white rounded-2xl border border-stone-200/60 shadow-[0_4px_30px_rgba(40,30,20,0.03)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
              
              {/* Informational Column (Left) */}
              <div className="md:col-span-5 bg-stone-900 text-stone-200 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="space-y-6 relative z-10">
                  <span className="text-amber-500 font-mono text-[9px] tracking-[0.3em] uppercase block">Atelier Central</span>
                  <h3 className="text-2xl font-serif tracking-wider uppercase text-white">
                    Elegance Africa
                  </h3>
                  <div className="h-[1px] w-12 bg-amber-500/40" />
                  
                  <div className="space-y-4 font-sans font-light text-xs sm:text-sm text-stone-300">
                    <p className="leading-relaxed">
                      Chaque pièce est dessinée, brodée et façonnée à la main au cœur de notre atelier de Dakar.
                    </p>
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>Rue de l'Artisanat d'Art, Dakar, Sénégal</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>+221 33 824 50 50</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>contact@elegance-africa.com</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-stone-800/60 text-[10px] text-stone-500 font-mono tracking-wider relative z-10">
                  <p>Heures de consultation privée :</p>
                  <p className="text-stone-300 mt-1">Lundi au Samedi — 09h00 à 19h00</p>
                </div>
              </div>

              {/* Form Column (Right) */}
              <div className="md:col-span-7 p-8 sm:p-10 relative bg-white">
                <AnimatePresence mode="wait">
                  {isSent ? (
                    <motion.div
                      key="success-form"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                        <CheckCircle size={32} className="stroke-[1.5]" />
                      </div>
                      <h4 className="text-xl font-serif text-stone-900 uppercase tracking-wide">
                        Message Envoyé !
                      </h4>
                      <p className="text-xs text-stone-500 max-w-sm mx-auto font-light leading-relaxed">
                        Merci pour votre message de prestige. Un conseiller de notre maison de couture ou notre maître tailleur prendra contact avec vous sous 24 heures.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form-input"
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Name input with internal icon */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-500 tracking-wider block">
                          Votre Nom Complet <span className="text-amber-600">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                            <User size={15} />
                          </div>
                          <input
                            type="text"
                            name="name"
                            required
                            placeholder="Ex: Safiatou Diop"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-stone-50 border border-stone-200 rounded pl-10 pr-3 py-2.5 text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Email input with internal icon */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono uppercase text-stone-500 tracking-wider block">
                            Adresse Email <span className="text-amber-600">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                              <Mail size={15} />
                            </div>
                            <input
                              type="email"
                              name="email"
                              required
                              placeholder="votre@prestige.com"
                              value={formData.email}
                              onChange={handleInputChange}
                              className="w-full bg-stone-50 border border-stone-200 rounded pl-10 pr-3 py-2.5 text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition-all"
                            />
                          </div>
                        </div>

                        {/* Phone input with internal icon */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono uppercase text-stone-500 tracking-wider block">
                            Téléphone
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                              <Phone size={15} />
                            </div>
                            <input
                              type="tel"
                              name="phone"
                              placeholder="Ex: +221 77 123 45 67"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full bg-stone-50 border border-stone-200 rounded pl-10 pr-3 py-2.5 text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Message input with internal icon */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-500 tracking-wider block">
                          Votre Projet Couture ou Demande <span className="text-amber-600">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute top-3 left-3 pointer-events-none text-stone-400">
                            <MessageSquare size={15} />
                          </div>
                          <textarea
                            name="message"
                            required
                            rows={4}
                            placeholder="Décrivez ici vos envies créatives, vos mesures ou vos questions de prestige..."
                            value={formData.message}
                            onChange={handleInputChange}
                            className="w-full bg-stone-50 border border-stone-200 rounded pl-10 pr-3 py-2.5 text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-3.5 bg-amber-700 hover:bg-amber-600 text-white font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 shadow-md flex items-center justify-center gap-2 ${
                          isSubmitting ? 'opacity-80 cursor-wait' : ''
                        }`}
                      >
                        {isSubmitting ? (
                          <span>Envoi en cours...</span>
                        ) : (
                          <>
                            <Send size={12} />
                            <span>Envoyer le Message</span>
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. Social Media Section */}
      <section id="social-media-section" className="py-20 sm:py-24 bg-stone-100 border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-amber-700 font-mono text-xs tracking-[0.35em] uppercase block">
              Esprit Communautaire
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase text-stone-950">
              Vivez Elegance Africa en Direct
            </h2>
            <div className="h-[1px] w-24 bg-amber-700/30 mx-auto" />
            <p className="text-sm text-stone-600 font-light leading-relaxed">
              Suivez les coulisses de notre atelier de Dakar, assistez à nos défilés virtuels et découvrez nos moodboards d'inspiration sur nos différents salons d'exception.
            </p>
          </div>

          {/* Social Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {socialStats.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  id={`social-card-${social.name.toLowerCase()}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group bg-white border border-stone-200/80 rounded-xl p-6 flex flex-col justify-between h-[210px] shadow-[0_4px_12px_rgba(40,30,20,0.02)] transition-all duration-500 ${social.color}`}
                  whileHover={{ 
                    y: -8, 
                    boxShadow: '0 12px 24px rgba(40,30,20,0.06)',
                  }}
                  style={{
                    backgroundImage: `radial-gradient(circle at top right, ${social.bgGlow}, transparent)`
                  }}
                >
                  <div className="flex justify-between items-start">
                    {/* Branded Icon with custom hover border */}
                    <div className="p-3 bg-stone-50 group-hover:bg-transparent rounded-lg border border-stone-100 group-hover:border-transparent transition-all duration-300">
                      <Icon className="w-6 h-6 stroke-[1.5] transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    
                    {/* Follower Badge */}
                    <span className="text-[10px] font-mono text-stone-400 group-hover:text-stone-600 bg-stone-50 group-hover:bg-white border border-stone-200/40 px-2.5 py-1 rounded-full transition-colors">
                      SUIVRE
                    </span>
                  </div>

                  {/* Followers Display with interactive hover accentuation */}
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-serif font-bold text-stone-900 group-hover:text-stone-950 tracking-tight">
                        {social.followers}
                      </span>
                      <span className={`text-xs font-mono font-medium ${social.accentColor} animate-pulse`}>
                        ● Live
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-stone-500 uppercase tracking-wider group-hover:text-stone-700">
                      {social.followersLabel}
                    </p>
                  </div>

                  {/* Channel / Handle */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-sans text-stone-500 group-hover:text-stone-800">
                    <span className="font-light">{social.handle}</span>
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
                  </div>
                </motion.a>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
