import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { CartItem, Customer } from "../App";

interface OrderConfirmationProps {
  customer: Customer | null;
  items: CartItem[];
  total: number;
  onContinue: () => void;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ 
  customer, 
  items, 
  total, 
  onContinue 
}) => {
  const [emailStatus, setEmailStatus] = useState<"sending" | "sent" | "error">("sending");
  const [emailProgress, setEmailProgress] = useState(0);

  useEffect(() => {
    // Simula l'invio dell'email
    const interval = setInterval(() => {
      setEmailProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setEmailStatus("sent");
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-20 pb-12 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-effect rounded-3xl p-8 md:p-12"
      >
        {/* Icona di successo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30"
          >
            <i className="fas fa-check text-4xl text-white"></i>
          </motion.div>
          
          <h2
            className="text-4xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ordine <span className="text-[#d4af37]">Confermato!</span>
          </h2>
          
          <p className="text-gray-400 text-lg">
            Grazie per il tuo acquisto, {customer?.name}
          </p>
        </div>

        {/* Stato invio email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              emailStatus === "sent" 
                ? "bg-green-500/20" 
                : emailStatus === "error" 
                ? "bg-red-500/20" 
                : "bg-blue-500/20"
            }`}>
              <i className={`fas ${
                emailStatus === "sent" 
                  ? "fa-envelope text-green-400" 
                  : emailStatus === "error" 
                  ? "fa-exclamation text-red-400" 
                  : "fa-paper-plane text-blue-400"
              } text-xl`}></i>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">
                {emailStatus === "sent" 
                  ? "Email Inviata con Successo!" 
                  : emailStatus === "error" 
                  ? "Errore nell'invio" 
                  : "Invio Email in Corso..."}
              </h3>
              <p className="text-sm text-gray-400">
                {customer?.email}
              </p>
            </div>
            {emailStatus === "sent" && (
              <i className="fas fa-check-circle text-green-400 text-2xl"></i>
            )}
          </div>

          {/* Barra di progresso */}
          {emailStatus !== "sent" && emailStatus !== "error" && (
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 to-[#d4af37]"
                style={{ width: `${emailProgress}%` }}
              />
            </div>
          )}

          {/* Dettagli email inviata */}
          {emailStatus === "sent" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 pt-4 border-t border-white/10"
            >
              <div className="text-sm text-gray-400 space-y-2">
                <div className="flex items-center gap-2">
                  <i className="fas fa-check text-green-400 w-4"></i>
                  <span>Conferma ordine inviata</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-check text-green-400 w-4"></i>
                  <span>Ricevuta di pagamento allegata</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-check text-green-400 w-4"></i>
                  <span>Link per download foto (senza filigrana)</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-check text-green-400 w-4"></i>
                  <span>Certificato di autenticità</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Riepilogo ordine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 rounded-2xl p-6 mb-8"
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <i className="fas fa-receipt text-[#d4af37]"></i>
            Riepilogo Ordine
          </h3>

          <div className="space-y-3 mb-4">
            {items.map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-sm">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.photo.url} alt={item.photo.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{item.photo.title}</div>
                  <div className="text-xs text-gray-500">{item.size} • Qtà: {item.quantity}</div>
                </div>
                <div className="font-semibold text-[#d4af37]">
                  €{item.photo.price * item.quantity}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-between font-bold text-lg">
              <span>Totale Pagato</span>
              <span className="text-[#d4af37]">€{total}</span>
            </div>
          </div>
        </motion.div>

        {/* Info spedizione */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          {[
            { icon: "fa-truck", title: "Spedizione", desc: "5-7 giorni lavorativi", color: "text-blue-400" },
            { icon: "fa-download", title: "Download Digitale", desc: "Disponibile ora via email", color: "text-green-400" },
            { icon: "fa-certificate", title: "Certificato", desc: "Autenticità garantita", color: "text-[#d4af37]" },
          ].map((info, i) => (
            <div key={i} className="bg-white/5 rounded-xl p-4 text-center">
              <i className={`fas ${info.icon} text-2xl ${info.color} mb-2`}></i>
              <div className="font-medium text-sm">{info.title}</div>
              <div className="text-xs text-gray-500 mt-1">{info.desc}</div>
            </div>
          ))}
        </motion.div>

        {/* Pulsante continua */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <button
            onClick={onContinue}
            className="px-8 py-3 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            <i className="fas fa-images mr-2"></i>
            Continua lo Shopping
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default OrderConfirmation;
