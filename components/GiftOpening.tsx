"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GiftOpeningProps {
  onComplete: () => void;
}

export default function GiftOpening({ onComplete }: GiftOpeningProps) {
  const [phase, setPhase] = useState<'initial' | 'lifting' | 'reveal' | 'burning' | 'burn-out' | 'complete'>('initial');
  
  const handleLiftLid = () => {
    if (phase === 'initial') {
      setPhase('lifting');
      
      // Reveal cake and balloons after lid lifts
      setTimeout(() => setPhase('reveal'), 800);
      
      // Light candles
      setTimeout(() => setPhase('burning'), 2000);
      
      // Burn candles for 2 seconds then burn out
      setTimeout(() => setPhase('burn-out'), 4500);
      
      // Finish transition
      setTimeout(() => {
        setPhase('complete');
        setTimeout(onComplete, 1500);
      }, 7000);
    }
  };

  // Disco light positions - unchanged
  const discoLights = [
    { x: 15, color: "#FF1744", delay: 0 },
    { x: 30, color: "#2979FF", delay: 0.3 },
    { x: 45, color: "#00E676", delay: 0.6 },
    { x: 55, color: "#FFD600", delay: 0.9 },
    { x: 70, color: "#D500F9", delay: 1.2 },
    { x: 85, color: "#00E5FF", delay: 1.5 },
  ];

  return (
    <motion.div 
      className="fixed inset-0 z-50 bg-gradient-to-b from-[#0a0014] via-[#1a0a2e] to-[#16001e] overflow-hidden"
      animate={{ opacity: phase === 'complete' ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      
      {/* ==================== DISCO LIGHTS AT TOP ==================== */}
      <div className="absolute top-0 left-0 w-full h-32 z-50 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent" />
        {discoLights.map((light, i) => (
          <div key={i} className="absolute top-0" style={{ left: `${light.x}%` }}>
            <div className="relative">
              <div className="w-12 h-8 bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 rounded-b-lg mx-auto shadow-2xl border-t-2 border-gray-600">
                <div className="absolute inset-x-2 top-1 h-1 bg-gray-600 rounded-full" />
              </div>
              <motion.div
                className="absolute top-6 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
                style={{ backgroundColor: light.color, boxShadow: `0 0 20px ${light.color}` }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: light.delay }}
              />
              <motion.div
                className="absolute top-8 left-1/2 origin-top"
                style={{
                  width: "180px",
                  height: "600px",
                  marginLeft: "-90px",
                  background: `linear-gradient(180deg, ${light.color}AA 0%, ${light.color}40 30%, ${light.color}10 60%, transparent 100%)`,
                  clipPath: "polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)",
                  filter: "blur(8px)",
                }}
                animate={{
                  rotateZ: [i % 2 === 0 ? -45 : 45, i % 2 === 0 ? 45 : -45],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatType: "reverse",
                  delay: light.delay,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ==================== WOODEN FLOOR ==================== */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#2d1810] via-[#3d2415] to-transparent opacity-80" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, 
              rgba(139,69,19,0.3) 0px, 
              rgba(160,82,45,0.3) 2px, 
              rgba(139,69,19,0.3) 4px,
              rgba(101,67,33,0.3) 6px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* ==================== INSTRUCTION TEXT ==================== */}
      <AnimatePresence>
        {phase === 'initial' && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ delay: 1 }}
            className="absolute top-32 md:top-40 left-1/2 -translate-x-1/2 z-30 text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="space-y-3"
            >
              <p className="text-white/90 text-lg md:text-xl font-light tracking-[0.3em] uppercase">
                Click to Open
              </p>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-pink-400 text-3xl"
              >
                ↓
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      
      {/* ==================== GIFT BOX + CAKE SCENE ==================== */}
      <div className="absolute bottom-12 md:bottom-20 left-1/2 -translate-x-1/2 z-20" style={{ perspective: "1500px" }}>
        
        {/* Shadow */}
        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-56 h-8 bg-black/60 rounded-[100%] blur-md filter"
          animate={{ 
            scale: phase === 'lifting' ? [1, 0.9] : phase === 'reveal' ? 0.7 : 1,
            opacity: phase === 'complete' ? 0 : 0.6 
          }}
        />

        {/* CONTAINER - 3D */}
        <div className="relative w-56 h-56 md:w-64 md:h-64" style={{ transformStyle: "preserve-3d" }}>
          
          {/* ===== REALISTIC BALLOONS (Rendered BEFORE Cake for Correct Z-Order) ===== */}
          <AnimatePresence>
            {(phase === 'reveal' || phase === 'burning' || phase === 'burn-out') && (
              <>
                {[
                  { color: "from-red-400 via-red-500 to-red-600", x: -120, delay: 0.1, scale: 1.1 },
                  { color: "from-blue-400 via-blue-500 to-blue-600", x: -60, delay: 0.2, scale: 0.9 },
                  { color: "from-purple-400 via-purple-500 to-purple-600", x: 60, delay: 0.3, scale: 1.0 },
                  { color: "from-yellow-400 via-yellow-500 to-yellow-600", x: 120, delay: 0.4, scale: 1.2 },
                  { color: "from-green-400 via-green-500 to-green-600", x: 0, delay: 0.25, scale: 1.15 }, // Center one
                ].map((balloon, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: 50, x: 0, scale: 0, opacity: 0 }}
                    animate={{
                      y: -800, // Fly up off screen!
                      x: balloon.x,
                      scale: balloon.scale,
                      opacity: 1,
                    }}
                    transition={{
                      y: { duration: 5, ease: "easeOut", delay: balloon.delay },
                      x: { duration: 3, ease: "easeOut", delay: balloon.delay },
                      scale: { duration: 0.5, delay: balloon.delay },
                      opacity: { duration: 0.3, delay: balloon.delay }
                    }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-0" 
                    // Lower z-index than cake (cake is default or higher)
                  >
                    {/* Balloon Body */}
                    <div className="relative">
                      <div className={`w-16 h-20 md:w-20 md:h-24 bg-gradient-to-tr ${balloon.color} rounded-[50%] rounded-b-[40%] shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.3),5px_5px_15px_rgba(0,0,0,0.2)]`}>
                        {/* Highlights for Realism */}
                        <div className="absolute top-4 left-4 w-4 h-8 bg-white/40 blur-[2px] rounded-[50%] rotate-[-45deg]" />
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/20 blur-[1px] rounded-full" />
                      </div>
                      {/* String */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gray-300 opacity-60 origin-top animate-wave" />
                    </div>
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>


          {/* ===== BOX BOTTOM ===== */}
          <motion.div
            animate={{
              y: phase === 'lifting' ? -5 : 0,
              scaleY: phase === 'reveal' ? [1, 0.2] : 1, 
              opacity: phase === 'reveal' ? [1, 0] : 1,
            }}
            transition={{ duration: 0.8 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-52 md:w-60 z-10"
            style={{ transformStyle: "preserve-3d" }}
          >
             <div className="relative h-36 md:h-40">
              {/* Box Body */}
              <div className="absolute inset-0 bg-[#8b1c28] rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-[#a0202e] overflow-hidden">
                 <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] mix-blend-multiply" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10" />
                 {/* Ribbon Vertical */}
                 <div className="absolute left-1/2 -translate-x-1/2 h-full w-8 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 shadow-md">
                    <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]" />
                 </div>
              </div>
            </div>
          </motion.div>

          {/* ===== BIRTHDAY CAKE (Z-INDEX 20) ===== */}
          <AnimatePresence>
            {(phase === 'reveal' || phase === 'burning' || phase === 'burn-out' || phase === 'complete') && (
              <motion.div
                initial={{ scale: 0, y: 30, opacity: 0 }}
                animate={{ 
                  scale: phase === 'complete' ? [1, 0] : 1, 
                  y: phase === 'complete' ? [0, -50] : 0, 
                  opacity: phase === 'complete' ? [1, 0] : 1
                }}
                transition={{ duration: 0.8, ease: "backOut" }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 md:w-56 z-20"
              >
                <div className="relative">
                  {/* Cake Tiers - Realistic gradients */}
                  <div className="relative h-20 md:h-24 bg-gradient-to-r from-amber-100 via-white to-amber-100 rounded-xl shadow-2xl border border-amber-200 overflow-hidden">
                     {/* Texture */}
                     <div className="opacity-30 absolute inset-0 bg-slate-500 mix-blend-overlay" />
                     {/* Ribbons of frosting */}
                     <div className="absolute top-0 w-full h-4 bg-pink-300 rounded-b-lg shadow-sm" />
                     <div className="absolute bottom-0 w-full h-4 bg-pink-400" />
                  </div>
                  
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 md:w-36 h-14 md:h-16 bg-gradient-to-r from-amber-100 via-white to-amber-100 rounded-xl shadow-lg border border-amber-200">
                     <div className="absolute top-0 w-full h-4 bg-purple-300 rounded-b-lg shadow-sm" />
                  </div>

                  {/* CANDLES - Burning logic */}
                  <div className="absolute -top-24 left-1/2 -translate-x-1/2 flex gap-4">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="relative group">
                          {/* Candle stick */}
                          <motion.div 
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ duration: 0.5, delay: i * 0.1 }}
                              className="w-3 h-12 bg-gradient-to-b from-blue-400 to-blue-600 rounded-sm shadow-md origin-bottom border-x border-white/20"
                          >
                             <div className="w-full h-full opacity-30 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(255,255,255,0.3)_5px,rgba(255,255,255,0.3)_10px)]" />
                          </motion.div>
                          
                          {/* Wick */}
                          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-[2px] h-2 bg-black/60" />

                          {/* Flame & Smoke */}
                          <AnimatePresence>
                             {/* BURNING PHASE */}
                             {phase === 'burning' && (
                                <motion.div
                                   initial={{ scale: 0, opacity: 0 }}
                                   animate={{ scale: [1, 1.2, 0.9, 1.1], opacity: 1 }}
                                   exit={{ scale: 0, opacity: 0 }}
                                   transition={{ 
                                       scale: { duration: 0.4, repeat: Infinity, repeatType: "mirror" },
                                       opacity: { duration: 0.5 }
                                   }}
                                   className="absolute -top-6 left-1/2 -translate-x-1/2"
                                >
                                   {/* Glow */}
                                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-orange-500/50 blur-lg rounded-full" />
                                   {/* Core */}
                                   <div className="w-4 h-6 bg-gradient-to-t from-orange-600 via-yellow-400 to-white rounded-[50%] rounded-t-[0px] shadow-[0_0_10px_orange]" style={{ borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }} />
                                </motion.div>
                             )}

                             {/* BURNOUT SMOKE PHASE */}
                             {phase === 'burn-out' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 0 }}
                                    animate={{ opacity: [0.6, 0], y: -50, x: (i % 2 === 0 ? 10 : -10) }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    className="absolute -top-8 left-1/2 -translate-x-1/2"
                                >
                                    <div className="w-2 h-2 bg-gray-400 rounded-full blur-sm" />
                                    <div className="w-3 h-3 bg-gray-300/50 rounded-full blur-md -mt-1 ml-1" />
                                </motion.div>
                             )}
                          </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ===== BOX LID (Flies away) ===== */}
          <motion.div
            initial={{ rotateX: 0, scale: 1.05 }}
            animate={{
              rotateX: phase === 'initial' ? 0 : -120, // To open
              y: phase === 'initial' ? 0 : -300, // Fly up and away
              opacity: phase === 'initial' ? 1 : 0, 
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            onClick={handleLiftLid}
            className={`absolute bottom-32 md:bottom-36 left-1/2 -translate-x-1/2 w-56 md:w-64 h-12 md:h-14 ${phase === 'initial' ? 'cursor-pointer' : ''} z-40`}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            whileHover={phase === 'initial' ? { y: -5 } : {}}
          >
            {/* Same Realistic Lid Styles */}
             <div className="absolute inset-0 bg-[#9e202e] rounded-md shadow-lg border-b-4 border-[#7a1823]">
                <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] mix-blend-multiply" />
                <div className="absolute top-1/2 -translate-y-1/2 w-full h-8 bg-gradient-to-b from-yellow-500 via-yellow-300 to-yellow-600 shadow-sm border-t border-yellow-200">
                    <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-8 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600">
                    <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]" />
                </div>
            </div>

            {/* Realistic 3D Bow Top */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <div className="relative w-24 h-24 drop-shadow-2xl">
                   <svg width="100" height="80" viewBox="0 0 100 80" className="overflow-visible">
                       <path d="M50 40 C 20 10, 0 10, 20 40 C 0 70, 20 70, 50 40" fill="url(#goldGradient)" />
                       <path d="M50 40 C 80 10, 100 10, 80 40 C 100 70, 80 70, 50 40" fill="url(#goldGradient)" />
                       <defs>
                         <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="0%" stopColor="#FCD34D" />
                           <stop offset="50%" stopColor="#F59E0B" />
                           <stop offset="100%" stopColor="#D97706" />
                         </linearGradient>
                       </defs>
                   </svg>
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 shadow-md border border-yellow-200" />
                </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
