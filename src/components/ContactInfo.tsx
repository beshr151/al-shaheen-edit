
import React from 'react';
import { Mail, Phone } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

const ContactInfo = () => {
  return (
    <section id="contact-info" className="py-16 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block mb-3 px-4 py-2 glass-card text-cyan-400 rounded-full text-sm font-medium">
            تواصل معنا
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            فريق أعمال الشاهين
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            نحن هنا لمساعدتك في تحقيق رؤيتك بأحدث تقنيات الشاشات التفاعلية والذكاء الاصطناعي
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="glass-card p-8 rounded-2xl border border-cyan-500/20">
            <div className="flex flex-col items-center text-center">
              <OptimizedImage 
                src="/lovable-uploads/c51beaea-97f8-4e87-8aa6-2307ba0e9523.png"
                alt="بِشر شاهين - الرئيس التنفيذي لشركة أعمال الشاهين"
                className="w-32 h-32 rounded-full mb-4 object-cover border-2 border-cyan-400/30"
                width={128}
                height={128}
              />
              <h3 className="text-xl font-bold text-white mb-2">بِشر شاهين</h3>
              <p className="text-cyan-400 mb-6 text-center">الرئيس التنفيذي لشركة أعمال الشاهين ومدير سير العمليات</p>
              <div className="flex flex-col space-y-4 w-full">
                <a href="mailto:Beshr@shaheenn.online" className="flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors">
                  <Mail className="w-5 h-5 ml-3" />
                  Beshr@shaheenn.online
                </a>
                <a href="tel:+966503481630" className="flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors">
                  <Phone className="w-5 h-5 ml-3" />
                  0503481630
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
