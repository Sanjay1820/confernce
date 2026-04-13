import { motion } from "framer-motion";
import { CheckCircle2, Box, Layers, Package, Phone } from "lucide-react";

const segments = [
  {
    id: "raw-materials",
    icon: <Box className="w-8 h-8 text-gold" />,
    title: "Raw Materials",
    items: [
      "Stainless Steel Scrap",
      "Ferro Alloys (Nickel, Chromium)",
      "Billets & Ingots",
    ],
  },
  {
    id: "semi-finished",
    icon: <Layers className="w-8 h-8 text-gold" />,
    title: "Semi-Finished",
    items: [
      "Slabs",
      "Blooms",
      "Hot Rolled Coils (HRC)",
      "Cold Rolled Coils (CRC)",
    ],
  },
  {
    id: "finished-products",
    icon: <Package className="w-8 h-8 text-gold" />,
    title: "Finished Products",
    items: [
      "Stainless Steel Sheets & Plates",
      "Pipes & Tubes",
      "Bars, Rods & Wires",
      "Kitchenware & Utenils",
      "Hotelware & HoReCa Equipment",
    ],
  },
];

const ProductSegmentsSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden" id="product-segments">
      {/* Background elegant accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[80px] -z-10" />

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold font-body text-sm tracking-widest uppercase mb-3 block"
          >
            Categories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground"
          >
            Product <span className="gold-text">Segments</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground mt-4 max-w-2xl mx-auto font-body"
          >
            Explore the diverse spectrum of stainless steel products spanning across three major categories.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {segments.map((segment, index) => (
            <motion.div
              key={segment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-gold/30 hover:shadow-lg transition-all flex flex-col h-full group"
            >
              <div className="w-16 h-16 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                {segment.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">
                {segment.title}
              </h3>
              <ul className="space-y-4 mb-8 flex-grow">
                {segment.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground font-body leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              
              <a
                href={`https://wa.me/919924488938?text=I'm%20interested%20in%20registering%20for%20the%20${encodeURIComponent(segment.title)}%20category.%20Please%20provide%20more%20details.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-auto block text-center bg-gold/10 hover:bg-gold text-gold hover:text-charcoal border border-gold/50 font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-sm hover:shadow-gold/20"
              >
                Register Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* Register Now Call To Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 relative p-1 rounded-2xl gold-gradient overflow-hidden shadow-xl"
        >
          <div className="absolute inset-0 bg-gold/20 animate-pulse" />
          <div className="relative bg-charcoal rounded-xl p-8 md:p-12 flex flex-col items-center gap-8">
            
            <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8">
              <div className="text-center md:text-left text-warm-white">
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-2">Secure Your Spot!</h3>
                <p className="text-warm-grey font-body text-lg">Join the largest network of Stainless Steel Professionals.</p>
              </div>
              
              <a 
                href="https://wa.me/919924488938?text=I'm%20interested%20in%20STAINLESS%20STEEL%20CONFERENCE%202026.%20Please%20share%20registration%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row items-center justify-center gap-3 bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-green-400 via-green-500 to-green-600 hover:from-green-500 hover:to-green-700 text-white px-8 py-4 rounded-full font-bold font-body text-lg whitespace-nowrap transition-all shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:scale-105"
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-6 h-6 animate-bounce" />
                  <span>REGISTER NOW!</span>
                </div>
                <span className="hidden sm:block w-px h-6 bg-white/30" />
                <span className="font-normal text-sm bg-white/20 px-4 py-1.5 rounded-full tracking-wide">+91 99244 88938</span>
              </a>
            </div>

            <div className="w-full h-px bg-white/10 my-2" />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-warm-grey text-sm md:text-base font-body w-full">
              <a href="https://www.vibrantindiafair.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                www.vibrantindiafair.com
              </a>
              <span className="hidden sm:block text-white/30">|</span>
              <a href="mailto:info@vibrantindiafair.com" className="hover:text-gold transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@vibrantindiafair.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductSegmentsSection;
