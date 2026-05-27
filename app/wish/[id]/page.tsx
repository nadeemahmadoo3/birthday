"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Quote, Sparkles, Star } from "lucide-react";
import { WISHES_DATA, CATEGORY_KEYS } from "../../data/wishes";

export default function WishPage() {
  const params = useParams();
  const router = useRouter();
  
  // Unwrap parameters safely
  // The route is /wish/[id], where id is 0-24
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const index = parseInt(id || "0", 10);
  
  const isValidIndex = !isNaN(index) && index >= 0 && index < CATEGORY_KEYS.length;
  const categoryKey = isValidIndex ? CATEGORY_KEYS[index] : null;
  const data = categoryKey ? WISHES_DATA[categoryKey] : null;

  if (!data) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>خواہش نہیں ملی۔</p>
        <button onClick={() => router.push('/')} className="ml-4 underline">ہوم پر واپس جائیں</button>
      </div>
    );
  }

  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505] text-white relative overflow-hidden"
    >
        {/* --- LUXURY BACKGROUND --- */}
        <div className="fixed inset-0 pointer-events-none">
             {/* Gradient Orbs */}
             <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-amber-900/20 rounded-full blur-[120px]" />
             <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-900/10 rounded-full blur-[120px]" />
             
             {/* Texture */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay" />
             <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/50 to-black" />
        </div>

        {/* --- NAVIGATION --- */}
        <nav className="absolute top-0 left-0 w-full p-6 z-50 flex justify-between items-center">
            <button 
                onClick={() => router.back()}
                className="group flex items-center gap-3 text-white/50 hover:text-amber-400 transition-colors duration-300"
            >
                <div className="p-2 rounded-full border border-white/10 group-hover:border-amber-500/50 bg-black/50 backdrop-blur-md">
                   <ArrowLeft size={20} />
                </div>
                <span className="font-mono text-xs tracking-widest uppercase">کاؤنٹ ڈاؤن پر واپس جائیں</span>
            </button>
            
            <div className="hidden md:flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
               <Sparkles size={14} className="text-amber-400" />
               <span className="text-xs font-mono tracking-widest text-white/80">دن {String(index + 1).padStart(2, '0')}/25</span>
            </div>
        </nav>

        {/* --- MAIN CONTENT CENTERED --- */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-24 md:py-12">
            
            <motion.div 
               initial={{ y: 30, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="max-w-4xl w-full text-center"
            >
                {/* DECORATIVE TOP ICON */}
                <div className="flex justify-center mb-8">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-20 h-20 rounded-full border border-amber-500/30 flex items-center justify-center relative"
                    >
                         <div className="absolute inset-0 rounded-full border border-amber-500/10 scale-150" />
                         <Star size={32} className="text-amber-400 fill-amber-400/20" />
                    </motion.div>
                </div>

                {/* TITLE */}
                <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold bg-clip-text text-transparent bg-linear-to-b from-amber-100 via-yellow-200 to-amber-600 mb-8 drop-shadow-2xl leading-tight">
                    {data.title}
                </h1>

                {/* QUOTE CARD */}
                <motion.div 
                   initial={{ scale: 0.95, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   transition={{ delay: 0.3, duration: 0.8 }}
                   className="relative inline-block mx-auto mb-16"
                >
                    <div className="absolute -inset-4 bg-linear-to-r from-amber-500/0 via-amber-500/10 to-amber-500/0 blur-xl" />
                    <div className="relative px-8 py-6 md:px-12 md:py-8 border-y border-white/10 bg-black/30 backdrop-blur-sm">
                        <Quote className="absolute -top-6 left-0 text-amber-500/40 opacity-50" size={48} />
                        <p className="font-outfit text-xl md:text-3xl font-light italic text-white/90 leading-normal tracking-wide">
                            &ldquo; {data.quote} &rdquo;
                        </p>
                    </div>
                </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left max-w-6xl mx-auto pb-20">
                         {data.wishes.map((wish: string, i: number) => (
                            <motion.div 
                               key={i}
                               initial={{ opacity: 0, y: 20 }}
                               animate={{ opacity: 1, y: 0 }}
                               transition={{ delay: 0.1 * i, duration: 0.5 }}
                               className="p-6 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 group"
                            >
                                <div className="flex items-start gap-4">
                                   <span className="font-mono text-amber-500/50 text-xs mt-1">
                                     {String(i + 1).padStart(2, '0')}
                                   </span>
                                   <p className="font-outfit text-white/80 font-light leading-relaxed group-hover:text-white transition-colors">
                                      {wish}
                                   </p>
                                </div>
                            </motion.div>
                         ))}
                    </div>

            </motion.div>
        </div>
    </motion.main>
  );
}
