import { useState } from "react";
import { MessageSquare, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface ContactSectionProps {
  lang?: "ar" | "en";
}

const ContactSection = ({ lang = "ar" }: ContactSectionProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    eventDate: "",
    boothSize: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const content = {
    ar: {
      title: "جاهز نرفع مستوى جناحك؟",
      subtitle: "اطلب عرضك خلال 24 ساعة",
      form: {
        name: "الاسم",
        phone: "رقم الجوال",
        city: "المدينة/الموقع",
        eventDate: "موعد الفعالية",
        boothSize: "حجم الجناح",
        notes: "ملاحظات إضافية",
        submit: "اطلب عرض السعر",
        submitting: "جارٍ الإرسال..."
      },
      contact: {
        whatsapp: "واتساب بزنس",
        call: "اتصال مباشر",
        email: "البريد الإلكتروني",
        address: "الموقع"
      },
      info: {
        phone: "0503481630",
        callPhone: "0558203077",
        email: "info@shaheenn.online",
        address: "الرياض، المملكة العربية السعودية",
        hours: "متاحون 24/7 أثناء الفعاليات"
      },
      success: "تم إرسال طلبك بنجاح! سنتواصل معك خلال 24 ساعة.",
      error: "حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى."
    },
    en: {
      title: "Ready to Elevate Your Booth?",
      subtitle: "Get your quote within 24 hours",
      form: {
        name: "Name",
        phone: "Phone Number",
        city: "City/Location",
        eventDate: "Event Date",
        boothSize: "Booth Size", 
        notes: "Additional Notes",
        submit: "Request Quote",
        submitting: "Submitting..."
      },
      contact: {
        whatsapp: "Business WhatsApp",
        call: "Direct Call",
        email: "Email",
        address: "Location"
      },
      info: {
        phone: "0503481630",
        callPhone: "0558203077",
        email: "info@shaheenn.online",
        address: "Riyadh, Saudi Arabia",
        hours: "Available 24/7 during events"
      },
      success: "Your request has been sent successfully! We'll contact you within 24 hours.",
      error: "Error sending request. Please try again."
    }
  };

  const t = content[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Here we would normally send to Supabase
      // For now, just simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: lang === "ar" ? "تم الإرسال بنجاح" : "Success",
        description: t.success,
      });

      // Reset form
      setFormData({
        name: "",
        phone: "",
        city: "",
        eventDate: "",
        boothSize: "",
        notes: ""
      });

    } catch (error) {
      toast({
        title: lang === "ar" ? "خطأ" : "Error",
        description: t.error,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 bg-card/10">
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
          <p className="text-xl text-muted-foreground">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-card border border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t.form.name}</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t.form.phone}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">{t.form.city}</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDate">{t.form.eventDate}</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => handleInputChange("eventDate", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="boothSize">{t.form.boothSize}</Label>
                  <Input
                    id="boothSize"
                    value={formData.boothSize}
                    onChange={(e) => handleInputChange("boothSize", e.target.value)}
                    placeholder={lang === "ar" ? "مثال: 3×3 متر" : "e.g., 3×3 meters"}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">{t.form.notes}</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    rows={4}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-xl"
                >
                  {isSubmitting ? t.form.submitting : t.form.submit}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                asChild
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl"
              >
                <a
                  href="https://wa.me/966503481630?text=أبغى%20عرض%20شاشات%20تفاعلية"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 rtl:space-x-reverse"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>{t.contact.whatsapp}</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground py-4 rounded-xl"
              >
                <a
                  href="tel:+966558203077"
                  className="flex items-center justify-center space-x-2 rtl:space-x-reverse"
                >
                  <Phone className="w-5 h-5" />
                  <span>{t.contact.call}</span>
                </a>
              </Button>
            </div>

            {/* Contact Details */}
            <Card className="p-6 bg-card border border-border">
              <div className="space-y-6">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <MessageSquare className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">{t.contact.whatsapp}</p>
                    <p className="text-muted-foreground">{t.info.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <Phone className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">{t.contact.call}</p>
                    <p className="text-muted-foreground">{t.info.callPhone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <Mail className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">{t.contact.email}</p>
                    <p className="text-muted-foreground">{t.info.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">{t.contact.address}</p>
                    <p className="text-muted-foreground">{t.info.address}</p>
                  </div>
                </div>
              </div>
            </Card>

            <div className="text-center p-4 bg-primary/10 rounded-xl border border-primary/20">
              <p className="text-primary font-medium">{t.info.hours}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;