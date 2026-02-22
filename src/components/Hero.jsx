import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { useEffect } from 'react'
import './Hero.css'

export default function Hero() {
    const heroRef = useRef(null)
    const titleRef = useRef(null)

    /* ── Framer Motion scroll: content scrolls UP while bg stays ── */
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
    /* bg moves at 30% of scroll speed → slow parallax */
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
    /* content fades out as you scroll away */
    const contentY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-12%'])
    const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

    /* ── GSAP character entrance ─────────────────────────────── */
    useEffect(() => {
        if (!titleRef.current) return
        const chars = titleRef.current.querySelectorAll('.char')
        gsap.fromTo(chars,
            { y: 70, opacity: 0, rotateX: 45, filter: 'blur(4px)' },
            {
                y: 0, opacity: 1, rotateX: 0, filter: 'blur(0px)', stagger: 0.045,
                duration: 0.9, ease: 'power3.out', delay: 0.6
            }
        )
    }, [])

    const splitChars = (word) =>
        [...word].map((ch, i) => (
            <span key={i} className="char" style={{ display: 'inline-block' }}>
                {ch === ' ' ? '\u00A0' : ch}
            </span>
        ))

    return (
        <section id="hero" className="hero" ref={heroRef}>

            {/* ── Static background image with slow parallax ────────── */}
            <motion.div
                className="hero-bg-image"
                style={{ y: bgY }}
                aria-hidden="true"
            />
            {/* Dark gradient overlay so text stays readable */}
            <div className="hero-bg-overlay" aria-hidden="true" />

            {/* ── Content scrolls over the fixed image ─────────────── */}
            <motion.div className="hero-content" style={{ y: contentY, opacity }}>
                <motion.span
                    className="hero-label"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    ✦ Welcome to Jadoo Cafe ✦
                </motion.span>

                <h1 className="hero-title" ref={titleRef}>
                    {splitChars('Piyo to Jadoo')}
                    <br />
                    <span className="hero-title-gold">{splitChars('Ho Jaye!')}</span>
                </h1>

                <motion.p
                    className="hero-desc"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.7 }}
                >
                    Sip your way into magic — artisan coffees, dreamy mocktails,
                    <br />
                    rich chocolates &amp; cheesy maggies. Every sip tells a story.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, duration: 0.7 }}
                >
                    <a href="#menu" className="btn btn-hero-primary">Explore the Menu</a>
                    <a href="#reservations" className="btn btn-hero-outline">Reserve a Seat</a>
                </motion.div>

                <motion.div
                    className="hero-stats"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.1, duration: 0.8 }}
                >
                    {[['500+', 'Happy Sippers'], ['20+', 'Signature Drinks'], ['4.9★', 'Rated on Zomato']].map(([num, label]) => (
                        <div className="stat" key={label}>
                            <span className="stat-num">{num}</span>
                            <span className="stat-label">{label}</span>
                        </div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2.6, duration: 2, repeat: Infinity }}
            >
                <div className="scroll-dot" />
                <span>scroll down</span>
            </motion.div>
        </section>
    )
}
