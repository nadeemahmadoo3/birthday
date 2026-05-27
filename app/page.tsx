"use client";

import React, { useState } from 'react';
import Hero from "@/components/Hero";
import GiftOpening from "@/components/GiftOpening";
import MelodySection from "@/components/MelodySection";
import ArchiveSection from "@/components/ArchiveSection";
import WishesCountdown from "@/components/WishesCountdown";

export default function Page() {
    const [showHero, setShowHero] = useState(false);

    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">
            {/* 1. Intro Animation */}
            {!showHero && <GiftOpening onComplete={() => setShowHero(true)} />}
            
            {/* 2. Main Site */}
            {showHero && (
                <div className="animate-in fade-in duration-1000">
                    <Hero />
                    <MelodySection />
                    <WishesCountdown />
                    {/* <ArchiveSection /> */}
                    
                    {/* OPTIONAL: A simple footer */}
                    <footer className="py-10 text-center text-white/20 font-mono text-xs">
                        &copy; 2026 AFFAN&quot;s Birthday Version. All Rights Reserved.
                    </footer>
                </div>
            )}
        </main>
    );
}