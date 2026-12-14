import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Customer } from "../App";

interface PaymentProps {
  total: number;
  customer: Customer | null;
  onSuccess: () => void;
  onBack: () => void;
}

type PaymentMethod = "card" | "paypal";

const Payment: React.FC<PaymentProps> = ({ total, customer, onSuccess, onBack }) => {
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [processing, setProcessing] = useState(false);
  const [cardData, setCardData] = useState({
    number: "",
    name: customer?.name || "",
    expiry: "",
    cvv: "",
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : v;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handleCardChange = (field: string, value: string) => {
    let formatted = value;
    if (field === "number") {
      formatted = formatCardNumber(value);
    } else if (field === "expiry") {
      formatted = formatExpiry(value);
    } else if (field === "cvv") {
      formatted = value.replace(/[^0-9]/gi, "").substring(0, 4);
    }
    setCardData((prev) => ({ ...prev, [field]: formatted }));
  };

  const handleSubmit = () => {
    setProcessing(true);
    // Simula elaborazione pagamento
    setTimeout(() => {
      setProcessing(false);
      onSuccess();
    }, 3000);
  };

  const handlePayPal = () => {
    setProcessing(true);
    // Simula reindirizzamento a PayPal
    setTimeout(() => {
      setProcessing(false);
      onSuccess();
    }, 3000);
  };

  return (
    <div className="pt-20 pb-12 px-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-[#d4af37]">Pagamento</span> Sicuro
          </h2>
          <p className="text-gray-400 mt-1">
            Totale: <span className="text-white font-semibold">€{total}</span>
          </p>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <i className="fas fa-arrow-left"></i>
          <span className="hidden sm:inline">Torna al carrello</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form pagamento */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          {/* Selezione metodo */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setMethod("card")}
              className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                method === "card"
                  ? "border-[#d4af37] bg-gradient-to-r from-[#e94560]/10 to-[#d4af37]/10"
                  : "border-white/10 bg-white/5 hover:border-white/30"
              }`}
            >
              <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
                <i className="fas fa-credit-card text-[#d4af37]"></i>
              </div>
              <div className="text-left">
                <span className="block font-medium text-sm">Carta di Credito</span>
                <span className="text-xs text-gray-500">Visa, Mastercard, Amex</span>
              </div>
            </button>

            <button
              onClick={() => setMethod("paypal")}
              className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                method === "paypal"
                  ? "border-[#d4af37] bg-gradient-to-r from-[#e94560]/10 to-[#d4af37]/10"
                  : "border-white/10 bg-white/5 hover:border-white/30"
              }`}
            >
              <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center">
                <i className="fab fa-paypal text-blue-400 text-xl"></i>
              </div>
              <div className="text-left">
                <span className="block font-medium text-sm">PayPal</span>
                <span className="text-xs text-gray-500">Pagamento rapido</span>
              </div>
            </button>
          </div>

          {/* Form carta di credito */}
          {method === "card" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-2xl p-6"
            >
              {/* Preview carta */}
              <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#d4af37]/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex justify-between items-start mb-8">
                  <div className="w-10 h-8 bg-gradient-to-r from-[#d4af37] to-[#e94560] rounded-md"></div>
                  <i className="fab fa-cc-visa text-3xl text-gray-400"></i>
                </div>
                <div className="text-xl font-mono tracking-widest mb-4">
                  {cardData.number || "•••• •••• •••• ••••"}
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="text-xs text-gray-500 block">Intestatario</span>
                    <span className="text-sm">
                      {cardData.name || "NOME COGNOME"}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Scadenza</span>
                    <span className="text-sm">
                      {cardData.expiry || "MM/AA"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Campi form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Numero carta
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardData.number}
                      onChange={(e) => handleCardChange("number", e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#d4af37] transition-colors font-mono"
                    />
                    <i className="fas fa-credit-card absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"></i>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Nome intestatario
                  </label>
                  <input
                    type="text"
                    value={cardData.name}
                    onChange={(e) => handleCardChange("name", e.target.value)}
                    placeholder="Mario Rossi"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#d4af37] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">
                      Scadenza
                    </label>
                    <input
                      type="text"
                      value={cardData.expiry}
                      onChange={(e) => handleCardChange("expiry", e.target.value)}
                      placeholder="MM/AA"
                      maxLength={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#d4af37] transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={cardData.cvv}
                      onChange={(e) => handleCardChange("cvv", e.target.value)}
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-[#d4af37] transition-colors font-mono"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={processing}
                  className="w-full py-4 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 mt-4"
                >
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fas fa-spinner fa-spin"></i>
                      Elaborazione in corso...
                    </span>
                  ) : (
                    <span>
                      <i className="fas fa-lock mr-2"></i>
                      Paga €{total}
                    </span>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* PayPal */}
          {method === "paypal" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-2xl p-6"
            >
              <div className="text-center py-8">
                <i className="fab fa-paypal text-6xl text-blue-400 mb-6"></i>
                <h3 className="text-xl font-semibold mb-2">
                  Paga con PayPal
                </h3>
                <p className="text-gray-400 mb-8">
                  Verrai reindirizzato su PayPal per completare il pagamento in modo sicuro.
                </p>

                <div className="bg-white/5 rounded-xl p-4 mb-6 text-left">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Importo</span>
                    <span className="font-semibold">€{total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Destinatario</span>
                    <span className="font-semibold">PhotoArt Gallery</span>
                  </div>
                </div>

                <button
                  onClick={handlePayPal}
                  disabled={processing}
                  className="w-full py-4 bg-[#0070ba] rounded-xl font-semibold text-lg hover:bg-[#005ea6] transition-colors disabled:opacity-50"
                >
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fas fa-spinner fa-spin"></i>
                      Connessione a PayPal...
                    </span>
                  ) : (
                    <span>
                      <i className="fab fa-paypal mr-2"></i>
                      Accedi a PayPal
                    </span>
                  )}
                </button>

                <p className="text-xs text-gray-500 mt-4">
                  <i className="fas fa-shield-alt mr-1"></i>
                  Protetto dalla Garanzia Clienti PayPal
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Riepilogo laterale */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="glass-effect rounded-2xl p-6 sticky top-24">
            <h3 className="font-semibold mb-4">
              <i className="fas fa-receipt text-[#d4af37] mr-2"></i>
              Riepilogo
            </h3>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotale</span>
                <span>€{total}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Spedizione</span>
                <span className="text-green-400">Gratuita</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">IVA (inclusa)</span>
                <span>€{Math.round(total * 0.22)}</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg">
                <span>Totale</span>
                <span className="text-[#d4af37]">€{total}</span>
              </div>
            </div>

            {/* Info sicurezza */}
            <div className="space-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <i className="fas fa-lock text-green-400"></i>
                <span>Crittografia SSL 256-bit</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-shield-alt text-green-400"></i>
                <span>Pagamento sicuro garantito</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-undo text-green-400"></i>
                <span>Rimborso entro 30 giorni</span>
              </div>
            </div>

            {/* Metodi accettati */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-gray-500 mb-2">Metodi accettati:</p>
              <div className="flex items-center gap-3 text-gray-400">
                <i className="fab fa-cc-visa text-xl"></i>
                <i className="fab fa-cc-mastercard text-xl"></i>
                <i className="fab fa-cc-amex text-xl"></i>
                <i className="fab fa-paypal text-xl"></i>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;
