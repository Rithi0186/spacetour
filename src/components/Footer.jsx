import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react'

const faqs = [
    {
        id: 1,
        question: 'Is space travel safe?',
        answer: 'Yes, safety is our absolute priority. We partner only with certified launch providers and require a rigorous medical cooling and training program for all future astronauts. Utilizing proven technology, we have maintained a 100% safety rating.'
    },
    {
        id: 2,
        question: 'What training is required?',
        answer: 'Training duration varies by package. "Explorer" requires 3 days of basic safety training. "Voyager" involves 1 week including zero-g acclimatization. "Elite" missions require 2 weeks of intensive systems and spacewalk protocol training.'
    },
    {
        id: 3,
        question: 'What happens if I don\'t pass the medical screening?',
        answer: 'We offer a comprehensive "Flight Ease" refund policy. If you are unable to fly due to medical reasons discovered during our screening, you are eligible for a 100% refund of your deposit.'
    },
    {
        id: 4,
        question: 'What is included in the price?',
        answer: 'The price covers pre-flight training, full medical assessment, the spaceflight experience, all accommodation and meals during training/mission, and post-flight recovery. Add-ons like insurance and extra guests are separate.'
    },
    {
        id: 5,
        question: 'Can I bring a camera?',
        answer: 'Absolutely. While we provide professional photography (available as an add-on or included in Elite), personal handheld cameras are permitted. We will provide training on how to secure them and shoot in zero gravity.'
    }
]

export default function Footer() {
    const [openFaq, setOpenFaq] = useState(null)

    const toggleFaq = (id) => {
        setOpenFaq(openFaq === id ? null : id)
    }

    return (
        <footer className="footer-section" id="contact">
            <div className="container">

                {/* FAQ Section */}
                <div className="faq-wrapper">
                    <h2 className="section-title">Common Questions</h2>
                    <div className="faq-list">
                        {faqs.map(faq => (
                            <div key={faq.id} className="faq-item" onClick={() => toggleFaq(faq.id)}>
                                <div className="faq-question">
                                    <h3>{faq.question}</h3>
                                    <span className="faq-icon">
                                        {openFaq === faq.id ? <Minus size={20} /> : <Plus size={20} />}
                                    </span>
                                </div>
                                <AnimatePresence>
                                    {openFaq === faq.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="faq-answer"
                                        >
                                            <p>{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Final CTA */}
                <div className="cta-container">
                    <div className="cta-card glass-panel">
                        <div className="cta-content">
                            <h2>Ready for Liftoff?</h2>
                            <p>Start your journey to the stars today. Our mission specialists are standing by.</p>
                        </div>
                        <div className="cta-buttons">
                            <button
                                className="btn-primary shimmer-btn"
                                onClick={() => alert("Thank you for choosing Skyvora! A mission specialist will contact you shortly.")}
                            >
                                Book a Consultation <ArrowRight size={18} />
                            </button>
                            <button
                                className="btn-secondary"
                                onClick={() => alert("Downloading Skyvora Mission Guide...")}
                            >
                                Download Mission Guide (PDF)
                            </button>
                        </div>
                    </div>
                </div>

                <div className="footer-columns">
                    {/* Brand Column */}
                    <div className="footer-col">
                        <img src="/logo.png" alt="Skyvora" className="footer-logo" />
                        <p className="brand-bio">
                            Pioneering the next generation of commercial space travel.
                            Safety, luxury, and the cosmos—within your reach.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4>Explore</h4>
                        <ul className="footer-links">
                            <li><a href="#">Destinations</a></li>
                            <li><a href="#">Training Center</a></li>
                            <li><a href="#">Mission Safety</a></li>
                            <li><a href="#">Newsroom</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4>Contact</h4>
                        <ul className="footer-links contact-list">
                            <li>hello@skyvora.com</li>
                            <li>+1 (555) 000-SPACE</li>
                            <li>Cape Canaveral, FL</li>
                        </ul>
                        <div className="social-links">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Newsletter (New improvisation) */}
                    <div className="footer-col newsletter-col">
                        <h4>Flight Updates</h4>
                        <p>Subscribe for mission launches and exclusive offers.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Enter your email" />
                            <button className="btn-icon"><ArrowRight size={18} /></button>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                            © 2026 Skyvora Interstellar.
                        </p>
                    </div>
                </div>

            </div>

            <style>{`
        .footer-section {
          padding: 6rem 2rem 2rem;
          background: #0B1220;
          position: relative;
        }

        .section-title {
            text-align: center;
            font-size: 2.5rem;
            margin-bottom: 3rem;
        }

        /* FAQ */
        .faq-wrapper {
            max-width: 800px;
            margin: 0 auto 6rem;
        }

        .faq-item {
            border-bottom: 1px solid rgba(255,255,255,0.1);
            padding: 1.5rem 0;
            cursor: pointer;
        }

        .faq-question {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .faq-question h3 {
            font-size: 1.1rem;
            font-weight: 500;
        }

        .faq-icon {
            color: var(--color-primary);
        }

        .faq-answer {
            overflow: hidden;
        }
        
        .faq-answer p {
            padding-top: 1rem;
            color: var(--color-text-muted);
            line-height: 1.6;
        }

        /* CTA */
        .cta-container {
            max-width: 1000px;
            margin: 0 auto 6rem;
        }

        .cta-card {
            padding: 4rem;
            text-align: center;
            background: linear-gradient(135deg, rgba(29, 78, 216, 0.2) 0%, rgba(255,255,255,0.03) 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 2rem;
        }

        .cta-content h2 {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .cta-content p {
            font-size: 1.25rem;
            color: var(--color-text-muted);
        }

        .cta-buttons {
            display: flex;
            gap: 1.5rem;
            flex-wrap: wrap;
            justify-content: center;
        }

        .shimmer-btn {
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .shimmer-btn::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 50%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transform: skewX(-20deg);
            animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
            0% { left: -100%; }
            20% { left: 200%; }
            100% { left: 200%; }
        }

        /* Improved Footer Grid */
        .footer-columns {
            display: grid;
            grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
            gap: 4rem;
            margin-bottom: 6rem;
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 6rem;
        }

        .footer-logo {
            height: 40px;
            margin-bottom: 1.5rem;
        }

        .brand-bio {
            color: var(--color-text-muted);
            line-height: 1.6;
            font-size: 0.95rem;
        }

        .footer-col h4 {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
            color: white;
        }

        .footer-links {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }

        .footer-links a, .contact-list li {
            color: var(--color-text-muted);
            font-size: 0.95rem;
            transition: color 0.2s;
        }

        .footer-links a:hover {
            color: var(--color-primary);
        }

        .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
        }

        .social-links a {
            color: white;
            opacity: 0.6;
            transition: opacity 0.2s, transform 0.2s;
        }

        .social-links a:hover {
            opacity: 1;
            transform: translateY(-2px);
        }

        /* Newsletter */
        .newsletter-form {
            display: flex;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: var(--radius-full);
            padding: 0.25rem;
            margin-top: 1rem;
        }

        .newsletter-form input {
            background: transparent;
            border: none;
            flex-grow: 1;
            padding: 0.75rem 1.5rem;
            color: white;
            outline: none;
        }

        .btn-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: var(--color-primary);
            border: none;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .footer-bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 2rem;
            border-top: 1px solid rgba(255,255,255,0.1);
            font-size: 0.85rem;
            color: rgba(255,255,255,0.4);
        }

        .legal-links {
            display: flex;
            gap: 2rem;
        }
        
        .legal-links a:hover {
            color: white;
        }

        @media (max-width: 1024px) {
            .footer-columns {
                grid-template-columns: 1fr 1fr;
                gap: 3rem;
            }
        }

        @media (max-width: 768px) {
            .cta-card {
                padding: 2rem;
            }
            
            .cta-buttons {
                flex-direction: column;
                width: 100%;
            }
            
            .cta-buttons button {
                width: 100%;
                justify-content: center;
            }

            .footer-columns {
                grid-template-columns: 1fr;
                text-align: center;
            }
            
            .social-links {
                justify-content: center;
            }
            
            .footer-bottom {
                flex-direction: column;
                gap: 1rem;
            }
        }
      `}</style>
        </footer>
    )
}
