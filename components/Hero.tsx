"use client";

import React, { useRef, useState } from "react";
import { motion, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Sparkles, Star, Heart, ArrowDownRight, Gift, Cake } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse/Touch Interaction logic
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  // Smoother springs for fluidity
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  // Parallax Values based on mouse/spring
  const moveTextX = useTransform(springX, [0, 1], ["-20px", "20px"]);
  const moveTextY = useTransform(springY, [0, 1], ["-20px", "20px"]);

  // Tilt Effect (Mobile Gyroscope simulation via touch or scroll)
  const rotateX = useTransform(springY, [0, 1], [5, -5]);
  const rotateY = useTransform(springX, [0, 1], [-5, 5]);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    mouseX.set((clientX - left) / width);
    mouseY.set((clientY - top) / height);
  }

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-dvh overflow-hidden bg-[#0a0a0a] flex flex-col items-center justify-center selection:bg-pink-500 selection:text-white perspective-1000"
    >
      {/* 1. FLUID AURORA BACKGROUND */}
      {/* Dark mode base with neon highlights - extremely stylish/modern */}
      <div className="absolute inset-0 bg-[#12050f] z-0">
        <motion.div 
           className="absolute -top-[20%] -left-[20%] w-[80vw] h-[80vw] bg-fuchsia-600/30 rounded-full blur-[120px]"
           animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
           className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] bg-rose-500/20 rounded-full blur-[100px]"
           animate={{ scale: [1.2, 1, 1.2], x: [0, -50, 0] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
           className="absolute bottom-[-10%] left-[10%] w-[70vw] h-[70vw] bg-violet-600/20 rounded-full blur-[100px]"
           animate={{ opacity: [0.5, 0.8, 0.5] }}
           transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      {/* Noise Texture (Cinematic grain) */}
      <div className="absolute inset-0 z-1 opacity-20 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />

      {/* 2. MAIN LAYOUT (Z-index 10) */}
      <motion.div 
        style={{ rotateX, rotateY }}
        className="relative z-10 w-full max-w-[90rem] px-4 md:px-10 h-full flex flex-col justify-center"
      >
        
        {/* Floating "Badge" Top Right - Birthday Elements (No Text) */}
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, type: "spring" }}
          className="absolute top-4 right-4 md:top-10 md:right-10 flex items-center gap-4"
        >
          {/* Animated 3D Cake Icon */}
          <motion.div
             whileHover={{ scale: 1.1, rotate: 10 }}
             className="relative p-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(236,72,153,0.4)] cursor-pointer group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all" />
             <Cake className="w-8 h-8 text-pink-400 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" />
             
             {/* Tiny particle effects */}
             <motion.div 
               animate={{ y: [-2, -10], opacity: [1, 0] }}
               transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
               className="absolute top-2 left-1/2 w-1 h-1 bg-yellow-300 rounded-full"
             />
          </motion.div>

          {/* Disco Light Dots */}
          <div className="flex gap-2 p-2 bg-black/20 backdrop-blur-sm rounded-full border border-white/5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 1, 0.6],
                    backgroundColor: i === 0 ? ["#60a5fa", "#3b82f6", "#60a5fa"] : i === 1 ? ["#4ade80", "#22c55e", "#4ade80"] : ["#f87171", "#ef4444", "#f87171"]
                  }}
                  transition={{ 
                    duration: 0.8, 
                    repeat: Infinity, 
                    delay: i * 0.2,
                    ease: "easeInOut"
                  }}
                  className="w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]"
                />
              ))}
          </div>

          {/* Bouncing Gift Icon */}
          <motion.div
             whileHover={{ y: -5 }}
             animate={{ y: [0, -4, 0] }}
             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
             className="relative p-3 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(168,85,247,0.4)] cursor-pointer group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all" />
             <Gift className="w-8 h-8 text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
          </motion.div>

        </motion.div>

      {/* --- HERO TEXT GROUP --- */}
        <div className="relative mix-blend-screen flex flex-col md:block items-center md:items-start">
          
          {/* Top Word: HAPPY (Hollow) */}
          <div className="overflow-visible z-10 relative">
             <motion.h1 
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
               style={{ x: moveTextX }}
               className="font-outline font-outfit text-stroke md:text-stroke-strong text-[15vw] leading-[0.85] tracking-tighter uppercase font-bold text-center md:text-left select-none opacity-80"
             >
               Happy
             </motion.h1>
          </div>

          {/* Bottom Word: BIRTHDAY (Solid, Glowing) */}
          {/* FIX: Increased z-index, added pb (padding-bottom) and adjusted negative margin */}
          <div className="relative mt-[-2vw] md:mt-[-4vw] overflow-visible z-20">
             <motion.h1 
               initial={{ y: "120%", rotate: 5 }}
               animate={{ y: 0, rotate: 0 }}
               transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
               style={{ x: moveTextY }}
               className="font-playfair text-[16vw] leading-[1.1] md:leading-none tracking-tight italic font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 text-center md:text-left drop-shadow-[0_0_30px_rgba(236,72,153,0.3)] px-[0.2em] pb-[0.2em]"
             >
               Birthday
             </motion.h1>

             {/* DECORATIVE: Floating Star behind text */}
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -top-10 right-[10%] text-fuchsia-500 mix-blend-screen z-[-1] hidden md:block"
             >
               {/* Star removed, can add other element or leave empty */}
             </motion.div>
          </div>
        </div>

        {/* --- BOTTOM CONTENT & CALL TO ACTION --- */}
        <div className="mt-8 md:mt-0 md:absolute md:bottom-20 md:right-20 flex flex-col items-center md:items-end gap-6">
          
          {/* Animated "Bestie" Photo Card */}
          <motion.div 
             initial={{ scale: 0, rotate: -3 }} 
             animate={{ scale: 1, rotate: 0 }}
             transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
             className="relative group w-48 md:w-60 aspect-video cursor-pointer"
          >
             {/* Soft Glow Behind */}
             <div className="absolute inset-0 bg-pink-500 blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
             
             {/* Main Card */}
             <div className="relative h-full w-full bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl shadow-xl overflow-hidden flex flex-col gap-2 group-hover:scale-105 transition-transform duration-300">
                 
                 {/* Image Container */}
                 <div className="relative w-full flex-1 rounded-xl overflow-hidden bg-black/20">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    {/* Placeholder for user image */}
                    <img 
                      src="/affan.jpeg" 
                      alt="Brother" 
                      className="w-full h-60 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Text Overlay on Image */}
                    <div className="absolute bottom-1 left-0 w-full text-center z-20">
                      <h3 className="font-mr-dafoe text-2xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">A F F A N</h3>
                    </div>
                 </div>

                 {/* Bottom details (minimal) */}
                 <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] text-pink-200 uppercase tracking-widest font-mono">Forever</span>
                    <Heart size={12} className="text-pink-400 fill-pink-400/50 animate-pulse" />
                 </div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-4 text-white/60 font-mono text-sm"
          >
            <span>SCROLL TO UNLOCK MEMORIES</span>
            <div className="animate-bounce p-2 border border-white/20 rounded-full">
              <ArrowDownRight size={16} />
            </div>
          </motion.div>
        </div>

        {/* 3. MOBILE-OPTIMIZED ANIMATED ELEMENTS */}
        {/* Only visible on small screens to fill space */}
        <div className="md:hidden absolute top-[55%] left-4 z-0">
           <motion.div 
             animate={{ y: [0, -10, 0] }} 
             transition={{ duration: 2, repeat: Infinity }}
             className="bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/10"
           >
             <Heart className="text-pink-500 fill-pink-500/20" size={24} />
           </motion.div>
        </div>
        <div className="md:hidden absolute top-[60%] right-4 z-0">
           <motion.div 
             animate={{ y: [0, 10, 0] }} 
             transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
             className="bg-white/5 backdrop-blur-md p-2 rounded-xl border border-white/10"
           >
             <Sparkles className="text-yellow-400" size={24} />
           </motion.div>
        </div>

      </motion.div>

      {/* Decorative Line drawing itself */}
      <svg className="absolute w-full h-full pointer-events-none z-5 overflow-visible">
         <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff00cc" />
                <stop offset="100%" stopColor="#333399" />
            </linearGradient>
            <path id="curve-path" d="M0,50 Q400,0 800,100 T1600,200 T2400,300" />
         </defs>
         <motion.path 
            d="M0,50 Q400,0 800,100 T1600,200 T2400,300"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
         />
         <text className="text-[20px] font-bold fill-pink-500 uppercase tracking-widest font-mono" dy={-10}>
            <motion.textPath
              href="#curve-path"
              startOffset="100%"
              animate={{ startOffset: "-20%" }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              Happy Birthday AFFAN • This Website is specially design for you • Hope you like it! 🎉🎂🎁
            </motion.textPath>
         </text>
      </svg>
    </section>
  );
}
