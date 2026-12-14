import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FaceRecognition from "./components/FaceRecognition";
import Gallery from "./components/Gallery";
import PhotoDetail from "./components/PhotoDetail";
import Cart from "./components/Cart";
import Payment from "./components/Payment";
import OrderConfirmation from "./components/OrderConfirmation";
import Header from "./components/Header";
import PhotographerPanel from "./components/PhotographerPanel";
import { photos } from "./components/Gallery";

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

type Page = "home" | "gallery" | "detail" | "cart" | "payment" | "success" | "photographer";
type Role = "user" | "photographer";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [role, setRole] = useState<Role>("user");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);
  const [lastOrderTotal, setLastOrderTotal] = useState(0);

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
    setLastOrderItems([...cart]);
    setLastOrderTotal(cartTotal);
    setCurrentPage("success");
    setCart([]);
  };

  const handleRoleSwitch = (newRole: Role) => {
    setRole(newRole);
    if (newRole === "photographer") {
      setCurrentPage("photographer");
    } else {
      setCurrentPage("gallery");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {isAuthenticated && (
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          customerName={customer?.name || ""}
          role={role}
          onRoleSwitch={handleRoleSwitch}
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
              onSelectPhoto={(photo: Photo) => {
                setSelectedPhoto(photo);
                setCurrentPage("detail");
              }}
              showWatermark={true}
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
              showWatermark={true}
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <OrderConfirmation
              customer={customer}
              items={lastOrderItems}
              total={lastOrderTotal}
              onContinue={() => setCurrentPage("gallery")}
            />
          </motion.div>
        )}

        {currentPage === "photographer" && (
          <motion.div
            key="photographer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <PhotographerPanel
              photos={photos}
              onBack={() => setCurrentPage("gallery")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
