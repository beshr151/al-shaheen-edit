import React from 'react';
import { copy } from '@/data/copy';
import { Users, Building2, Mic, Hotel, Utensils, Heart } from 'lucide-react';

const iconMap = [Users, Building2, Mic, Hotel, Utensils, Heart];

interface AudienceProps {
  lang?: 'ar' | 'en';
}

export default function Audience({ lang = 'ar' }: AudienceProps) {
  const title = lang === 'ar' ? copy.audience.titleAR : copy.audience.titleEN;
  const items = lang === 'ar' ? copy.audience.itemsAR : copy.audience.itemsEN;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const Icon = iconMap[index] || Users;
            return (
              <div key={index} className="glass-card p-6 text-center hover:scale-105 transition-all duration-300">
                <Icon className="w-8 h-8 mx-auto mb-4 text-cyan-400" />
                <p className="text-slate-300 font-medium">{item}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}