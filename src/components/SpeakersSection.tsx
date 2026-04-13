import { motion } from "framer-motion";
import speaker1 from "@/assets/speaker-1.jpg";
import speaker2 from "@/assets/speaker-2.jpg";
import speaker3 from "@/assets/speaker-3.jpg";
import speaker4 from "@/assets/speaker-4.jpg";

const speakers = [
  { name: "Rajesh Mehta", role: "CEO, InnoTech Solutions", image: speaker1 },
  { name: "Priya Sharma", role: "MD, Global Ventures India", image: speaker2 },
  { name: "Arjun Kapoor", role: "Founder, NexGen Labs", image: speaker3 },
  { name: "Ananya Desai", role: "VP Strategy, Tata Digital", image: speaker4 },
];

const SpeakersSection = () => (
  <section className="py-24 bg-background" id="speakers">
    <div className="container mx-auto px-4 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-gold font-body text-sm tracking-widest uppercase">Meet the Experts</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3">
          Featured <span className="gold-text">Speakers</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {speakers.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4]">
              <img
                src={s.image}
                alt={s.name}
                loading="lazy"
                width={512}
                height={512}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="font-display font-semibold text-foreground text-lg">{s.name}</h3>
            <p className="text-muted-foreground font-body text-sm">{s.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SpeakersSection;
