"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import { ArrowDown, ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";

const phone = "+917071198198";
const whatsapp = `https://wa.me/917071198198?text=${encodeURIComponent("Hi N Trends! I’d like to visit. Could you share current service prices and available appointment times?")}`;
const bookingServices = ["Haircut & Beard", "Hair Spa / Color", "Facial & Grooming", "Bridal / Event", "Student Combo"];
const whatsappForService = (service: string) => `https://wa.me/917071198198?text=${encodeURIComponent(`Hi N Trends, I’d like to check prices and availability for ${service} at Saveetha.`)}`;
const reviewsUrl = "https://www.google.com/search?q=N+Trends+Unisex+Hair+%26+Style+Salon+Saveetha+Nagar+reviews";
const directionsUrl = "https://www.google.com/maps/search/?api=1&query=N+Trends+Unisex+Hair+%26+Style+Salon%2C+Saveetha+Nagar%2C+Chennai";
const serviceWhatsApp = (category: string) => whatsappForService(category.toLowerCase());

const serviceCards = [
  { number: "01", category: "HAIR & GROOMING", title: <>Made to suit<br />your everyday.</>, description: "Haircuts and styling, shampoo and conditioning, colour, balayage, extensions, beard styling and trims, shaving and head shave.", detail: "Women’s · Men’s · Kids’ cuts" },
  { number: "02", category: "SKIN & BEAUTY", title: <>A moment<br />that’s just yours.</>, description: "Facials and skin care, eyebrow threading and beautification, body waxing, tanning, massage and make-up.", detail: "Everyday care · Occasion looks", accent: true },
  { number: "03", category: "NAILS & OCCASIONS", title: <>Ready for<br />your moment.</>, description: "Manicure, pedicure, bridal services, hairstyling, spa services and kids’ cuts.", detail: "Get ready for your moment" },
];

const salonPhotos = [
  { src: "/images/salon-reception.webp", alt: "Reception at N Trends Unisex Salon", caption: "WELCOME TO N TRENDS", main: true },
  { src: "/images/salon-floor.jpg", alt: "Styling stations inside the salon", caption: "THE STYLING FLOOR" },
  { src: "/images/salon-sign.jpg", alt: "N Trends salon sign", caption: "OUR SIGNATURE" },
];

const quotes = [
  "It was a nice experience and friendly staff and service.",
  "Ayaan’s service is good and his patience and interaction is very good.",
  "Good work and less price. Thanks Raja bro!",
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeMenu = () => setMenuOpen(false);
  const bookingHref = selectedService ? whatsappForService(selectedService) : whatsapp;

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let frame = 0;

    const updateHeaderOnScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const currentScrollY = Math.max(0, window.scrollY);
        const scrollDelta = currentScrollY - lastScrollY;

        if (currentScrollY < 80 || menuOpen) {
          setHeaderVisible(true);
        } else if (Math.abs(scrollDelta) > 7) {
          setHeaderVisible(scrollDelta < 0);
        }

        lastScrollY = currentScrollY;
      });
    };

    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeaderOnScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsideTap = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeWhenWindowLosesFocus = () => setMenuOpen(false);
    const closeWhenPageIsHidden = () => {
      if (document.visibilityState === "hidden") setMenuOpen(false);
    };
    const closeOnResize = () => setMenuOpen(false);
    // Some mobile browsers restore a frozen tab from its saved DOM without
    // replaying the resize/blur sequence. Always reset the transient menu on
    // page lifecycle transitions as well.
    const closeOnPageLifecycle = () => setMenuOpen(false);

    document.addEventListener("pointerdown", closeOnOutsideTap);
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("visibilitychange", closeWhenPageIsHidden);
    window.addEventListener("blur", closeWhenWindowLosesFocus);
    window.addEventListener("resize", closeOnResize);
    window.addEventListener("pagehide", closeOnPageLifecycle);
    window.addEventListener("pageshow", closeOnPageLifecycle);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideTap);
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("visibilitychange", closeWhenPageIsHidden);
      window.removeEventListener("blur", closeWhenWindowLosesFocus);
      window.removeEventListener("resize", closeOnResize);
      window.removeEventListener("pagehide", closeOnPageLifecycle);
      window.removeEventListener("pageshow", closeOnPageLifecycle);
    };
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="salon-header" data-hidden={!headerVisible}>
        <nav ref={navRef} className="salon-nav" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="N Trends home"><span className="brand-logo"><Image src="/images/ntrends-wordmark.webp" alt="" width={112} height={56} /></span><span className="brand-copy"><small>UNISEX HAIR · SKIN · STYLE</small></span></a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-controls="site-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
          <div id="site-navigation" className="nav-links" data-open={menuOpen} hidden={!menuOpen}>
              <a href="#services" onClick={closeMenu}>Services</a><a href="#salon" onClick={closeMenu}>The salon</a><a href="#reviews" onClick={closeMenu}>Reviews</a><a href="#visit" onClick={closeMenu}>Find us</a>
              <a className="nav-call" href={`tel:${phone}`} onClick={closeMenu}>Call to book <ArrowUpRight size={16} /></a>
            </div>
          <div id="site-navigation-desktop" className="nav-links nav-desktop"><a href="#services">Services</a><a href="#salon">The salon</a><a href="#reviews">Reviews</a><a href="#visit">Find us</a><a className="nav-call" href={`tel:${phone}`}>Call to book <ArrowUpRight size={16} /></a></div>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <Reveal className="hero-copy">
            <p className="eyebrow">HAIR · SKIN · GROOMING IN SAVEETHA NAGAR</p>
            <h1 id="hero-title">Your style,<br /><em>your way.</em></h1>
            <p className="hero-description">Clean cuts, grooming, skin and hair care in Saveetha Nagar. Check services and timings, then ask about a slot on WhatsApp.</p>
            <div className="service-picker" role="group" aria-label="Choose a service to ask about">
              <span className="service-picker-label">WHAT ARE YOU LOOKING FOR?</span>
              <div className="service-picker-options">{bookingServices.map((service) => <button key={service} type="button" className="service-chip" aria-pressed={selectedService === service} onClick={() => setSelectedService((current) => current === service ? null : service)}>{service}</button>)}</div>
            </div>
            <div className="hero-actions"><motion.a whileTap={{ scale: .98 }} className="button button-primary" href={bookingHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />{selectedService ? "Check price & slot" : "Ask about prices on WhatsApp"}</motion.a><a className="text-link" href="#services">Browse services <ArrowDown size={15} /></a></div>
            <a className="rating" href={reviewsUrl} target="_blank" rel="noopener noreferrer" aria-label="4.9 Google rating · 1,343 reviews. Read Google reviews"><span className="stars" aria-hidden="true">★★★★★</span><strong>4.9</strong><span>Google rating · 1,343 reviews</span><ArrowUpRight size={14} /></a>
            <div className="hero-facts"><span>Saveetha campus · Siruvani hostel area</span><span>Listing shows closing time · 9 PM</span></div>
          </Reveal>
          <motion.figure className="hero-image" initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, ease: "easeOut" }}>
            <Image src="/images/salon-interior.webp" alt="Inside the N Trends unisex salon in Saveetha Nagar" fill sizes="(max-width: 720px) 100vw, 50vw" priority />
            <figcaption><span>THE N TRENDS SALON</span><span>01 / SAVEETHA NAGAR</span></figcaption>
          </motion.figure>
          <div className="side-label" aria-hidden="true">HAIR · SKIN · STYLE</div>
        </section>

        <nav className="quick-jumps" aria-label="Jump to a section">
          <a href="#services">Services</a><a href="#student-combos">Student combos</a><a href="#photos">Photos</a><a href="#reviews">Reviews</a><a href="#visit">Location</a>
        </nav>

        <section className="section-pad" id="services" aria-labelledby="services-title">
          <Reveal className="section-head"><div><p className="eyebrow">SERVICES AT N TRENDS</p><h2 id="services-title">Hair, skin &amp; grooming<br /><em>for every occasion.</em></h2></div><p className="section-intro">Choose a service, then message us for its current price and available appointment times.</p></Reveal>
          <div className="service-grid">{serviceCards.map((service, index) => <Reveal key={service.number} delay={index * .07}><article className={`service-card transition-colors duration-300 hover:bg-white${service.accent ? " accent" : ""}`}><span className="service-number">{service.number}<i>/</i>{service.category}</span><h3>{service.title}</h3><p>{service.description}</p><span className="service-detail">{service.detail}</span>{service.number === "01" && <div className="menu-preview" id="student-combos"><span className="menu-preview-label">MENU PREVIEW</span><div><strong>Student combos</strong><span>Price list coming soon</span></div></div>}<a className="card-link" href={serviceWhatsApp(service.category)} target="_blank" rel="noopener noreferrer">Check price &amp; slot <ArrowUpRight size={15} /></a></article></Reveal>)}</div>
          <details className="full-menu"><summary><span>See specialist hair and scalp treatments</span><span aria-hidden="true">＋</span></summary><div className="full-menu-content"><div><h4>Hair and scalp care</h4><p>Anti-dandruff treatment · Express conditioning hair spa · Moroccanoil treatment · Hydrating treatment for dry hair · Repair treatment for damaged hair · Smoothing treatment for frizzy hair · Scalp treatment for oily or dry scalp · Weightless hydration for fine hair</p></div><div><h4>Head massage</h4><p>Almond Indulgence · Menthol Chiller · Olive Bliss · Pure Coconut Nourisher</p></div></div></details>
        </section>

        <section className="salon section-pad" id="salon" aria-labelledby="salon-title">
          <Reveal className="salon-copy"><p className="eyebrow">INSIDE THE SALON</p><h2 id="salon-title">A look inside<br /><em>N Trends.</em></h2><p>A few photos from the Saveetha Nagar salon, so you know the place before you visit.</p><a className="text-link" href="#visit">Plan your visit <ArrowDown size={15} /></a></Reveal>
          <div className="gallery" id="photos" aria-label="Photos of N Trends salon">{salonPhotos.map((photo) => <figure key={photo.src} className={photo.main ? "gallery-main" : ""}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 720px) 50vw, 30vw" /><figcaption>{photo.caption}</figcaption></figure>)}</div>
        </section>

        <section className="reviews section-pad" id="reviews" aria-labelledby="reviews-title">
          <Reveal><p className="eyebrow">WORD OF MOUTH, WELL EARNED</p><h2 id="reviews-title">What guests<br /><em>say about us.</em></h2><a className="button button-light" href={reviewsUrl} target="_blank" rel="noopener noreferrer">Read Google reviews <ArrowUpRight size={16} /></a></Reveal>
          <Reveal delay={.1}><div className="review-score"><strong>4.9</strong><span className="stars" aria-label="4.9 out of 5 stars">★★★★★</span><span>1,343 Google reviews</span></div><div className="review-quotes">{quotes.map((quote) => <blockquote key={quote}><span className="stars" aria-hidden="true">★★★★★</span><p>“{quote}”</p><cite>GOOGLE REVIEW</cite></blockquote>)}</div></Reveal>
        </section>

        <section className="visit section-pad" id="visit" aria-labelledby="visit-title">
          <Reveal className="visit-copy"><p className="eyebrow">FIND YOUR WAY HERE</p><h2 id="visit-title">See you<br /><em>at the salon.</em></h2><div className="visit-detail"><span className="detail-label">ADDRESS</span><p>Siruvani MBBS Womens Hostel, Saveetha Nagar, Saveetha University, Thandalam – Perambakkam – Thakkolam Road, Chennai, Tamil Nadu 602105</p></div><div className="visit-detail visit-inline"><div><span className="detail-label">CALL</span><a href={`tel:${phone}`}>070711 98198</a></div><div><span className="detail-label">HOURS</span><p>Listing shows closing at 9 PM. Call to confirm today’s hours.</p></div></div><div className="visit-actions"><a className="button button-primary" href={`tel:${phone}`}>Call the salon <ArrowUpRight size={16} /></a><a className="text-link" href={directionsUrl} target="_blank" rel="noopener noreferrer">Open directions <ArrowUpRight size={15} /></a></div></Reveal>
          <div className="map-wrap"><iframe title="Map showing the N Trends salon area in Saveetha Nagar, Chennai" src="https://www.google.com/maps?q=N%20Trends%20Unisex%20Hair%20%26%20Style%20Salon%2C%20Siruvani%20MBBS%20Womens%20Hostel%2C%20Saveetha%20Nagar%2C%20Chennai%20602105&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><p className="map-caption">SAVEETHA NAGAR · CHENNAI</p></div>
        </section>
      </main>

      <footer className="salon-footer"><a className="brand" href="#home" aria-label="N Trends home"><span className="brand-logo"><Image src="/images/ntrends-wordmark.webp" alt="" width={96} height={48} /></span><span className="brand-copy"><strong>N TRENDS</strong><small>UNISEX HAIR · SKIN · STYLE</small></span></a><p>Good hair days start here.</p><a className="phone" href={`tel:${phone}`}>070711 98198</a><span className="copyright">© N Trends · Chennai</span></footer>
      <motion.a className="whatsapp-float" href={bookingHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with N Trends on WhatsApp" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7, duration: .35 }}><MessageCircle size={20} /><span>{selectedService ? "Check price & slot" : "Chat on WhatsApp"}</span><ArrowUpRight size={14} /></motion.a>
      <div className="mobile-actions" aria-label="Quick actions"><a href={`tel:${phone}`}><Phone size={17} />Call salon</a><a href={bookingHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />WhatsApp booking</a></div>
    </MotionConfig>
  );
}
