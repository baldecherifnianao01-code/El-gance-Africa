import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES } from '../imageHelper';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: Array<{
    id: string;
    name: string;
    price: number;
    fabricName?: string;
    size?: string;
  }>;
  removeFromCart: (index: number) => void;
}

export default function Header({ activeTab, setActiveTab, cart, removeFromCart }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  const menuItems = [
    { id: 'collections', label: 'Collections' },
    { id: 'campagnes', label: 'Campagnes' },
    { id: 'atelier', label: 'L\'Atelier' },
    { id: 'styliste', label: 'Styliste IA' },
    { id: 'culture', label: 'Patrimoine' },
  ];

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center">
            <button
              id="btn-mobile-menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-300 hover:text-amber-500 transition-colors focus:outline-none"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Luxury Logo */}
          <div className="flex-1 md:flex-initial flex justify-center md:justify-start">
            <button
              id="btn-logo"
              onClick={() => setActiveTab('hero')}
              className="flex flex-col items-center md:items-start group cursor-pointer focus:outline-none"
            >
              <span className="text-xl sm:text-2xl font-serif tracking-[0.25em] text-stone-100 uppercase group-hover:text-amber-500 transition-colors">
                ELEGANCE AFRICA
              </span>
              <span className="text-[9px] tracking-[0.4em] text-amber-500 uppercase font-mono mt-0.5">
                Haute Couture & Héritage
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex space-x-8 lg:space-x-12">
            {menuItems.map((item) => (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative py-2 text-sm tracking-widest uppercase transition-colors duration-300 focus:outline-none ${
                  activeTab === item.id 
                    ? 'text-amber-500 font-medium' 
                    : 'text-stone-300 hover:text-amber-500'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action Buttons: Cart */}
          <div className="flex items-center space-x-4">
            <button
              id="btn-open-cart"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-stone-300 hover:text-amber-500 transition-colors duration-300 focus:outline-none"
            >
              <ShoppingBag size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-stone-100 font-mono text-[10px] flex items-center justify-center rounded-full border border-stone-950 font-bold animate-pulse">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-dropdown"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-stone-900 border-b border-stone-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {menuItems.map((item) => (
                <button
                  id={`mobile-nav-${item.id}`}
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-2 text-sm tracking-widest uppercase font-mono ${
                    activeTab === item.id ? 'text-amber-500 font-semibold' : 'text-stone-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Drawer */}
            <motion.div
              id="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-stone-900 border-l border-stone-800 text-stone-100 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-stone-850 flex justify-between items-center bg-stone-955">
                <h3 className="text-lg font-serif tracking-widest uppercase">Mon Coffret d'Art</h3>
                <button
                  id="btn-close-cart"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:text-amber-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-stone-500 py-12">
                    <ShoppingBag size={48} className="stroke-[1] mb-4 text-stone-600 animate-bounce" />
                    <p className="text-sm font-serif tracking-wider text-stone-400">Votre coffret est vide</p>
                    <p className="text-xs text-stone-500 text-center mt-2 px-6">
                      Explorez nos collections ou configurez votre silhouette sur-mesure dans l'atelier de création.
                    </p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-start pb-4 border-b border-stone-800/60"
                    >
                      <div className="space-y-1 pr-4">
                        <p className="font-serif text-sm text-stone-200 tracking-wide uppercase">{item.name}</p>
                        {item.fabricName && (
                          <p className="text-[11px] text-amber-500/80 font-mono">
                            Tissu : {item.fabricName}
                          </p>
                        )}
                        {item.size && (
                          <p className="text-[11px] text-stone-400 font-mono">
                            Taille : {item.size}
                          </p>
                        )}
                        <p className="text-xs text-stone-500">Création personnalisée</p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <span className="font-mono text-sm text-amber-500">{item.price} €</span>
                        <button
                          id={`btn-remove-item-${index}`}
                          onClick={() => removeFromCart(index)}
                          className="text-stone-500 hover:text-red-500 transition-colors p-1"
                          title="Retirer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-stone-850 bg-stone-950 space-y-4">
                  <div className="flex justify-between items-center text-sm font-mono text-stone-300">
                    <span>Sous-total</span>
                    <span className="text-lg font-bold text-amber-500">{totalPrice} €</span>
                  </div>
                  <p className="text-[10px] text-stone-500 text-center leading-relaxed font-sans">
                    Livraison d'exception gratuite en Europe & Afrique. Réalisation artisanale sur-mesure (estimée à 14 jours).
                  </p>
                  <button
                    id="btn-checkout"
                    onClick={() => {
                      alert("Merci d'avoir exploré Elegance Africa ! C'est une simulation pour ce projet de fin d'études.");
                    }}
                    className="w-full py-3.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-colors duration-300 shadow-lg shadow-amber-900/10"
                  >
                    Valider ma commande d'art
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
