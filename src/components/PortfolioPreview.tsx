import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import OptimizedImage from "./OptimizedImage";

interface PortfolioPreviewProps {
  lang?: "ar" | "en";
}

const PortfolioPreview = ({ lang = "ar" }: PortfolioPreviewProps) => {
  const content = {
    ar: {
      title: "أعمال ومنجزات",
      subtitle: "بعض من مشاريعنا والفعاليات التي شاركنا فيها",
      viewAll: "عرض جميع الأعمال",
      featured: {
        title: "هرم النور — مركز الملك عبدالعزيز التاريخي",
        event: "نور الرياض",
        note: "مشاركة ضمن فريق التنفيذ",
        location: "الرياض، السعودية",
        year: "2023"
      },
      references: [
        {
          title: "مبنى الأمن السيبراني الجديد",
          location: "الرياض",
          note: "حلول مماثلة",
          image: "/lovable-uploads/f1807f25-e92d-411e-8214-af9bba748e8a.png"
        },
        {
          title: "ارض المعارض",
          location: "الرياض",
          note: "حلول مماثلة",
          image: "/lovable-uploads/4986bef6-27bb-4015-a741-92290073446b.png"
        }
      ]
    },
    en: {
      title: "Work & Achievements",
      subtitle: "Some of our projects and events we participated in",
      viewAll: "View All Work",
      featured: {
        title: "Noor Pyramid — King Abdulaziz Historical Center",
        event: "Noor Riyadh",
        note: "Participation within execution team",
        location: "Riyadh, Saudi Arabia",
        year: "2023"
      },
      references: [
        {
          title: "New Cybersecurity Building",
          location: "Riyadh",
          note: "Similar solutions",
          image: "/lovable-uploads/f1807f25-e92d-411e-8214-af9bba748e8a.png"
        },
        {
          title: "Exhibition Grounds",
          location: "Riyadh", 
          note: "Similar solutions",
          image: "/lovable-uploads/4986bef6-27bb-4015-a741-92290073446b.png"
        }
      ]
    }
  };

  const t = content[lang];
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="portfolio-preview" className="py-20 bg-card/20">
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

        {/* Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 hover:border-primary/40 transition-all duration-300">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
              <div>
                <Badge variant="secondary" className="mb-3">
                  {lang === "ar" ? "مشروع مميز" : "Featured Project"}
                </Badge>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {t.featured.title}
                </h3>
                <p className="text-lg text-primary font-medium mb-2">
                  {t.featured.event}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  {t.featured.note}
                </p>
              </div>
              <div className="flex flex-col items-end space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <MapPin className="w-4 h-4" />
                  <span>{t.featured.location}</span>
                </div>
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <Calendar className="w-4 h-4" />
                  <span>2024 - من فعاليات نور الرياض</span>
                </div>
              </div>
            </div>
            
            {/* صور هرم النور */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative overflow-hidden rounded-lg">
                <OptimizedImage 
                  src="/lovable-uploads/bec63edf-ca06-4376-9398-2cebf62459e3.png"
                  alt="هرم النور ليلاً - مركز الملك عبدالعزيز التاريخي"
                  className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-300"
                  width={600}
                  height={400}
                />
              </div>
              <div className="relative overflow-hidden rounded-lg">
                <OptimizedImage 
                  src="/lovable-uploads/d877fbe1-477d-4a74-af6b-160d78ee30bd.png"
                  alt="هرم النور أثناء التركيب - مركز الملك عبدالعزيز التاريخي"
                  className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-300"
                  width={600}
                  height={400}
                />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Reference Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {t.references.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + (index * 0.2) }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-slate-900/70 to-slate-800/50 backdrop-blur-sm border border-cyan-400/20 rounded-3xl shadow-2xl hover:border-cyan-400/40 transition-all duration-300">
                {(project as any).image && (
                  <div className="mb-6">
                    <OptimizedImage 
                      src={(project as any).image} 
                      alt={project.title}
                      className="w-full h-40 object-cover rounded-xl"
                      style={{ filter: 'hue-rotate(200deg) saturate(0.8) brightness(0.85) contrast(1.1) sepia(0.3)' }}
                      width={400}
                      height={160}
                    />
                  </div>
                )}
                <h4 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-3">
                  {project.title}
                </h4>
                <p className="text-slate-300 mb-3 text-lg">{project.location}</p>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  {lang === "ar" 
                    ? "حلول تقنية متطورة للشاشات التفاعلية والعروض البصرية المدعومة بالذكاء الاصطناعي"
                    : "Advanced technical solutions for interactive screens and AI-powered visual displays"
                  }
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-cyan-400/10 border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/20">
                    {project.note}
                  </Badge>
                  <Badge className="bg-blue-400/10 border-blue-400/30 text-blue-300 hover:bg-blue-400/20">
                    {lang === "ar" ? "تقنية متقدمة" : "Advanced Tech"}
                  </Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PortfolioPreview;