import Layout from "@/components/Layout";
import PageSEO from "@/seo/PageSEO";

const Privacy = () => {
  return (
    <>
      <PageSEO
        path="/privacy"
        title="سياسة الخصوصية | أعمال الشاهين"
        description="سياسة الخصوصية وحماية البيانات لشركة أعمال الشاهين للشاشات التفاعلية."
        lang="ar"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "سياسة الخصوصية", url: "https://screen.shaheenn.online/privacy" }
        ]}
      />
      <Layout>
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">سياسة الخصوصية</h1>
            <p className="text-muted-foreground">قريباً</p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Privacy;