import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './ParallaxBanner.css'

/**
 * A full-width parallax strip:
 *  - `image`   : path to the background photo (from /public)
 *  - `height`  : section height, default '480px'
 *  - `label`   : small golden script label
 *  - `heading` : large serif heading
 *  - `sub`     : smaller subtext
 *  - `cta`     : { text, href } optional call-to-action button
 *  - `overlay` : 'dark' (default) or 'light' or 'warm'
 */
export default function ParallaxBanner({
    image,
    height = '480px',
    label,
    heading,
    sub,
    cta,
    overlay = 'dark',
}) {
    const ref = useRef(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],   // fires from when it enters to when it leaves
    })

    /* background moves at 35% of scroll — slower = deeper parallax */
    const bgY = useTransform(scrollYProgress, [0, 1], ['-18%', '18%'])

    return (
        <div
            ref={ref}
            className={`pb-wrapper overlay-${overlay}`}
            style={{ '--pb-h': height }}
        >
            {/* Static background image — slow parallax */}
            <motion.div
                className="pb-bg"
                style={{ backgroundImage: `url('${image}')`, y: bgY }}
                aria-hidden="true"
            />

            {/* Gradient overlay */}
            <div className="pb-tint" aria-hidden="true" />

            {/* Content: scrolls at normal speed OVER the slow bg */}
            <motion.div
                className="pb-content"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
            >
                {label && <span className="pb-label">{label}</span>}
                {heading && <h2 className="pb-heading">{heading}</h2>}
                {sub && <p className="pb-sub">{sub}</p>}
                {cta && (
                    <a href={cta.href} className="pb-cta btn-hero-primary">
                        {cta.text}
                    </a>
                )}
            </motion.div>
        </div>
    )
}
