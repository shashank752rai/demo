import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Contact.css'

const infoItems = [
    {
        icon: '📍',
        title: 'Visit Us',
        lines: ['12, Magic Lane, Koregaon Park', 'Pune, Maharashtra – 411001'],
    },
    {
        icon: '📞',
        title: 'Call Us',
        lines: ['+91 91234 56789', '+91 98765 43210'],
    },
    {
        icon: '✉️',
        title: 'Email',
        lines: ['hello@jadoocafe.in', 'reservations@jadoocafe.in'],
    },
    {
        icon: '🕰️',
        title: 'Hours',
        lines: ['Mon – Fri: 8:00 AM – 11:00 PM', 'Sat – Sun: 9:00 AM – 12:00 AM'],
    },
]

const socials = [
    { icon: '📸', label: 'Instagram', handle: '@jadoo.cafe' },
    { icon: '🐦', label: 'Twitter', handle: '@JadooCafe' },
    { icon: '📘', label: 'Facebook', handle: 'Jadoo Cafe Pune' },
]

export default function Contact() {
    const headRef = useRef(null)
    const inView = useInView(headRef, { once: true, margin: '-60px' })

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                {/* About strip */}
                <motion.div
                    className="about-strip"
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    ref={headRef}
                >
                    <div className="about-text">
                        <span className="section-label">About Us</span>
                        <h2 className="section-title">Where Every Sip Tells a Story</h2>
                        <div className="divider" />
                        <p className="about-desc">
                            Born in 2021 in the cosy lanes of Pune, Jadoo Cafe was built on one simple belief —
                            a great cup of coffee or a perfectly crafted mocktail can turn an ordinary day into something extraordinary.
                            We blend ingredients from local farmers, import the finest beans, and serve everything with a sprinkle of magic.
                            <br /><br />
                            Whether you're a student chasing deadlines, a couple looking for a dreamy evening, or a group of friends who just want to vibe —
                            Jadoo Cafe is your space. <em>Piyo to Jadoo Ho Jaye!</em>
                        </p>
                    </div>
                    <div className="about-badge">
                        <span className="badge-script">Jadoo</span>
                        <span className="badge-year">Est. 2021</span>
                        <span className="badge-tagline">Piyo to Jadoo Ho Jaye!</span>
                    </div>
                </motion.div>

                {/* Info grid */}
                <div className="contact-grid">
                    {infoItems.map((item, i) => (
                        <motion.div
                            key={item.title}
                            className="contact-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                            whileHover={{ y: -4 }}
                        >
                            <span className="contact-icon">{item.icon}</span>
                            <h4 className="contact-card-title">{item.title}</h4>
                            {item.lines.map(l => <p key={l} className="contact-line">{l}</p>)}
                        </motion.div>
                    ))}
                </div>

                {/* Map placeholder */}
                <motion.div
                    className="map-placeholder"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <div className="map-inner">
                        <span className="map-pin">📍</span>
                        <p className="map-text">12, Magic Lane, Koregaon Park, Pune</p>
                        <a
                            href="https://maps.google.com/?q=Koregaon+Park+Pune"
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline map-btn"
                        >
                            Open in Maps
                        </a>
                    </div>
                </motion.div>

                {/* Socials */}
                <div className="socials-row">
                    {socials.map(s => (
                        <span key={s.label} className="social-chip">
                            {s.icon} {s.handle}
                        </span>
                    ))}
                </div>

                {/* Footer */}
                <div className="footer-bar">
                    <p>© 2025 Jadoo Cafe. All rights reserved.</p>
                    <p className="footer-tagline">Made with ☕ &amp; ✨ in Pune</p>
                </div>
            </div>
        </section>
    )
}
