import { useIsMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { theme } from "@/theme";

interface HeroProps {
  lang?: "ar" | "en";
}

const Hero = ({ lang = "ar" }: HeroProps) => {
  const isMobile = useIsMobile();
  
  const content = {
    ar: {
      title: "نشيّك جناحك… ونبهِر جمهورك.",
      subtitle: "شاشات تفاعلية مدعومة بالذكاء الاصطناعي — تصميم، تركيب، وتشغيل بدعم 24/7.",
      ctaQuote: "اطلب عرض سعر",
      ctaWhatsApp: "تواصل واتساب",
      badges: ["سرعة التنفيذ", "أجهزة موثوقة", "دعم على مدار الساعة"]
    },
    en: {
      title: "We build your booth… and amaze your audience.",
      subtitle: "AI-powered interactive screens for exhibitions and conferences — design, installation, operation, and 24/7 support.",
      ctaQuote: "Get Quote",
      ctaWhatsApp: "WhatsApp",
      badges: ["Fast Execution", "Reliable Hardware", "24/7 Support"]
    }
  };

  const t = content[lang];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `${theme.gradients.heroDark}, ${theme.gradients.hero}`,
        backgroundColor: theme.colors.background
      }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Gradient overlays for glow effect */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 20% 50%, ${theme.colors.cyberBlue}40 0%, transparent 50%), radial-gradient(circle at 80% 50%, ${theme.colors.magenta}40 0%, transparent 50%)`
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english }}
          variants={itemVariants}
        >
          {t.title}
        </motion.h1>
        
        <motion.p
          className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed"
          style={{ 
            fontFamily: lang === "ar" ? theme.fonts.arabic : theme.fonts.english,
            color: theme.colors.silver 
          }}
          variants={itemVariants}
        >
          {t.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          variants={itemVariants}
        >
          <Button
            onClick={scrollToContact}
            size="lg"
            className="px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105"
            style={{
              backgroundColor: theme.colors.cyberBlue,
              color: theme.colors.background,
              boxShadow: theme.shadows.glow
            }}
          >
            {t.ctaQuote}
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300 hover:scale-105"
            style={{
              borderColor: theme.colors.magenta,
              color: theme.colors.magenta,
              backgroundColor: 'transparent'
            }}
          >
            <a
              href="https://wa.me/966503481630?text=أبغى%20عرض%20شاشات%20تفاعلية"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.ctaWhatsApp}
            </a>
          </Button>
        </motion.div>

        {/* Badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          variants={itemVariants}
        >
          {t.badges.map((badge, index) => (
            <div
              key={index}
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{
                backgroundColor: `${theme.colors.slate}80`,
                color: theme.colors.silver,
                border: `1px solid ${theme.colors.slate}`
              }}
            >
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Hero;