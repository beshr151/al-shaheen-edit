import Layout from "@/components/Layout";
import PageSEO from "@/seo/PageSEO";

const DNSInstructions = () => {
  return (
    <>
      <PageSEO
        path="/dns-instructions"
        title="تعليمات ربط النطاق | أعمال الشاهين"
        description="تعليمات ربط النطاق والـ DNS للوصول إلى موقع أعمال الشاهين."
        lang="ar"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "تعليمات ربط النطاق", url: "https://screen.shaheenn.online/dns-instructions" }
        ]}
      />
      <Layout>
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">تعليمات ربط النطاق</h1>
            <p className="text-muted-foreground">تعليمات CNAME للربط</p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default DNSInstructions;