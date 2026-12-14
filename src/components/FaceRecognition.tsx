import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface FaceRecognitionProps {
  onRecognized: (customer: { name: string; email: string; faceId: string }) => void;
}

const FaceRecognition: React.FC<FaceRecognitionProps> = ({ onRecognized }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState<"idle" | "scanning" | "detected" | "registered">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const startCamera = useCallback(async () => {
    try {
      setError("");
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setStatus("scanning");
      }
    } catch (err) {
      setError("Impossibile accedere alla fotocamera. Assicurati di aver concesso i permessi.");
      console.error("Camera error:", err);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const simulateFaceDetection = () => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus("detected");
          setShowForm(true);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const handleRegister = () => {
    if (!name.trim() || !email.trim()) return;
    setStatus("registered");
    stopCamera();

    // Simula la generazione di un face ID
    const faceId = `face_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    setTimeout(() => {
      onRecognized({
        name: name.trim(),
        email: email.trim(),
        faceId,
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#e94560]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Logo e titolo */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 relative z-10"
      >
        <h1
          className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-[#e94560] to-[#d4af37] bg-clip-text text-transparent"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          PhotoArt Gallery
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">
          Galleria fotografica d'arte con accesso tramite riconoscimento facciale
        </p>
      </motion.div>

      {/* Area riconoscimento facciale */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10"
      >
        <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto">
          {/* Cornice con gradiente */}
          <div className="absolute inset-0 gradient-border rounded-3xl p-1">
            <div className="w-full h-full bg-[#0a0a0f] rounded-3xl overflow-hidden relative">
              {/* Video della webcam */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${status === "idle" ? "hidden" : "block"}`}
              />

              {/* Canvas per overlay */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
              />

              {/* Stato idle - pulsante per avviare */}
              {status === "idle" && !showForm && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startCamera}
                    className="w-20 h-20 rounded-full bg-gradient-to-r from-[#e94560] to-[#d4af37] flex items-center justify-center shadow-lg shadow-[#e94560]/30"
                  >
                    <i className="fas fa-camera text-3xl text-white"></i>
                  </motion.button>
                  <p className="text-gray-400 mt-4 text-sm">
                    Clicca per iniziare il riconoscimento
                  </p>
                </div>
              )}

              {/* Overlay di scansione */}
              {status === "scanning" && (
                <div className="absolute inset-0">
                  {/* Angoli di scansione */}
                  <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#e94560]"></div>
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#e94560]"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#e94560]"></div>
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#e94560]"></div>

                  {/* Linea di scansione */}
                  <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#e94560] to-transparent scan-line"></div>

                  {/* Progresso */}
                  <div className="absolute bottom-8 left-4 right-4">
                    <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#e94560] to-[#d4af37]"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-center text-sm text-gray-300 mt-2">
                      Analisi del volto in corso... {progress}%
                    </p>
                  </div>
                </div>
              )}

              {/* Volto rilevato */}
              {status === "detected" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute inset-8 border-2 border-green-400 rounded-lg">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-green-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
                      ✓ Volto rilevato
                    </div>
                  </div>
                </div>
              )}

              {/* Registrazione completata */}
              {status === "registered" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500 flex items-center justify-center">
                      <i className="fas fa-check text-2xl text-white"></i>
                    </div>
                    <p className="text-green-400 font-semibold">Accesso consentito</p>
                    <p className="text-gray-400 text-sm mt-1">Benvenuto, {name}</p>
                  </motion.div>
                </div>
              )}
            </div>
          </div>

          {/* Pulse ring durante la scansione */}
          {status === "scanning" && (
            <div className="absolute inset-0 rounded-3xl border-2 border-[#e94560]/30 pulse-ring"></div>
          )}
        </div>
      </motion.div>

      {/* Form di registrazione */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 w-full max-w-md relative z-10"
        >
          <div className="glass-effect rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4 text-center">
              <i className="fas fa-user-check text-[#d4af37] mr-2"></i>
              Registrazione Cliente
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nome completo</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Mario Rossi"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#e94560] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="mario.rossi@email.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#e94560] transition-colors"
                />
              </div>
              <button
                onClick={handleRegister}
                disabled={!name.trim() || !email.trim()}
                className="w-full py-3 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-xl font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
              >
                <i className="fas fa-arrow-right mr-2"></i>
                Accedi alla Galleria
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Errore */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center max-w-md relative z-10"
        >
          <i className="fas fa-exclamation-triangle mr-2"></i>
          {error}
        </motion.div>
      )}

      {/* Pulsante skip per demo */}
      {!showForm && status === "idle" && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => {
            setShowForm(true);
            setStatus("detected");
          }}
          className="mt-8 text-gray-500 hover:text-gray-300 text-sm underline relative z-10"
        >
          Salta riconoscimento (modalità demo)
        </motion.button>
      )}

      {/* Features */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl relative z-10"
      >
        {[
          { icon: "fa-face-smile", title: "Riconoscimento Facciale", desc: "Accedi in autonomia con il tuo volto" },
          { icon: "fa-credit-card", title: "Pagamento Sicuro", desc: "PayPal e carta di credito" },
          { icon: "fa-images", title: "Foto Esclusive", desc: "Stampe d'arte di alta qualità" },
        ].map((feature, i) => (
          <div key={i} className="glass-effect rounded-xl p-6 text-center">
            <i className={`fas ${feature.icon} text-2xl text-[#d4af37] mb-3`}></i>
            <h3 className="font-semibold mb-1">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default FaceRecognition;
