import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";

const serviceCategories = [
  {
    id: "fades",
    title: "PRECISION FADES",
    items: [
      { name: "Skin Fade", price: "$35", desc: "Blended all the way down to the skin for a clean, sharp finish." },
      { name: "Low Fade", price: "$30", desc: "Subtle taper starting just above the ear for a natural look." },
      { name: "Mid Fade", price: "$30", desc: "A balanced fade starting at the temples, versatile and classic." },
      { name: "High Fade", price: "$32", desc: "Bold contrast fade sitting high on the sides for a modern edge." },
    ],
  },
  {
    id: "beards",
    title: "BEARD TRIMS",
    items: [
      { name: "Beard Shape Up", price: "$20", desc: "Crisp lines and defined edges to frame your face perfectly." },
      { name: "Full Beard Trim", price: "$25", desc: "Even length and shape maintained throughout the full beard." },
      { name: "Beard & Mustache Combo", price: "$28", desc: "Complete beard and mustache grooming in one session." },
    ],
  },
  {
    id: "lineups",
    title: "LINE-UPS & DETAILS",
    items: [
      { name: "Hairline Shape Up", price: "$15", desc: "Razor-sharp hairline definition for a polished look." },
      { name: "Edge Up (Full)", price: "$20", desc: "Full perimeter cleanup including temples, hairline and neck." },
      { name: "Neck Cleanup", price: "$10", desc: "Smooth and clean neckline between full appointment visits." },
    ],
  },
  {
    id: "haircuts",
    title: "CLASSIC HAIRCUTS",
    items: [
      { name: "Regular Haircut", price: "$25", desc: "Timeless cut tailored to your preferred length and style." },
      { name: "Scissor Cut", price: "$30", desc: "Texture and movement crafted entirely with shears, no clippers." },
      { name: "Kids Cut (under 12)", price: "$18", desc: "Patient, gentle cuts in a relaxed and friendly environment." },
    ],
  },
  {
    id: "shaves",
    title: "STRAIGHT RAZOR SHAVES",
    items: [
      { name: "Traditional Hot Towel Shave", price: "$40", desc: "A luxurious ritual with hot towels, lather and a straight razor for the closest shave possible." },
      { name: "Head Shave", price: "$45", desc: "Full head razor shave leaving your scalp smooth and clean." },
      { name: "Shave & Fade Combo", price: "$65", desc: "The ultimate groom — a full fade paired with a straight razor shave." },
    ],
  },
  {
    id: "styling",
    title: "STYLING & PRODUCTS",
    items: [
      { name: "Blowout & Style", price: "$25", desc: "Blow dry and hand-styled finish using premium products." },
      { name: "In-shop Product Application", price: "$10", desc: "Let your barber apply and style with our in-house product line." },
    ],
  },
];

export default function Services() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
    viewport: { once: true, margin: "0px 0px -50px 0px" },
  };

  return (
    <div className="min-h-screen bg-background text-foreground dark py-12 md:py-24">
      <div className="container max-w-4xl mx-auto px-4 relative">
        <div className="mb-12">
          <Link href="/">
            <Button variant="ghost" className="text-gold hover:bg-[rgba(212,165,116,0.1)] hover:text-gold flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>
            Our Services
          </h1>
          <p className="text-xl text-[rgba(255,255,255,0.7)] font-light">
            Premium grooming crafted to perfection.
          </p>
        </motion.div>

        <div className="space-y-12">
          {serviceCategories.map((category, index) => (
            <motion.section
              key={category.id}
              id={category.id}
              {...fadeInUp}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-card/40 border border-[rgba(212,165,116,0.2)] rounded-lg p-8 md:p-12 shadow-cinematic hover:border-[rgba(212,165,116,0.4)] transition-colors scroll-mt-24"
            >
              <h2 className="text-3xl text-gold mb-8 border-b border-[rgba(212,165,116,0.2)] pb-4 tracking-wide" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>
                {category.title}
              </h2>
              
              <div className="flex flex-col gap-6">
                {category.items.map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between group">
                      <span className="text-lg md:text-xl text-[rgba(255,255,255,0.9)] font-medium group-hover:text-gold transition-colors">
                        {item.name}
                      </span>
                      <div className="flex-1 border-b border-dashed border-[rgba(212,165,116,0.3)] mx-4 relative top-1 group-hover:border-[rgba(212,165,116,0.6)] transition-colors"></div>
                      <span className="text-xl text-gold" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-[rgba(255,255,255,0.5)] font-light" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link href="/?book=true">
                  <Button className="w-full bg-gold hover:bg-gold/90 text-black font-semibold py-6 text-lg glow-gold transition-all duration-300 shadow-cinematic">
                    Book Now
                  </Button>
                </Link>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
