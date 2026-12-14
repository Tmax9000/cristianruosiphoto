import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Photo } from "../App";

interface PhotographerPanelProps {
  photos: Photo[];
  onBack: () => void;
}

const PhotographerPanel: React.FC<PhotographerPanelProps> = ({ photos, onBack }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tutte");
  const [downloading, setDownloading] = useState<string | null>(null);

  const categories = ["Tutte", ...Array.from(new Set(photos.map(p => p.category)))];

  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         photo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Tutte" || photo.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (photo: Photo) => {
    setDownloading(photo.id);
    
    // Simula il download
    setTimeout(() => {
      // Crea un link di download
      const link = document.createElement('a');
      link.href = photo.url;
      link.download = `${photo.title.replace(/\s+/g, '_')}_original.jpg`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setDownloading(null);
    }, 1000);
  };

  return (
    <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Pannello <span className="text-[#d4af37]">Fotografo</span>
            </h2>
            <p className="text-gray-400 mt-1">
              Gestisci e scarica le tue fotografie originali
            </p>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
          >
            <i className="fas fa-arrow-left"></i>
            <span className="hidden sm:inline">Torna alla Home</span>
          </button>
        </div>

        {/* Barra di ricerca */}
        <div className="glass-effect rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca per titolo o descrizione..."
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#d4af37] transition-colors"
            >
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-gray-900">
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Statistiche */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Foto Totali", value: photos.length, icon: "fa-images" },
            { label: "Categorie", value: categories.length - 1, icon: "fa-folder" },
            { label: "Ricerca Attiva", value: filteredPhotos.length, icon: "fa-search" },
            { label: "Dimensione Totale", value: "~2.4 GB", icon: "fa-database" },
          ].map((stat, i) => (
            <div key={i} className="glass-effect rounded-xl p-4 text-center">
              <i className={`fas ${stat.icon} text-2xl text-[#d4af37] mb-2`}></i>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Griglia foto con download */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="glass-effect rounded-2xl overflow-hidden group"
          >
            {/* Immagine */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs text-[#d4af37] font-medium">
                {photo.category}
              </div>
            </div>

            {/* Info e download */}
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
              <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                {photo.description}
              </p>
              
              <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
                <span>
                  <i className="fas fa-ruler-combined mr-1"></i>
                  {photo.dimensions}
                </span>
                <span>
                  <i className="fas fa-file-image mr-1"></i>
                  ~45 MB
                </span>
              </div>

              <button
                onClick={() => handleDownload(photo)}
                disabled={downloading === photo.id}
                className="w-full py-3 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {downloading === photo.id ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Download in corso...
                  </>
                ) : (
                  <>
                    <i className="fas fa-download"></i>
                    Scarica Originale
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Nessun risultato */}
      {filteredPhotos.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <i className="fas fa-search text-6xl text-gray-700 mb-6"></i>
          <h3 className="text-xl text-gray-400">
            Nessuna foto trovata
          </h3>
          <p className="text-gray-500 mt-2">
            Prova a modificare i criteri di ricerca
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default PhotographerPanel;
