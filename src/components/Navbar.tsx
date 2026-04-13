import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onRegister: () => void;
}

const Navbar = ({ onRegister }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "Highlights", href: "#highlights" },
    { label: "Speakers", href: "#speakers" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/80 backdrop-blur-md border-b border-warm-grey/10">
      <div className="container mx-auto px-4 max-w-6xl flex items-center justify-between h-16">
        <a href="#" className="font-display font-bold text-primary-foreground text-lg">
          Vibrant <span className="gold-text">India</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-sm text-warm-grey hover:text-gold transition">
              {l.label}
            </a>
          ))}
          <button onClick={onRegister} className="gold-gradient px-5 py-2 rounded-full font-body font-semibold text-sm text-charcoal hover:shadow-lg transition">
            Register
          </button>
        </div>

        <button className="md:hidden text-primary-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-charcoal/95 border-t border-warm-grey/10 px-4 pb-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 font-body text-sm text-warm-grey hover:text-gold transition">
              {l.label}
            </a>
          ))}
          <button onClick={() => { onRegister(); setOpen(false); }} className="w-full mt-2 gold-gradient px-5 py-2.5 rounded-full font-body font-semibold text-sm text-charcoal">
            Register
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
