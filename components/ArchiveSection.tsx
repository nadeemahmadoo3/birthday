"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Camera, Heart, Sparkles, MoveRight } from "lucide-react";

interface Memory {
  id: number;
  url: string;
  title: string;
  desc: string;
  rotate: number;
}

const MEMORIES: Memory[] = [
  {
    id: 1,
    url: "/1.jpeg",
    title: "The Beginning",
    desc: "Where every story started.",
    rotate: -2,
  },
  {
    id: 2,
    url: "/2.jpeg",
    title: "Pure Joy",
    desc: "A smile that lights up worlds.",
    rotate: 3,
  },
  {
    id: 3,
    url: "/3.jpeg",
    title: "Unstoppable",
    desc: "The grace in every step.",
    rotate: -1,
  },
  {
    id: 4,
    url: "/4.jpeg",
    title: "Forever Us",
    desc: "Partners in every crime.",
    rotate: 4,
  },
];

export default function ArchiveSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax effect for the background text
  const textX = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[150vh] bg-[#0a0a0a] py-32 overflow-hidden"
    >
      {/* 1. BACKGROUND CINEMATIC TEXT */}
      <motion.div 
        style={{ x: textX, opacity }}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none select-none z-0"
      >
        <h2 className="text-[25vw] font-black text-white/[0.02] uppercase leading-none italic">
          Iconic Moments Iconic Moments
        </h2>
      </motion.div>

      {/* 2. THE FLOATING GALLERY GRID */}
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 text-fuchsia-500 mb-4">
              <Camera size={20} />
              <span className="font-mono text-sm tracking-[0.4em] uppercase">The Collection</span>
            </div>
            <h3 className="font-playfair text-5xl md:text-7xl font-bold text-white italic">
              Aesthetic <br /> <span className="text-neutral-500">Archive.</span>
            </h3>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="flex items-center gap-4 text-neutral-400 font-outfit"
          >
            <p className="max-w-[200px] text-right text-xs uppercase tracking-widest leading-loose">
              Every frame a story, every pixel a memory worth keeping.
            </p>
            <div className="w-12 h-[1px] bg-fuchsia-500" />
          </motion.div>
        </div>

        {/* The Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 gap-x-12">
          {MEMORIES.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))}
        </div>
      </div>

      {/* 3. LIGHT LEAKS & DECOR */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-fuchsia-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}

function MemoryCard({ memory, index }: { memory: Memory; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  
  // Light/Reflection Movement
  const sheenX = useTransform(mouseXSpring, [-0.5, 0.5], ["-20%", "120%"]);
  const sheenY = useTransform(mouseYSpring, [-0.5, 0.5], ["-20%", "120%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Parallax movement for individual cards
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? 100 : -100]);
  const springParallaxY = useSpring(parallaxY, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      ref={cardRef}
      style={{ y: springParallaxY }}
      className={`relative w-full group perspective-1000 ${index % 2 !== 0 ? 'md:mt-40' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D TILT TICKET/CARD CONTAINER */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] w-full max-w-md mx-auto"
      >
        {/* Realistic Drop Shadow (Dynamic according to tilt) */}
        <motion.div 
           style={{ filter: "blur(20px)", zIndex: -10 }}
           className="absolute inset-4 bg-black/80 rounded-[2rem] transform translate-y-8"
        />

        {/* --- THE FRAME (Glass/Metallic Feel) --- */}
        <div className="relative h-full w-full rounded-[20px] bg-gradient-to-br from-neutral-800 to-neutral-900 p-2 shadow-2xl border border-white/10 overflow-hidden">
          
          {/* Inner Photo Border (White Rim) */}
          <div className="relative h-full w-full bg-[#f0f0f0] rounded-[16px] p-2 md:p-3 overflow-hidden">
             
             {/* Actual Image Area */}
             <div className="relative w-full h-full rounded-[12px] overflow-hidden bg-black">
                <img 
                   src={memory.url} 
                   alt={memory.title}
                   className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Vintage Filter Overlay */}
                <div className="absolute inset-0 bg-amber-500/10 mix-blend-multiply opacity-40 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                {/* Content Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                    <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       className="border-l-2 border-fuchsia-500 pl-4"
                    >
                       <h4 className="text-3xl font-playfair font-black text-white drop-shadow-lg italic">{memory.title}</h4>
                       <p className="text-gray-200 text-sm font-medium tracking-wide mt-1 drop-shadow-md">{memory.desc}</p>
                    </motion.div>
                </div>
             </div>

             {/* "Paper" Texture on the white rim */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')] opacity-30 pointer-events-none mix-blend-multiply" />
          </div>

          {/* --- REALISTIC REFLECTIONS --- */}
          {/* 1. Glossy Sheen moving with mouse */}
          <motion.div 
             style={{ 
               background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 45%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.2) 55%, transparent 60%)",
               x: sheenX,
               y: sheenY
             }}
             className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay"
          />
          
          {/* 2. Static Glass Glare Top Right */}
          <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-gradient-to-bl from-white/10 to-transparent rounded-tr-[20px] pointer-events-none" />
        </div>

        {/* --- DECORATIVE ELEMENTS (Realistic) --- */}
        
        {/* Floating "Sticker" or Badge */}
        <motion.div 
           transformTemplate={({ z }) => `translateZ(60px) ${z}`}
           className="absolute -top-6 -right-6 w-20 h-20 z-50 drop-shadow-2xl"
        >
           <div className="w-full h-full bg-black/80 backdrop-blur-md rounded-full border border-fuchsia-500/50 flex items-center justify-center p-1">
              <div className="w-full h-full rounded-full border border-dashed border-white/30 flex items-center justify-center animate-spin-slow">
                 <Sparkles className="text-fuchsia-400" size={24} />
              </div>
           </div>
        </motion.div>

        {/* "Date" Stamp Simulation */}
        <div className="absolute top-6 left-6 z-30 transform -rotate-2 mix-blend-screen opacity-80">
           <span className="font-mono text-xs text-orange-400 tracking-[0.2em] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">FEB 14 • 2024</span>
        </div>

      </motion.div>
    </motion.div>
  );
}