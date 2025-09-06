import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Monitor, Tablet, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface SolutionsPreviewProps {
  lang?: "ar" | "en";
}

const SolutionsPreview = ({ lang = "ar" }: SolutionsPreviewProps) => {
  const content = {
    ar: {
      title: "حلولنا التفاعلية",
      subtitle: "شاشات ذكية لكل نوع من المعارض والمؤتمرات",
      viewAll: "عرض جميع الحلول",
      solutions: [
        {
          icon: Monitor,
          title: "شاشة تفاعلية 55 بوصة",
          description: "الحل الأساسي المثالي للأجنحة المتوسطة",
          specs: "لمس متعدد النقاط، دقة 4K، أندرويد/ويندوز"
        },
        {
          icon: Tablet,
          title: "كشك تفاعلي عمودي",
          description: "منصة قائمة للتفاعل الذاتي",
          specs: "55-65 بوصة، شاشة لمس سعوية، تصميم أنيق"
        },
        {
          icon: Grid3X3,
          title: "جدار فيديو تفاعلي",
          description: "عرض مذهل للأجنحة الكبيرة",
          specs: "LED/LCD متعدد الشاشات، لمس شامل، حتى 10×3م"
        }
      ]
    },
    en: {
      title: "Our Interactive Solutions",
      subtitle: "Smart screens for every type of exhibition and conference",
      viewAll: "View All Solutions",
      solutions: [
        {
          icon: Monitor,
          title: "55\" Interactive Screen",
          description: "Perfect basic solution for medium booths",
          specs: "Multi-touch, 4K resolution, Android/Windows"
        },
        {
          icon: Tablet,
          title: "Vertical Interactive Kiosk",
          description: "Standalone platform for self-interaction",
          specs: "55-65\", Capacitive touch, Elegant design"
        },
        {
          icon: Grid3X3,
          title: "Interactive Video Wall",
          description: "Stunning display for large booths",
          specs: "Multi-screen LED/LCD, Full touch, Up to 10×3m"
        }
      ]
    }
  };

  const t = content[lang];
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="solutions-preview" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {t.solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <solution.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {solution.description}
                </p>
                <p className="text-sm text-primary font-medium">
                  {solution.specs}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl px-8 py-3"
          >
            <Link to={lang === "ar" ? "/solutions" : "/en/solutions"} className="flex items-center space-x-2 rtl:space-x-reverse">
              <span>{t.viewAll}</span>
              <ArrowIcon className="w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsPreview;