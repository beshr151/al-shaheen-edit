import Layout from "@/components/Layout";
import ContactSection from "@/components/ContactSection";
import PageSEO from "@/seo/PageSEO";

const ContactEN = () => {
  return (
    <>
      <PageSEO
        path="/en/contact"
        title="Contact | AL Shaheen"
        description="Get a quote or support — WhatsApp +966503481630 — Call +966558203077."
        lang="en"
        altPathForHreflang="/contact"
        breadcrumbs={[
          { name: "Home", url: "https://screen.shaheenn.online/en" },
          { name: "Contact", url: "https://screen.shaheenn.online/en/contact" }
        ]}
      />
      <Layout lang="en">
        <div className="pt-16">
          <ContactSection lang="en" />
        </div>
      </Layout>
    </>
  );
};

export default ContactEN;