import { Link } from "react-router-dom";
import { Menu, X, Languages } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { theme } from "@/theme";

interface NavbarProps {
  lang?: "ar" | "en";
}

const Navbar = ({ lang = "ar" }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const content = {
    ar: {
      company: "أعمال الشاهين",
      home: "الرئيسية",
      solutions: "الحلول",
      portfolio: "الأعمال",
      about: "من نحن",
      contact: "تواصل",
      switchLang: "English"
    },
    en: {
      company: "AL Shaheen Business",
      home: "Home",
      solutions: "Solutions", 
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact",
      switchLang: "العربية"
    }
  };

  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full"
      style={{ 
        backgroundColor: isScrolled ? `${theme.colors.background}F0` : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={lang === "en" ? "/en" : "/"} className="flex items-center">
            <div 
              className="text-xl font-bold"
              style={{ 
                color: theme.colors.white,
                fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
              }}
            >
              {t.company}
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {[
              { label: t.home, path: lang === "en" ? "/en" : "/" },
              { label: t.solutions, path: lang === "en" ? "/en/solutions" : "/solutions" },
              { label: t.about, path: lang === "en" ? "/en/about" : "/about" },
              { label: t.contact, path: lang === "en" ? "/en/contact" : "/contact" }
            ].map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                className="transition-colors hover:opacity-80"
                style={{ 
                  color: theme.colors.white,
                  fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                }}
              >
                {item.label}
              </Link>
            ))}
            
            <Button
              asChild
              variant="ghost"
              size="sm"
              style={{ color: theme.colors.cyberBlue }}
            >
              <Link to={lang === "en" ? "/" : "/en"}>
                <Languages className="w-4 h-4 mr-1" />
                {t.switchLang}
              </Link>
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
            style={{ color: theme.colors.white }}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div 
            className="md:hidden border-t"
            style={{ 
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.slate
            }}
          >
            <div className="px-4 py-4 space-y-2">
              {[
                { label: t.home, path: lang === "en" ? "/en" : "/" },
                { label: t.solutions, path: lang === "en" ? "/en/solutions" : "/solutions" },
                { label: t.about, path: lang === "en" ? "/en/about" : "/about" },
                { label: t.contact, path: lang === "en" ? "/en/contact" : "/contact" }
              ].map((item) => (
                <Link 
                  key={item.path}
                  to={item.path} 
                  className="block py-2 transition-colors"
                  style={{ 
                    color: theme.colors.white,
                    fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t pt-2" style={{ borderColor: theme.colors.slate }}>
                <Link 
                  to={lang === "en" ? "/" : "/en"} 
                  className="flex items-center py-2 transition-colors"
                  style={{ 
                    color: theme.colors.cyberBlue,
                    fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Languages className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
                  {t.switchLang}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;