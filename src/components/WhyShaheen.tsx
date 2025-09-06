import { Clock, Shield, Headphones, Monitor, Settings, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { copy } from "@/data/copy";

interface WhyShaheenProps {
  lang?: "ar" | "en";
}

const WhyShaheen = ({ lang = "ar" }: WhyShaheenProps) => {
  const icons = [Monitor, Settings, Zap, Shield, Clock, Headphones];
  const title = lang === 'ar' ? copy.why.titleAR : copy.why.titleEN;
  const bullets = lang === 'ar' ? copy.why.bulletsAR : copy.why.bulletsEN;

  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bullets.map((bullet, index) => {
            const Icon = icons[index] || Monitor;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 text-center hover:scale-105 transition-all duration-300"
              >
                <Icon className="w-8 h-8 mx-auto mb-4 text-cyan-400" />
                <p className="text-slate-300 font-medium leading-relaxed">{bullet}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyShaheen;