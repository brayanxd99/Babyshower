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

function ShieldCheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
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
// GUIRNALDA DE LUCES NAVIDEÑAS SUPERIOR (Holiday Fairy Lights)
// ============================================================================
function ChristmasFairyLights() {
  const lightCount = 14;
  return (
    <div className="absolute top-0 left-0 right-0 h-6 flex justify-between items-start px-2 sm:px-6 pointer-events-none z-30 overflow-hidden">
      {/* Guirnalda alambre */}
      <div className="absolute top-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-emerald-950 via-emerald-800 to-emerald-950 opacity-60" />
      {Array.from({ length: lightCount }).map((_, i) => {
        const colors = [
          "bg-amber-300 shadow-[0_0_12px_#fde047]",
          "bg-red-400 shadow-[0_0_12px_#f87171]",
          "bg-emerald-300 shadow-[0_0_12px_#6ee7b7]",
          "bg-amber-200 shadow-[0_0_12px_#fef08a]",
        ];
        const color = colors[i % colors.length];
        const delay = (i * 0.25) % 2;
        return (
          <div key={i} className="flex flex-col items-center">
            <div className="w-[1px] h-1.5 bg-emerald-900" />
            <div
              className={`w-2.5 h-3.5 rounded-full ${color} opacity-90 transition-opacity animate-pulse`}
              style={{ animationDelay: `${delay}s`, animationDuration: "2.2s" }}
            />
          </div>
        );
      })}
    </div>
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
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#0a1811] via-[#10241a] to-[#07130d] p-6 text-center select-none">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#d4af37]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Swaying Christmas Bauble */}
      <div className="relative w-48 h-64 mb-4 flex flex-col items-center">
        {/* Pendulum swing wrapper */}
        <div className="animate-bauble-swing flex flex-col items-center">
          {/* String */}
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

      {/* Typography with Christmas Script */}
      <h2 className="font-christmas-script text-5xl sm:text-6xl text-amber-200 tracking-wide mb-0.5">
        Santa Secreto
      </h2>
      <p className="font-editorial text-xs sm:text-sm text-amber-100/80 tracking-widest uppercase mb-6">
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
    <div className="flex flex-col items-center justify-center py-6 text-center animate-fade-in select-none">
      {/* Ambient Glow */}
      <div className="absolute w-72 h-72 bg-amber-300/15 rounded-full blur-3xl pointer-events-none" />

      {/* Santa Image with Animated Frame */}
      <div className="relative w-64 sm:w-72 h-44 sm:h-48 mb-5 flex items-center justify-center animate-santa-breath">
        <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-amber-300/70 shadow-2xl shadow-black/80 bg-black/40">
          <img
            src="/santa-shhh.jpg"
            alt="Santa Secreto Shhh"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle gold ring */}
          <div className="absolute inset-0 ring-1 ring-inset ring-amber-300/40 rounded-2xl pointer-events-none" />
          {/* Subtle bottom vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Floating golden sparkle stars around the frame */}
        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center shadow-lg animate-pulse">
          <SparkleStarIcon className="w-4 h-4 text-amber-300" />
        </div>
        <div className="absolute -bottom-2 -left-2 w-7 h-7 rounded-full bg-red-500/20 border border-amber-300/60 flex items-center justify-center shadow-lg animate-pulse">
          <SparkleStarIcon className="w-3.5 h-3.5 text-amber-200" />
        </div>
      </div>

      {/* Secret Message Header */}
      <h3 className="font-christmas-script text-4xl sm:text-5xl text-amber-200 font-bold tracking-wide">
        ¡Shhh... Es un secreto!
      </h3>
      <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/80 mt-1 max-w-xs mx-auto">
        Santa está preparando tu sobre confidencial...
      </p>
    </div>
  );
}

// ============================================================================
// MAIN PAGE: SANTA SECRETO 2026
// ============================================================================
export default function SecretSantaApp() {
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("");
  const [claimedGiverId, setClaimedGiverId] = useState<string | null>(null);
  const [isClientReady, setIsClientReady] = useState(false);
  const [isSecretAnimation, setIsSecretAnimation] = useState(false);
  const [revealData, setRevealData] = useState<{
    giverName: string;
    receiverName: string;
    receiverGift: string;
    receiverGiftImage: string;
    receiverPhoto?: string;
  } | null>(null);

  const [showImageModal, setShowImageModal] = useState(false);
  const [showSwitchConfirm, setShowSwitchConfirm] = useState(false);
  const [snowDots, setSnowDots] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([]);

  // Check device lock from localStorage on mount
  useEffect(() => {
    setIsClientReady(true);
    try {
      const saved = localStorage.getItem("santa_device_claimed_id");
      if (saved) {
        setClaimedGiverId(saved);
        setSelectedId(saved);
      }
    } catch (e) {
      console.error("Storage error:", e);
    }
  }, []);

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

  // Trigger reveal and lock device to selected participant
  const handleAccept = () => {
    const targetId = claimedGiverId || selectedId;
    if (!targetId) return;

    // Lock device in localStorage for anonymity and single-user restriction
    try {
      localStorage.setItem("santa_device_claimed_id", targetId);
      setClaimedGiverId(targetId);
    } catch (e) {
      console.error("Storage write error:", e);
    }

    setIsSecretAnimation(true);

    const match = santaData.draw.find((d) => d.giverId === targetId);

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

  const handleHideSecret = () => {
    setRevealData(null);
    setShowImageModal(false);
  };

  const handleConfirmSwitchUser = () => {
    try {
      localStorage.removeItem("santa_device_claimed_id");
    } catch (e) {
      console.error(e);
    }
    setClaimedGiverId(null);
    setSelectedId("");
    setRevealData(null);
    setShowSwitchConfirm(false);
  };

  // Find participants
  const activeGiverId = claimedGiverId || selectedId;
  const activeParticipant = santaData.participants.find((p) => p.id === activeGiverId);
  const selectedParticipant = santaData.participants.find((p) => p.id === selectedId);

  return (
    <>
      {loading && <ChristmasBaubleLoader onFinish={() => setLoading(false)} />}

      <main className="relative min-h-[100dvh] bg-gradient-to-b from-[#0a1811] via-[#12281d] to-[#07130d] text-white flex flex-col justify-between items-center px-4 py-6 sm:py-8 overflow-x-hidden select-none">
        {/* Festive Fairy Lights across the top */}
        <ChristmasFairyLights />

        {/* Falling Snow Dots (Clean CSS particles, zero emojis) */}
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
                opacity: 0.75,
              }}
            />
          ))}
        </div>

        {/* Holiday Ambient Glows */}
        <div className="absolute top-12 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#911624]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-1/4 w-80 sm:w-[450px] h-80 sm:h-[450px] bg-[#d4af37]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header with Calligraphic Typography */}
        <header className="relative z-20 text-center max-w-xl mx-auto pt-4 sm:pt-6 mb-3 sm:mb-5">
          {/* Main Title in Christmas Calligraphy */}
          <h1 className="font-christmas-script text-5xl sm:text-7xl md:text-8xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 drop-shadow-[0_4px_16px_rgba(212,175,55,0.4)] leading-tight">
            Santa Secreto
          </h1>

          {/* Subtitle with Golden Filigree Line */}
          <div className="flex items-center justify-center gap-2 mt-1">
            <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-r from-transparent to-amber-300/80" />
            <span className="font-editorial text-[11px] sm:text-xs uppercase tracking-[0.28em] text-amber-200/90 font-semibold">
              Edición Familiar • Navidad 2026
            </span>
            <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-l from-transparent to-amber-300/80" />
          </div>

          <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/75 mt-1.5 font-light">
            Descubre a quién te tocó consentir en esta celebración
          </p>
        </header>

        {/* Central Interactive Content */}
        <div className="relative z-20 w-full max-w-lg mx-auto my-auto">
          {/* STEP 1: SANTA SHHH SECRET ANIMATION */}
          {isSecretAnimation && <SantaSecretAnimation />}

          {/* STEP 2: REVEALED PERSON CARD */}
          {!isSecretAnimation && revealData && (
            <div className="bg-gradient-to-b from-[#183626]/95 to-[#10241a]/95 backdrop-blur-2xl border-2 border-amber-300/40 rounded-3xl p-5 sm:p-8 shadow-2xl shadow-black/80 relative overflow-hidden animate-fade-in">
              {/* Top Greeting */}
              <div className="text-center mb-5">
                <span className="font-editorial text-xs uppercase tracking-widest text-amber-300 font-semibold">
                  Hola, {revealData.giverName}
                </span>
                <h2 className="font-christmas-script text-3xl sm:text-4xl text-amber-100 drop-shadow-sm mt-0.5">
                  Tu Santa Secreto Asignado es
                </h2>
              </div>

              {/* Recipient Profile Badge & Photo Frame */}
              <div className="bg-gradient-to-r from-[#8a1320] via-[#ab1b2b] to-[#8a1320] rounded-2xl p-5 text-center shadow-lg border border-amber-300/30 mb-5 relative">
                {/* Photo or Initials Monogram Frame */}
                <div className="relative w-22 h-22 sm:w-24 sm:h-24 mx-auto mb-3">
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
                  onClick={handleHideSecret}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-[#4a0b12] font-sans-clean font-bold text-xs sm:text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
                >
                  <LockIcon className="w-4 h-4" />
                  <span>Ocultar y guardar el secreto</span>
                </button>
                <p className="font-sans-clean text-[11px] text-center text-emerald-200/60 font-light">
                  Tu teléfono recordará tu asignación. Guárdala para que nadie la espíe.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3A: DEVICE ALREADY LOCKED TO A PARTICIPANT (No peeking allowed) */}
          {!isSecretAnimation && !revealData && isClientReady && claimedGiverId && activeParticipant && (
            <div className="bg-gradient-to-b from-[#152e20]/95 to-[#0e2016]/95 backdrop-blur-xl border-2 border-amber-300/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/70 text-center relative overflow-hidden animate-fade-in">
              {/* Christmas Ribbon Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-200 text-[11px] font-sans-clean font-semibold tracking-wider uppercase mb-4">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>Dispositivo Vinculado</span>
              </div>

              {/* Greeting */}
              <h2 className="font-christmas-script text-5xl sm:text-6xl text-amber-100 leading-tight">
                Hola, {activeParticipant.name}
              </h2>

              <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/80 mt-2 mb-6 max-w-sm mx-auto leading-relaxed">
                Este dispositivo está asegurado a tu nombre para que nadie más pueda ver las asignaciones.
              </p>

              {/* Single ACEPTAR Button */}
              <button
                type="button"
                onClick={handleAccept}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#911624] via-[#b81d2f] to-[#911624] hover:from-[#ab1b2b] hover:to-[#c92a3b] text-white font-sans-clean font-bold text-sm tracking-wider shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
              >
                <SparkleStarIcon className="w-4 h-4 text-amber-300" />
                <span>Aceptar</span>
              </button>

              {/* Discreet Switch Participant Link (in case two people share a phone) */}
              <div className="mt-5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowSwitchConfirm(true)}
                  className="text-[11px] font-sans-clean text-emerald-200/50 hover:text-amber-200 transition-colors"
                >
                  ¿No eres tú o compartes este teléfono? Cambiar participante
                </button>
              </div>
            </div>
          )}

          {/* STEP 3B: FIRST TIME SELECTION (Device not locked yet) */}
          {!isSecretAnimation && !revealData && isClientReady && !claimedGiverId && (
            <div className="bg-gradient-to-b from-[#152e20]/95 to-[#0e2016]/95 backdrop-blur-xl border-2 border-amber-300/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/70 relative overflow-hidden animate-fade-in">
              <div className="text-center mb-6 pt-1">
                <h2 className="font-christmas-script text-5xl sm:text-6xl text-amber-100 leading-tight">
                  ¿Quién eres tú?
                </h2>
                <p className="font-sans-clean text-xs sm:text-sm text-emerald-100/80 mt-1 font-light">
                  Elige tu nombre para vincular tu dispositivo y abrir tu sobre secreto
                </p>
              </div>

              {/* Name Selector */}
              <div className="mb-6">
                <label
                  htmlFor="participant-select"
                  className="block font-editorial text-xs uppercase tracking-wider text-amber-200/90 font-semibold mb-2"
                >
                  Tu nombre y apellido:
                </label>
                <div className="relative">
                  <select
                    id="participant-select"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="w-full bg-[#0d1d14] border-2 border-amber-300/30 rounded-2xl px-4 py-3.5 text-sm sm:text-base text-white focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 transition-all appearance-none cursor-pointer"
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

              {/* Clean ACEPTAR Button (No confirmation box) */}
              {selectedParticipant ? (
                <button
                  type="button"
                  onClick={handleAccept}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#911624] via-[#b81d2f] to-[#911624] hover:from-[#ab1b2b] hover:to-[#c92a3b] text-white font-sans-clean font-bold text-sm tracking-wider shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
                >
                  <SparkleStarIcon className="w-4 h-4 text-amber-300" />
                  <span>Aceptar</span>
                </button>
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

        {/* Modal for Device Switch Confirmation */}
        {showSwitchConfirm && (
          <div
            onClick={() => setShowSwitchConfirm(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full bg-[#122319] border-2 border-amber-300/40 rounded-2xl p-6 shadow-2xl text-center"
            >
              <h3 className="font-editorial text-xl font-bold text-amber-200 mb-2">
                ¿Cambiar de participante?
              </h3>
              <p className="font-sans-clean text-xs text-emerald-100/80 leading-relaxed mb-6">
                Esto desvinculará este dispositivo para permitir que otra persona seleccione su nombre.
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowSwitchConfirm(false)}
                  className="flex-1 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-sans-clean text-xs font-semibold transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSwitchUser}
                  className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-[#911624] to-[#b81d2f] hover:from-[#ab1b2b] hover:to-[#c92a3b] text-white font-sans-clean text-xs font-bold transition-all shadow-md"
                >
                  Sí, cambiar
                </button>
              </div>
            </div>
          </div>
        )}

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
        <footer className="relative z-20 text-center mt-5 mb-1">
          <p className="font-sans-clean text-[10px] sm:text-[11px] text-emerald-100/50 uppercase tracking-widest">
            Santa Secreto Familiar 2026 • Felices Fiestas
          </p>
        </footer>
      </main>
    </>
  );
}
