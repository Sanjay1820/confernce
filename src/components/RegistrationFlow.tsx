import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Shield, Upload, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const categories = [
  {
    id: "ss-manufacturers",
    emoji: "🏭",
    name: "Stainless Steel Manufacturers",
    price: 4999,
    features: ["B2B Matchmaking", "Industry Networking", "Access to Raw Material Suppliers"],
  },
  {
    id: "raw-material-suppliers",
    emoji: "📦",
    name: "Raw Material Suppliers",
    price: 4999,
    features: ["Supplier Directory", "Networking Lounge", "Direct Manufacturer Access"],
  },
  {
    id: "pipe-tube-manufacturers",
    emoji: "🚰",
    name: "Pipe & Tube Manufacturers",
    price: 4999,
    features: ["Industry Specific Meetings", "Panel Discussions", "Exhibition Access"],
  },
  {
    id: "coil-sheet-producers",
    emoji: "🗞️",
    name: "Coil & Sheet Producers",
    price: 4999,
    features: ["Market Trends Seminars", "Global Buyer Connect", "Event Kit & Badge"],
  },
  {
    id: "exporters-importers",
    emoji: "🚢",
    name: "Exporters & Importers",
    price: 4999,
    features: ["Global Networking", "Trade Policy Sessions", "B2B Matchmaking"],
  },
  {
    id: "horeca-kitchenware",
    emoji: "🍽️",
    name: "Horeca & Kitchenware",
    price: 4999,
    features: ["Retailer & Distributor Meet", "Product Showcases", "VIP Networking Lounge"],
  },
];

const steps = ["Select Category", "Your Details", "Payment"];

const RegistrationFlow = () => {
  const [step, setStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", company: "", mobile: "", email: "", city: "", designation: "", category: "" });
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [hasPaid, setHasPaid] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const currentCategory = categories.find((c) => c.id === selectedCategory);

  const scrollToTop = () => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const handleSelectCategory = (id: string) => {
    setSelectedCategory(id);
    setStep(1);
    setTimeout(scrollToTop, 100);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validateForm = () => {
    const { name, company, mobile, email, city, designation, category } = form;
    if (!name.trim() || !company.trim() || !mobile.trim() || !email.trim() || !city.trim() || !designation.trim() || !category) {
      toast.error("Please fill all fields");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email");
      return false;
    }
    if (!/^\d{10}$/.test(mobile)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateForm()) return;
    setStep((s) => s + 1);
    setTimeout(scrollToTop, 100);
  };

  const handleSubmit = () => {
    if (!hasPaid) {
      toast.error("Please confirm payment first");
      return;
    }
    if (!proofFile) {
      toast.error("Please upload payment proof");
      return;
    }
    setSubmitted(true);
    toast.success("Registration submitted successfully!");
  };

  if (submitted) {
    return (
      <section className="py-24 bg-secondary" id="register" ref={sectionRef}>
        <div className="container mx-auto px-4 max-w-lg text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-card rounded-2xl p-10 shadow-lg">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full gold-gradient flex items-center justify-center">
              <Check className="w-10 h-10 text-charcoal" />
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-3">Registration Confirmed!</h2>
            <p className="text-muted-foreground font-body mb-2">Thank you, <strong>{form.name}</strong>.</p>
            <p className="text-muted-foreground font-body mb-6">
              Your registration for <strong>{currentCategory?.name}</strong> has been confirmed. A confirmation will be sent to <strong>{form.email}</strong>.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gold">
              <Shield className="w-4 h-4" /> Verified & Secure Registration
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-secondary" id="register" ref={sectionRef}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <span className="text-gold font-body text-sm tracking-widest uppercase">Join Us</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3">
            Register <span className="gold-text">Now</span>
          </h2>
        </div>

        {/* Progress */}
        <div className="max-w-md mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
            <div className="absolute top-4 left-0 h-0.5 gold-gradient transition-all duration-500" style={{ width: `${(step / (steps.length - 1)) * 100}%` }} />
            {steps.map((label, i) => (
              <div key={label} className="relative z-10 flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-body font-semibold transition-all ${
                  i <= step ? "gold-gradient text-charcoal" : "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`mt-2 text-xs font-body ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky summary */}
        {selectedCategory && step > 0 && (
          <div className="max-w-2xl mx-auto mb-8 glass-card rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{currentCategory?.emoji}</span>
              <div>
                <p className="font-body font-semibold text-foreground text-sm">{currentCategory?.name}</p>
                <p className="text-muted-foreground text-xs font-body">Selected Category</p>
              </div>
            </div>
            <p className="font-display font-bold text-xl gold-text">₹{currentCategory?.price?.toLocaleString("en-IN")}</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 0: Category Selection */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className={`relative bg-card rounded-2xl p-6 border-2 transition-all hover:shadow-lg cursor-pointer flex flex-col h-full ${
                    category.popular ? "border-gold shadow-md" : "border-transparent hover:border-gold/30"
                  }`}
                  onClick={() => handleSelectCategory(category.id)}
                >
                  {category.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 gold-gradient px-4 py-1 rounded-full text-xs font-body font-semibold text-charcoal">
                      Most Popular
                    </div>
                  )}
                  <div className="text-center mb-4">
                    <span className="text-4xl">{category.emoji}</span>
                    <h3 className="font-display font-bold text-xl text-foreground mt-2">{category.name}</h3>
                    <p className="font-display font-bold text-3xl gold-text mt-1">₹{category.price.toLocaleString("en-IN")}</p>
                    <p className="text-muted-foreground text-xs font-body">per registration</p>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {category.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm font-body text-foreground">
                        <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full mt-auto py-3 rounded-full font-body font-semibold text-sm transition-all ${
                    category.popular
                      ? "gold-gradient text-charcoal hover:shadow-lg"
                      : "border-2 border-gold text-gold hover:bg-gold/10"
                  }`}>
                    Select Category
                  </button>
                </div>
              ))}
            </motion.div>
          )}

          {/* Step 1: Form */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="max-w-2xl mx-auto bg-card rounded-2xl p-8 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "name", label: "Full Name", placeholder: "John Doe", type: "text" },
                  { name: "company", label: "Company Name", placeholder: "Acme Corp", type: "text" },
                  { name: "mobile", label: "Mobile Number", placeholder: "9876543210", type: "text" },
                  { name: "email", label: "Email Address", placeholder: "john@acme.com", type: "text" },
                  { name: "city", label: "City", placeholder: "Mumbai", type: "text" },
                  { name: "designation", label: "Designation", placeholder: "CEO", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-body font-medium text-foreground mb-1.5">{field.label} *</label>
                    <input
                      name={field.name}
                      type={field.type}
                      value={form[field.name as keyof typeof form] as string}
                      onChange={handleFormChange}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/40 transition"
                    />
                  </div>
                ))}
                
                {/* Category Dropdown */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-body font-medium text-foreground mb-1.5">Business Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={(e: unknown) => handleFormChange(e as React.ChangeEvent<HTMLInputElement>)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/40 transition appearance-none"
                  >
                    <option value="" disabled>Select your category</option>
                    <option value="Stainless Steel Manufacturers">Stainless Steel Manufacturers</option>
                    <option value="Raw Material Suppliers">Raw Material Suppliers</option>
                    <option value="Pipe & Tube Manufacturers">Pipe & Tube Manufacturers</option>
                    <option value="Coil & Sheet Producers">Coil & Sheet Producers</option>
                    <option value="Exporters & Importers">Exporters & Importers</option>
                    <option value="Horeca & Kitchenware Industry Leaders">Horeca & Kitchenware Industry Leaders</option>
                    <option value="Raw Materials">Raw Materials</option>
                    <option value="Semi-Finished Products">Semi-Finished Products</option>
                    <option value="Finished Products">Finished Products</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button onClick={() => { setStep(0); scrollToTop(); }} className="flex items-center gap-2 px-6 py-3 rounded-full border border-border font-body text-sm text-muted-foreground hover:text-foreground transition">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={handleNext} className="flex-1 gold-gradient py-3 rounded-full font-body font-semibold text-charcoal hover:shadow-lg transition">
                  Continue to Payment
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="max-w-2xl mx-auto">
              <div className="bg-card rounded-2xl p-8 shadow-sm mb-6">
                <h3 className="font-display font-bold text-xl text-foreground mb-6 text-center">Scan & Pay</h3>
                <div className="flex flex-col items-center">
                  {/* QR placeholder */}
                  <div className="w-52 h-52 bg-foreground rounded-xl flex items-center justify-center mb-4">
                    <div className="w-44 h-44 bg-primary-foreground rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <p className="font-body text-xs text-muted-foreground mb-1">UPI QR Code</p>
                        <p className="font-display font-bold text-2xl text-foreground">₹{currentCategory?.price?.toLocaleString("en-IN")}</p>
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-sm text-muted-foreground mb-1">UPI ID: <strong className="text-foreground">vibrantindia@upi</strong></p>
                  <p className="font-body text-lg font-semibold text-foreground">
                    Pay <span className="gold-text">₹{currentCategory?.price?.toLocaleString("en-IN")}</span>
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => setHasPaid(true)}
                    className={`w-full py-3 rounded-full font-body font-semibold text-sm transition-all ${
                      hasPaid
                        ? "bg-green-50 text-green-700 border-2 border-green-300"
                        : "border-2 border-gold text-gold hover:bg-gold/10"
                    }`}
                  >
                    {hasPaid ? "✓ Payment Confirmed" : "I Have Paid"}
                  </button>
                </div>
              </div>

              {/* Upload */}
              <div className="bg-card rounded-2xl p-8 shadow-sm mb-6">
                <h3 className="font-display font-bold text-lg text-foreground mb-4">Upload Payment Proof *</h3>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-8 cursor-pointer hover:border-gold/40 transition group">
                  <Upload className="w-8 h-8 text-muted-foreground group-hover:text-gold transition mb-2" />
                  <p className="font-body text-sm text-muted-foreground">
                    {proofFile ? proofFile.name : "Click to upload screenshot"}
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-6 mb-6 text-xs font-body text-muted-foreground">
                <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-gold" /> Secure Payment</span>
                <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-gold" /> Verified Event</span>
              </div>

              <div className="flex gap-3">
                <button onClick={() => { setStep(1); scrollToTop(); }} className="flex items-center gap-2 px-6 py-3 rounded-full border border-border font-body text-sm text-muted-foreground hover:text-foreground transition">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 gold-gradient py-3 rounded-full font-body font-semibold text-charcoal hover:shadow-lg transition disabled:opacity-50"
                  disabled={!hasPaid || !proofFile}
                >
                  Confirm Registration
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RegistrationFlow;
