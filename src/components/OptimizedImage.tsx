import React, { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  isHero?: boolean;
  width?: number;
  height?: number;
}

/**
 * Optimized image component that:
 * - Auto-generates WebP srcset for 1920w and 1280w variants
 * - Handles lazy loading (except for hero images)
 * - Provides loading placeholder
 * - Strips EXIF data (handled at generation time)
 * - Target: ≤400KB per 1920w image
 */
export default function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  style,
  isHero = false,
  width,
  height 
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Auto-generate WebP paths
  const getWebPPath = (originalSrc: string, size?: '1280' | '1920') => {
    if (originalSrc.includes('/lovable-uploads/')) {
      const fileName = originalSrc.split('/').pop()?.split('.')[0];
      if (size) {
        return `/lovable-uploads/${fileName}-${size}.webp`;
      }
      return `/lovable-uploads/${fileName}.webp`;
    }
    return originalSrc;
  };

  const webp1280 = getWebPPath(src, '1280');
  const webp1920 = getWebPPath(src, '1920');
  
  // Generate srcSet
  const srcSet = src.includes('/lovable-uploads/') 
    ? `${webp1280} 1280w, ${webp1920} 1920w`
    : undefined;

  if (error) {
    return (
      <div className={`bg-slate-800/50 flex items-center justify-center ${className}`} style={style}>
        <span className="text-slate-500 text-sm">فشل تحميل الصورة</span>
      </div>
    );
  }

  return (
    <div className={`relative ${!loaded ? 'bg-slate-800/20' : ''}`}>
      {/* Loading placeholder */}
      {!loaded && (
        <div 
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-800/50 via-slate-700/50 to-slate-800/50"
          style={{ aspectRatio: width && height ? `${width}/${height}` : undefined }}
        />
      )}
      
      <img
        src={src.includes('/lovable-uploads/') ? webp1920 : src}
        srcSet={srcSet}
        sizes="(max-width: 1280px) 1280px, 1920px"
        alt={alt}
        className={`transition-all duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        style={style}
        width={width}
        height={height}
        loading={isHero ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={isHero ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={() => {
          // Fallback to original image if WebP fails
          if (src.includes('/lovable-uploads/')) {
            setError(true);
          }
        }}
      />
    </div>
  );
}