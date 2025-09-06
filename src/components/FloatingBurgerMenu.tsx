// src/components/FloatingBurgerMenu.tsx
import React, { useState } from 'react';
import { copy } from '@/data/copy';

const idForKey = (key: string) => key.replace(/\//g, '-');

export default function FloatingBurgerMenu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="fixed z-40 bottom-5 left-5 md:top-6 md:left-6 h-11 w-11 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur flex items-center justify-center hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="opacity-90">
          <path fill="currentColor" d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2Z"/>
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="absolute inset-y-0 left-0 w-full max-w-xl bg-transparent" onClick={e => e.stopPropagation()}>
            <div className="max-w-xl mx-auto py-10 px-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white text-2xl font-bold">التنقّل</h3>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="text-white text-3xl leading-none hover:text-cyan-300"
                >
                  ×
                </button>
              </div>

              <nav className="space-y-2">
                <a href="/" className="block glass-card p-4 text-white hover:bg-white/10">الرئيسية</a>
                <a href="/portfolio" className="block glass-card p-4 text-white hover:bg-white/10">الأعمال</a>
                <a href="/solutions" className="block glass-card p-4 text-white hover:bg-white/10">الحلول</a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {copy.solutions.map((s) => (
                    <a
                      key={s.key}
                      href={`/solutions#${idForKey(s.key)}`}
                      className="glass-card p-3 text-slate-200 hover:bg-white/10"
                    >
                      {s.arTitle}
                    </a>
                  ))}
                </div>

                <a href="/about" className="block glass-card p-4 text-white hover:bg-white/10">من نحن</a>
                <a href="/contact" className="block glass-card p-4 text-white hover:bg-white/10">تواصل</a>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
}