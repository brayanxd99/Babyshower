"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import santaData from "@/data/santa_data.json";

type Participant = {
  id: string;
  name: string;
};

type RevealData = {
  giverName: string;
  receiverName: string;
  receiverGift: string;
  receiverGiftImage: string;
};

export default function SecretSantaPage() {
  const [selectedId, setSelectedId] = useState<string>("");
  const [isOpening, setIsOpening] = useState(false);
  const [revealData, setRevealData] = useState<RevealData | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [snowflakes, setSnowflakes] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([]);

  // Generate lightweight snowfall
  useEffect(() => {
    const flakes = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 6,
      size: 10 + Math.random() * 16,
    }));
    setSnowflakes(flakes);
  }, []);

  const handleReveal = () => {
    if (!selectedId) return;

    setIsOpening(true);

    // Find in pre-seeded draw
    const match = santaData.draw.find((d) => d.giverId === selectedId);

    setTimeout(() => {
      if (match) {
        setRevealData({
          giverName: match.giverName,
          receiverName: match.receiverName,
          receiverGift: match.receiverGift,
          receiverGiftImage: match.receiverGiftImage,
        });
      }
      setIsOpening(false);
    }, 1400);
  };

  const handleClose = () => {
    setRevealData(null);
    setSelectedId("");
    setShowImageModal(false);
  };

  const selectedParticipant = santaData.participants.find((p) => p.id === selectedId);

  return (
    <main className="relative min-h-[100dvh] bg-gradient-to-b from-[#11241a] via-[#1c3829] to-[#0c1812] text-white flex flex-col justify-between items-center px-4 py-6 sm:py-10 overflow-x-hidden select-none">
      {/* Snow Particles */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake opacity-75"
            style={{
              left: `${flake.left}%`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              fontSize: `${flake.size}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Ambient Holiday Glows */}
      <div className="absolute top-10 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#c92a3b]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 sm:w-[450px] h-80 sm:h-[450px] bg-[#d4af37]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="relative z-20 text-center max-w-xl mx-auto mb-4 sm:mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-md mb-3">
          <span className="text-sm">🎅</span>
          <span className="text-xs uppercase font-medium tracking-widest text-amber-200">
            Navidad 2026 • Amigo Secreto
          </span>
          <span className="text-sm">🎄</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-300 drop-shadow-sm">
          Santa Secreto
        </h1>
        <p className="text-xs sm:text-sm text-emerald-100/80 mt-2 font-light">
          Descubre a quién te tocó consentir con amor en este intercambio navideño
        </p>
      </header>

      {/* Main Interactive Container */}
      <div className="relative z-20 w-full max-w-lg mx-auto my-auto">
        {/* VIEW 1: OPENING ANIMATION */}
        {isOpening && (
          <div className="flex flex-col items-center justify-center py-12 animate-fade-in text-center">
            <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
              {/* Pulsing holiday glow */}
              <div className="absolute inset-0 bg-[#d4af37]/30 rounded-full blur-2xl animate-festive-pulse" />

              {/* Gift Box Graphic */}
              <div className="relative text-7xl sm:text-8xl animate-gift-wiggle filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                🎁
              </div>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif text-amber-200 font-semibold animate-pulse">
              Abriendo tu sorpresa navideña...
            </h3>
            <p className="text-xs text-emerald-200/70 mt-1">
              Buscando a tu Amigo Secreto en el Polo Norte 🌟
            </p>
          </div>
        )}

        {/* VIEW 2: REVEALED MATCH CARD */}
        {!isOpening && revealData && (
          <div className="bg-gradient-to-b from-[#1d3d2c]/95 to-[#13271d]/95 backdrop-blur-2xl border-2 border-amber-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/60 relative overflow-hidden animate-fade-in-up">
            {/* Corner Decorative Ornaments */}
            <div className="absolute top-3 left-3 text-lg opacity-40">🔔</div>
            <div className="absolute top-3 right-3 text-lg opacity-40">🎀</div>

            {/* Top Greeting */}
            <div className="text-center mb-6">
              <span className="text-xs uppercase tracking-widest text-amber-300/90 font-medium">
                ¡Hola {revealData.giverName}!
              </span>
              <h2 className="text-xl sm:text-2xl font-serif text-white font-bold mt-1">
                Tu Amigo Secreto es:
              </h2>
            </div>

            {/* Recipient Profile Badge */}
            <div className="bg-gradient-to-r from-[#911624] via-[#b81d2f] to-[#911624] rounded-2xl p-5 text-center shadow-lg border border-amber-300/30 mb-6 relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-100 text-[#911624] font-serif font-bold text-2xl sm:text-3xl flex items-center justify-center mx-auto mb-2 shadow-md border-2 border-amber-300">
                {revealData.receiverName.charAt(0).toUpperCase()}
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white drop-shadow-sm">
                {revealData.receiverName}
              </h3>
              <p className="text-[11px] sm:text-xs text-amber-200 uppercase tracking-widest mt-1">
                ⭐ Tu persona asignada para regalar ⭐
              </p>
            </div>

            {/* Wishlist Block */}
            <div className="bg-[#fffdfa] text-gray-800 rounded-2xl p-5 sm:p-6 shadow-md border border-amber-200/80 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base">📝</span>
                <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#911624]">
                  Lo que pidió de regalo:
                </h4>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-gray-800 font-medium">
                "{revealData.receiverGift}"
              </p>

              {/* If Reference Image Exists */}
              {revealData.receiverGiftImage && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-xs text-gray-500 font-medium block mb-2">
                    Foto de referencia adjunta:
                  </span>
                  <div
                    onClick={() => setShowImageModal(true)}
                    className="relative w-full h-44 rounded-xl overflow-hidden cursor-pointer group border-2 border-dashed border-amber-300 hover:border-amber-500 transition-all shadow-sm"
                  >
                    <img
                      src={revealData.receiverGiftImage}
                      alt="Foto de referencia del regalo"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold">
                      <span>🔍 Toca para ampliar</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Privacy & Close Action */}
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-[#541219] font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
              >
                <span>🔒</span>
                <span>Ocultar y guardar el secreto</span>
              </button>
              <p className="text-[11px] text-center text-emerald-200/60 font-light">
                Recuerda no mostrarle la pantalla a nadie para mantener la magia.
              </p>
            </div>
          </div>
        )}

        {/* VIEW 3: SELECTION CARD (DEFAULT) */}
        {!isOpening && !revealData && (
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50">
            <div className="text-center mb-6">
              <span className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-3 text-2xl">
                🎁
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-amber-100">
                ¿Quién eres tú?
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/70 mt-1 font-light">
                Selecciona tu nombre en la lista para descubrir tu asignación
              </p>
            </div>

            {/* Name Selector */}
            <div className="mb-6">
              <label htmlFor="participant-select" className="block text-xs uppercase tracking-wider text-amber-200/90 font-medium mb-2">
                Tu nombre y apellido:
              </label>
              <div className="relative">
                <select
                  id="participant-select"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full bg-[#173022]/90 border border-emerald-400/40 rounded-2xl px-4 py-3.5 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled className="bg-gray-900 text-gray-400">
                    -- Toca aquí para elegir tu nombre --
                  </option>
                  {santaData.participants.map((p) => (
                    <option key={p.id} value={p.id} className="bg-gray-900 text-white py-2">
                      {p.name}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-amber-200">
                  ▼
                </div>
              </div>
            </div>

            {/* Confirmation & Open Button */}
            {selectedParticipant ? (
              <div className="animate-fade-in space-y-4">
                <div className="p-3.5 rounded-xl bg-amber-400/15 border border-amber-400/30 text-center">
                  <p className="text-xs text-amber-100">
                    ¿Confirmas que eres <strong className="text-white font-bold">{selectedParticipant.name}</strong>?
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReveal}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#b81d2f] via-[#d62839] to-[#b81d2f] hover:from-[#d62839] hover:to-[#e63946] text-white font-bold text-sm sm:text-base tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
                >
                  <span>✨</span>
                  <span>¡Sí, soy yo! Descubrir a mi Amigo Secreto</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled
                className="w-full py-3.5 rounded-full bg-white/10 text-white/40 font-medium text-sm tracking-wide cursor-not-allowed text-center"
              >
                Selecciona tu nombre arriba para continuar
              </button>
            )}
          </div>
        )}
      </div>

      {/* Modal for Full-Size Reference Image */}
      {showImageModal && revealData?.receiverGiftImage && (
        <div
          onClick={() => setShowImageModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-[#1b2b22] border border-amber-300/30 rounded-2xl p-4 shadow-2xl flex flex-col items-center"
          >
            <div className="flex justify-between items-center w-full pb-3 border-b border-white/10 mb-3">
              <span className="text-xs uppercase text-amber-200 font-medium">
                Foto de referencia de {revealData.receiverName}
              </span>
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="text-white/70 hover:text-white text-lg font-bold w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                ✕
              </button>
            </div>
            <div className="relative w-full max-h-[70vh] overflow-hidden rounded-xl">
              <img
                src={revealData.receiverGiftImage}
                alt="Foto ampliada del regalo"
                className="w-full h-auto max-h-[70vh] object-contain rounded-xl mx-auto"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowImageModal(false)}
              className="mt-4 px-6 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold"
            >
              Cerrar vista
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-20 text-center mt-6">
        <p className="text-[11px] text-emerald-100/50">
          Amigo Secreto Familiar 2026 • ¡Feliz Navidad! 🎄
        </p>
      </footer>
    </main>
  );
}
