import Layout from "@/components/Layout";
import PageSEO from "@/seo/PageSEO";

const AboutEN = () => {
  return (
    <>
      <PageSEO
        path="/en/about"
        title="About | AL Shaheen"
        description="Saudi company specialized in interactive screens for exhibitions and conferences — design, installation, operation, and 24/7 support."
        lang="en"
        altPathForHreflang="/about"
        breadcrumbs={[
          { name: "Home", url: "https://screen.shaheenn.online/en" },
          { name: "About", url: "https://screen.shaheenn.online/en/about" }
        ]}
      />
      <Layout lang="en">
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">About Us</h1>
            <p className="text-muted-foreground">Coming Soon - Company story and team</p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default AboutEN;