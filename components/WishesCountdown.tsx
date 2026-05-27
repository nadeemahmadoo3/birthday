"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Lock, Unlock, Star, Gift, Heart, Briefcase, GraduationCap, Smile, CloudLightning, Shield, Crown, Sparkles } from "lucide-react";
import { WISHES_DATA } from "@/app/data/wishes";

// The categories as requested, plus fillers to reach 25
const CATEGORIES = [
  { title: "اپنی ذات کا جشن", icon: Heart },
  { title: "عزت اور دعائیں", icon: Star },
  { title: "روشن دماغ", icon: GraduationCap },
  { title: "بے پناہ خوشیاں", icon: Smile },
  { title: "طاقت اور تندرستی", icon: Shield },
  { title: "اندرونی سکون", icon: CloudLightning }, // 6
  { title: "شوقِ سفر", icon: Crown },
  { title: "پیار کے رشتے", icon: Heart },
  { title: "کامیاب کیریئر", icon: Briefcase },
  { title: "خوشحالی کا سفر", icon: Gift },
  { title: "روحانی تعلق", icon: Star }, // 11
  { title: "تخلیق کا شوق", icon: CloudLightning },
  { title: "حوصلہ افزائی", icon: Shield },
  { title: "نرم دل", icon: Heart },
  { title: "روح کی غذا", icon: Smile },
  { title: "شاندار انداز", icon: Crown }, // 16
  { title: "لامحدود مقاصد", icon: Star },
  { title: "نڈر بنو", icon: Shield },
  { title: "سمجھداری اور شعور", icon: GraduationCap },
  { title: "خوبصورت معجزے", icon: Sparkles },
  { title: "لمحوں میں جینا", icon: CloudLightning }, // 21
  { title: "شکر گزار دل", icon: Heart },
  { title: "پرسکون لمحات", icon: Smile },
  { title: "اپنی قدر پہچانو", icon: Shield }, // 24
  { title: "خوشی کا دن", icon: Gift }, // 25
];

export default function WishesCountdown() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [unlockedCount, setUnlockedCount] = useState(0);

  const handleDayClick = (index: number) => {
    // Only allow clicking unlocked items
    if (index < unlockedCount) {
        router.push(`/wish/${index}`);
    }
  };

  // TARGET DATE: May 27, 2026 00:00:00
  // START DATE (for unlocking): May 2, 2026
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date(); // Current system time
      
      // Updated Target: May 27, 2026 00:00:00
      const targetDate = new Date("2026-05-27T00:00:00");
      
      // Let's fix the start time to when this update is applied to have a consistent range
      const campaignStart = new Date("2026-05-02T00:00:00"); // Adjust as needed to baseline "now"

      const diff = targetDate.getTime() - now.getTime();
      
      // Calculate countdown
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        // Birthday has passed or is today!
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }

      // Calculate unlocked categories logic
      // Total items: 25
      // Time range: now -> March 4, 4 AM
      const totalDuration = targetDate.getTime() - campaignStart.getTime();
      const timeElapsed = now.getTime() - campaignStart.getTime();
      
      let count = 0;
      if (timeElapsed <= 0) {
        count = 1; // Start with at least 1 unlocked
      } else if (now >= targetDate) {
        count = 25; // All unlocked
      } else {
        // Linear progression from 1 to 24 over the remaining time
        // The 25th (index 24) unlocks exactly at targetDate
        const progression = timeElapsed / totalDuration;
        count = Math.floor(progression * 24) + 1;
      }
      
      if (count > 25) count = 25;
      setUnlockedCount(count);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-24 bg-[#080808] text-white overflow-hidden">
      
      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
         <div className="absolute top-10 left-10 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]" />
         <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* -- SECTION HEADER WITH TIMER -- */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
             <h2 className="font-playfair text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-white to-amber-200 mb-6 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
               The Countdown to May 27th
             </h2>
             <p className="font-outfit text-white/50 tracking-[0.2em] uppercase text-sm mb-10">
               Unlock a new wish every hour until May 27th at 12:00 AM
             </p>
          </motion.div>

          {/* REALISTIC DIGITAL TIMER */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
             <TimerBox value={timeLeft.days} label="DAYS" />
             <TimerBox value={timeLeft.hours} label="HRS" />
             <TimerBox value={timeLeft.minutes} label="MINS" />
             <TimerBox value={timeLeft.seconds} label="SECS" />
          </div>
        </div>

        {/* -- THE 25 DAY GRID -- */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
           {CATEGORIES.map((cat, i) => {
             const isUnlocked = i < unlockedCount;
             const isToday = i === unlockedCount - 1; // The specific card for today
             
             return (
               <CategoryCard 
                  key={i} 
                  day={i + 1} 
                  title={cat.title} 
                  Icon={cat.icon} 
                  isUnlocked={isUnlocked}
                  isToday={isToday}
                  onClick={() => handleDayClick(i)}
               />
             );
           })}
        </div>

      </div>
    </section>
  );
}

function TimerBox({ value, label }: { value: number, label: string }) {
  return (
    <div className="flex flex-col items-center">
       <div className="relative w-20 h-24 md:w-24 md:h-32 bg-neutral-900 rounded-lg border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden">
          {/* Top Gloss */}
          <div className="absolute top-0 w-full h-1/2 bg-white/5 border-b border-white/5" />
          
          <span className="font-mono text-4xl md:text-5xl font-bold text-white drop-shadow-md z-10">
             {String(value).padStart(2, '0')}
          </span>
          
          {/* Glow Behind Numbers */}
          <div className="absolute inset-0 bg-amber-500/10 blur-xl z-0" />
       </div>
       <span className="mt-4 font-mono text-xs text-amber-500 tracking-widest">{label}</span>
    </div>
  )
}

function CategoryCard({ day, title, Icon, isUnlocked, isToday, onClick }: { day: number, title: string, Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>, isUnlocked: boolean, isToday: boolean, onClick: () => void }) {
   return (
     <motion.div
       onClick={onClick}
       initial={{ opacity: 0, scale: 0.9 }}
       whileInView={{ opacity: 1, scale: 1 }}
       viewport={{ once: true }}
       transition={{ duration: 0.4, delay: day * 0.02 }}
       whileHover={isUnlocked ? { y: -5, scale: 1.02 } : {}}
       className={`relative aspect-[4/5] rounded-xl p-[1px] group cursor-pointer select-none
         ${isUnlocked 
            ? "bg-gradient-to-b from-amber-300/40 to-transparent shadow-[0_0_20px_rgba(251,191,36,0.15)]" 
            : "bg-neutral-800"
         }
       `}
     >
        {/* INNER CONTAINER */}
        <div className={`
           relative w-full h-full rounded-[11px] overflow-hidden flex flex-col items-center justify-between p-4 text-center transition-all duration-300
           ${isUnlocked ? "bg-black/80 backdrop-blur-md" : "bg-neutral-900/90 grayscale contrast-125"}
        `}>
           
           {/* Header: Wish Number */}
           <div className={`w-full flex justify-between items-start text-xs font-mono
              ${isUnlocked ? "text-amber-500" : "text-neutral-600"}
           `}>
              <span>WISH {String(day).padStart(2, '0')}</span>
              {isUnlocked ? <Unlock size={12} /> : <Lock size={12} />}
           </div>

           {/* Icon Region */}
           <div className="relative z-10">
              <div className={`
                 w-16 h-16 rounded-full flex items-center justify-center border transition-all duration-500
                 ${isUnlocked 
                    ? "bg-amber-900/20 border-amber-500/50 text-amber-400 group-hover:shadow-[0_0_30px_rgba(251,191,36,0.4)]" 
                    : "bg-neutral-800 border-neutral-700 text-neutral-600"
                 }
              `}>
                  <Icon width={28} height={28} />
              </div>
           </div>

           {/* Title Region */}
           <div className="z-10 h-10 flex items-center justify-center">
              {isUnlocked ? (
                <h4 className="text-white font-playfair text-sm leading-tight group-hover:text-amber-200 transition-colors">
                  {title}
                </h4>
              ) : (
                <div className="h-2 w-16 bg-neutral-800 rounded-full" />
              )}
           </div>

           {/* LOCKED OVERLAY (For aesthetics) */}
           {!isUnlocked && (
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10" />
           )}

           {/* TODAY GLOW EFFECT */}
           {isToday && (
              <div className="absolute inset-0 rounded-xl border-2 border-amber-400 animate-pulse z-20 pointer-events-none shadow-[inset_0_0_20px_rgba(251,191,36,0.5)]" />
           )}
           
           {/* Texture Overlay */}
           <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none" />
        </div>
     </motion.div>
   )
}
