import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Photo } from "../App";
import WatermarkImage from "./WatermarkImage";

interface PhotoDetailProps {
  photo: Photo;
  onAddToCart: (photo: Photo, size: string) => void;
  onBack: () => void;
  showWatermark?: boolean;
}

const sizes = [
  { label: "Piccola (30x20 cm)", multiplier: 1 },
  { label: "Media (50x35 cm)", multiplier: 1.5 },
  { label: "Grande (80x55 cm)", multiplier: 2.2 },
  { label: "XL (120x80 cm)", multiplier: 3 },
];

const materials = [
  { label: "Carta Fotografica Lucida", extra: 0 },
  { label: "Carta Fine Art Opaca", extra: 20 },
  { label: "Canvas Gallery", extra: 45 },
  { label: "Plexiglass Premium", extra: 80 },
];

const PhotoDetail: React.FC<PhotoDetailProps> = ({ photo, onAddToCart, onBack, showWatermark = true }) => {
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState(0);
  const [added, setAdded] = useState(false);

  const calculatePrice = () => {
    const basePrice = photo.price * sizes[selectedSize].multiplier;
    return Math.round(basePrice + materials[selectedMaterial].extra);
  };

  const handleAddToCart = () => {
    const modifiedPhoto = {
      ...photo,
      price: calculatePrice(),
      dimensions: sizes[selectedSize].label,
    };
    onAddToCart(modifiedPhoto, sizes[selectedSize].label);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
      >
        <i className="fas fa-arrow-left"></i>
        <span>Torna alla galleria</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Immagine con filigrana */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl">
            <WatermarkImage
              photo={photo}
              showWatermark={showWatermark}
              className="w-full h-auto"
            />
            <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-sm text-[#d4af37] font-medium z-10">
              {photo.category}
            </div>
            {showWatermark && (
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-xl p-3 text-center z-10">
                <p className="text-sm text-gray-300">
                  <i className="fas fa-shield-alt text-[#d4af37] mr-2"></i>
                  Immagine protetta da filigrana • Acquista per ricevere l'originale ad alta risoluzione
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Dettagli e configurazione */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1
            className="text-4xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {photo.title}
          </h1>

          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            {photo.description}
          </p>

          {/* Selezione dimensione */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              <i className="fas fa-ruler-combined mr-2 text-[#d4af37]"></i>
              Dimensioni
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {sizes.map((size, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(index)}
                  className={`p-3 rounded-xl text-sm text-left transition-all ${
                    selectedSize === index
                      ? "bg-gradient-to-r from-[#e94560]/20 to-[#d4af37]/20 border border-[#d4af37] text-white"
                      : "bg-white/5 border border-white/10 text-gray-400 hover:border-white/30"
                  }`}
                >
                  <span className="block font-medium">{size.label}</span>
                  <span className="text-xs text-gray-500">
                    €{Math.round(photo.price * size.multiplier)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Selezione materiale */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              <i className="fas fa-palette mr-2 text-[#d4af37]"></i>
              Materiale
            </h3>
            <div className="space-y-2">
              {materials.map((mat, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedMaterial(index)}
                  className={`w-full p-3 rounded-xl text-left transition-all flex items-center justify-between ${
                    selectedMaterial === index
                      ? "bg-gradient-to-r from-[#e94560]/20 to-[#d4af37]/20 border border-[#d4af37] text-white"
                      : "bg-white/5 border border-white/10 text-gray-400 hover:border-white/30"
                  }`}
                >
                  <span className="text-sm">{mat.label}</span>
                  {mat.extra > 0 && (
                    <span className="text-xs text-gray-500">+€{mat.extra}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Prezzo e pulsante */}
          <div className="glass-effect rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Prezzo totale</span>
              <span className="text-3xl font-bold text-[#d4af37]">
                €{calculatePrice()}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-gradient-to-r from-[#e94560] to-[#d4af37] text-white hover:opacity-90 hover:shadow-lg hover:shadow-[#e94560]/20"
              }`}
            >
              {added ? (
                <>
                  <i className="fas fa-check mr-2"></i>
                  Aggiunto al carrello!
                </>
              ) : (
                <>
                  <i className="fas fa-cart-plus mr-2"></i>
                  Aggiungi al Carrello
                </>
              )}
            </button>

            {/* Info aggiuntive */}
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="text-xs text-gray-500">
                <i className="fas fa-truck text-[#d4af37] block text-lg mb-1"></i>
                Spedizione gratuita
              </div>
              <div className="text-xs text-gray-500">
                <i className="fas fa-shield-alt text-[#d4af37] block text-lg mb-1"></i>
                Certificato autenticità
              </div>
              <div className="text-xs text-gray-500">
                <i className="fas fa-undo text-[#d4af37] block text-lg mb-1"></i>
                Reso 30 giorni
              </div>
            </div>

            {/* Info download dopo acquisto */}
            <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <p className="text-xs text-blue-300 flex items-start gap-2">
                <i className="fas fa-download mt-0.5"></i>
                <span>
                  Dopo l'acquisto riceverai via email le foto in alta risoluzione <strong>senza filigrana</strong>, 
                  pronte per la stampa o l'uso digitale.
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PhotoDetail;
