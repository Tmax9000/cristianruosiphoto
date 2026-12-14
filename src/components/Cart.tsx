import React from "react";
import { motion } from "framer-motion";
import type { CartItem } from "../App";

interface CartProps {
  items: CartItem[];
  onRemove: (photoId: string, size: string) => void;
  total: number;
  onCheckout: () => void;
  onBack: () => void;
}

const Cart: React.FC<CartProps> = ({ items, onRemove, total, onCheckout, onBack }) => {
  return (
    <div className="pt-20 pb-12 px-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Il Tuo <span className="text-[#d4af37]">Carrello</span>
          </h2>
          <p className="text-gray-400 mt-1">
            {items.length} {items.length === 1 ? "articolo" : "articoli"} nel carrello
          </p>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <i className="fas fa-arrow-left"></i>
          <span className="hidden sm:inline">Continua shopping</span>
        </button>
      </div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <i className="fas fa-shopping-cart text-6xl text-gray-700 mb-6"></i>
          <h3 className="text-xl text-gray-400 mb-4">Il carrello è vuoto</h3>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            Esplora la Galleria
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista articoli */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={`${item.photo.id}-${item.size}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-4 flex gap-4"
              >
                {/* Thumbnail */}
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.photo.url}
                    alt={item.photo.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Dettagli */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{item.photo.title}</h3>
                    <p className="text-gray-400 text-sm">{item.size}</p>
                    <p className="text-gray-500 text-xs mt-1">
                      Quantità: {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#d4af37] font-bold text-lg">
                      €{item.photo.price * item.quantity}
                    </span>
                    <button
                      onClick={() => onRemove(item.photo.id, item.size)}
                      className="text-red-400 hover:text-red-300 transition-colors p-2"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Riepilogo ordine */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="glass-effect rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-semibold mb-6">Riepilogo Ordine</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotale</span>
                  <span>€{total}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Spedizione</span>
                  <span className="text-green-400">Gratuita</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Assicurazione</span>
                  <span>Inclusa</span>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Totale</span>
                    <span className="text-[#d4af37]">€{total}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full py-4 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-[#e94560]/20"
              >
                <i className="fas fa-lock mr-2"></i>
                Procedi al Pagamento
              </button>

              <div className="mt-4 flex items-center justify-center gap-4 text-gray-500 text-sm">
                <i className="fab fa-cc-visa text-2xl"></i>
                <i className="fab fa-cc-mastercard text-2xl"></i>
                <i className="fab fa-cc-paypal text-2xl"></i>
                <i className="fab fa-cc-amex text-2xl"></i>
              </div>

              <p className="text-center text-xs text-gray-600 mt-3">
                <i className="fas fa-shield-alt mr-1"></i>
                Pagamento sicuro con crittografia SSL
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Cart;
