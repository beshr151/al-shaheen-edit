// src/components/BackgroundVideo.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * ✅ لا نغيّر مساراتك الحالية:
 * - نجرّب WebM أولاً (background.webm).
 * - على iPhone إن كان WebM غير مستقر/غير مدعوم، نحاول MP4 تلقائيًا (/background.mp4) إن وجد.
 * - لو فشل: نعرض صورة POSTER بدل الكراش.
 */
const POSTER =
  (import.meta.env.VITE_HERO_POSTER as string) ||
  '/og-image-1200x630.png';

/** مرشّحات WebM حسب ما رفعتَه */
const WEBM_CANDIDATES = [
  '/background.webm',                      // المفضّل: public/background.webm
  '/BackgroundVideo.webm',
  '/lovable-uploads/video_1751292840840_1751292842546.webm',
];

/** مرشّحات MP4 اختيارية (لو أضفتها لاحقًا لن تحتاج تعديل كود) */
const MP4_ENV = (import.meta.env.VITE_BG_MP4 as string) || '';
const MP4_CANDIDATES = [
  MP4_ENV, // من .env لو حددته
  '/background.mp4',
  '/BackgroundVideo.mp4',
  '/lovable-uploads/video_1751292840840_1751292842546.mp4',
].filter(Boolean);

function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && (navigator as any).maxTouchPoints > 1);
}

function canPlay(type: string): boolean {
  if (typeof document === 'undefined') return false;
  const v = document.createElement('video');
  if (!v || !v.canPlayType) return false;
  const res = v.canPlayType(type);
  return res === 'probably' || res === 'maybe';
}

async function exists(url: string): Promise<boolean> {
  try {
    const r = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    return r.ok;
  } catch {
    return false;
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type SourcePick =
  | { kind: 'video'; src: string; type: 'video/webm' | 'video/mp4' }
  | { kind: 'image'; src: string };

export default function BackgroundVideo() {
  const [picked, setPicked] = useState<SourcePick | null>(null);
  const [queue, setQueue] = useState<Array<{ src: string; type: 'video/webm' | 'video/mp4' }>>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  // ترتيب التجربة: على iOS نفضّل MP4 أولًا لو متاح، ثم WebM. على الباقي: WebM ثم MP4.
  const tryOrder = useMemo(() => {
    const order: Array<{ src: string; type: 'video/webm' | 'video/mp4' }> = [];

    const webmPlayable = canPlay('video/webm; codecs="vp9,vorbis"') || canPlay('video/webm');
    const mp4Playable  = canPlay('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') || canPlay('video/mp4');

    const preferMP4 = isIOS();

    const pushMany = (list: string[], type: 'video/webm' | 'video/mp4') => {
      for (const src of list) order.push({ src, type });
    };

    if (preferMP4) {
      if (mp4Playable) pushMany(MP4_CANDIDATES, 'video/mp4');
      if (webmPlayable) pushMany(WEBM_CANDIDATES, 'video/webm');
    } else {
      if (webmPlayable) pushMany(WEBM_CANDIDATES, 'video/webm');
      if (mp4Playable) pushMany(MP4_CANDIDATES, 'video/mp4');
    }

    return order;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPicked({ kind: 'image', src: POSTER });
      return;
    }
    (async () => {
      const valid: Array<{ src: string; type: 'video/webm' | 'video/mp4' }> = [];
      for (const cand of tryOrder) {
        if (await exists(cand.src)) valid.push(cand);
      }
      if (valid.length) {
        setQueue(valid.slice(1));
        setPicked({ kind: 'video', src: valid[0].src, type: valid[0].type });
      } else {
        setPicked({ kind: 'image', src: POSTER });
      }
    })();
  }, [tryOrder]);

  const failover = () => {
    setQueue((prev) => {
      if (!prev.length) {
        setPicked({ kind: 'image', src: POSTER });
        return prev;
      }
      const [next, ...rest] = prev;
      setPicked({ kind: 'video', src: next.src, type: next.type });
      return rest;
    });
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const tryPlay = () => {
      v.play().catch(() => { /* قد يرفض Safari قبل أي تفاعل */ });
    };

    const onCanPlay = () => tryPlay();
    const onLoadedData = () => tryPlay();
    const onError = () => failover();
    const onEnded = () => {
      try { v.currentTime = 0; v.play().catch(()=>{}); } catch {}
    };

    v.addEventListener('canplay', onCanPlay);
    v.addEventListener('loadeddata', onLoadedData);
    v.addEventListener('error', onError);
    v.addEventListener('ended', onEnded);

    const onFirstTouch = () => {
      v.play().catch(()=>{});
      window.removeEventListener('touchstart', onFirstTouch);
    };
    window.addEventListener('touchstart', onFirstTouch, { passive: true });

    const vis = () => {
      if (document.hidden) { try { v.pause(); } catch {} }
      else { try { v.play().catch(()=>{}); } catch {} }
    };
    document.addEventListener('visibilitychange', vis);

    return () => {
      v.removeEventListener('canplay', onCanPlay);
      v.removeEventListener('loadeddata', onLoadedData);
      v.removeEventListener('error', onError);
      v.removeEventListener('ended', onEnded);
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('touchstart', onFirstTouch);
    };
  }, [picked?.kind, picked?.src]);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
      {picked?.kind === 'video' ? (
        <video
          key={picked.src}
          ref={videoRef}
          className="w-full h-full object-cover video-bg"
          autoPlay
          muted
          playsInline
          // @ts-ignore
          webkit-playsinline="true"
          loop
          preload="metadata"
          poster={POSTER}
          onError={failover}
        >
          <source src={picked.src} type={picked.type} />
        </video>
      ) : (
        <img
          src={picked?.src || POSTER}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          loading="eager"
          decoding="sync"
        />
      )}

      {/* تغشية للقراءة + جلو */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 via-transparent to-transparent" />
      </div>
    </div>
  );
}
