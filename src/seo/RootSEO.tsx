import { Helmet } from 'react-helmet-async';

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://screen.shaheenn.online';

export default function RootSEO() {
  const org = {
    "@context":"https://schema.org",
    "@type":"Organization",
    "@id": `${SITE_URL}/#org`,
    "name":"أعمال الشاهين | AL Shaheen Business",
    "url": SITE_URL + "/",
    "logo": `${SITE_URL}/logo.png`,
    "image": `${SITE_URL}/og-image.png`,
    "sameAs":[
      "https://instagram.com/alshaheen_sa",
      "https://x.com/alshaheen_sa",
      "https://www.snapchat.com/add/alshaheen_sa"
    ],
    "contactPoint":[
      {"@type":"ContactPoint","telephone":"+966503481630","contactType":"customer service","availableLanguage":["ar","en"],"areaServed":"SA"},
      {"@type":"ContactPoint","telephone":"+966558203077","contactType":"sales","availableLanguage":["ar","en"],"areaServed":"SA"}
    ]
  };

  const site = {
    "@context":"https://schema.org",
    "@type":"WebSite",
    "@id": `${SITE_URL}/#website`,
    "url": SITE_URL + "/",
    "name":"أعمال الشاهين",
    "inLanguage":"ar",
    "publisher":{ "@id": `${SITE_URL}/#org` }
  };

  const service = {
    "@context":"https://schema.org",
    "@type":"Service",
    "@id": `${SITE_URL}/#interactive-screens`,
    "serviceType":"شاشات تفاعلية للمعارض والمؤتمرات",
    "provider":{"@id": `${SITE_URL}/#org`},
    "areaServed":"SA",
    "availableLanguage":["ar","en"],
    "url": `${SITE_URL}/solutions`,
    "description":"تصميم وتركيب وتشغيل شاشات تفاعلية مدعومة بالذكاء الاصطناعي للمعارض والمؤتمرات، مع دعم 24/7."
  };

  return (
    <Helmet>
      {/* JSON-LD: Organization + WebSite + Service */}
      <script type="application/ld+json">{JSON.stringify(org)}</script>
      <script type="application/ld+json">{JSON.stringify(site)}</script>
      <script type="application/ld+json">{JSON.stringify(service)}</script>
    </Helmet>
  );
}