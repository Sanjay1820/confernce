const Footer = () => (
  <footer className="py-12 bg-charcoal">
    <div className="container mx-auto px-4 max-w-6xl text-center">
      <h3 className="font-display font-bold text-2xl text-primary-foreground mb-2">
        Vibrant India <span className="gold-text">Conference 2026</span>
      </h3>
      <p className="text-warm-grey font-body text-sm mb-6">Where Industry Leaders Connect & Innovate</p>
      <div className="flex items-center justify-center gap-6 text-warm-grey font-body text-xs">
        <span>15–17 September 2026</span>
        <span className="w-px h-4 bg-warm-grey/30" />
        <span>Jio World Centre, Mumbai</span>
      </div>
      <div className="mt-8 pt-6 border-t border-warm-grey/20 text-warm-grey/60 font-body text-xs">
        © 2026 Vibrant India Conference. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
