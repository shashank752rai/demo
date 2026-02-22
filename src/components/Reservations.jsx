import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Reservations.css'

const inputFields = [
    { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Riya Sharma' },
    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'riya@example.com' },
    { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210' },
    { id: 'date', label: 'Date', type: 'date', placeholder: '' },
    { id: 'time', label: 'Time', type: 'time', placeholder: '' },
    { id: 'guests', label: 'Number of Guests', type: 'number', placeholder: '2' },
]

export default function Reservations() {
    const sectionRef = useRef(null)
    const inView = useInView(sectionRef, { once: true, margin: '-60px' })
    const [form, setForm] = useState({})
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
    }

    return (
        <section id="reservations" className="res-section" ref={sectionRef}>
            <div className="container res-container">
                {/* Left panel */}
                <motion.div
                    className="res-info"
                    initial={{ opacity: 0, x: -50 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="section-label">Reservations</span>
                    <h2 className="section-title">Reserve Your Magic Moment</h2>
                    <div className="divider" />
                    <p className="section-sub">
                        Book a cosy corner and let us take care of everything. Walk-ins welcome, but a table saved is a memory made.
                    </p>
                    <div className="res-highlights">
                        {[
                            ['🕰️', 'Mon–Fri', '8 AM – 11 PM'],
                            ['🌅', 'Weekends', '9 AM – 12 AM'],
                            ['📞', 'Call us', '+91 91234 56789'],
                        ].map(([icon, title, sub]) => (
                            <div key={title} className="res-highlight">
                                <span className="rh-icon">{icon}</span>
                                <div>
                                    <span className="rh-title">{title}</span>
                                    <span className="rh-sub">{sub}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Right panel – form */}
                <motion.div
                    className="res-form-wrap"
                    initial={{ opacity: 0, x: 50 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
                >
                    {submitted ? (
                        <motion.div
                            className="res-success"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                        >
                            <span className="success-icon">✅</span>
                            <h3>Table Reserved!</h3>
                            <p>We'll confirm via WhatsApp or Email shortly. See you at Jadoo Cafe!</p>
                        </motion.div>
                    ) : (
                        <form className="res-form" onSubmit={handleSubmit}>
                            <div className="form-grid">
                                {inputFields.map((f, i) => (
                                    <motion.div
                                        key={f.id}
                                        className="form-group"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={inView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ delay: 0.2 + i * 0.07, duration: 0.5 }}
                                    >
                                        <label htmlFor={f.id}>{f.label}</label>
                                        <input
                                            id={f.id}
                                            type={f.type}
                                            placeholder={f.placeholder}
                                            onChange={handleChange}
                                            min={f.type === 'number' ? 1 : undefined}
                                            required
                                        />
                                    </motion.div>
                                ))}
                            </div>
                            <div className="form-group full-width">
                                <label htmlFor="notes">Special Requests (optional)</label>
                                <textarea id="notes" placeholder="Birthday setup, dietary needs, preferred seating…" rows={3} onChange={handleChange} />
                            </div>
                            <motion.button
                                type="submit"
                                className="btn btn-primary res-submit"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                ✨ Confirm Reservation
                            </motion.button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    )
}
