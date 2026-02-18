import { useState, useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, User } from 'lucide-react'

// Metrics Component
function Counter({ value, label, suffix = '' }) {
    const count = useMotionValue(0)
    const rounded = useTransform(count, latest => Math.round(latest))
    const [displayValue, setDisplayValue] = useState(0)

    useEffect(() => {
        const controls = animate(count, value, { duration: 2, ease: "easeOut" })
        return controls.stop
    }, [value])

    useEffect(() => {
        const unsubscribe = rounded.on("change", v => setDisplayValue(v))
        return unsubscribe
    }, [rounded])

    return (
        <div className="metric-card glass-panel">
            <div className="metric-value">
                {displayValue}{suffix}
            </div>
            <div className="metric-label">{label}</div>
        </div>
    )
}

const testimonials = [
    {
        id: 1,
        name: "Dr. Sarah Jenkins",
        role: "Astrophysicist",
        text: "The sheer professionalism of the crew made me feel safer than I do on a commercial airline. Seeing the Earth from orbit changed my life forever.",
        rating: 5
    },
    {
        id: 2,
        name: "James Thorne",
        role: "Tech Entrepreneur",
        text: "Worth every penny. The training prepared us for everything, but nothing can prepare you for that view. The Elite package amenities were top-tier.",
        rating: 5
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "Architect",
        text: "A seamless experience from booking to landing. The silence of space is profound. I'm already planning my next trip for the lunar flyby.",
        rating: 5
    }
]

export default function SocialProof() {
    const [activeTestimonial, setActiveTestimonial] = useState(0)

    const nextTestimonial = () => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }

    const prevTestimonial = () => {
        setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }

    return (
        <section className="proof-section">
            <div className="container">

                <div className="proof-grid">

                    {/* Left: Testimonials */}
                    <div className="testimonials-col">
                        <div className="section-label">Guest Experience</div>

                        <div className="testimonial-slider">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTestimonial}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="testimonial-card"
                                >
                                    <div className="quote-icon">“</div>
                                    <p className="testimonial-text">{testimonials[activeTestimonial].text}</p>

                                    <div className="testimonial-footer">
                                        <div className="author-info">
                                            <h4>{testimonials[activeTestimonial].name}</h4>
                                            <span>{testimonials[activeTestimonial].role}</span>
                                        </div>
                                        <div className="stars">
                                            {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                                                <Star key={i} size={16} fill="var(--color-primary)" color="var(--color-primary)" />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            <div className="slider-controls">
                                <button onClick={prevTestimonial} className="nav-btn"><ChevronLeft size={20} /></button>
                                <div className="slider-dots">
                                    {testimonials.map((_, i) => (
                                        <button
                                            key={i}
                                            className={`dot ${i === activeTestimonial ? 'active' : ''}`}
                                            onClick={() => setActiveTestimonial(i)}
                                        />
                                    ))}
                                </div>
                                <button onClick={nextTestimonial} className="nav-btn"><ChevronRight size={20} /></button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Metrics */}
                    <div className="metrics-col">
                        <div className="metrics-grid">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                            >
                                <Counter value={142} label="Successful Missions" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <Counter value={45000} label="Flight Hours" suffix="+" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <Counter value={100} label="Safety Rating" suffix="%" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                            >
                                <Counter value={28} label="Certified Partners" />
                            </motion.div>
                        </div>

                        <div className="partners-row">
                            <span>Trusted By Leaders In Aerospace</span>
                            <div className="partners-logos">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e5/NASA_logo.svg" alt="NASA" className="partner-logo-img" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2e/SpaceX_logo_black.svg" alt="SpaceX" className="partner-logo-img" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/bf/Blue_Origin_logo.svg" alt="Blue Origin" className="partner-logo-img" />
                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/ESA_logo.svg" alt="ESA" className="partner-logo-img" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        /* ... existing styles ... */
        .proof-section {
          padding: 6rem 2rem;
          background: radial-gradient(circle at 10% 90%, #1a2c4e 0%, var(--color-bg) 40%);
        }

        .proof-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 5rem;
            max-width: 1200px;
            margin: 0 auto;
            align-items: center;
        }

        .section-label {
            color: var(--color-primary);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-size: 0.85rem;
            margin-bottom: 1.5rem;
            font-weight: 600;
        }

        /* Testimonials */
        .testimonial-slider {
            position: relative;
        }

        .testimonial-card {
            background: transparent;
            margin-bottom: 2rem;
        }

        .quote-icon {
            font-size: 4rem;
            color: rgba(255,255,255,0.1);
            line-height: 1;
            font-family: serif;
        }

        .testimonial-text {
            font-size: 1.5rem;
            line-height: 1.4;
            margin-bottom: 2rem;
            font-weight: 300;
        }

        .testimonial-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 1.5rem;
        }
        
        .author-info h4 {
            font-size: 1.1rem;
            margin-bottom: 0.25rem;
        }
        
        .author-info span {
            color: var(--color-text-muted);
            font-size: 0.9rem;
        }

        .slider-controls {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .nav-btn {
            background: rgba(255,255,255,0.05);
            border: none;
            color: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .nav-btn:hover {
            background: var(--color-primary);
        }

        .slider-dots {
            display: flex;
            gap: 0.5rem;
        }
        
        .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: rgba(255,255,255,0.2);
            border: none;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .dot.active {
            background: white;
            transform: scale(1.2);
        }

        /* Metrics */
        .metrics-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-bottom: 3rem;
        }

        .metric-card {
            padding: 2rem;
            text-align: center;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.05);
            transition: transform 0.3s;
        }
        
        .metric-card:hover {
            transform: translateY(-5px);
            border-color: rgba(255,255,255,0.2);
        }

        .metric-value {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--color-primary);
            margin-bottom: 0.5rem;
        }

        .metric-label {
            font-size: 0.9rem;
            color: var(--color-text-muted);
        }
        
        .partners-row {
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 2rem;
        }
        
        .partners-row span {
            display: block;
            font-size: 0.8rem;
            color: var(--color-text-muted);
            margin-bottom: 1rem;
            text-transform: uppercase;
        }
        
        .partners-logos {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2rem;
            align-items: center;
            opacity: 0.7;
        }
        
        .partner-logo-img {
            width: 100%;
            max-width: 120px;
            height: auto;
            object-fit: contain;
            filter: brightness(0) invert(1); /* Robustly make all logos white */
            opacity: 0.7;
            transition: opacity 0.3s;
        }
        
        /* Removed invert class and hover effect as requested */

        .partner-logo-img:hover {
            opacity: 1;
        }

        @media (max-width: 768px) {
            .proof-grid {
                grid-template-columns: 1fr;
                gap: 3rem;
            }
            
            .testimonial-text {
                font-size: 1.25rem;
            }
        }
      `}</style>
        </section >
    )
}
