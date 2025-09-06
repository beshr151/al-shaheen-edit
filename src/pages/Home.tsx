import Layout from "@/components/Layout";
import HeroLogo from "@/components/HeroLogo";
import WhyShaheen from "@/components/WhyShaheen";
import Audience from "@/components/Audience";
import SolutionsPreview from "@/components/SolutionsPreview";
import PortfolioPreview from "@/components/PortfolioPreview";
import ContactSection from "@/components/ContactSection";
import PageSEO from "@/seo/PageSEO";

const Home = () => {
  return (
    <>
      <PageSEO
        path="/"
        title="أعمال الشاهين | شاشات تفاعلية للمعارض والمؤتمرات"
        description="شاشات تفاعلية مدعومة بالذكاء الاصطناعي للمعارض والمؤتمرات — تصميم، تركيب، تشغيل، ودعم 24/7"
        lang="ar"
        altPathForHreflang="/en"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" }
        ]}
      />
      
      <Layout>
        <HeroLogo />
        <WhyShaheen />
        <Audience />
        <SolutionsPreview />
        <PortfolioPreview />
        <ContactSection />
      </Layout>
    </>
  );
};

export default Home;