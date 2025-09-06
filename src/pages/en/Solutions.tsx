import Layout from "@/components/Layout";
import PageSEO from "@/seo/PageSEO";

const SolutionsEN = () => {
  return (
    <>
      <PageSEO
        path="/en/solutions"
        title="Solutions | AL Shaheen"
        description="Custom interactive screen solutions for exhibitions and conferences with 24/7 support."
        lang="en"
        altPathForHreflang="/solutions"
        breadcrumbs={[
          { name: "Home", url: "https://screen.shaheenn.online/en" },
          { name: "Solutions", url: "https://screen.shaheenn.online/en/solutions" }
        ]}
      />
      <Layout lang="en">
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Interactive Solutions</h1>
            <p className="text-muted-foreground">Coming Soon - Detailed solutions page</p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default SolutionsEN;