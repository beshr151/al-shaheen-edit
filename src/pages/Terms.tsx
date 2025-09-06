import Layout from "@/components/Layout";
import PageSEO from "@/seo/PageSEO";

const Terms = () => {
  return (
    <>
      <PageSEO
        path="/terms"
        title="الشروط والأحكام | أعمال الشاهين"
        description="الشروط والأحكام لاستخدام خدمات أعمال الشاهين للشاشات التفاعلية."
        lang="ar"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "الشروط والأحكام", url: "https://screen.shaheenn.online/terms" }
        ]}
      />
      <Layout>
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">الشروط والأحكام</h1>
            <p className="text-muted-foreground">قريباً</p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Terms;