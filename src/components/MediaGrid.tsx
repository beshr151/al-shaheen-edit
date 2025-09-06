import React, { useState } from 'react';
import type { MediaItem } from '@/lib/media';
import OptimizedImage from './OptimizedImage';

export default function MediaGrid({ 
  items, 
  ratio='4/3',
  masonry=false,
  maskWatermark=false
}: { 
  items: MediaItem[]; 
  ratio?: '1/1'|'4/3';
  masonry?: boolean;
  maskWatermark?: boolean;
}) {
  const cls = ratio==='4/3' ? 'aspect-[4/3]' : 'aspect-square';
  
  if (!items?.length) return <p className="text-slate-400">لا توجد صور حالياً.</p>;
  
  const gridClass = masonry 
    ? 'columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4' 
    : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4';
  
  return (
    <div className={gridClass}>
      {items.map((m,i)=>(
        <div key={i} className="relative overflow-hidden group">
      <ImageWithBlur 
        src={m.url} 
        alt={m.alt || 'image'} 
        className={masonry ? 'w-full rounded-2xl border border-slate-700/30' : `${cls} overflow-hidden rounded-2xl border border-slate-700/30`}
        imgStyle={maskWatermark ? { clipPath: 'inset(2.5%)', filter: 'hue-rotate(200deg) saturate(0.8) brightness(0.85) contrast(1.1) sepia(0.3)' } : { filter: 'hue-rotate(200deg) saturate(0.8) brightness(0.85) contrast(1.1) sepia(0.3)' }}
      />
          {/* Gradient overlay matching main page styling */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
          {maskWatermark && (
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/40 to-transparent" />
          )}
        </div>
      ))}
    </div>
  );
}

function ImageWithBlur({ src, alt, className, imgStyle }: { 
  src: string; 
  alt: string; 
  className: string;
  imgStyle?: React.CSSProperties;
}) {
  return (
    <div className={`relative ${className}`}>
      <OptimizedImage
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover"
        style={imgStyle}
      />
    </div>
  );
}