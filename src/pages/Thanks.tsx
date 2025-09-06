import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { MessageSquare, CheckCircle } from "lucide-react";
import PageSEO from "@/seo/PageSEO";

const Thanks = () => {
  return (
    <>
      <PageSEO
        path="/thanks"
        title="شكراً لك | أعمال الشاهين"
        description="تم استلام طلبك بنجاح. سنتواصل معك خلال 24 ساعة."
        lang="ar"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "شكراً لك", url: "https://screen.shaheenn.online/thanks" }
        ]}
      />
      <Layout>
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center max-w-md">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">شكراً لك!</h1>
            <p className="text-muted-foreground mb-8">
              تم استلام طلبك بنجاح. سنتواصل معك خلال 24 ساعة.
            </p>
            <Button
              asChild
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <a
                href="https://wa.me/966503481630?text=تم%20إرسال%20الطلب%20عبر%20الموقع"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 rtl:space-x-reverse"
              >
                <MessageSquare className="w-5 h-5" />
                <span>تواصل عبر واتساب</span>
              </a>
            </Button>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Thanks;