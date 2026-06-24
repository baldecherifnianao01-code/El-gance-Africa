/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import CollectionShowcase from './components/CollectionShowcase';
import AtelierConfigurator from './components/AtelierConfigurator';
import AiStylist from './components/AiStylist';
import CulturalGrid from './components/CulturalGrid';
import Campaigns from './components/Campaigns';
import Testimonials from './components/Testimonials';
import LiveExperience from './components/LiveExperience';
import ContactSocials from './components/ContactSocials';
import MapSection from './components/MapSection';
import FaqSection from './components/FaqSection';
import StatsCounter from './components/StatsCounter';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('hero');
  const [cart, setCart] = useState<Array<{
    id: string;
    name: string;
    price: number;
    fabricName?: string;
    size?: string;
  }>>([]);

  const addToCart = (item: { id: string; name: string; price: number; fabricName?: string; size?: string }) => {
    setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-600 selection:text-stone-950">
      
      {/* Sleek luxury header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        removeFromCart={removeFromCart}
      />

      {/* Main Content Areas with fluid animations */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {activeTab === 'hero' && (
              <>
                <Hero setActiveTab={setActiveTab} />
                <StatsCounter />
                <Testimonials />
                <LiveExperience />
                <ContactSocials />
                <MapSection />
                <FaqSection />
              </>
            )}
            
            {activeTab === 'collections' && (
              <CollectionShowcase addToCart={addToCart} />
            )}
            
            {activeTab === 'atelier' && (
              <AtelierConfigurator addToCart={addToCart} />
            )}
            
            {activeTab === 'styliste' && (
              <AiStylist addToCart={addToCart} />
            )}
            
            {activeTab === 'culture' && (
              <CulturalGrid />
            )}

            {activeTab === 'campagnes' && (
              <Campaigns addToCart={addToCart} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Elegant academic footer */}
      <Footer />

    </div>
  );
}

