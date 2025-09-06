import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { theme } from "@/theme";
import { Instagram, Twitter, MessageSquare, Phone } from "lucide-react";

interface FooterProps {
  lang?: "ar" | "en";
}

const Footer = ({ lang = "ar" }: FooterProps) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const content = {
    ar: {
      company: "أعمال الشاهين | AL Shaheen Business",
      whatsapp: "واتساب: 0503481630",
      call: "اتصال: 0558203077",
      quickLinks: "روابط سريعة",
      home: "الرئيسية",
      solutions: "الحلول",
      portfolio: "الأعمال",
      about: "من نحن",
      contact: "تواصل",
      social: "تابعونا",
      copyright: "© 2024 أعمال الشاهين. جميع الحقوق محفوظة."
    },
    en: {
      company: "AL Shaheen Business | أعمال الشاهين",
      whatsapp: "WhatsApp: 0503481630",
      call: "Call: 0558203077",
      quickLinks: "Quick Links",
      home: "Home",
      solutions: "Solutions",
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact",
      social: "Follow Us",
      copyright: "© 2024 AL Shaheen Business. All rights reserved."
    }
  };

  const t = content[lang];

  return (
    <footer 
      className="border-t"
      style={{ 
        backgroundColor: theme.colors.background,
        borderColor: theme.colors.slate 
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-2">
              <h2 
                className="text-xl font-bold mb-4"
                style={{ 
                  color: theme.colors.white,
                  fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                }}
              >
                {t.company}
              </h2>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" style={{ color: theme.colors.cyberBlue }} />
                  <span style={{ color: theme.colors.silver }}>{t.whatsapp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" style={{ color: theme.colors.magenta }} />
                  <span style={{ color: theme.colors.silver }}>{t.call}</span>
                </div>
              </div>
              
              {/* Social Links */}
              <div>
                <h3 
                  className="text-sm font-semibold tracking-wider uppercase mb-4"
                  style={{ color: theme.colors.white }}
                >
                  {t.social}
                </h3>
                <div className="flex space-x-4 rtl:space-x-reverse">
                  <a
                    href="https://instagram.com/alshaheen_sa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: theme.colors.silver }}
                  >
                    <Instagram className="h-6 w-6 hover:text-pink-400" />
                  </a>
                  <a
                    href="https://x.com/alshaheen_sa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: theme.colors.silver }}
                  >
                    <Twitter className="h-6 w-6 hover:text-blue-400" />
                  </a>
                  <a
                    href="https://snapchat.com/add/alshaheen_sa"  
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: theme.colors.silver }}
                  >
                    <div className="h-6 w-6 rounded-full bg-yellow-400 flex items-center justify-center">
                      <span className="text-xs font-bold text-black">S</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 
                className="text-sm font-semibold tracking-wider uppercase mb-4"
                style={{ 
                  color: theme.colors.white,
                  fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                }}
              >
                {t.quickLinks}
              </h3>
              <div className="space-y-2">
                {[
                  { label: t.home, path: lang === "en" ? "/en" : "/" },
                  { label: t.solutions, path: lang === "en" ? "/en/solutions" : "/solutions" },
                  { label: t.about, path: lang === "en" ? "/en/about" : "/about" },
                  { label: t.contact, path: lang === "en" ? "/en/contact" : "/contact" }
                ].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block transition-colors"
                    style={{ 
                      color: theme.colors.silver,
                      fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Column */}
            <div>
              <h3 
                className="text-sm font-semibold tracking-wider uppercase mb-4"
                style={{ 
                  color: theme.colors.white,
                  fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                }}
              >
                {t.contact}
              </h3>
              <div className="space-y-3">
                <Button
                  asChild
                  size="sm"
                  className="w-full"
                  style={{
                    backgroundColor: theme.colors.cyberBlue,
                    color: theme.colors.background
                  }}
                >
                  <a
                    href={`https://wa.me/${import.meta.env.VITE_PRIMARY_PHONE_INTL || '966503481630'}?text=${import.meta.env.VITE_WHATSAPP_TEXT_AR || 'أبغى%20عرض%20شاشات%20تفاعلية'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.whatsapp.split(":")[0]}
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full"
                  style={{
                    borderColor: theme.colors.magenta,
                    color: theme.colors.magenta
                  }}
                >
                  <a href="tel:+966558203077">
                    {t.call.split(":")[0]}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="border-t py-6"
          style={{ borderColor: theme.colors.slate }}
        >
          <div className="text-center space-y-2">
            <div 
              className="text-sm"
              style={{ 
                color: theme.colors.silver,
                fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
              }}
            >
              {t.copyright}
            </div>
            <div className="text-xs" style={{ color: theme.colors.silver }}>
              <a 
                href="http://www.freepik.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                Background designed by starline / Freepik
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;