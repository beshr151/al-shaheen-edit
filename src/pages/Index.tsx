
import PageLayout from '@/components/PageLayout';
import HeroLogo from '@/components/HeroLogo';
import WhyShaheen from '@/components/WhyShaheen';
import SolutionsPreview from '@/components/SolutionsPreview';
import PortfolioPreview from '@/components/PortfolioPreview';
import PageSEO from '@/seo/PageSEO';
import { useEffect } from 'react';

const Index = () => {
  // Fix any ID conflicts when the page loads
  useEffect(() => {
    const contactElements = document.querySelectorAll('[id="contact"]');
    if (contactElements.length > 1) {
      // If there are multiple elements with id="contact", rename one
      contactElements[1].id = 'contact-footer';
    }
  }, []);

  return (
    <PageLayout>
      <PageSEO
        path="/"
        title="أعمال الشاهين | شاشات تفاعلية للمعارض والمؤتمرات"
        description="شاشات تفاعلية مدعومة بالذكاء الاصطناعي للمعارض والمؤتمرات — تصميم، تركيب، تشغيل، ودعم 24/7"
        lang="ar"
        altPathForHreflang="/en"
      />
      <HeroLogo />
      <WhyShaheen />
      <SolutionsPreview />
      <PortfolioPreview />
    </PageLayout>
  );
};

export default Index;
