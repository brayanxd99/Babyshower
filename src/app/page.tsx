"use client";

import React, { useState, useEffect } from "react";
import santaData from "@/data/santa_data.json";

// ============================================================================
// CLEAN VECTOR ICONS (Zero Emojis)
// ============================================================================

function GiftBoxIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 4.5-4.5 2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

function LockIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ZoomIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v6" />
      <path d="M8 11h6" />
    </svg>
  );
}

function SparkleStarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" />
    </svg>
  );
}

function CloseIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ============================================================================
// PANTALLA DE CARGA: BOLA DE NAVIDAD ANIMADA (Swaying Bauble)
// ============================================================================
function ChristmasBaubleLoader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2400; // 2.4 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const current = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(onFinish, 300);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#0e1a13] via-[#14261d] to-[#0a140f] p-6 text-center select-none">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#d4af37]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Swaying Christmas Bauble */}
      <div className="relative w-48 h-64 mb-6 flex flex-col items-center">
        {/* Animated pendulum swing wrapper */}
        <div className="animate-bauble-swing flex flex-col items-center">
          {/* Hanging String */}
          <div className="w-[1.5px] h-14 bg-gradient-to-b from-amber-200 via-amber-300 to-amber-400" />

          {/* Golden Cap with Ring */}
          <div className="relative flex flex-col items-center -mt-0.5">
            <div className="w-4 h-4 rounded-full border-2 border-amber-300 -mb-1 bg-transparent" />
            <div className="w-8 h-4 rounded-t-md bg-gradient-to-r from-[#d4af37] via-[#f7e4a1] to-[#b38f2a] shadow-sm border border-amber-200" />
          </div>

          {/* Glossy Red Christmas Bauble with Gold Ornaments */}
          <div className="relative w-28 h-28 -mt-0.5 rounded-full shadow-2xl shadow-black/80 flex items-center justify-center overflow-hidden border border-amber-300/40 bg-gradient-to-br from-[#c92a3b] via-[#911624] to-[#4a0810]">
            {/* 3D Glass Light Reflection */}
            <div className="absolute top-2 left-3 w-10 h-7 rounded-full bg-white/35 blur-[2px] transform -rotate-35" />

            {/* Decorative Gold Filigree Pattern */}
            <div className="w-full h-8 border-y border-amber-300/50 flex items-center justify-around px-2 opacity-80">
              <SparkleStarIcon className="w-3.5 h-3.5 text-amber-200" />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-200" />
              <SparkleStarIcon className="w-4 h-4 text-amber-300" />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-200" />
              <SparkleStarIcon className="w-3.5 h-3.5 text-amber-200" />
            </div>

            {/* Shimmer sweep */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-bauble-shimmer pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Typography */}
      <h2 className="font-editorial text-2xl sm:text-3xl text-amber-200 tracking-wide mb-1 font-bold">
        Amigo Secreto 2026
      </h2>
      <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/70 tracking-wider mb-6">
        Cargando la magia de la Navidad...
      </p>

      {/* Progress Bar */}
      <div className="w-56 h-1.5 bg-white/10 rounded-full overflow-hidden mb-3 border border-white/10">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-200 rounded-full transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="mt-6 text-[11px] font-sans-clean text-emerald-200/50 hover:text-amber-200 tracking-widest uppercase transition-colors"
      >
        Saltar
      </button>
    </div>
  );
}

// ============================================================================
// ANIMACIÓN DE SANTA CLAUS: "SHHH... ES UN SECRETO"
// ============================================================================
function SantaSecretAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in select-none">
      {/* Ambient Glow */}
      <div className="absolute w-64 h-64 bg-amber-300/15 rounded-full blur-3xl pointer-events-none" />

      {/* Santa Illustration Vector */}
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 mb-4 flex items-center justify-center animate-santa-breath">
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
          {/* Hat Shadow */}
          <ellipse cx="100" cy="50" rx="42" ry="14" fill="#6d101b" opacity="0.4" />

          {/* Red Santa Hat */}
          <path
            d="M 60 70 Q 100 20 140 70 Q 150 40 165 55 Q 175 70 160 85 Q 130 65 100 65 Q 75 65 60 70 Z"
            fill="#ba182a"
          />
          {/* Hat Pompom */}
          <circle cx="165" cy="85" r="13" fill="#f8f9fa" />
          <circle cx="164" cy="84" r="10" fill="#ffffff" />

          {/* Hat White Fur Trim */}
          <rect x="52" y="64" width="96" height="20" rx="10" fill="#ffffff" />
          <rect x="55" y="66" width="90" height="16" rx="8" fill="#f1f3f5" opacity="0.7" />

          {/* Face */}
          <ellipse cx="100" cy="98" rx="36" ry="32" fill="#ffd1b3" />

          {/* Rosy Cheeks */}
          <circle cx="75" cy="104" r="8" fill="#ff9999" opacity="0.6" />
          <circle cx="125" cy="104" r="8" fill="#ff9999" opacity="0.6" />

          {/* Left Eye (Friendly Winking) */}
          <path d="M 72 94 Q 78 90 84 94" fill="none" stroke="#333333" strokeWidth="2.5" strokeLinecap="round" />

          {/* Right Eye (Open and Twinkling) */}
          <ellipse cx="120" cy="93" rx="4.5" ry="5.5" fill="#222222" />
          <circle cx="121.5" cy="91.5" r="1.8" fill="#ffffff" />

          {/* Nose */}
          <ellipse cx="100" cy="103" rx="9" ry="7" fill="#ff9f80" />

          {/* Big Snowy White Beard */}
          <path
            d="M 64 96 Q 50 130 70 165 Q 100 185 130 165 Q 150 130 136 96 Q 100 115 64 96 Z"
            fill="#ffffff"
          />
          <path
            d="M 74 105 Q 65 130 80 155 Q 100 170 120 155 Q 135 130 126 105 Q 100 115 74 105 Z"
            fill="#f1f3f5"
            opacity="0.5"
          />

          {/* Mustache */}
          <path
            d="M 100 112 Q 80 110 68 120 Q 85 130 100 118 Q 115 130 132 120 Q 120 110 100 112 Z"
            fill="#ffffff"
          />

          {/* Red Coat Collar Behind Hand */}
          <path d="M 60 170 L 140 170 L 150 200 L 50 200 Z" fill="#911624" />

          {/* Glove & Finger Doing "SHHH" Gesture */}
          <g className="animate-finger-shhh">
            {/* Forearm & White Fur Cuff */}
            <ellipse cx="118" cy="155" rx="14" ry="9" fill="#ffffff" />

            {/* Red Sleeve */}
            <path d="M 115 160 Q 135 175 145 195 L 125 200 Q 110 175 105 165 Z" fill="#ba182a" />

            {/* Hand / Fist */}
            <ellipse cx="105" cy="140" rx="10" ry="9" fill="#ffffff" />

            {/* Raised Index Finger Resting on Lips */}
            <path
              d="M 100 142 L 100 108 A 4 4 0 0 1 108 108 L 108 142 Z"
              fill="#ffffff"
              stroke="#e2e8f0"
              strokeWidth="0.8"
            />
          </g>

          {/* Subtle Twinkle Stars Around Santa */}
          <g className="text-amber-300">
            <path d="M 40 50 L 42 56 L 48 58 L 42 60 L 40 66 L 38 60 L 32 58 L 38 56 Z" fill="#ffd166" />
            <path d="M 160 130 L 161.5 134 L 166 135.5 L 161.5 137 L 160 141 L 158.5 137 L 154 135.5 L 158.5 134 Z" fill="#ffd166" />
          </g>
        </svg>
      </div>

      {/* Secret Message Header */}
      <h3 className="font-editorial text-2xl sm:text-3xl text-amber-200 font-bold tracking-wide">
        ¡Shhh... Es un secreto!
      </h3>
      <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/80 mt-1 max-w-xs mx-auto">
        Santa está preparando tu sobre confidencial...
      </p>
    </div>
  );
}

// ============================================================================
// MAIN PAGE: AMIGO SECRETO 2026
// ============================================================================
export default function SecretSantaApp() {
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("");
  const [isSecretAnimation, setIsSecretAnimation] = useState(false);
  const [revealData, setRevealData] = useState<{
    giverName: string;
    receiverName: string;
    receiverGift: string;
    receiverGiftImage: string;
    receiverPhoto?: string;
  } | null>(null);

  const [showImageModal, setShowImageModal] = useState(false);
  const [snowDots, setSnowDots] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([]);

  // Generate lightweight snow dots
  useEffect(() => {
    const dots = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 6,
      size: 2 + Math.random() * 4,
    }));
    setSnowDots(dots);
  }, []);

  const handleReveal = () => {
    if (!selectedId) return;

    setIsSecretAnimation(true);

    const match = santaData.draw.find((d) => d.giverId === selectedId);

    // Santa Shhh animation plays for 2.4 seconds, then reveals
    setTimeout(() => {
      if (match) {
        setRevealData({
          giverName: match.giverName,
          receiverName: match.receiverName,
          receiverGift: match.receiverGift,
          receiverGiftImage: match.receiverGiftImage,
          receiverPhoto: (match as { receiverPhoto?: string }).receiverPhoto || "",
        });
      }
      setIsSecretAnimation(false);
    }, 2400);
  };

  const handleClose = () => {
    setRevealData(null);
    setSelectedId("");
    setShowImageModal(false);
  };

  const selectedParticipant = santaData.participants.find((p) => p.id === selectedId);

  return (
    <>
      {loading && <ChristmasBaubleLoader onFinish={() => setLoading(false)} />}

      <main className="relative min-h-[100dvh] bg-gradient-to-b from-[#0f2117] via-[#163324] to-[#0a1710] text-white flex flex-col justify-between items-center px-4 py-6 sm:py-10 overflow-x-hidden select-none">
        {/* Falling Snow Dots (Clean CSS particles, no emojis) */}
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
          {snowDots.map((dot) => (
            <span
              key={dot.id}
              className="snow-dot"
              style={{
                left: `${dot.left}%`,
                animationDelay: `${dot.delay}s`,
                animationDuration: `${dot.duration}s`,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                opacity: 0.7,
              }}
            />
          ))}
        </div>

        {/* Holiday Ambient Glows */}
        <div className="absolute top-10 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#911624]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-80 sm:w-[450px] h-80 sm:h-[450px] bg-[#d4af37]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <header className="relative z-20 text-center max-w-xl mx-auto mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-md mb-2 sm:mb-3">
            <SparkleStarIcon className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-sans-clean text-[11px] uppercase tracking-widest text-amber-200 font-semibold">
              Edición Familiar • Navidad 2026
            </span>
            <SparkleStarIcon className="w-3.5 h-3.5 text-amber-300" />
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-300 drop-shadow-sm">
            Santa Secreto
          </h1>
          <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/80 mt-1 font-light">
            Descubre a quién te tocó consentir en esta celebración navideña
          </p>
        </header>

        {/* Central Interactive Content */}
        <div className="relative z-20 w-full max-w-lg mx-auto my-auto">
          {/* STEP 1: SANTA SHHH SECRET ANIMATION */}
          {isSecretAnimation && <SantaSecretAnimation />}

          {/* STEP 2: REVEALED PERSON CARD */}
          {!isSecretAnimation && revealData && (
            <div className="bg-gradient-to-b from-[#183626]/95 to-[#10241a]/95 backdrop-blur-2xl border-2 border-amber-300/40 rounded-3xl p-5 sm:p-8 shadow-2xl shadow-black/70 relative overflow-hidden">
              {/* Top Greeting */}
              <div className="text-center mb-5">
                <span className="font-sans-clean text-xs uppercase tracking-widest text-amber-300 font-semibold">
                  Hola, {revealData.giverName}
                </span>
                <h2 className="font-editorial text-xl sm:text-2xl text-white font-bold mt-0.5">
                  Tu Amigo Secreto Asignado es:
                </h2>
              </div>

              {/* Recipient Profile Badge & Photo Frame */}
              <div className="bg-gradient-to-r from-[#8a1320] via-[#ab1b2b] to-[#8a1320] rounded-2xl p-5 text-center shadow-lg border border-amber-300/30 mb-5 relative">
                {/* Photo or Initials Monogram Frame */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-3">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-amber-300 bg-[#fff5ea] text-[#8a1320] font-editorial font-bold text-3xl sm:text-4xl flex items-center justify-center shadow-md">
                    {revealData.receiverPhoto ? (
                      <img
                        src={revealData.receiverPhoto}
                        alt={revealData.receiverName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{revealData.receiverName.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white drop-shadow-sm">
                  {revealData.receiverName}
                </h3>
                <p className="font-sans-clean text-[10px] sm:text-[11px] text-amber-200 uppercase tracking-widest mt-1 font-medium">
                  Persona a quien le darás el regalo
                </p>
              </div>

              {/* Wishlist Block */}
              <div className="bg-[#fffdfa] text-gray-800 rounded-2xl p-4 sm:p-6 shadow-md border border-amber-200/80 mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <GiftBoxIcon className="w-4 h-4 text-[#8a1320]" />
                  <h4 className="font-sans-clean text-xs sm:text-sm font-bold uppercase tracking-wider text-[#8a1320]">
                    Lo que pidió de regalo:
                  </h4>
                </div>

                <p className="font-sans-clean text-sm sm:text-base leading-relaxed text-gray-800 font-medium">
                  "{revealData.receiverGift}"
                </p>

                {/* Reference Gift Image (if attached) */}
                {revealData.receiverGiftImage && (
                  <div className="mt-4 pt-3.5 border-t border-gray-200">
                    <span className="font-sans-clean text-xs text-gray-500 font-semibold block mb-2">
                      Foto de referencia que adjuntó:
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
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-sans-clean text-xs font-semibold">
                        <ZoomIcon className="w-4 h-4" />
                        <span>Toca para ampliar foto</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy Button */}
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-[#4a0b12] font-sans-clean font-bold text-xs sm:text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
                >
                  <LockIcon className="w-4 h-4" />
                  <span>Ocultar y guardar el secreto</span>
                </button>
                <p className="font-sans-clean text-[11px] text-center text-emerald-200/60 font-light">
                  No le muestres la pantalla a nadie para guardar la sorpresa.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: PARTICIPANT SELECTION (DEFAULT) */}
          {!isSecretAnimation && !revealData && (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 sm:p-8 shadow-2xl shadow-black/50">
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-3 text-amber-300">
                  <GiftBoxIcon className="w-6 h-6" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-amber-100">
                  ¿Quién eres tú?
                </h2>
                <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/70 mt-1 font-light">
                  Selecciona tu nombre en la lista para descubrir a tu amigo secreto
                </p>
              </div>

              {/* Name Selector */}
              <div className="mb-6">
                <label
                  htmlFor="participant-select"
                  className="block font-sans-clean text-xs uppercase tracking-wider text-amber-200/90 font-medium mb-2"
                >
                  Tu nombre y apellido:
                </label>
                <div className="relative">
                  <select
                    id="participant-select"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="w-full bg-[#12241b]/95 border border-emerald-400/40 rounded-2xl px-4 py-3.5 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all appearance-none cursor-pointer"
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
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-amber-200 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Confirmation & Open Button */}
              {selectedParticipant ? (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-amber-400/15 border border-amber-400/30 text-center">
                    <p className="font-sans-clean text-xs text-amber-100">
                      ¿Confirmas que eres{" "}
                      <strong className="text-white font-bold">
                        {selectedParticipant.name}
                      </strong>
                      ?
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReveal}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-[#911624] via-[#b81d2f] to-[#911624] hover:from-[#ab1b2b] hover:to-[#c92a3b] text-white font-sans-clean font-bold text-xs sm:text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
                  >
                    <SparkleStarIcon className="w-4 h-4 text-amber-300" />
                    <span>¡Sí, soy yo! Descubrir a mi Amigo Secreto</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full py-3.5 rounded-full bg-white/10 text-white/40 font-sans-clean font-medium text-xs sm:text-sm tracking-wide cursor-not-allowed text-center"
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
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-[#122319] border border-amber-300/30 rounded-2xl p-4 shadow-2xl flex flex-col items-center"
            >
              <div className="flex justify-between items-center w-full pb-3 border-b border-white/10 mb-3">
                <span className="font-sans-clean text-xs uppercase text-amber-200 font-semibold tracking-wider">
                  Foto de referencia: {revealData.receiverName}
                </span>
                <button
                  type="button"
                  onClick={() => setShowImageModal(false)}
                  className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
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
                className="mt-4 px-6 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white font-sans-clean text-xs font-semibold transition-colors"
              >
                Cerrar vista
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="relative z-20 text-center mt-6">
          <p className="font-sans-clean text-[11px] text-emerald-100/50 uppercase tracking-widest">
            Amigo Secreto Familiar 2026 • Felices Fiestas
          </p>
        </footer>
      </main>
    </>
  );
}
