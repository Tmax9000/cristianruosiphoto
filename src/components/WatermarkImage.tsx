import React from "react";
import type { Photo } from "../App";

interface WatermarkImageProps {
  photo: Photo;
  className?: string;
  showWatermark?: boolean;
}

const WatermarkImage: React.FC<WatermarkImageProps> = ({ 
  photo, 
  className = "", 
  showWatermark = true 
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-full object-cover"
        draggable={false}
      />
      
      {/* Filigrana (watermark) - visibile solo per utenti non autenticati/acquirenti */}
      {showWatermark && (
        <>
          {/* Filigrana diagonale ripetuta */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-16 rotate-[-30deg] scale-150 opacity-20">
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  className="text-white text-xl font-bold whitespace-nowrap"
                  style={{ textShadow: "0 0 10px rgba(0,0,0,0.5)" }}
                >
                  PhotoArt ©
                </span>
              ))}
            </div>
          </div>

          {/* Logo centrale più grande */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center opacity-30">
              <div className="text-4xl font-bold text-white" style={{ textShadow: "0 0 20px rgba(0,0,0,0.8)" }}>
                PhotoArt
              </div>
              <div className="text-sm text-white mt-1" style={{ textShadow: "0 0 10px rgba(0,0,0,0.8)" }}>
                © Tutti i diritti riservati
              </div>
            </div>
          </div>

          {/* Overlay per impedire il download */}
          <div 
            className="absolute inset-0"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
        </>
      )}
    </div>
  );
};

export default WatermarkImage;
