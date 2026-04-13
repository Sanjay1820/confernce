import { motion } from "framer-motion";
import { MessageSquare, Presentation, Play, Handshake, Package } from "lucide-react";

const items = [
  { icon: MessageSquare, title: "Panel Discussions", desc: "Thought-provoking debates on pressing industry topics" },
  { icon: Presentation, title: "Keynote Sessions", desc: "Inspiring talks from world-renowned leaders" },
  { icon: Play, title: "Live Demonstrations", desc: "Hands-on showcases of cutting-edge technology" },
  { icon: Handshake, title: "B2B Networking", desc: "Structured matchmaking for meaningful connections" },
  { icon: Package, title: "Product Showcases", desc: "Exhibition of innovative products & solutions" },
];

const HighlightsSection = () => (
  <section className="py-24 bg-secondary" id="highlights">
    <div className="container mx-auto px-4 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-gold font-body text-sm tracking-widest uppercase">What to Expect</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3">
          Conference <span className="gold-text">Highlights</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1 group"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <item.icon className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
            <p className="text-muted-foreground font-body text-xs">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HighlightsSection;
