import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, 
  ChevronRight, Sofa, Utensils, 
  Wrench, Briefcase, Instagram, 
  Facebook, ArrowUpRight, CheckCircle,
  Truck, ShieldCheck, Ruler, Quote
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', id: '#about' },
    { name: 'Services', id: '#services' },
    { name: 'Portfolio', id: '#portfolio' },
    { name: 'Contact', id: '#contact' }
  ];

  return (
    <nav className={`glass-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="logo">VISTA <span>INTERIO</span></a>
        
        <div className="nav-links">
          {navLinks.map(link => (
            <a key={link.name} href={link.id} className="nav-link">{link.name}</a>
          ))}
        </div>

        <button className="btn btn-primary nav-btn">
          Enquire Now
        </button>

        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu"
          >
            {navLinks.map(link => (
              <a key={link.name} href={link.id} onClick={() => setMobileMenu(false)}>{link.name}</a>
            ))}
            <button className="btn btn-primary mt-4">Enquire Now</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="hero">
    <div className="hero-video-placeholder">
       <img src="/img/WhatsApp Image 2026-04-05 at 18.57.41.jpeg" alt="Luxury Portfolio" />
       <div className="hero-overlay"></div>
    </div>
    <div className="container">
      <div className="hero-content">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="subtitle">Udaipur's Finest Craftsmanship</span>
          <h1>ELEGANCE IN <span>Bespoke</span> DESIGN</h1>
          <p>Factory-fresh premium furniture tailored to your lifestyle. We bring precision-cut excellence and artisanal furniture from Udaipur to your home.</p>
          <div className="hero-btns">
            <a href="#portfolio" className="btn btn-primary">View Collection</a>
            <a href="#contact" className="btn btn-outline" style={{ border: '1px solid white', color: 'white' }}>Get Quotation</a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="stats-section">
    <div className="container">
      <div className="stats-grid">
        <div className="stat-item">
          <h2>10+</h2>
          <p>Years of Experience</p>
        </div>
        <div className="stat-item">
          <h2>500+</h2>
          <p>Completed Projects</p>
        </div>
        <div className="stat-item">
          <h2>100%</h2>
          <p>Custom Made</p>
        </div>
        <div className="stat-item">
          <h2>Udaipur</h2>
          <p>Local Manufacturing</p>
        </div>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, desc, img, items }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="feature-card"
  >
    <div className="card-img">
      <img src={img} alt={title} />
    </div>
    <div className="card-info">
      <div className="icon-box"><Icon size={24} /></div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <ul>
        {items.map((item, i) => <li key={i}><CheckCircle size={14} className="primary" /> {item}</li>)}
      </ul>
    </div>
  </motion.div>
);

const Services = () => (
    <>
  <section id="services" className="services-section">
    <div className="container">
      <div className="section-title">
        <span>Our Expertise</span>
        <h2>Precision & Artistry</h2>
      </div>

      <div className="features-grid">
        <FeatureCard 
          icon={Sofa}
          title="Living Luxury"
          desc="Bespoke comfort for your main social spaces."
          img="/img/WhatsApp Image 2026-04-05 at 18.57.43.jpeg"
          items={["Custom Sofa Sets", "Artistic TV Units", "Center Tables"]}
        />
        <FeatureCard 
          icon={Wrench}
          title="Modular Excellence"
          desc="Smart storage meets premium aesthetics."
          img="/img/WhatsApp Image 2026-04-05 at 18.58.07 (1).jpeg"
          items={["Modular Kitchens", "Sliding Wardrobes", "Smart Drawers"]}
        />
        <FeatureCard 
          icon={Briefcase}
          title="Office Ergonomics"
          desc="Professional setups for peak productivity."
          img="/img/WhatsApp Image 2026-04-05 at 18.58.11 (1).jpeg"
          items={["Conference Tables", "Executive Desks", "Workstations"]}
        />
      </div>
    </div>
  </section>

  <section className="comparison-section bg-accent">
      <div className="container">
          <div className="section-title">
               <span>TRANSFORMATIONS</span>
               <h2>Factory to Living Room</h2>
          </div>
          <div className="comparison-grid">
              <div className="comp-item">
                  <div className="comp-label">Raw Material</div>
                  <img src="/img/WhatsApp Image 2026-04-05 at 18.58.14.jpeg" alt="Before" />
              </div>
              <div className="comp-item">
                   <div className="comp-label">Finished Masterpiece</div>
                   <img src="/img/WhatsApp Image 2026-04-05 at 18.57.41.jpeg" alt="After" />
              </div>
          </div>
      </div>
  </section>
  </>
);

const Portfolio = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const [showAll, setShowAll] = useState(false);
  
  // Selection of some uploaded images - now including a wider sample
  const images = [
    "/img/WhatsApp Image 2026-04-05 at 18.57.42.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.44.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.45.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.46.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.47.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.48.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.50.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.51.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.57.52.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.00.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.02.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.04.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.05.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.06.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.07.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.09.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.11.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.13.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.15.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.17.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.18.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.19.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.20.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.21.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.22.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.23.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.24.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.25.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.26.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.27.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.28.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.29.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.30.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.31.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.32.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.33.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.34.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.35.jpeg",
    "/img/WhatsApp Image 2026-04-05 at 18.58.36.jpeg",
    "/img/sofa.png",
    "/img/kitchen.png",
    "/img/dining.png",
    "/img/office.png"
  ];

  const visibleImages = showAll ? images : images.slice(0, 12);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span>Gallery</span>
            <h2>Our Latest Creations</h2>
          </div>
          {!showAll && (
            <button className="btn btn-outline" onClick={() => setShowAll(true)}>
              View All Images
            </button>
          )}
        </div>
        
        <div className="portfolio-masonry">
          {visibleImages.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i % 4 * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImg(img)}
              className="portfolio-item"
            >
              <img src={img} alt={`Project ${i}`} loading="lazy" />
              <div className="p-overlay">
                <ArrowUpRight size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        {showAll && (
            <div className="text-center mt-10">
                <button className="btn btn-outline" onClick={() => setShowAll(false)}>
                    Show Less
                </button>
            </div>
        )}
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="lightbox"
          >
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={selectedImg} 
              alt="Project Full View" 
            />
            <button className="close-btn"><X size={32} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const WhyChooseUs = () => {
    const reasons = [
        { icon: Ruler, title: "Custom Measurements", desc: "Every piece is designed to fit your room perfectly." },
        { icon: ShieldCheck, title: "Premium Material", desc: "We use high-grade Wood, Veneer, and high-tensile Hardware." },
        { icon: Truck, title: "Locally Made", desc: "Factory direct from Udaipur, ensuring fast delivery and better quality." }
    ];

    return (
        <section className="why-us bg-dark">
            <div className="container">
                <div className="why-grid">
                    <div className="why-text">
                        <span>Why Vista Interio?</span>
                        <h2>The Standard of Quality</h2>
                        <div className="reasons-list">
                            {reasons.map((r, i) => (
                                <div key={i} className="reason-item">
                                    <div className="reason-icon"><r.icon size={20} /></div>
                                    <div>
                                        <h4>{r.title}</h4>
                                        <p>{r.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="why-img">
                        <img src="/img/WhatsApp Image 2026-04-05 at 18.57.55.jpeg" alt="Quality Craftsmanship" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="container">
      <div className="contact-wrapper">
        <div className="contact-info">
          <h2>Crafting Your <span>Interior Dreams</span>.</h2>
          <p>Reach out for a site visit or a custom design consultation from Udaipur's leading furniture specialists.</p>
          
          <div className="info-items">
            <div className="info-item">
              <Phone className="primary" size={24} />
              <div>
                <span>Call Us</span>
                <p>+91 - 7976694471</p>
              </div>
            </div>
            <div className="info-item">
              <Mail className="primary" size={24} />
              <div>
                <span>Email Us</span>
                <p>Info.VistaInterio@gmail.com</p>
              </div>
            </div>
            <div className="info-item">
              <MapPin className="primary" size={24} />
              <div>
                <span>Visit Us</span>
                <p>Bhuwana, Udaipur, Rajasthan</p>
              </div>
            </div>
          </div>

          <div className="social-links mt-10">
             <a href="#" aria-label="Facebook"><Facebook size={24} /></a>
             <a href="#" aria-label="Instagram"><Instagram size={24} /></a>
          </div>
        </div>

        <form 
            className="contact-form"
            action="https://formspree.io/f/rahulgurjar247247@gmail.com"
            method="POST"
        >
            <h3>Send Message</h3>
          <div className="form-row">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="tel" name="phone" placeholder="Phone Number" required />
          </div>
          <input type="email" name="email" placeholder="Email Address" required />
          <select name="service" required>
            <option value="">Interested In</option>
            <option>Custom Sofa</option>
            <option>Modular Kitchen</option>
            <option>Office Furniture</option>
            <option>Full Home Interior</option>
          </select>
          <textarea name="message" placeholder="Message..."></textarea>
          <button type="submit" className="btn btn-primary w-full">Send Inquiry</button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="logo">VISTA <span>INTERIO</span></h2>
          <p>Precision-cut furniture, handcrafted with love in Udaipur for your modern luxury lifestyles.</p>
        </div>
        <div className="footer-links">
          <h4>Pages</h4>
          <div className="link-grid">
              <a href="#about">About us</a>
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-links">
          <h4>Privacy</h4>
          <div className="link-grid">
              <a href="#">Privacy Policy</a>
              <a href="#">T&C</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Vista Interio. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="smooth-scroll-wrapper">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}
