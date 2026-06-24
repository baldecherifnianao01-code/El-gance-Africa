import React, { useState } from 'react';
import { 
  Mail, 
  Compass, 
  Award, 
  Check, 
  Instagram, 
  Facebook, 
  Youtube, 
  MapPin, 
  Phone,
  Sparkles
} from 'lucide-react';
import { IMAGES } from '../imageHelper';

// Custom TikTok SVG Icon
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

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer id="app-footer" className="bg-stone-950 border-t border-stone-900 text-stone-400 py-16 sm:py-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid (4 + 2 + 3 + 3 = 12 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* 1. Brand Logo, Concept & Social Media Icons (Cols 4) */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="text-stone-100 font-serif tracking-[0.25em] text-xl uppercase font-bold">
                ELEGANCE AFRICA
              </span>
              <span className="text-[9px] tracking-[0.4em] text-amber-500 uppercase font-mono mt-1 font-semibold">
                Haute Couture & Héritage
              </span>
            </div>
            
            <p className="text-xs leading-relaxed text-stone-500 max-w-sm font-light">
              Une marque pionnière mariant le minimalisme contemporain et les textiles sacrés d'Afrique. Projet universitaire de fin d'études explorant l'avenir de la mode éthique et culturelle de prestige.
            </p>

            {/* Social Icons with animations & hover effects */}
            <div className="space-y-3">
              <h5 className="text-[10px] font-mono tracking-widest uppercase text-stone-300">
                Nos Réseaux de Prestige
              </h5>
              <div className="flex items-center gap-3">
                {[
                  { icon: Instagram, href: 'https://instagram.com', name: 'Instagram', hoverClass: 'hover:bg-pink-600 hover:text-white' },
                  { icon: TikTokIcon, href: 'https://tiktok.com', name: 'TikTok', hoverClass: 'hover:bg-stone-100 hover:text-stone-950' },
                  { icon: Facebook, href: 'https://facebook.com', name: 'Facebook', hoverClass: 'hover:bg-blue-600 hover:text-white' },
                  { icon: Youtube, href: 'https://youtube.com', name: 'YouTube', hoverClass: 'hover:bg-red-600 hover:text-white' },
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      className={`w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 transition-all duration-300 ${social.hoverClass} transform hover:-translate-y-1 shadow-sm`}
                    >
                      <Icon size={15} className="stroke-[1.5]" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Graduation Project Badge */}
            <div className="flex items-center space-x-2.5 p-3 bg-stone-900/60 border border-stone-850 rounded max-w-xs">
              <Award size={18} className="text-amber-500 shrink-0" />
              <div className="font-mono text-[9px] tracking-wide leading-normal">
                <p className="text-stone-300 font-bold uppercase">Projet de Fin d’Études</p>
                <p className="text-stone-500">Soutenance majeure • 2026</p>
              </div>
            </div>
          </div>

          {/* 2. Liens Rapides (Cols 2) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono tracking-widest uppercase text-stone-200">
              Navigation
            </h4>
            <div className="h-[1px] w-8 bg-amber-500/30" />
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a href="#collections-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Collections
                </a>
              </li>
              <li>
                <a href="#campaigns-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Campagnes
                </a>
              </li>
              <li>
                <a href="#atelier-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Atelier Co-Création
                </a>
              </li>
              <li>
                <a href="#styliste-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Styliste IA
                </a>
              </li>
              <li>
                <a href="#testimonials-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Avis Clients
                </a>
              </li>
              <li>
                <a href="#culture-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Patrimoine
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Contact
                </a>
              </li>
              <li>
                <a href="#map-location-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Atelier Maroc
                </a>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-amber-500 transition-colors block py-0.5">
                  Questions Fréquentes (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Contact Details (Cols 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono tracking-widest uppercase text-stone-200">
              Atelier & Contact
            </h4>
            <div className="h-[1px] w-8 bg-amber-500/30" />
            <ul className="space-y-3.5 text-xs font-light text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-amber-500 shrink-0 mt-0.5 stroke-[1.5]" />
                <span>
                  Rue de l'Artisanat d'Art,<br />
                  Dakar, Sénégal
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-amber-500 shrink-0 stroke-[1.5]" />
                <span>+221 33 824 50 50</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-amber-500 shrink-0 stroke-[1.5]" />
                <span className="break-all">contact@elegance-africa.com</span>
              </li>
              <li className="flex items-center gap-2.5 text-[10px] font-mono text-stone-500 pt-1">
                <Sparkles size={12} className="text-amber-500 shrink-0" />
                <span>Essayages sur rendez-vous privé</span>
              </li>
            </ul>
          </div>

          {/* 4. Prestige Newsletter Subscription (Cols 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono tracking-widest uppercase text-stone-200">
              Lettre de Prestige
            </h4>
            <div className="h-[1px] w-8 bg-amber-500/30" />
            <p className="text-xs text-stone-500 leading-relaxed font-light">
              Inscrivez-vous pour être informé de nos prochaines collections d'exception et invitations privées.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email..."
                className="flex-1 h-10 px-3 bg-stone-900 border border-stone-800 rounded text-stone-200 text-xs focus:outline-none focus:border-amber-500 placeholder-stone-600 font-sans"
              />
              <button
                id="footer-btn-subscribe"
                type="submit"
                className="px-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-serif font-bold text-xs uppercase tracking-wider rounded transition-colors duration-300 flex items-center justify-center"
              >
                {subscribed ? <Check size={14} className="text-stone-950" /> : <Mail size={14} />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-green-500 font-mono">
                Invitation de prestige enregistrée avec succès.
              </p>
            )}
          </div>

        </div>

        {/* Outer bottom copyright strip */}
        <div className="mt-16 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-stone-600 tracking-wider">
          <p>© 2026 Elegance Africa. Tous droits réservés.</p>
          <div className="flex items-center space-x-1.5">
            <Compass size={10} />
            <span>Fait en Afrique • Conçu pour l'excellence haute couture</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
