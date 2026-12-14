import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FaceRecognition from "./components/FaceRecognition";
import Gallery from "./components/Gallery";
import PhotoDetail from "./components/PhotoDetail";
import Cart from "./components/Cart";
import Payment from "./components/Payment";
import Header from "./components/Header";

export interface Photo {
  id: string;
  title: string;
  description: string;
  price: number;
  url: string;
  category: string;
  dimensions: string;
}

export interface CartItem {
  photo: Photo;
  size: string;
  quantity: number;
}

export interface Customer {
  name: string;
  email: string;
  faceId: string;
}

type Page = "home" | "gallery" | "detail" | "cart" | "payment" | "success";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleFaceRecognition = (customerData: Customer) => {
    setCustomer(customerData);
    setIsAuthenticated(true);
    setCurrentPage("gallery");
  };

  const addToCart = (photo: Photo, size: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.photo.id === photo.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.photo.id === photo.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { photo, size, quantity: 1 }];
    });
  };

  const removeFromCart = (photoId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.photo.id === photoId && item.size === size))
    );
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.photo.price * item.quantity,
    0
  );

  const handlePaymentSuccess = () => {
    setCurrentPage("success");
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {isAuthenticated && (
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          customerName={customer?.name || ""}
        />
      )}

      <AnimatePresence mode="wait">
        {currentPage === "home" && !isAuthenticated && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FaceRecognition onRecognized={handleFaceRecognition} />
          </motion.div>
        )}

        {currentPage === "gallery" && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Gallery
              onSelectPhoto={(photo) => {
                setSelectedPhoto(photo);
                setCurrentPage("detail");
              }}
            />
          </motion.div>
        )}

        {currentPage === "detail" && selectedPhoto && (
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <PhotoDetail
              photo={selectedPhoto}
              onAddToCart={addToCart}
              onBack={() => setCurrentPage("gallery")}
            />
          </motion.div>
        )}

        {currentPage === "cart" && (
          <motion.div
            key="cart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Cart
              items={cart}
              onRemove={removeFromCart}
              total={cartTotal}
              onCheckout={() => setCurrentPage("payment")}
              onBack={() => setCurrentPage("gallery")}
            />
          </motion.div>
        )}

        {currentPage === "payment" && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Payment
              total={cartTotal}
              customer={customer}
              onSuccess={handlePaymentSuccess}
              onBack={() => setCurrentPage("cart")}
            />
          </motion.div>
        )}

        {currentPage === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center min-h-screen"
          >
            <div className="text-center p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center"
              >
                <i className="fas fa-check text-4xl text-white"></i>
              </motion.div>
              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Ordine Confermato!
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Grazie per il tuo acquisto, {customer?.name}.<br />
                Riceverai le tue stampe fotografiche entro 5-7 giorni lavorativi.
              </p>
              <button
                onClick={() => {
                  setCurrentPage("gallery");
                }}
                className="px-8 py-3 bg-gradient-to-r from-[#e94560] to-[#d4af37] rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Continua lo Shopping
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
