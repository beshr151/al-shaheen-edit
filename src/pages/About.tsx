
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import Layout from '@/components/Layout';
import ContactSection from '@/components/ContactSection';
import PageSEO from '@/seo/PageSEO';

const About = () => {
  return (
    <>
      <PageSEO
        path="/about"
        title="من نحن | أعمال الشاهين"
        description="نبذة عن أعمال الشاهين: شاشات تفاعلية للمعارض والمؤتمرات — تصميم، تركيب، تشغيل، ودعم 24/7."
        lang="ar"
        altPathForHreflang="/en/about"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "من نحن", url: "https://screen.shaheenn.online/about" }
        ]}
      />
      
      <Layout>
        <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto">
              <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors">
                <ArrowRight className="ml-2 h-4 w-4 rotate-180" />
                العودة للرئيسية
              </Link>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  من نحن
                </h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  أعمال الشاهين، شركة سعودية متخصصة في الشاشات التفاعلية للمعارض والمؤتمرات
                </p>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="glass-card p-8 rounded-2xl"
                >
                  <h2 className="text-3xl font-bold mb-6 text-gradient">رسالتنا</h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    نحن في أعمال الشاهين نسعى لتحويل تجربة المعارض والمؤتمرات من خلال الشاشات التفاعلية المدعومة بالذكاء الاصطناعي. نقدم حلولاً متكاملة تشمل التصميم والتركيب والتشغيل.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    نؤمن بأن التكنولوجيا التفاعلية هي مستقبل العروض والمشاركة، ونقوم ببناء البوثات وتنظيم المعرض بشكل كامل عند الطلب مع دعم فني على مدار الساعة.
                  </p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="glass-card p-8 rounded-2xl"
                >
                  <h3 className="text-2xl font-bold mb-6 text-gradient">قيمنا</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 ml-3 flex-shrink-0" />
                      <span><strong className="text-foreground">الجودة:</strong> <span className="text-muted-foreground">نلتزم بأعلى معايير الجودة في جميع حلولنا التقنية</span></span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-secondary mt-1 ml-3 flex-shrink-0" />
                      <span><strong className="text-foreground">الابتكار:</strong> <span className="text-muted-foreground">نستخدم أحدث التقنيات لتقديم تجارب تفاعلية مبهرة</span></span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-accent mt-1 ml-3 flex-shrink-0" />
                      <span><strong className="text-foreground">الالتزام:</strong> <span className="text-muted-foreground">نلتزم بالمواعيد المحددة ونضمن التسليم في الوقت المطلوب</span></span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 ml-3 flex-shrink-0" />
                      <span><strong className="text-foreground">الدعم 24/7:</strong> <span className="text-muted-foreground">نقدم دعماً فنياً متواصلاً لضمان نجاح فعاليتكم</span></span>
                    </li>
                  </ul>
                </motion.div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mb-16"
              >
                <h2 className="text-3xl font-bold mb-8 text-center text-gradient">قصتنا</h2>
                <div className="glass-card p-8 rounded-2xl space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    بدأت أعمال الشاهين برؤية واضحة: تحويل المعارض والمؤتمرات السعودية إلى تجارب تفاعلية تقنية متقدمة. اكتسبنا خبرة واسعة في تنفيذ مشاريع بارزة في الرياض، بما في ذلك مشاركتنا في مشروع "هرم النور" ضمن فعاليات نور الرياض.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    نفتخر بتقديم حلول تقنية متطورة لمعارض ومؤتمرات مرموقة مثل SLS Expo في الرياض فرونت، ومعرض الطعام السعودي في مركز الرياض الدولي للمؤتمرات والمعارض، بالإضافة إلى فعاليات متنوعة في الفنادق وأرض المعارض.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    اليوم، نواصل ريادتنا في مجال الشاشات التفاعلية المدعومة بالذكاء الاصطناعي، مع التزامنا بتقديم خدمة استثنائية وحلول مبتكرة تلبي احتياجات عملائنا المتنوعة في جميع أنحاء المملكة.
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-center"
              >
                <h2 className="text-3xl font-bold mb-6 text-gradient">فريقنا</h2>
                <p className="text-muted-foreground mb-8 max-w-3xl mx-auto">
                  يضم فريقنا المتخصص خبراء في التكنولوجيا التفاعلية وإدارة المعارض والمؤتمرات، ملتزمون بتقديم أفضل الحلول التقنية مع دعم فني متواصل لضمان نجاح فعاليتكم.
                </p>
                
                <div className="glass-card p-8 rounded-2xl">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">شاهين</span>
                    </div>
                    <h3 className="text-xl font-bold text-gradient">فريق متخصص ومتاح 24/7</h3>
                    <p className="text-muted-foreground">
                      خبراء في الشاشات التفاعلية والذكاء الاصطناعي<br />
                      دعم فني متواصل لضمان نجاح فعاليتكم
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        <ContactSection />
      </Layout>
    </>
  );
};

export default About;
