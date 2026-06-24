import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Sparkles, Quote, User, Send, CheckCircle } from 'lucide-react';
import { IMAGES } from '../imageHelper';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
  accentColor: string; // Tailwind border or accent class
  accentBg: string;    // Light bg accent
  textAccent: string;  // Text color accent
  itemOrdered: string;
}

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Fatoumata Diallo',
    role: "Conservatrice de Musée d'Art • Dakar",
    rating: 5,
    comment: "Le travail sur le lin et la géométrie du bogolan est d'une finesse inouïe. Porter ces créations lors de nos vernissages internationaux est un immense honneur pour moi.",
    avatar: IMAGES.clientFatoumata,
    accentColor: 'border-l-4 border-amber-600',
    accentBg: 'bg-amber-50',
    textAccent: 'text-amber-700',
    itemOrdered: 'Robe d\'Apparat "Bogolan"'
  },
  {
    id: 't-2',
    name: 'Kofi Mensah',
    role: 'Architecte d’Intérieur • Accra',
    rating: 5,
    comment: "Une harmonie parfaite entre lignes structurelles minimalistes et textures ancestrales d'Afrique. Le drapé tombe à la perfection, alliant rigueur contemporaine et prestige royal.",
    avatar: IMAGES.clientKofi,
    accentColor: 'border-l-4 border-orange-600',
    accentBg: 'bg-orange-50',
    textAccent: 'text-orange-700',
    itemOrdered: 'Saharienne "Impériale d\'Or"'
  },
  {
    id: 't-3',
    name: 'Chinedu Okechukwu',
    role: 'Réalisateur & Producteur • Lagos',
    rating: 5,
    comment: "Les costumes de cérémonie ont une carrure majestueuse et une superbe tenue sous les projecteurs des tapis rouges. Le service sur-mesure de l'Atelier est d'une rigueur absolue.",
    avatar: IMAGES.clientChinedu,
    accentColor: 'border-l-4 border-blue-600',
    accentBg: 'bg-blue-50',
    textAccent: 'text-blue-700',
    itemOrdered: 'Costume Brodé "Sagesse d\'Ébène"'
  },
  {
    id: 't-4',
    name: 'Aminata Sanogo',
    role: 'Consultante en Stratégie • Abidjan',
    rating: 5,
    comment: "Une ligne de haute couture d'exception qui sublime nos traditions avec un modernisme rafraîchissant. Mes collègues à Paris me demandent tous d'où viennent mes tenues !",
    avatar: IMAGES.clientAminata,
    accentColor: 'border-l-4 border-emerald-600',
    accentBg: 'bg-emerald-50',
    textAccent: 'text-emerald-700',
    itemOrdered: 'Boubou Asymétrique "Souffle d\'Or"'
  }
];

// Presets for the avatar selector in the "add testimonial" form
const AVATAR_PRESETS = [
  { name: 'Safi', img: IMAGES.clientFatoumata },
  { name: 'Ousmane', img: IMAGES.clientKofi },
  { name: 'Amadi', img: IMAGES.clientChinedu },
  { name: 'Ndéye', img: IMAGES.clientAminata },
];

 { /* Accents colors presets for new items */ }
const ACCENT_PRESETS = [
  { label: 'Ocre Sahara', border: 'border-l-4 border-amber-600', bg: 'bg-amber-50', text: 'text-amber-700' },
  { label: 'Terre Cuite', border: 'border-l-4 border-orange-600', bg: 'bg-orange-50', text: 'text-orange-700' },
  { label: 'Bleu Indigo', border: 'border-l-4 border-blue-600', bg: 'bg-blue-50', text: 'text-blue-700' },
  { label: 'Vert Émeraude', border: 'border-l-4 border-emerald-600', bg: 'bg-emerald-50', text: 'text-emerald-700' },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  
  // Form State
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [selectedAvatarIdx, setSelectedAvatarIdx] = useState(0);
  const [selectedAccentIdx, setSelectedAccentIdx] = useState(0);
  const [newItemOrdered, setNewItemOrdered] = useState('Tunique Haute Couture');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newRole || !newComment) return;

    const newTestimonial: Testimonial = {
      id: `t-${Date.now()}`,
      name: newName,
      role: newRole,
      rating: newRating,
      comment: newComment,
      avatar: AVATAR_PRESETS[selectedAvatarIdx].img,
      accentColor: ACCENT_PRESETS[selectedAccentIdx].border,
      accentBg: ACCENT_PRESETS[selectedAccentIdx].bg,
      textAccent: ACCENT_PRESETS[selectedAccentIdx].text,
      itemOrdered: newItemOrdered
    };

    setTestimonials((prev) => [newTestimonial, ...prev]);
    setIsSubmitted(true);

    // Reset fields
    setNewName('');
    setNewRole('');
    setNewComment('');
    setNewRating(5);
    setNewItemOrdered('Tunique Haute Couture');

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section id="testimonials-section" className="py-20 sm:py-28 bg-[#FAF8F5] text-stone-900 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-700 font-mono text-xs tracking-[0.35em] uppercase block">Témoignages de Prestige</span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase text-stone-950 flex items-center justify-center gap-3">
            <Quote size={24} className="text-amber-700 shrink-0 stroke-[1.5]" /> Voix de notre Maison
          </h2>
          <div className="h-[1px] w-24 bg-amber-700/30 mx-auto" />
          <p className="text-sm text-stone-600 font-light leading-relaxed">
            Nos prestigieux clients à travers le monde célèbrent le mariage de l’authenticité africaine et du raffinement haute couture. Lisez leurs témoignages.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence initial={false}>
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                id={`testimonial-${t.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`bg-white rounded-lg p-6 sm:p-8 border border-stone-150/70 shadow-[0_4px_20px_rgba(40,30,20,0.04)] hover:shadow-[0_10px_30px_rgba(40,30,20,0.08)] transition-all duration-300 relative flex flex-col justify-between ${t.accentColor}`}
                whileHover={{ y: -4 }}
              >
                {/* Decorative Quote Icon in background */}
                <span className="absolute right-6 top-6 text-stone-100 font-serif text-7xl select-none pointer-events-none font-bold leading-none">
                  “
                </span>

                <div className="space-y-4 relative z-10">
                  {/* Rating Stars & Item Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className={`${
                            i < t.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full font-medium ${t.accentBg} ${t.textAccent}`}>
                      {t.itemOrdered}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-light italic font-sans">
                    "{t.comment}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 mt-6 pt-5 border-t border-stone-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-stone-100 shadow-sm bg-stone-100">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-stone-900 tracking-wide font-medium">
                      {t.name}
                    </h4>
                    <p className="text-xs text-stone-500 font-mono">
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive "Leave a review" Section */}
        <div className="mt-16 sm:mt-24 bg-stone-900 text-stone-100 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xl relative overflow-hidden">
          {/* Subtle gold decoration background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Call to Action Text */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-amber-500 font-mono text-[10px] tracking-[0.3em] uppercase block">Votre Expérience Couture</span>
              <h3 className="text-2xl sm:text-3xl font-serif tracking-wide uppercase text-stone-50">
                Faites Résonner Votre Voix
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
                Vous avez eu le privilège d'acquérir l'un de nos modèles de collection ou de co-créer votre propre silhouette au sein de notre Atelier ? Partagez vos impressions et rejoignez le panthéon des ambassadeurs d’Elegance Africa.
              </p>
              
              <div className="pt-4 flex items-center gap-3 text-amber-500 font-mono text-xs">
                <Sparkles size={16} className="animate-pulse" />
                <span>Publié instantanément sur la vitrine</span>
              </div>
            </div>

            {/* Live Form */}
            <div className="lg:col-span-7 bg-stone-950 p-6 sm:p-8 rounded-xl border border-stone-800 shadow-2xl">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8 space-y-4 flex flex-col items-center justify-center"
                  >
                    <CheckCircle className="text-emerald-500 w-16 h-16 stroke-[1.5]" />
                    <h4 className="text-xl font-serif text-stone-50 uppercase tracking-wider">
                      Témoignage Publié !
                    </h4>
                    <p className="text-xs text-stone-400 max-w-sm mx-auto font-light leading-relaxed">
                      Votre retour d'expérience précieux a bien été ajouté en tête de liste de notre galerie de prestige. Merci pour votre attachement à notre maison d'artisanat d'art.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4 sm:space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                          Nom & Prénom <span className="text-amber-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Ndéye Sylla"
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>

                      {/* Profession & City input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                          Métier & Ville d'Origine <span className="text-amber-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Styliste • Dakar"
                          value={newRole}
                          onChange={(e) => setNewRole(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Item ordered */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                          Création commandée
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: Tunique Saharienne d'Or"
                          value={newItemOrdered}
                          onChange={(e) => setNewItemOrdered(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>

                      {/* Rating selection */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                          Note de Satisfaction <span className="text-amber-500">*</span>
                        </label>
                        <div className="flex items-center gap-1.5 h-[38px]">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewRating(star)}
                              onMouseEnter={() => setHoveredStar(star)}
                              onMouseLeave={() => setHoveredStar(null)}
                              className="text-stone-600 hover:text-amber-500 transition-colors"
                            >
                              <Star
                                size={18}
                                className={`${
                                  star <= (hoveredStar ?? newRating)
                                    ? 'text-amber-500 fill-amber-500'
                                    : 'text-stone-700'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Presets and Accents */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-stone-900 pt-4">
                      {/* Avatar Selector preset */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                          Choisir un Portrait de Profil
                        </label>
                        <div className="flex items-center gap-3">
                          {AVATAR_PRESETS.map((p, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedAvatarIdx(idx)}
                              className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 transition-all ${
                                selectedAvatarIdx === idx
                                  ? 'border-amber-500 scale-110 shadow-md shadow-amber-500/20'
                                  : 'border-stone-800 opacity-60 hover:opacity-100'
                              }`}
                            >
                              <img src={p.img} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              <span className="absolute inset-0 bg-black/10 hover:bg-transparent" />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Accent Color Badge selection */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                          Accent Couleur du Badge
                        </label>
                        <div className="flex items-center gap-2 h-8 sm:h-10">
                          {ACCENT_PRESETS.map((p, idx) => {
                            const colorClass = p.border.split(' ').pop(); // border-amber-600
                            const bgAccent = colorClass?.replace('border-', 'bg-') || 'bg-stone-500';
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setSelectedAccentIdx(idx)}
                                title={p.label}
                                className={`w-5 h-5 rounded-full ${bgAccent} border transition-transform ${
                                  selectedAccentIdx === idx
                                    ? 'ring-2 ring-stone-100 ring-offset-2 ring-offset-stone-950 scale-110'
                                    : 'opacity-75 hover:opacity-100 hover:scale-105'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Comment Area */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block">
                        Votre Commentaire d'Exception <span className="text-amber-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Racontez votre expérience avec nos textiles et ateliers..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-xs sm:text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                    >
                      <Send size={12} />
                      <span>Publier mon Avis Prestige</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
