import { MessageSquare, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { theme } from "@/theme";

interface StickyCTABarProps {
  lang?: "ar" | "en";
}

const StickyCTABar = ({ lang = "ar" }: StickyCTABarProps) => {
  const PHONE_INTL = import.meta.env.VITE_PRIMARY_PHONE_INTL || '966503481630';
  const WHATSAPP_TEXT = import.meta.env.VITE_WHATSAPP_TEXT_AR || 'أبغى%20عرض%20شاشات%20تفاعلية';

  const content = {
    ar: {
      whatsapp: "واتساب",
      call: "اتصال", 
      quote: "عرض سعر"
    },
    en: {
      whatsapp: "WhatsApp",
      call: "Call",
      quote: "Get Quote"
    }
  };

  const t = content[lang];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If no contact section on current page, navigate to contact page
      window.location.href = '/contact';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 left-4 z-40 md:left-auto md:right-4 md:w-auto">
      <div className="flex justify-center md:justify-end">
        <div 
          className="flex space-x-2 rtl:space-x-reverse backdrop-blur-sm border rounded-2xl p-2 shadow-lg"
          style={{
            backgroundColor: `${theme.colors.background}E6`, // 90% opacity
            borderColor: theme.colors.slate,
            boxShadow: theme.shadows.card
          }}
        >
          {/* WhatsApp */}
          <Button
            asChild
            size="sm"
            className="rounded-xl font-medium"
            style={{
              backgroundColor: '#25D366', // WhatsApp green
              color: 'white'
            }}
          >
            <a
              href={`https://wa.me/${PHONE_INTL}?text=${WHATSAPP_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 rtl:space-x-reverse"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">{t.whatsapp}</span>
            </a>
          </Button>

          {/* Call */}
          <Button
            asChild
            size="sm"
            variant="outline"
            className="rounded-xl font-medium"
            style={{
              borderColor: theme.colors.magenta,
              color: theme.colors.magenta,
              backgroundColor: 'transparent'
            }}
          >
            <a
              href="tel:+966558203077"
              className="flex items-center space-x-1 rtl:space-x-reverse"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">{t.call}</span>
            </a>
          </Button>

          {/* Quote */}
          <Button
            onClick={scrollToContact}
            size="sm"
            className="rounded-xl font-medium"
            style={{
              backgroundColor: theme.colors.cyberBlue,
              color: theme.colors.background
            }}
          >
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">{t.quote}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StickyCTABar;