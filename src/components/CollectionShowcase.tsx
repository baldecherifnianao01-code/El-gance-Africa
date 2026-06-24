import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Info, X, ShoppingBag } from 'lucide-react';
import { productsList } from '../data';
import { IMAGES } from '../imageHelper';
import { Product } from '../types';

interface CollectionShowcaseProps {
  addToCart: (item: { id: string; name: string; price: number; fabricName?: string; size?: string }) => void;
}

export default function CollectionShowcase({ addToCart }: CollectionShowcaseProps) {
  const [filter, setFilter] = useState<'all' | 'heritage' | 'modern' | 'accessories'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showAddSuccess, setShowAddSuccess] = useState(false);

  const filteredProducts = productsList.filter(
    (p) => filter === 'all' || p.collection === filter
  );

  // Helper to map the string identifier in product to the actual image path
  const getProductImage = (imgKey: string) => {
    switch (imgKey) {
      case 'collection_heritage':
        return IMAGES.heritage;
      case 'collection_modern':
        return IMAGES.modern;
      case 'collection_accessories':
        return IMAGES.accessories;
      default:
        return IMAGES.hero;
    }
  };

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] || 'Unique');
    setShowAddSuccess(false);
  };

  const handleAddToCartInModal = () => {
    if (!selectedProduct) return;
    addToCart({
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      size: selectedSize,
      fabricName: selectedProduct.culturalOrigin,
    });
    setShowAddSuccess(true);
    setTimeout(() => {
      setShowAddSuccess(false);
    }, 2500);
  };

  return (
    <section id="collections-section" className="py-16 sm:py-24 bg-stone-900 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-500 font-mono text-xs tracking-[0.35em] uppercase block">Catalogue d'Art</span>
          <h2 className="text-3xl sm:text-4xl font-serif tracking-widest uppercase">Nos Collections de Prestige</h2>
          <div className="h-[1px] w-24 bg-amber-500/30 mx-auto" />
          <p className="text-sm text-stone-400 font-light leading-relaxed">
            Chaque création d’Elegance Africa est une pièce d'art vestimentaire en édition limitée, confectionnée avec des étoffes tissées à la main par des coopératives d'artisans.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 border-b border-stone-800 pb-6">
          {[
            { id: 'all', label: 'Toutes les Créations' },
            { id: 'heritage', label: 'Héritage Traditionnel' },
            { id: 'modern', label: 'Créations Modernes' },
            { id: 'accessories', label: 'Bijoux & Accessoires' },
          ].map((tab) => (
            <button
              id={`tab-filter-${tab.id}`}
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-5 py-2.5 text-xs font-mono uppercase tracking-widest border transition-all duration-300 rounded focus:outline-none ${
                filter === tab.id
                  ? 'bg-amber-600/10 border-amber-500 text-amber-500 font-semibold'
                  : 'bg-stone-950/40 border-stone-800 text-stone-400 hover:text-stone-100 hover:border-stone-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              id={`product-card-${product.id}`}
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group bg-stone-950 border border-stone-850 rounded overflow-hidden flex flex-col shadow-xl hover:border-amber-500/30 transition-all duration-300"
            >
              {/* Product Thumbnail Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-stone-900 cursor-pointer" onClick={() => handleOpenProduct(product)}>
                <img
                  src={getProductImage(product.image)}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Badge */}
                <div className="absolute top-4 right-4 bg-stone-950/85 backdrop-blur-sm px-3.5 py-1.5 border border-stone-800 text-[10px] font-mono tracking-widest text-amber-500 uppercase rounded">
                  {product.collection === 'heritage' ? 'Héritage' : product.collection === 'modern' ? 'Moderne' : 'Accessoires'}
                </div>

                {/* Cultural Heritage Quick Tag */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent pt-10">
                  <span className="text-[10px] font-mono tracking-wider text-amber-500/90 flex items-center gap-1">
                    <Sparkles size={10} /> {product.culturalOrigin}
                  </span>
                </div>
              </div>

              {/* Product Info Block */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 
                    onClick={() => handleOpenProduct(product)}
                    className="font-serif text-base tracking-widest text-stone-100 uppercase hover:text-amber-500 transition-colors cursor-pointer"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-stone-400 line-clamp-2 font-light">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-stone-850">
                  <span className="font-mono text-base text-amber-500 font-semibold">{product.price} €</span>
                  <button
                    id={`btn-view-details-${product.id}`}
                    onClick={() => handleOpenProduct(product)}
                    className="text-xs font-mono tracking-widest text-stone-300 hover:text-amber-500 flex items-center gap-1.5 transition-colors focus:outline-none uppercase"
                  >
                    <Info size={14} /> Détails
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Products Found (Safety check) */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-stone-500">
            <p>Aucune création trouvée dans cette collection.</p>
          </div>
        )}

      </div>

      {/* Exquisite Cultural Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Modal Backdrop */}
            <motion.div
              id="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Modal Content Container */}
            <motion.div
              id="product-modal"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-4 md:inset-x-12 lg:inset-x-24 md:inset-y-10 lg:inset-y-16 bg-stone-950 border border-stone-850 text-stone-100 z-50 rounded-lg shadow-2xl flex flex-col md:flex-row overflow-hidden max-w-5xl mx-auto"
            >
              
              {/* Left Column: Big Product Image */}
              <div className="relative w-full md:w-1/2 h-64 md:h-full bg-stone-900 border-r border-stone-850">
                <img
                  src={getProductImage(selectedProduct.image)}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Close Button on Mobile image or top bar */}
                <button
                  id="btn-close-modal-mobile"
                  onClick={() => setSelectedProduct(null)}
                  className="md:hidden absolute top-4 right-4 bg-stone-950/80 p-2 text-stone-200 hover:text-amber-500 transition-colors rounded-full"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Right Column: Detailed Cultural Info */}
              <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
                
                {/* Modal Header */}
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-amber-500 block mb-1">
                        Origine : {selectedProduct.culturalOrigin}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-serif tracking-wider uppercase text-stone-50 leading-snug">
                        {selectedProduct.name}
                      </h3>
                    </div>
                    <button
                      id="btn-close-modal-desktop"
                      onClick={() => setSelectedProduct(null)}
                      className="hidden md:block p-1.5 text-stone-400 hover:text-amber-500 transition-colors border border-stone-800 rounded hover:border-stone-700"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-2xl font-mono text-amber-500 font-bold">{selectedProduct.price} €</span>
                    <span className="text-xs text-stone-500">Matière : {selectedProduct.material}</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-mono text-stone-400 tracking-wider uppercase mb-1 flex items-center gap-1.5">
                        <Sparkles size={12} className="text-amber-500" /> Le Descriptif d'Art
                      </h4>
                      <p className="text-sm text-stone-300 font-light leading-relaxed">
                        {selectedProduct.description}
                      </p>
                    </div>

                    <div className="p-4 bg-stone-900 border border-stone-850 rounded">
                      <h4 className="text-[11px] font-mono text-amber-500 tracking-widest uppercase mb-1.5">Symbolisme de l'Étoffe</h4>
                      <p className="text-xs text-stone-400 leading-relaxed font-sans">
                        Chaque motif géométrique s'appuie sur l'histoire de la communauté {selectedProduct.culturalOrigin}. Le tissage reflète des proverbes de sagesse africaine liant le spirituel et le matériel.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Size Selector and Add to Cart Section */}
                <div className="mt-8 pt-6 border-t border-stone-850 space-y-6">
                  
                  {/* Size Selector */}
                  {selectedProduct.sizes.length > 0 && selectedProduct.sizes[0] !== 'Unique' && (
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-stone-400 uppercase tracking-widest">Sélectionner votre taille :</span>
                      <div className="flex gap-2">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            id={`btn-size-${size}`}
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`w-10 h-10 text-xs font-mono border rounded transition-all flex items-center justify-center focus:outline-none ${
                              selectedSize === size
                                ? 'bg-amber-600/10 border-amber-500 text-amber-500 font-bold'
                                : 'bg-transparent border-stone-800 text-stone-400 hover:border-stone-600 hover:text-stone-100'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add Button Action */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      id="btn-modal-add-to-cart"
                      onClick={handleAddToCartInModal}
                      className={`flex-1 py-4 font-serif font-bold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 flex items-center justify-center space-x-2 ${
                        showAddSuccess 
                          ? 'bg-green-700 text-stone-100 shadow-lg shadow-green-950/20' 
                          : 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-lg shadow-amber-950/10'
                      }`}
                    >
                      <ShoppingBag size={14} />
                      <span>{showAddSuccess ? 'Ajouté au coffret !' : 'Ajouter à mon coffret'}</span>
                    </button>
                  </div>
                  
                </div>

              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
}
