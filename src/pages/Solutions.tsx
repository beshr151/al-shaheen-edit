import React, { useEffect, useState } from 'react';
import PageLayout from '@/components/PageLayout';
import PageSEO from '@/seo/PageSEO';
import { listAny, MEDIA_ALIASES, type MediaItem } from '@/lib/media';
import { seedMedia, seedAlias } from '@/seed-media';
import MediaGrid from '@/components/MediaGrid';
import { copy } from '@/data/copy';

const idForKey = (key:string)=> key.replace(/\//g,'-');
type MediaMap = Record<string, MediaItem[]>;

export default function Solutions(){
  const [media, setMedia] = useState<MediaMap>({});

  useEffect(()=>{(async()=>{
    const out: MediaMap = {};
    for (const solution of copy.solutions) {
      const aliases = MEDIA_ALIASES[solution.key] ? [solution.key, ...MEDIA_ALIASES[solution.key]] : [solution.key];
      const solutionItems = await listAny(aliases);
      const seedKey = (seedAlias as any)[solution.key] ?? solution.key;
      out[solution.key] = solutionItems.length
        ? solutionItems
        : (seedMedia[seedKey as keyof typeof seedMedia] || []).map(m => ({ url: m.src, alt: m.alt }));
    }
    setMedia(out);
  })()},[]);

  return (
    <PageLayout>
      <PageSEO
        path="/solutions"
        title="الحلول | أعمال الشاهين"
        description="حلول شاشات تفاعلية مخصّصة للمعارض والمؤتمرات، تصميم وتركيب وتشغيل مع دعم 24/7."
        lang="ar"
        altPathForHreflang="/en/solutions"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "الحلول", url: "https://screen.shaheenn.online/solutions" }
        ]}
      />
      
      <div className="py-20 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-800">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            حلولنا التقنية المتقدمة
          </h1>
          <p className="text-center text-slate-300 mb-16 max-w-4xl mx-auto text-lg md:text-xl leading-relaxed">
            نقدم أحدث الحلول التقنية للشاشات التفاعلية والعروض البصرية المدعومة بالذكاء الاصطناعي
            <br />
            تصميم احترافي • تركيب متقن • تشغيل سلس • دعم فني 24/7
          </p>
        </div>
        
        <section className="container mx-auto px-4 space-y-16" id="solutions">
          {copy.solutions.map(solution=>(
            <div key={solution.key} id={idForKey(solution.key)} className="space-y-8">
              <div className="bg-gradient-to-br from-slate-900/70 to-slate-800/50 backdrop-blur-sm border border-cyan-400/20 rounded-3xl p-8 shadow-2xl">
                <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-4">{solution.arTitle}</h2>
                <p className="text-slate-300 leading-relaxed text-lg md:text-xl mb-4">{solution.arDesc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-3 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-cyan-300 text-sm">تقنية متقدمة</span>
                  <span className="px-3 py-1 bg-blue-400/10 border border-blue-400/30 rounded-full text-blue-300 text-sm">دعم 24/7</span>
                  <span className="px-3 py-1 bg-purple-400/10 border border-purple-400/30 rounded-full text-purple-300 text-sm">تركيب احترافي</span>
                </div>
              </div>
              <MediaGrid 
                items={media[solution.key] || []} 
                ratio="4/3" 
                maskWatermark={true}
              />
            </div>
          ))}
        </section>
      </div>
    </PageLayout>
  );
}