import Layout from "@/components/Layout";
import HeroLogo from "@/components/HeroLogo";
import WhyShaheen from "@/components/WhyShaheen";
import SolutionsPreview from "@/components/SolutionsPreview";
import PortfolioPreview from "@/components/PortfolioPreview";
import ContactSection from "@/components/ContactSection";
import PageSEO from "@/seo/PageSEO";

const HomeEN = () => {
  return (
    <>
      <PageSEO
        path="/en"
        title="AL Shaheen | Interactive Screens for Exhibitions & Conferences"
        description="AI-powered interactive screens — design, installation, operation, and 24/7 support."
        lang="en"
        altPathForHreflang="/"
        breadcrumbs={[
          { name: "Home", url: "https://screen.shaheenn.online/en" }
        ]}
      />
      <Layout lang="en">
        <HeroLogo />
        <WhyShaheen lang="en" />
        <SolutionsPreview lang="en" />
        <PortfolioPreview lang="en" />
        <ContactSection lang="en" />
      </Layout>
    </>
  );
};

export default HomeEN;