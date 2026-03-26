import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { motion } from "framer-motion";
import { ChevronDown, MapPin, Phone, Clock, Star, Users, Scissors, Calendar, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Link } from "wouter";

/**
 * Cinematic Noir Design System
 * - Deep black background (oklch(0.08 0 0)) with warm gold accents (oklch(0.85 0.15 40))
 * - Bodoni Moda serif for headings, Inter sans-serif for body
 * - Smooth animations, parallax effects, cinematic overlays
 * - Premium, sophisticated aesthetic with high contrast
 */

export default function Home() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [hoveredBarber, setHoveredBarber] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("book") === "true") {
      setIsBookingModalOpen(true);
      // Clean up the URL to prevent reopening on refresh
      window.history.replaceState({}, '', '/');
    }
  }, []);

  const openBookingModal = () => {
    setIsBookingModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
    viewport: { once: true, margin: "0px 0px -100px 0px" },
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <BookingModal open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen} />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[rgba(0,0,0,0.4)] backdrop-blur-md border-b border-[rgba(212,165,116,0.2)]">
        <div className="container flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-2xl text-gold z-50" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}
          >
            Vintage Barbershop
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Services", "Team", "Gallery", "Contact"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ color: "#d4a574" }}
                className="text-sm font-medium text-[rgba(255,255,255,0.7)] hover:text-gold transition-colors"
              >
                {item}
              </motion.a>
            ))}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={openBookingModal}
                className="bg-gold hover:bg-gold/90 text-black font-semibold px-6 py-5 glow-gold"
              >
                <span className="hidden sm:inline">Book Now</span>
                <Calendar className="sm:hidden w-5 h-5 text-black" />
              </Button>
            </motion.div>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="md:hidden flex items-center gap-4 z-50">
            <button 
              className="text-gold p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-background/95 backdrop-blur-md border-b border-[rgba(212,165,116,0.2)]"
            >
              <div className="container py-6 flex flex-col gap-6">
                {["Services", "Team", "Gallery", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={closeMobileMenu}
                    className="text-lg font-medium text-[rgba(255,255,255,0.8)] hover:text-gold transition-colors"
                  >
                    {item}
                  </a>
                ))}
                <Button
                  onClick={openBookingModal}
                  className="bg-gold hover:bg-gold/90 text-black font-semibold py-6 text-lg glow-gold w-full mt-4"
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image with Parallax */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0"
        >
          {/* IMAGE: Replace /images/hero/hero-bg.webp with your own image file */}
          <img
            src="/images/hero/hero-bg.webp"
            alt="Barber performing fade"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 cinematic-overlay" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 container text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-8xl text-gold mb-6 leading-tight" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>
              Where Classic<br />Meets Precision
            </h1>
            <p className="text-xl md:text-2xl text-[rgba(255,255,255,0.9)] mb-12 max-w-2xl mx-auto font-light">
              Timeless cuts. Modern style. Premium experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={openBookingModal}
                  size="lg"
                  className="bg-gold hover:bg-gold/90 text-black font-semibold px-8 py-6 text-lg glow-gold"
                >
                  Book Appointment
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  size="lg"
                  variant="outline"
                  className="border-gold text-gold hover:bg-[rgba(212,165,116,0.1)] px-8 py-6 text-lg"
                >
                  Visit Us
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <ChevronDown className="text-gold" size={32} />
        </motion.div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />
      
      {/* About Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container">
          <motion.div
            {...fadeInUp}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-5xl text-gold mb-8" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>
                Crafted Excellence
              </h2>
              <p className="text-lg text-[rgba(255,255,255,0.8)] mb-6 leading-relaxed">
                Since opening our doors, Vintage Barbershop has been a sanctuary for those who appreciate the art of the perfect cut. Our skilled barbers blend traditional barbershop heritage with modern precision techniques.
              </p>
              <p className="text-lg text-[rgba(255,255,255,0.8)] mb-8 leading-relaxed">
                We believe in creating more than just haircuts—we create experiences. Every visit is an opportunity to feel the warmth of our community, the expertise of our craft, and the premium quality we bring to every detail.
              </p>
              <div className="space-y-4">
                {[
                  "Expert barbers with years of experience",
                  "Premium grooming products",
                  "Comfortable, welcoming atmosphere",
                  "Fast, efficient service",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-2 h-2 bg-gold rounded-full" />
                    <span className="text-[rgba(255,255,255,0.8)]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* IMAGE: Replace /images/about/about-image.webp with your own image file */}
              <img
                src="/images/about/about-image.webp"
                alt="Barbershop interior"
                className="w-full rounded-lg shadow-cinematic"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-lg -z-10" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />

      {/* Services Section */}
      <section id="services" className="py-12 md:py-24 bg-background">
        <div className="container">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>Our Services</h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)]">Premium grooming crafted to perfection</p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                id: "fades",
                title: "Precision Fades",
                description: "Clean, sharp fades with attention to detail. From high fades to skin fades, we master every technique.",
                icon: Scissors,
              },
              {
                id: "beards",
                title: "Beard Trims",
                description: "Expert beard shaping and grooming. We'll sculpt your beard to complement your style perfectly.",
                icon: Scissors,
              },
              {
                id: "lineups",
                title: "Line-ups & Details",
                description: "Crisp edge work and detailed line-ups. Precision grooming that defines your look.",
                icon: Scissors,
              },
              {
                id: "haircuts",
                title: "Classic Haircuts",
                description: "Timeless cuts executed with modern precision. From pompadours to modern styles.",
                icon: Scissors,
              },
              {
                id: "shaves",
                title: "Straight Razor Shaves",
                description: "Traditional hot shaves with premium products. A luxurious grooming experience.",
                icon: Scissors,
              },
              {
                id: "styling",
                title: "Styling & Products",
                description: "Professional styling with premium grooming products to keep your look fresh.",
                icon: Scissors,
              },
            ].map((service) => (
              <motion.div
                key={service.id}
                variants={staggerItem}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className="relative group"
              >
                <div className="bg-card/50 border border-[rgba(212,165,116,0.2)] rounded-lg p-8 h-full transition-all duration-300 hover:border-[rgba(212,165,116,0.5)] hover:bg-card/80">
                  <div className="mb-6">
                    <div className="w-12 h-12 bg-[rgba(212,165,116,0.2)] rounded-lg flex items-center justify-center group-hover:bg-[rgba(212,165,116,0.4)] transition-colors">
                      <service.icon className="text-gold" size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl text-gold mb-3" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>{service.title}</h3>
                  <p className="text-[rgba(255,255,255,0.7)] leading-relaxed">{service.description}</p>
                  {hoveredService === service.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 pt-6 border-t border-[rgba(212,165,116,0.2)]"
                    >
                      <Link href={`/services#${service.id}`}>
                        <Button
                          size="sm"
                          className="bg-[rgba(212,165,116,0.2)] hover:bg-[rgba(212,165,116,0.4)] text-gold border border-[rgba(212,165,116,0.5)] cursor-pointer"
                        >
                          Learn More
                        </Button>
                      </Link>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />

      {/* Testimonials Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-background to-card/20">
        <div className="container">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>What Our Clients Say</h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)]">
              Customers love our atmosphere and skilled barbers—especially for clean fades and detailed cuts
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              {
                name: "Marcus Johnson",
                text: "Best fades in the city. The attention to detail is incredible. Every time I leave, I feel like a new man.",
                rating: 5,
              },
              {
                name: "David Chen",
                text: "The atmosphere is perfect—nostalgic but modern. Fast service and professional barbers. Highly recommend!",
                rating: 5,
              },
              {
                name: "James Rodriguez",
                text: "Great experience overall. The team is friendly and skilled. I always get compliments on my cuts.",
                rating: 5,
              },
              {
                name: "Alex Thompson",
                text: "Consistent quality and a welcoming vibe. I've been coming here for months and never disappointed.",
                rating: 5,
              },
              {
                name: "Chris Williams",
                text: "Premium service at fair prices. The barbers really know their craft. Worth every penny.",
                rating: 5,
              },
              {
                name: "Michael Davis",
                text: "Fantastic place. The straight razor shave is an experience in itself. Highly skilled barbers.",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="bg-card/50 border border-[rgba(212,165,116,0.2)] rounded-lg p-8 hover:border-[rgba(212,165,116,0.5)] transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-[rgba(255,255,255,0.8)] mb-6 italic">"{testimonial.text}"</p>
                <p className="text-gold" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>{testimonial.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />

      {/* Team Section */}
      <section id="team" className="py-12 md:py-24 bg-background">
        <div className="container">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>Meet Our Barbers</h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)]">Skilled craftsmen dedicated to your perfect cut</p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { name: "Carlos", specialty: "Master Fades", experience: "12 years", img: "/images/team/barber-carlos.webp" },
              { name: "Gino", specialty: "Beard Artistry", experience: "10 years", img: "/images/team/barber-gino.webp" },
              { name: "Jay", specialty: "Classic Cuts", experience: "8 years", img: "/images/team/barber-jay.webp" },
              { name: "Scott", specialty: "Straight Razors", experience: "15 years", img: "/images/team/barber-scott.webp" },
            ].map((barber, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                onMouseEnter={() => setHoveredBarber(barber.name)}
                onMouseLeave={() => setHoveredBarber(null)}
                className="text-center"
              >
                <motion.div
                  animate={hoveredBarber === barber.name ? { scale: 1.05 } : { scale: 1 }}
                  className="bg-gradient-to-b from-card/50 to-card/20 border border-[rgba(212,165,116,0.2)] rounded-lg p-8 mb-6 hover:border-[rgba(212,165,116,0.5)] transition-all"
                >
                  {/* IMAGE: Replace /images/team/barber-[name].webp with your own image file */}
                  <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-gold/10 rounded-full overflow-hidden">
                    <img 
                      src={barber.img} 
                      alt={barber.name} 
                      className="w-full h-full object-cover absolute inset-0 z-10" 
                      onError={(e) => e.currentTarget.style.display = 'none'} 
                    />
                    <Users className="text-gold z-0" size={40} />
                  </div>
                  <h3 className="text-2xl text-gold mb-2" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>{barber.name}</h3>
                  <p className="text-[rgba(255,255,255,0.7)] mb-2">{barber.specialty}</p>
                  <p className="text-sm text-[rgba(255,255,255,0.5)]">{barber.experience} experience</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />

      {/* Gallery Section */}
      <section id="gallery" className="py-12 md:py-24 bg-gradient-to-b from-background to-card/20">
        <div className="container">
          <motion.div
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-5xl text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>Gallery</h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)]">Showcase of our finest work</p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                img: "/images/gallery/gallery-1.webp",
                title: "Precision Fade",
              },
              {
                img: "/images/gallery/gallery-2.webp",
                title: "Premium Tools",
              },
              {
                img: "/images/gallery/gallery-3.webp",
                title: "Shop Interior",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ scale: 1.05 }}
                className="relative group overflow-hidden rounded-lg"
              >
                {/* IMAGE: Replace /images/gallery/gallery-[num].webp with your own image file */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 cinematic-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-6">
                  <h3 className="text-xl text-gold" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />

      {/* CTA Section */}
      <section className="py-16 md:py-32 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,165,116,0.15)_0,transparent_70%)]" />
        <div className="container text-center relative z-10">
          <motion.div
            {...fadeInUp}
            className="border border-[rgba(212,165,116,0.5)] shadow-[0_0_40px_rgba(212,165,116,0.2)] bg-card/60 rounded-3xl p-8 md:p-16 max-w-4xl mx-auto backdrop-blur-md"
          >
            <h2 className="text-5xl text-gold mb-6" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>Get Fresh Today</h2>
            <p className="text-xl text-[rgba(255,255,255,0.8)] mb-12 max-w-2xl mx-auto">
              Experience the perfect blend of vintage charm and modern precision
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={openBookingModal}
                size="lg"
                className="bg-gold hover:bg-gold/90 text-black font-semibold px-10 py-7 text-lg glow-gold-strong"
              >
                Book Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(212,165,116,0.3)] to-transparent" />

      {/* Location & Contact Section */}
      <section id="contact" className="py-12 md:py-24 bg-background">
        <div className="container">
          <motion.div
            {...fadeInUp}
            className="grid md:grid-cols-2 gap-12"
          >
            <div>
              <h2 className="text-5xl text-gold mb-8" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>Visit Us</h2>
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex gap-4"
                >
                  <MapPin className="text-gold flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-gold mb-2" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>Address</h3>
                    <p className="text-[rgba(255,255,255,0.8)]">110 W 5th St, Dayton, OH 45402, United States</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex gap-4"
                >
                  <Phone className="text-gold flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-gold mb-2" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>Phone</h3>
                    <p className="text-[rgba(255,255,255,0.8)]">(937) 555-0123</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-4"
                >
                  <Clock className="text-gold flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-gold mb-2" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>Hours</h3>
                    <p className="text-[rgba(255,255,255,0.8)]">Monday - Friday: 9:00 AM - 7:00 PM</p>
                    <p className="text-[rgba(255,255,255,0.8)]">Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-[rgba(255,255,255,0.8)]">Sunday: Closed</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-lg overflow-hidden h-96 border border-[rgba(212,165,116,0.2)]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3063.8920314850287!2d-84.27123!3d39.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8841a1b1b1b1b1b1%3A0x1b1b1b1b1b1b1b1b!2s110%20W%205th%20St%2C%20Dayton%2C%20OH%2045402!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-[rgba(212,165,116,0.2)] py-12 md:py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
          >
            <div>
              <h3 className="text-xl text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}>Vintage Barbershop</h3>
              <p className="text-[rgba(255,255,255,0.7)]">Where classic meets precision. Premium grooming since day one.</p>
            </div>
            <div>
              <h4 className="text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>Quick Links</h4>
              <ul className="space-y-2 text-[rgba(255,255,255,0.7)]">
                <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
                <li><a href="#team" className="hover:text-gold transition-colors">Our Team</a></li>
                <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
                <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gold mb-4" style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 600 }}>Follow Us</h4>
              <div className="flex gap-4">
                {["Instagram", "Facebook", "Twitter"].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ color: "#d4a574" }}
                    className="text-[rgba(255,255,255,0.7)] hover:text-gold transition-colors"
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
          <div className="border-t border-[rgba(212,165,116,0.2)] pt-8 text-center text-[rgba(255,255,255,0.5)]">
            <p>&copy; 2026 Vintage Barbershop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
