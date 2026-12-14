import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Photo } from "../App";
import WatermarkImage from "./WatermarkImage";

interface GalleryProps {
  onSelectPhoto: (photo: Photo) => void;
  showWatermark?: boolean;
}

export const photos: Photo[] = [
  {
    id: "1",
    title: "Tramonto sull'Oceano",
    description: "Un tramonto mozzafiato con nuvole dorate e viola che si riflettono sull'acqua calma dell'oceano. Fotografia artistica di alta qualità.",
    price: 189,
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop",
    category: "Paesaggio",
    dimensions: "60x40 cm",
  },
  {
    id: "2",
    title: "Ritratto Artistico",
    description: "Ritratto in bianco e nero con luci naturali e ombre drammatiche. Stampa su carta fotografica fine art.",
    price: 249,
    url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1200&fit=crop",
    category: "Ritratto",
    dimensions: "50x70 cm",
  },
  {
    id: "3",
    title: "Spiaggia Tropicale",
    description: "Vista aerea di una spiaggia tropicale con acqua turchese e sabbia bianca. Fotografia drone professionale.",
    price: 219,
    url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&h=800&fit=crop",
    category: "Paesaggio",
    dimensions: "80x50 cm",
  },
  {
    id: "4",
    title: "Skyline Notturno",
    description: "Panorama urbano notturno con scie luminose del traffico. Lunga esposizione professionale.",
    price: 199,
    url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&h=800&fit=crop",
    category: "Urbano",
    dimensions: "90x60 cm",
  },
  {
    id: "5",
    title: "Gocce di Rugiada",
    description: "Macro fotografia di gocce di rugiada mattutina su petali di fiori. Colori vibranti e sfondo sfocato.",
    price: 159,
    url: "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=1200&h=800&fit=crop",
    category: "Natura",
    dimensions: "40x40 cm",
  },
  {
    id: "6",
    title: "Montagna Maestosa",
    description: "Vetta montuosa innevata al sorgere del sole. Paesaggio alpino di straordinaria bellezza.",
    price: 229,
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&h=800&fit=crop",
    category: "Paesaggio",
    dimensions: "70x50 cm",
  },
];

const categories = ["Tutte", "Paesaggio", "Ritratto", "Urbano", "Natura"];

const Gallery: React.FC<GalleryProps> = ({ onSelectPhoto, showWatermark = true }) => {
  const [activeCategory, setActiveCategory] = useState("Tutte");
  const [hoveredPhoto, setHoveredPhoto] = useState<string | null>(null);

  const filteredPhotos =
    activeCategory === "Tutte"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
      {/* Titolo sezione */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          La Nostra <span className="text-[#d4af37]">Collezione</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Esplora le nostre fotografie d'arte disponibili in stampe di alta qualità.
          Ogni pezzo è unico e realizzato con materiali premium.
        </p>
        {showWatermark && (
          <p className="text-xs text-gray-600 mt-2">
            <i className="fas fa-info-circle mr-1"></i>
            Le immagini sono protette da filigrana. Acquista per ricevere le versioni originali.
          </p>
        )}
      </motion.div>

      {/* Filtri categoria */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-gradient-to-r from-[#e94560] to-[#d4af37] text-white shadow-lg"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Griglia foto */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="photo-card group cursor-pointer"
            onMouseEnter={() => setHoveredPhoto(photo.id)}
            onMouseLeave={() => setHoveredPhoto(null)}
            onClick={() => onSelectPhoto(photo)}
          >
            <div className="relative overflow-hidden rounded-2xl bg-gray-900">
              {/* Immagine con filigrana */}
              <div className="aspect-[4/3] overflow-hidden">
                <WatermarkImage
                  photo={photo}
                  showWatermark={showWatermark}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 ${
                  hoveredPhoto === photo.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 bg-[#e94560]/80 rounded-full text-xs font-medium mb-2">
                    {photo.category}
                  </span>
                  <h3 className="text-xl font-bold mb-1">{photo.title}</h3>
                  <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                    {photo.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#d4af37]">
                      €{photo.price}
                    </span>
                    <span className="px-4 py-2 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors">
                      <i className="fas fa-eye mr-1"></i> Dettagli
                    </span>
                  </div>
                </div>
              </div>

              {/* Badge prezzo (sempre visibile) */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-sm font-semibold text-[#d4af37] z-10">
                €{photo.price}
              </div>

              {/* Badge filigrana */}
              {showWatermark && (
                <div className="absolute top-4 left-4 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs text-gray-300 z-10">
                  <i className="fas fa-shield-alt mr-1"></i>
                  Protetta
                </div>
              )}
            </div>

            {/* Info sotto la card */}
            <div className="mt-4 px-2">
              <h3 className="font-semibold text-lg">{photo.title}</h3>
              <div className="flex items-center justify-between mt-1">
                <span className="text-gray-500 text-sm">{photo.dimensions}</span>
                <span className="text-[#d4af37] font-bold">€{photo.price}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
