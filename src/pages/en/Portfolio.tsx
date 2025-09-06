import Layout from "@/components/Layout";
import PageSEO from "@/seo/PageSEO";

const PortfolioEN = () => {
  return (
    <>
      <PageSEO
        path="/en/portfolio"
        title="Portfolio | AL Shaheen"
        description="Selected projects in Riyadh exhibitions: interactive screens, booths, and full execution."
        lang="en"
        altPathForHreflang="/portfolio"
        breadcrumbs={[
          { name: "Home", url: "https://screen.shaheenn.online/en" },
          { name: "Portfolio", url: "https://screen.shaheenn.online/en/portfolio" }
        ]}
      />
      <Layout lang="en">
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Work & Achievements</h1>
            <p className="text-muted-foreground">Coming Soon - Complete portfolio</p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default PortfolioEN;