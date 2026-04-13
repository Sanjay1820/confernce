import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-conference.jpg";

interface HeroSectionProps {
  onRegister: () => void;
}

const HeroSection = ({ onRegister }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Vibrant India Conference 2026 venue"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-block mb-6 px-4 py-1.5 border border-gold/40 rounded-full">
            <span className="text-gold text-sm font-body tracking-widest uppercase">
              India's Premier Business Summit
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-primary-foreground leading-tight mb-6">
            Vibrant India
            <span className="block gold-text">Conference 2026</span>
          </h1>

          <p className="text-lg md:text-xl text-warm-grey font-body font-light max-w-2xl mx-auto mb-8">
            Where Industry Leaders Connect & Innovate
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 text-warm-grey font-body">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-gold" />
              <span>15–17 September 2026</span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-warm-grey/30" />
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold" />
              <span>Jio World Centre, Mumbai</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={onRegister}
            className="gold-gradient px-10 py-4 rounded-full text-charcoal font-body font-semibold text-lg tracking-wide shadow-lg hover:shadow-xl transition-shadow"
          >
            Register Now
          </motion.button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
