import React from 'react';
import PageLayout from '@/components/PageLayout';
import PageSEO from '@/seo/PageSEO';

export default function Portfolio() {
  return (
    <PageLayout>
      <PageSEO
        path="/portfolio"
        title="الأعمال | أعمال الشاهين"
        description="أعمالنا السابقة في معارض الرياض: شاشات تفاعلية، أجنحة، وتنفيذ متكامل."
        lang="ar"
        altPathForHreflang="/en/portfolio"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "الأعمال", url: "https://screen.shaheenn.online/portfolio" }
        ]}
      />
      <section className="section-container">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">قريبًا</h1>
        <p className="text-slate-300">سيتم تحديث هذه الصفحة قريبًا.</p>
      </section>
    </PageLayout>
  );
}