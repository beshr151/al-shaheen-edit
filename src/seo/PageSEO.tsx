import { Helmet } from 'react-helmet-async';

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://screen.shaheenn.online';

type BreadcrumbItem = {
  name: string;
  url: string;
};

type Props = {
  path: string;               // مثل "/about" أو "/en/about"
  title: string;              // العنوان
  description: string;        // الوصف
  lang?: "ar" | "en";         // لغة الصفحة
  altPathForHreflang?: string; // المسار للنسخة الأخرى (مثلاً "/en/about" لصفحة عربية "/about")
  breadcrumbs?: BreadcrumbItem[]; // مسار التنقل
};

export default function PageSEO({
  path, title, description, lang="ar", altPathForHreflang, breadcrumbs
}: Props) {
  const url = SITE_URL + (path.startsWith('/') ? path : `/${path}`);
  const altUrl = altPathForHreflang ? SITE_URL + altPathForHreflang : undefined;

  const webPage = {
    "@context":"https://schema.org",
    "@type":"WebPage",
    "@id": `${url}/#webpage`,
    "url": url,
    "name": title,
    "description": description,
    "inLanguage": lang,
    "isPartOf": { "@id": `${SITE_URL}/#website` },
    "primaryImageOfPage": {
      "@type":"ImageObject",
      "url": `${SITE_URL}/og-image.png`,
      "width":1200,"height":630
    }
  };

  // Generate breadcrumb schema if provided
  const breadcrumbSchema = breadcrumbs ? {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "@id": `${url}/#breadcrumb`,
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type":"ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  } : null;

  // Generate proper hreflang and html attributes
  const hreflangLinks = [];
  if (altUrl) {
    if (lang === "ar") {
      hreflangLinks.push(<link key="hreflang-en" rel="alternate" hrefLang="en" href={altUrl} />);
      hreflangLinks.push(<link key="hreflang-x" rel="alternate" hrefLang="x-default" href={url} />);
    } else {
      hreflangLinks.push(<link key="hreflang-ar" rel="alternate" hrefLang="ar-SA" href={altUrl} />);
      hreflangLinks.push(<link key="hreflang-x" rel="alternate" hrefLang="x-default" href={altUrl} />);
    }
  }

  return (
    <Helmet>
      <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {hreflangLinks}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
      <meta property="og:locale" content={lang === "ar" ? "ar_SA" : "en_US"} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(webPage)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
    </Helmet>
  );
}