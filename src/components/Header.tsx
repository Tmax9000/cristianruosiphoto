import React from "react";

type Role = "user" | "photographer";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: any) => void;
  cartCount: number;
  customerName: string;
  role: Role;
  onRoleSwitch: (role: Role) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, cartCount, customerName, role, onRoleSwitch }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => setCurrentPage("gallery")}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#e94560] to-[#d4af37] flex items-center justify-center">
            <i className="fas fa-camera-retro text-white text-lg"></i>
          </div>
          <span
            className="text-xl font-bold hidden sm:block"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            PhotoArt
          </span>
        </button>

        {/* Navigation */}
        <nav className="flex items-center gap-2 md:gap-4">
          {/* Toggle ruolo utente/fotografo */}
          <div className="hidden md:flex items-center bg-white/5 rounded-xl p-1 mr-2">
            <button
              onClick={() => onRoleSwitch("user")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                role === "user"
                  ? "bg-gradient-to-r from-[#e94560] to-[#d4af37] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <i className="fas fa-user mr-1"></i>
              Utente
            </button>
            <button
              onClick={() => onRoleSwitch("photographer")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                role === "photographer"
                  ? "bg-gradient-to-r from-[#e94560] to-[#d4af37] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <i className="fas fa-camera mr-1"></i>
              Fotografo
            </button>
          </div>

          <button
            onClick={() => setCurrentPage("gallery")}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === "gallery" || currentPage === "detail"
                ? "text-[#d4af37]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <i className="fas fa-images mr-1"></i>
            <span className="hidden md:inline">Galleria</span>
          </button>

          <button
            onClick={() => setCurrentPage("cart")}
            className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              currentPage === "cart" || currentPage === "payment"
                ? "text-[#d4af37]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <i className="fas fa-shopping-cart mr-1"></i>
            <span className="hidden md:inline">Carrello</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#e94560] rounded-full text-xs flex items-center justify-center text-white font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#e94560] to-[#d4af37] flex items-center justify-center">
              <i className="fas fa-user text-white text-xs"></i>
            </div>
            <span className="text-sm text-gray-300">{customerName}</span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
