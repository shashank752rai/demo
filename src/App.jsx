import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Reservations from './components/Reservations'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import ParallaxBanner from './components/ParallaxBanner'

export default function App() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── 1. Hero — full-screen parallax image + animated text ── */}
        <Hero />

        {/* ── Parallax strip 1: between Hero & Menu ──────────────── */}
        <ParallaxBanner
          image="/menu-bg.jpg"
          height="420px"
          overlay="warm"
          label="Our Specialties"
          heading="Every Bite. Every Sip. Pure Magic."
          sub="Crafted with local ingredients, served with warmth — because you deserve nothing less."
          cta={{ text: 'View Full Menu ↓', href: '#menu' }}
        />

        {/* ── 2. Menu section ─────────────────────────────────────── */}
        <Menu />

        {/* ── Parallax strip 2: between Menu & Reservations ────────*/}
        <ParallaxBanner
          image="/hero-bg.jpg"
          height="380px"
          overlay="dark"
          label="Book Your Experience"
          heading="Your Table is Waiting"
          sub="Walk-ins are welcome, but a reserved seat means a magical evening guaranteed."
          cta={{ text: 'Reserve Now ↓', href: '#reservations' }}
        />

        {/* ── 3. Reservations ──────────────────────────────────────*/}
        <Reservations />

        {/* ── 4. Testimonials ──────────────────────────────────────*/}
        <Testimonials />

        {/* ── Parallax strip 3: between Testimonials & Contact ─────*/}
        <ParallaxBanner
          image="/menu-bg.jpg"
          height="340px"
          overlay="dark"
          label="Come Find Us"
          heading="Koregaon Park, Pune"
          sub="12, Magic Lane · Mon–Fri 8 AM – 11 PM · Weekends 9 AM – 12 AM"
          cta={{ text: 'Get in Touch ↓', href: '#contact' }}
        />

        {/* ── 5. Contact & About Us ────────────────────────────────*/}
        <Contact />

      </main>
    </>
  )
}
