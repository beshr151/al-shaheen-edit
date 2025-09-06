import React, { useEffect, useState } from "react";
import { copy } from "@/data/copy";
import { listMedia } from "@/lib/media";

const HERO_URL = "https://uarryimwcwgddpplriig.supabase.co/storage/v1/object/public/Public/Alshaheen-neon.png";
const WA_NUMBER = import.meta.env.VITE_WA_NUMBER || "966503481630";
const PREFERRED_PREFIXES = [
  (import.meta.env.VITE_HERO_BG_PREFIX as string) || "hero",
  "portfolio",
  "solutions/video-wall", 
  "solutions/interactive-screens",
];

export default function HeroLogo() {
  const [bg, setBg] = useState<string | null>(null);

  useEffect(() => { (async () => {
    for (const p of PREFERRED_PREFIXES) {
      const imgs = await listMedia(p);
      if (imgs.length && imgs[0]?.url) { setBg(imgs[0].url); break; }
    }
  })(); }, []);

  return (
    <section className="relative isolate overflow-hidden py-16 md:py-24">
      {/* Dynamic background from Supabase */}
      <div className="absolute inset-0 -z-10">
        {bg ? (
          <>
            <img
              src={bg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
              loading="lazy" decoding="async"
            />
            {/* watermark mask + darken for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/80 to-slate-950/95" />
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
        )}
      </div>
      
      <div className="container mx-auto px-4 text-center">
        {/* Original Shaheen logo from Supabase */}
        <img
          src={HERO_URL}
          alt="شعار أعمال الشاهين"
          className="mx-auto w-56 md:w-80 filter drop-shadow-[0_0_40px_rgba(0,194,255,0.6)] animate-pulse"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        
        <div className="mt-8 space-y-4">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {copy.hero.arTitle}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {copy.hero.arSubtitle}
          </p>
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="/contact" 
            className="px-6 py-3 glass-button gradient-cyber text-white font-semibold focus-ring hover:scale-105 transition-all duration-300"
          >
            {copy.cta.quoteAR}
          </a>
          <a 
            href={`https://wa.me/${WA_NUMBER}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 glass-card text-white font-semibold focus-ring hover:bg-white/10 transition-all duration-300"
          >
            {copy.cta.whatsappAR}
          </a>
        </div>
      </div>
    </section>
  );
}