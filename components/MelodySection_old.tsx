"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Play, Pause, Music, Heart, Disc, SkipForward, Volume2 } from "lucide-react";

export default function MelodySection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Simulate audio progress for the seek bar
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen py-20 bg-[#050505] flex items-center justify-center overflow-hidden">
      
      {/* 1. ATMOSPHERIC LIGHTING (Background) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft Gold/Purple glow showing luxury */}
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-amber-700/10 rounded-full blur-[120px]" />
        
        {/* Animated Dust Motes/Particles */}
        {[...Array(20)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute w-1 h-1 bg-white/20 rounded-full"
             initial={{ x: Math.random() * 100 + "vw", y: Math.random() * 100 + "vh" }}
             animate={{ y: [null, Math.random() * -100] }}
             transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: "linear" }}
           />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* --- LEFT COLUMN: REALISTIC VINYL PLAYER --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* THE TURNTABLE BASE */}
          <div className="relative aspect-square w-full max-w-lg mx-auto bg-neutral-900 rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] border border-white/5 p-8 flex items-center justify-center">
             
             {/* Realistic Metallic Texture on Base */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/brushed-alum-dark.png')] opacity-30 mix-blend-overlay rounded-[3rem]" />
             
             {/* 1. The Record Disk */}
             <motion.div 
                className="relative w-[90%] h-[90%] rounded-full shadow-2xl flex items-center justify-center"
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             >
                {/* Vinyl Grooves (CSS Radial Gradients) */}
                <div className="absolute inset-0 rounded-full bg-black bg-[repeating-radial-gradient(#111_0,#111_2px,#222_3px,#111_4px)] border-4 border-[#0a0a0a]" />
                
                {/* Specular Highlight (The "Shine" on the vinyl) */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 via-transparent to-white/5 opacity-40 pointer-events-none" />

                {/* THE LABEL / COVER ART */}
                <div className="relative z-20 w-1/3 h-1/3 rounded-full overflow-hidden border-4 border-amber-500/30">
                    <img 
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop" 
                      alt="Ushba Cover" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-orange-500/20 mix-blend-overlay" />
                </div>
             </motion.div>

             {/* 2. Tone Arm (The Needle) */}
             <motion.div 
                className="absolute -top-4 -right-4 w-32 h-64 z-30 pointer-events-none origin-[top_right]"
                initial={{ rotate: -25 }}
                animate={{ rotate: isPlaying ? 0 : -25 }} // Rotate onto record when playing
                transition={{ duration: 1, type: "spring" }}
             >
                 {/* Arm Pivot */}
                 <div className="absolute top-4 right-4 w-12 h-12 bg-neutral-800 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),0_5px_15px_rgba(0,0,0,0.5)] border border-white/10" />
                 {/* The Rod */}
                 <div className="absolute top-10 right-10 w-2 h-48 bg-gradient-to-b from-neutral-600 via-neutral-400 to-neutral-600 shadow-lg origin-top rotate-12" />
                 {/* The Needle Head */}
                 <div className="absolute bottom-6 left-10 w-12 h-16 bg-neutral-800 rounded-md -rotate-[15deg] shadow-xl border-t border-white/20" />
             </motion.div>

          </div>
          
          {/* NOW PLAYING TAG */}
          <motion.div 
             className="mt-6 flex justify-center"
             animate={{ y: isPlaying ? 0 : 10, opacity: isPlaying ? 1 : 0 }}
          >
             <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs text-green-400 font-mono tracking-widest flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                NOW PLAYING: THE BIRTHDAY ANTHEM
             </div>
          </motion.div>
        </motion.div>


        {/* --- RIGHT COLUMN: INTERFACE & LETTER --- */}
        <div className="relative text-left space-y-8">
           
           <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
           >
              <h2 className="font-playfair text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500 mb-2">
                 Ushba's
              </h2>
              <div className="flex items-center gap-3">
                  <span className="font-outfit text-amber-500 text-lg tracking-[0.3em] uppercase">Private Playlist</span>
                  <div className="h-[1px] flex-grow bg-white/10" />
              </div>
           </motion.div>

           {/* GLASS PLAYER UI */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={isInView ? { opacity: 1, scale: 1 } : {}}
             transition={{ delay: 0.7 }}
             className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
           >
              {/* Fake Audio Wave Visualization */}
              <div className="h-16 flex items-center justify-center gap-1 mb-6">
                 {[...Array(25)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 md:w-2 rounded-full bg-gradient-to-t from-pink-500 to-purple-500"
                      animate={{ 
                         height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 10,
                         opacity: isPlaying ? 1 : 0.3 
                      }}
                      transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
                    />
                 ))}
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1 bg-white/10 rounded-full mb-6 overflow-hidden">
                 <motion.div 
                    className="h-full bg-gradient-to-r from-amber-400 to-pink-500"
                    style={{ width: `${progress}%` }} 
                 />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                 <div className="flex flex-col">
                    <span className="text-white text-lg font-medium">Friendship Chronicles.mp3</span>
                    <span className="text-white/40 text-xs uppercase tracking-wider">Feat. Good Times</span>
                 </div>
                 
                 <div className="flex items-center gap-4">
                     <Volume2 className="text-white/40" size={20} />
                     
                     <motion.button 
                       onClick={togglePlay}
                       whileHover={{ scale: 1.1 }}
                       whileTap={{ scale: 0.9 }}
                       className={`w-14 h-14 flex items-center justify-center rounded-full shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-colors ${isPlaying ? 'bg-amber-500 text-black' : 'bg-white text-black'}`}
                     >
                       {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="ml-1" />}
                     </motion.button>
                     
                     <SkipForward className="text-white/40 hover:text-white transition-colors" size={24} />
                 </div>
              </div>
           </motion.div>
           
           {/* THE SCROLLING MESSAGE */}
           <div className="relative h-40 overflow-hidden mask-linear-fade">
               <motion.div 
                 key={isPlaying ? 'playing' : 'paused'}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="absolute inset-0 flex flex-col justify-center"
               >
                 {isPlaying ? (
                    <motion.div 
                      animate={{ y: [0, -200] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="text-xl md:text-2xl text-neutral-300 font-light leading-relaxed text-center space-y-4 font-outfit"
                    >
                       <p>&quot;Happy Birthday to the one who makes life louder...&quot;</p>
                       <p>&quot;To the laughs we can not explain...&quot;</p>
                       <p>&quot;To the late night talks...&quot;</p>
                       <p>&quot;You are a diamond, Ushba...&quot;</p>
                       <p>&quot;Lets make this year a hit record...&quot;</p>
                       <p>&quot;Keep shining bestie...&quot;</p>
                    </motion.div>
                 ) : (
                    <p className="text-center text-white/40 italic">Click Play to hear the message...</p>
                 )}
               </motion.div>
               {/* Fades for scroll text */}
               <div className="absolute top-0 w-full h-8 bg-gradient-to-b from-[#050505] to-transparent z-10" />
               <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-[#050505] to-transparent z-10" />
           </div>

        </div>

      </div>
    </section>
  );
}