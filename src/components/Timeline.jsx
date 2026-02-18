import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Stethoscope, Dumbbell, Rocket, HeartHandshake, ChevronDown, ChevronUp } from 'lucide-react'

const steps = [
    {
        id: 1,
        title: 'Eligibility & Screening',
        icon: <Stethoscope size={24} />,
        summary: 'Comprehensive physical and psychological assessment.',
        detail: 'Before you fly, we ensure you are ready. Our multi-stage screening process includes cardiac stress testing, psychological readiness assessments, and G-force tolerance checks. We want to ensure your journey is safe and enjoyable.'
    },
    {
        id: 2,
        title: 'Mission Training',
        icon: <Dumbbell size={24} />,
        summary: 'Intensive preparation at our private astronaut center.',
        detail: 'Join your crew for mission-specific training. You will master zero-g movement, emergency procedures, and spacecraft systems. Our 1:1 instructor ratio ensures you feel confident and prepared for lift-off.'
    },
    {
        id: 3,
        title: 'Launch & Mission',
        icon: <Rocket size={24} />,
        summary: 'The journey of a lifetime aboard certified launch vehicles.',
        detail: 'Strap in aboard our partner vessels from industry leaders. Experience the roar of ascent, the silence of space, and the life-changing view of Earth from orbit. Your certified mission commander handles all flight operations.'
    },
    {
        id: 4,
        title: 'Return & Recovery',
        icon: <HeartHandshake size={24} />,
        summary: 'Safe splashing down and post-flight medical debrief.',
        detail: 'Your capsule splashes down in designated recovery zones, met by our recovery teams. After a brief medical check, celebrate your new status as an astronaut with friends and family at the landing site.'
    }
]

export default function Timeline() {
    const [expandedStep, setExpandedStep] = useState(null)

    const toggleStep = (id) => {
        setExpandedStep(expandedStep === id ? null : id)
    }

    return (
        <section className="timeline-section">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Safety & Process</h2>
                    <p>A rigorous path to the stars, designed for your safety.</p>
                </motion.div>

                <div className="timeline-container">
                    {/* Vertical central line illustration */}
                    <div className="center-line"></div>

                    <div className="steps-wrapper">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                className={`timeline-step ${index % 2 === 0 ? 'left' : 'right'}`}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <div className="step-card glass-panel">
                                    <div className="step-header" onClick={() => toggleStep(step.id)}>
                                        <div className="step-icon">
                                            {step.icon}
                                        </div>
                                        <div className="step-title-group">
                                            <h3>{step.title}</h3>
                                            <p>{step.summary}</p>
                                        </div>
                                        <button className="expand-btn">
                                            {expandedStep === step.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </button>
                                    </div>

                                    <AnimatePresence>
                                        {expandedStep === step.id && (
                                            <motion.div
                                                className="step-detail"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <div className="detail-content">
                                                    {step.detail}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Connector Dot */}
                                <div className="step-dot">
                                    {index + 1}
                                </div>

                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .timeline-section {
          padding: 6rem 2rem;
          background: #0B1220;
          overflow: hidden;
        }

        .section-header {
            text-align: center;
            margin-bottom: 5rem;
        }

        .section-header h2 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }
        
        .section-header p {
            color: var(--color-text-muted);
            font-size: 1.1rem;
        }

        .timeline-container {
            max-width: 1000px;
            margin: 0 auto;
            position: relative;
        }

        .center-line {
            position: absolute;
            left: 50%;
            top: 0;
            bottom: 0;
            width: 2px;
            background: rgba(255,255,255,0.1);
            transform: translateX(-50%);
        }

        .steps-wrapper {
            position: relative;
        }

        .timeline-step {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 3rem;
            position: relative;
            width: 100%;
        }

        .step-card {
            width: 45%;
            padding: 1.5rem;
            position: relative;
            cursor: pointer;
            transition: border-color 0.3s;
        }
        
        .step-card:hover {
            border-color: rgba(255,255,255,0.3);
        }

        .timeline-step.left {
            justify-content: flex-start;
        }
        
        .timeline-step.right {
            justify-content: flex-end;
        }
        
        .step-card:hover .step-icon { // Optional hover effect
            color: white; 
        }

        .step-header {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
        }

        .step-icon {
            color: var(--color-primary);
            background: rgba(29, 78, 216, 0.1);
            padding: 12px;
            border-radius: 50%;
            flex-shrink: 0;
            transition: all 0.3s;
        }

        .step-title-group h3 {
            font-size: 1.25rem;
            margin-bottom: 0.5rem;
        }

        .step-title-group p {
            font-size: 0.9rem;
            color: var(--color-text-muted);
            line-height: 1.4;
        }

        .expand-btn {
            background: transparent;
            border: none;
            color: var(--color-text-muted);
            cursor: pointer;
            margin-left: auto;
            padding: 4px;
        }

        .step-detail {
            overflow: hidden;
        }

        .detail-content {
            padding-top: 1rem;
            padding-left: 3.5rem; /* Align with text */
            color: rgba(255,255,255,0.8);
            font-size: 0.95rem;
            line-height: 1.6;
            border-top: 1px solid rgba(255,255,255,0.05);
            margin-top: 1rem;
        }

        .step-dot {
            position: absolute;
            left: 50%;
            width: 40px;
            height: 40px;
            background: #0B1220;
            border: 2px solid var(--color-primary);
            border-radius: 50%;
            transform: translateX(-50%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            color: var(--color-primary);
            z-index: 2;
        }

        @media (max-width: 768px) {
            .center-line {
                left: 20px;
            }

            .timeline-step {
                justify-content: flex-start;
                padding-left: 50px;
            }

            .timeline-step.left, .timeline-step.right {
                justify-content: flex-start;
            }

            .step-card {
                width: 100%;
            }

            .step-dot {
                left: 20px;
            }
        }
      `}</style>
        </section>
    )
}
