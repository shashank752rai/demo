import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Testimonials.css'

const reviews = [
    {
        name: 'Aarav Mehta',
        role: 'Coffee Connoisseur, Delhi',
        text: 'The Burnt Caramel Latte literally made me emotional. Never had anything this good anywhere in the city. Jadoo Cafe is now my second home.',
        rating: 5,
        avatar: 'AM',
    },
    {
        name: 'Priya Nair',
        role: 'Food Blogger, Mumbai',
        text: 'Their Cheesy Pull Maggie deserves its own Instagram page. The vibes are immaculate, staff is so warm. 10/10 would come back every weekend.',
        rating: 5,
        avatar: 'PN',
    },
    {
        name: 'Rohan Kapoor',
        role: 'Student, Bangalore',
        text: 'Best place to study or vibe with friends. Took the Jadoo Sangria and wow – it hit differently. Affordable, beautiful, and MAGICAL.',
        rating: 5,
        avatar: 'RK',
    },
    {
        name: 'Sneha Gupta',
        role: 'Graphic Designer, Pune',
        text: 'Came for the Belgian Hot Choco, stayed for everything. The aesthetic is Pinterest-worthy. The tagline really holds up – jadoo ho gaya!',
        rating: 5,
        avatar: 'SG',
    },
    {
        name: 'Karan Joshi',
        role: 'Entrepreneur, Hyderabad',
        text: 'Closed two business deals from this café. The ambience is calm, the cold brew keeps you sharp. This place is a hidden gem.',
        rating: 5,
        avatar: 'KJ',
    },
    {
        name: 'Ananya Singh',
        role: 'Teacher, Jaipur',
        text: 'Ordered the Sunset Bliss mocktail and it truly felt like watching a sunset. Beautifully crafted drinks and even more beautiful staff!',
        rating: 5,
        avatar: 'AS',
    },
]

export default function Testimonials() {
    const headRef = useRef(null)
    const inView = useInView(headRef, { once: true, margin: '-60px' })

    return (
        <section id="testimonials" className="testi-section">
            <div className="container">
                <motion.div
                    ref={headRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="section-head center"
                >
                    <span className="section-label">Testimonials</span>
                    <h2 className="section-title">The Magic in Their Words</h2>
                    <div className="divider" style={{ margin: '20px auto 30px' }} />
                    <p className="section-sub" style={{ margin: '0 auto' }}>
                        Real stories from people who felt the Jadoo.
                    </p>
                </motion.div>

                <div className="testi-grid">
                    {reviews.map((r, i) => (
                        <TestiCard key={r.name} review={r} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function TestiCard({ review, index }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-60px' })

    return (
        <motion.div
            ref={ref}
            className="testi-card"
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: index * 0.08, duration: 0.55, ease: 'easeOut' }}
            whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(94,61,46,0.16)' }}
        >
            {/* Quote icon */}
            <span className="quote-icon">"</span>

            {/* Stars */}
            <div className="testi-stars">
                {'★'.repeat(review.rating)}
            </div>

            <p className="testi-text">{review.text}</p>

            <div className="testi-author">
                <div className="testi-avatar">{review.avatar}</div>
                <div>
                    <span className="author-name">{review.name}</span>
                    <span className="author-role">{review.role}</span>
                </div>
            </div>
        </motion.div>
    )
}
