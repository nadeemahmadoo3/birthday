"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Pause, Music, Disc, SkipForward, Volume2 } from "lucide-react";

// Pure utility function to generate particle data
function generateParticleData() {
  return Array.from({ length: 20 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    distance: Math.random() * -100
  }));
}

// Pure utility function to generate equalizer heights
function generateEqualizerHeights() {
  return Array.from({ length: 25 }, () => Math.random() * 50 + 10);
}

export default function MelodySection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Simulate audio progress for the seek bar
  const [progress, setProgress] = useState(0);

  // Expanded Message Content
  const birthdayMessage = [
    "سالگرہ مبارک عفان!",
    "تمہیں بڑا ہوتے دیکھنا میری زندگی کا سب سے خوبصورت تجربہ رہا ہے۔",
    "ہمارا ہر قہقہہ ایک ایسی یاد ہے جسے میں بار بار دہراتا ہوں۔",
    "تم صرف ایک سال بڑے نہیں ہو رہے...",
    "تم ایک سال مزید شاندار، اور لاجواب ہو رہے ہو،",
    "اور اب تمہیں کوئی نہیں روک سکتا۔",
    "میری دعا ہے کہ یہ سال تمہارے لیے کامیابیاں،",
    "محبت اور بے پناہ خوشیاں لے کر آئے۔",
    "تم میری زندگی کی کہانی کے سب سے اہم حصے ہو۔",
    "ہمیشہ ایسے ہی چمکتے رہو، مسکراتے رہو، اور اپنے آپ پر یقین رکھو۔",
    "آؤ اس سال کو ایک یادگار سال بنائیں۔",
    "خوبصورت یادیں بناتے ہوئے جو ہمیشہ ساتھ رہیں گی...",
    "میری دعا ہے کہ تم خود کو ہر خامی کے لیے معاف کر دو، اور انہیں اپنی کامیابی کی سیڑھی سمجھو۔",
  ].filter(Boolean);

  // Speech Synthesis Management
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const synth = window.speechSynthesis;
    
    // Cleanup previous speech
    synth.cancel();

    if (isPlaying) {
      // 1. Progress Bar Logic
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.2)); // Slower progress
      }, 100);

      // 2. Speak Text Logic
      const fullText = birthdayMessage.join(". ");
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = "ur-PK"; // Set to Urdu!
      utterance.rate = 0.9; // Slightly slower, more emotional
      utterance.pitch = 1.1; // Slightly higher/happier
      
      // Try to select an Urdu voice if available
      const voices = synth.getVoices();
      const urduVoice = voices.find(v => v.lang.includes("ur") || v.name.includes("Urdu"));
      if (urduVoice) utterance.voice = urduVoice;
      
      synth.speak(utterance);

    } else {
      synth.cancel();
    }

    return () => {
      clearInterval(interval);
      synth.cancel();
    };
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  // Precompute random heights for equalizer bars
  const equalizerHeights = React.useMemo(
    () => generateEqualizerHeights(),
    []
  );

  // Precompute random particle data
  const particleData = React.useMemo(
    () => generateParticleData(),
    []
  );

  return (
    <section ref={containerRef} className="relative w-full min-h-screen py-20 bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
      
      {/* 1. ATMOSPHERIC LIGHTING (Background - Match System Theme) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Pink/Fuchsia/Purple Theme */}
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-fuchsia-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-rose-700/10 rounded-full blur-[120px]" />
        
        {/* Animated Dust Motes/Particles */}
        {particleData.map((particle, i) => (
           <motion.div
             key={i}
             className="absolute w-1 h-1 bg-white/20 rounded-full"
             initial={{ x: particle.x + "vw", y: particle.y + "vh" }}
             animate={{ y: [null, particle.distance] }}
             transition={{ duration: particle.duration, repeat: Infinity, ease: "linear" }}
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
          <div className="relative aspect-square w-full max-w-lg mx-auto bg-neutral-900 rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] border border-white/5 p-8 flex items-center justify-center group">
             
             {/* Realistic Metallic Texture on Base */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/brushed-alum-dark.png')] opacity-30 mix-blend-overlay rounded-[3rem]" />
             
             {/* 1. The Record Disk */}
             <motion.div 
                className="relative w-[90%] h-[90%] rounded-full shadow-2xl flex items-center justify-center"
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             >
                {/* Vinyl Grooves (CSS Radial Gradients) */}
                <div className="absolute inset-0 rounded-full bg-black bg-[repeating-radial-gradient(#111_0,#111_2px,#222_3px,#111_4px)] border-4 border-neutral-800" />
                
                {/* Specular Highlight (The "Shine" on the vinyl) */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 via-transparent to-white/5 opacity-40 pointer-events-none" />

                {/* THE LABEL / COVER ART */}
                <div className="relative z-20 w-1/3 h-1/3 rounded-full overflow-hidden border-4 border-amber-500/30">
                    <img 
                      src="/affan.jpeg" 
                      alt="Affan Cover" 
                      className="w-full h-full object-cover"
                    />
                    {/* Golden Overlay for Luxury */}
                    <div className="absolute inset-0 bg-amber-500/20 mix-blend-overlay" />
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

             {/* 3. Floating Music Notes (Visualizer Effect) */}
             <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[3rem]">
                 {isPlaying && [...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 50, x: 0, scale: 0.5 }}
                      animate={{ 
                        opacity: [0, 1, 0], 
                        y: -200, 
                        x: Math.sin(i) * 50,
                        scale: 1.5
                      }}
                      className="absolute bottom-10 left-1/2 text-amber-500/60"
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    >
                      <Music size={24} />
                    </motion.div>
                 ))}
             </div>
          </div>
          
          {/* NOW PLAYING TAG - RESTORED */}
          <motion.div 
             className="mt-6 flex justify-center"
             animate={{ y: isPlaying ? 0 : 10, opacity: isPlaying ? 1 : 0 }}
          >
             <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs text-amber-400 font-mono tracking-widest flex items-center gap-2 shadow-lg">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                پلے ہو رہا ہے: سالگرہ کا ترانہ
             </div>
          </motion.div>
        </motion.div>


        {/* --- RIGHT COLUMN: LYRICS / PLAYER UI --- */}
        <div className="relative flex flex-col justify-center gap-8">
           
           {/* STYLISH HEADING - RESTORED & ENHANCED */}
           <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="text-left"
           >
              <h2 className="font-playfair text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-500 mb-2 drop-shadow-md">
                 عفان کی
              </h2>
              <div className="flex items-center gap-3">
                  <span className="font-outfit text-amber-500 text-lg tracking-[0.3em]">ذاتی پلے لسٹ</span>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-amber-500/50 to-transparent" />
              </div>
           </motion.div>
           
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={isInView ? { opacity: 1, y: 0 } : {}}
             transition={{ duration: 1, delay: 0.4 }}
             className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-[0_0_40px_-10px_rgba(251,191,36,0.1)]"
           >
              {/* Equalizer Visualizer */}
              <div className="flex items-end justify-center gap-1 h-16 mb-8 border-b border-white/5 pb-6">
                 {equalizerHeights.map((randomHeight, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 rounded-t-full bg-gradient-to-t from-amber-600 to-yellow-300"
                      animate={{ 
                          height: isPlaying ? [10, randomHeight, 10] : 4,
                          opacity: isPlaying ? 1 : 0.5
                      }}
                      transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
                    />
                 ))}
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-neutral-800 rounded-full mb-8 overflow-hidden">
                 <motion.div 
                    className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                    style={{ width: `${progress}%` }} 
                 />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                 <div className="flex flex-col">
                    <span className="text-white text-xl font-medium tracking-wide">دوستی کی داستانیں</span>
                    <span className="text-amber-500/80 text-xs uppercase tracking-widest mt-1">بہترین دوست کی آواز میں</span>
                 </div>
                 
                 <div className="flex items-center gap-6">
                     <Volume2 className="text-white/40 hover:text-white transition-colors cursor-pointer" size={20} />
                     
                     <motion.button 
                       onClick={togglePlay}
                       whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(245, 158, 11, 0.4)" }}
                       whileTap={{ scale: 0.95 }}
                       className={`w-16 h-16 flex items-center justify-center rounded-full transition-all duration-300 ${isPlaying ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'bg-white text-black hover:bg-neutral-200'}`}
                     >
                       {isPlaying ? <Pause fill="currentColor" size={28} /> : <Play fill="currentColor" className="ml-1" size={28} />}
                     </motion.button>
                     
                     <SkipForward className="text-white/40 hover:text-white transition-colors cursor-pointer" size={28} />
                 </div>
              </div>
           </motion.div>
           
           {/* THE SCROLLING MESSAGE */}
           <div className="relative h-60 overflow-hidden mask-gradient-b">
               <motion.div 
                 key={isPlaying ? 'playing' : 'paused'}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="absolute inset-0 flex flex-col items-center pt-20"
               >
                 {isPlaying ? (
                    <motion.div 
                      // Calculate approximate duration based on text length to keep it readable
                      animate={{ y: [0, -600] }} 
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                      className="text-xl md:text-2xl text-pink-100/90 font-light leading-relaxed text-center space-y-8 font-serif px-4"
                    >
                       {birthdayMessage.map((line, index) => (
                         <p key={index} className="drop-shadow-lg">{line}</p>
                       ))}
                       {/* Padding at bottom to ensure last line scrolls up fully */}
                       <div className="h-40" />
                    </motion.div>
                 ) : (
                    <div className="flex flex-col items-center justify-center h-full text-white/30 space-y-2">
                        <Disc className="animate-spin-slow" size={30} />
                        <p className="italic">Tap Play to listen to your birthday wish...</p>
                    </div>
                 )}
               </motion.div>
               
               {/* Fades for scroll text */}
               <div className="absolute top-0 w-full h-12 bg-gradient-to-b from-[#0a0a0a] to-transparent z-10" />
               <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
           </div>

        </div>

      </div>
    </section>
  );
}
