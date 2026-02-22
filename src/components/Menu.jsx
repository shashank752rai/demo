import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Menu.css'

const categories = [
    {
        name: 'Coffees',
        icon: '☕',
        items: [
            { name: 'Jadoo Cold Brew', desc: 'Slow-steeped 18 hours, silky smooth', price: '₹180' },
            { name: 'Burnt Caramel Latte', desc: 'Espresso, toasted caramel, oat milk', price: '₹200' },
            { name: 'Desi Chai Latte', desc: 'Masala chai meets velvety steamed milk', price: '₹160' },
            { name: 'Hazelnut Mocha', desc: 'Double shot, rich chocolate, hazelnut drizzle', price: '₹220' },
        ],
    },
    {
        name: 'Mocktails',
        icon: '🍹',
        items: [
            { name: 'Sunset Bliss', desc: 'Mango, passion fruit, lemon, soda', price: '₹180' },
            { name: 'Blue Lagoon', desc: 'Blue curacao syrup, lemonade, mint', price: '₹190' },
            { name: 'Rose Lychee Cooler', desc: 'Lychee, rose water, coconut water', price: '₹200' },
            { name: 'Watermelon Mint Slush', desc: 'Fresh watermelon, mint, chilli rim', price: '₹170' },
        ],
    },
    {
        name: 'Cocktails',
        icon: '🍸',
        items: [
            { name: 'Jadoo Sangria', desc: 'House red, orange, cinnamon, star anise', price: '₹350' },
            { name: 'Espresso Martini', desc: 'Vodka, Kahlúa, fresh espresso', price: '₹380' },
            { name: 'Tropical Mojito', desc: 'White rum, pineapple, lime, mint', price: '₹340' },
            { name: 'Spiced Old Fashioned', desc: 'Bourbon, cardamom bitters, orange peel', price: '₹400' },
        ],
    },
    {
        name: 'Chocolates',
        icon: '🍫',
        items: [
            { name: 'Belgian Hot Choco', desc: '72% dark Belgian, steamed milk, cream', price: '₹220' },
            { name: 'Nutella Shake', desc: 'Thick shake, Nutella, choco chips', price: '₹240' },
            { name: 'Choc Affogato', desc: 'Espresso poured over choco gelato', price: '₹260' },
            { name: 'Salted Caramel Choco', desc: 'Dark choco, Himalayan salt, caramel swirl', price: '₹230' },
        ],
    },
    {
        name: 'Maggies',
        icon: '🍜',
        items: [
            { name: 'Masala Maggie', desc: 'Classic over-the-fire maggie with spices', price: '₹120' },
            { name: 'Cheesy Pull Maggie', desc: 'Double cheese, jalapeños, corn', price: '₹160' },
            { name: 'Peri-Peri Maggie', desc: 'Peri-peri sauce, capsicum, charred onion', price: '₹150' },
            { name: 'Butter Garlic Maggie', desc: 'Garlic butter, herbs, a drizzle of cream', price: '₹140' },
        ],
    },
    {
        name: 'Beverages',
        icon: '🧋',
        items: [
            { name: 'Boba Milk Tea', desc: 'Classic taro boba with tapioca pearls', price: '₹200' },
            { name: 'Matcha Lemonade', desc: 'Ceremonial matcha, fresh lemon, honey', price: '₹190' },
            { name: 'Oreo Thick Shake', desc: 'Creamy vanilla base loaded with Oreo', price: '₹230' },
            { name: 'Virgin Pina Colada', desc: 'Coconut cream, pineapple, crushed ice', price: '₹180' },
        ],
    },
]

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.55, ease: 'easeOut' } }),
}

function CategoryCard({ cat, index }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <motion.div
            ref={ref}
            className="menu-category"
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
        >
            <div className="category-header">
                <span className="category-icon">{cat.icon}</span>
                <h3 className="category-name">{cat.name}</h3>
            </div>
            <ul className="menu-items">
                {cat.items.map(item => (
                    <li key={item.name} className="menu-item">
                        <div className="item-info">
                            <span className="item-name">{item.name}</span>
                            <span className="item-desc">{item.desc}</span>
                        </div>
                        <span className="item-price">{item.price}</span>
                    </li>
                ))}
            </ul>
        </motion.div>
    )
}

export default function Menu() {
    const headRef = useRef(null)
    const inView = useInView(headRef, { once: true, margin: '-60px' })
    return (
        <section id="menu" className="menu-section">
            <div className="container">
                <motion.div
                    ref={headRef}
                    className="section-head"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Our Menu</span>
                    <h2 className="section-title">Crafted with Magic</h2>
                    <div className="divider" />
                    <p className="section-sub">
                        From sunrise espressos to midnight mocktails — there's something magical for every mood.
                    </p>
                </motion.div>

                <div className="menu-grid">
                    {categories.map((cat, i) => (
                        <CategoryCard key={cat.name} cat={cat} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
