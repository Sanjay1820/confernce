import { motion } from "framer-motion";
import { Users, Lightbulb, Mic, TrendingUp } from "lucide-react";

const highlights = [
  { icon: Users, title: "Networking Opportunities", desc: "Connect with 2000+ industry leaders and decision makers" },
  { icon: Lightbulb, title: "Industry Insights", desc: "Gain actionable intelligence from 50+ expert sessions" },
  { icon: Mic, title: "Expert Speakers", desc: "Learn from globally acclaimed thought leaders" },
  { icon: TrendingUp, title: "Business Growth", desc: "Discover partnerships that accelerate your growth" },
];

const AboutSection = () => {
  return (
    <section className="py-24 bg-background" id="about">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-body text-sm tracking-widest uppercase">About the Conference</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3 mb-6">
            Shaping India's Future,<br />
            <span className="gold-text">Together</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto text-lg leading-relaxed">
            Vibrant India Conference 2026 brings together visionary entrepreneurs,
            policymakers, and innovators for three transformative days of dialogue,
            discovery, and dealmaking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-charcoal" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
