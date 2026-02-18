import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Rocket, CheckCircle, Award } from 'lucide-react'

// New destination images
const destinations = [
  {
    id: 'leo',
    name: 'Low Earth Orbit',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
    price: '$250k',
    duration: '3 Days',
    desc: 'Orbit the Earth every 90 minutes.',
    safety: {
      success: '100%',
      medical: 'EMT Certified Crew',
      return: '3-Hour Emergency Return',
      message: 'Perfect for first-time travelers. Constant ground link.'
    }
  },
  {
    id: 'moon',
    name: 'Lunar Flyby',
    image: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?q=80&w=1973&auto=format&fit=crop',
    price: '$50M',
    duration: '7 Days',
    desc: 'See the dark side of the Moon.',
    safety: {
      success: '99.8%',
      medical: 'Onboard Flight Surgeon',
      return: 'Direct Earth Trajectory',
      message: 'A proven path. Medical bay fully equipped.'
    }
  },
  {
    id: 'mars',
    name: 'Mars Colony',
    image: 'https://images.unsplash.com/photo-1614728853975-666304c9acd3?q=80&w=1974&auto=format&fit=crop',
    price: '$500k',
    duration: '14 Days',
    desc: 'The red planet awaits.',
    safety: {
      success: '97.5%',
      medical: 'AI Diagnostic Unit + MD',
      return: 'Abort-to-Orbit Protocol',
      message: 'Long-haul reliability with redundant life support.'
    }
  },
  {
    id: 'jupiter',
    name: 'Jupiter Orbital',
    image: 'https://images.unsplash.com/photo-1614730341194-75c60740a1db?q=80&w=2074&auto=format&fit=crop',
    price: '$120M',
    duration: '1 Year',
    desc: 'Witness the Great Red Spot up close.',
    safety: {
      success: '94.2%',
      medical: 'Automated Stasis Pods',
      return: 'Cryo-Sleep Backup',
      message: 'Advanced shielding for deep space radiation.'
    }
  },
  {
    id: 'titan',
    name: 'Titan Explorer',
    image: 'https://images.unsplash.com/photo-1614732414444-096e6f11c79b?q=80&w=2148&auto=format&fit=crop', // Saturn/Titan vibe
    price: '$200M',
    duration: '2 Years',
    desc: 'Methane lakes and toxic beauty.',
    safety: {
      success: '91.0%',
      medical: 'Cybernetic Surgical Suite',
      return: 'Emergency Beacon Relay',
      message: 'Frontier exploration with military-grade safety.'
    }
  }
]

export default function Hero() {
  const [activeDest, setActiveDest] = useState(destinations[0])

  return (
    <section className="hero-section">
      {/* Dynamic Background */}
      <div className="hero-bg-container">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeDest.id}
            src={activeDest.image}
            alt="Background"
            className="hero-bg-image"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          />
        </AnimatePresence>
        <div className="hero-overlay"></div>
      </div>

      <div className="container relative-z">

        <div className="hero-grid">

          {/* Left Content (Centered now since right is gone) */}
          <div className="hero-content centered">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="pill-badge">
                <Rocket size={16} /> Now Booking 2027 Missions
              </div>
              <h1>
                Your Journey <br />
                <span className="text-gradient">Beyond Earth.</span>
              </h1>

              <p>
                Safety-first commercial space tours with <strong>Skyvora</strong>.
                Choose your horizon—from the Moon to the outer rim.
              </p>

              <div className="cta-group">
                <div className="cta-buttons">
                  {/* Using standard anchor tag for section scroll on same page if home, 
                        BUT since we are refactoring, "View Destinations" should link to the page. 
                        "Talk to Specialist" stays as footer scroll. 
                    */}
                  <Link to="/destinations" className="btn-primary">
                    View Destinations
                  </Link>
                  <button
                    className="btn-secondary blur-glass"
                    onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  >
                    Talk to a Specialist
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Trust Bar */}
        {/* Mission Safety Panel (Replaces Trust Bar) */}
        <div className="safety-panel-wrapper">

          {/* Destination Selector (Subtle) */}
          <div className="dest-dots-nav">
            {destinations.map(dest => (
              <button
                key={dest.id}
                className={`dest-dot ${activeDest.id === dest.id ? 'active' : ''}`}
                onClick={() => setActiveDest(dest)}
                title={dest.name}
              />
            ))}
            <span className="dest-label">{activeDest.name} Safety Protocol</span>
          </div>

          <motion.div
            className="safety-panel glass-panel"
            key={activeDest.id} // Re-animate on change
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="safety-header">
              <div className="safety-score">
                <span className="label">Mission Success Rate</span>
                <div className="score-value">
                  <span className="number">{activeDest.safety.success}</span>
                  <CheckCircle size={20} className="icon-success" />
                </div>
              </div>
              <div className="safety-message">
                <Shield size={20} className="icon-shield" />
                <p>"{activeDest.safety.message}"</p>
              </div>
            </div>

            <div className="safety-grid">
              <div className="safety-item">
                <Award size={24} className="safety-icon" />
                <div className="safety-detail">
                  <span className="detail-label">Crew Certification</span>
                  <span className="detail-value">Elite Class-A</span>
                </div>
              </div>
              <div className="safety-item">
                <CheckCircle size={24} className="safety-icon" />
                <div className="safety-detail">
                  <span className="detail-label">Medical Support</span>
                  <span className="detail-value">{activeDest.safety.medical}</span>
                </div>
              </div>
              <div className="safety-item">
                <Rocket size={24} className="safety-icon" />
                <div className="safety-detail">
                  <span className="detail-label">Emergency Return</span>
                  <span className="detail-value">{activeDest.safety.return}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      <style>{`
        .hero-section {
          padding: 8rem 2rem 4rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        /* Dynamic BG */
        .hero-bg-container {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            background: #0B1220;
        }
        
        /* Default Hero BG since we removed the dynamic switcher */
        .hero-bg-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            position: absolute;
            top: 0;
            left: 0;
        }
        
        .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at 50% 50%, rgba(11, 18, 32, 0.7) 0%, rgba(11, 18, 32, 0.9) 100%);
            z-index: 1;
        }

        .relative-z {
            position: relative;
            z-index: 2;
        }

        .hero-grid {
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          margin-bottom: 6rem;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .hero-content {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .pill-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(29, 78, 216, 0.2);
            border: 1px solid rgba(29, 78, 216, 0.4);
            color: #60A5FA;
            padding: 0.5rem 1rem;
            border-radius: 50px;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 2rem;
        }

        h1 {
            font-size: 5rem;
            font-weight: 800;
            line-height: 1.1;
            margin-bottom: 2rem;
            letter-spacing: -0.02em;
        }
        
        .text-gradient {
            background: linear-gradient(135deg, #fff 0%, #93C5FD 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        p {
          font-size: 1.25rem;
          color: #CBD5E1;
          margin-bottom: 3rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .cta-buttons {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
        }

        .trust-bar {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2rem;
            padding: 2.5rem;
            border-radius: var(--radius-lg);
            background: rgba(11, 18, 32, 0.6);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            margin: 0 auto;
            max-width: 1100px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .trust-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 1rem;
            transition: transform 0.3s ease;
        }

        .trust-item:hover {
            transform: translateY(-5px);
        }

        .trust-icon {
            color: #60A5FA;
            width: 32px;
            height: 32px;
            filter: drop-shadow(0 0 10px rgba(96, 165, 250, 0.3));
        }

        .trust-item span {
            font-size: 0.95rem;
            font-weight: 500;
            color: #E2E8F0;
            letter-spacing: 0.02em;
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 3rem;
          }
          
          .cta-buttons {
            flex-direction: column;
            gap: 1rem;
          }
          
          .trust-bar {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            padding: 1.5rem;
          }
        }
        .safety-panel-wrapper {
            margin-top: 2rem;
            width: 100%;
            max-width: 1000px;
            margin-left: auto;
            margin-right: auto;
        }

        .dest-dots-nav {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 0.75rem;
            margin-bottom: 1.5rem;
        }

        .dest-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            transition: all 0.3s;
            padding: 0;
            cursor: pointer;
        }

        .dest-dot.active {
            background: var(--color-primary);
            transform: scale(1.5);
        }

        .dest-label {
            margin-left: 1rem;
            font-size: 0.9rem;
            color: var(--color-text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            animation: fadeIn 0.5s ease;
        }

        .safety-panel {
            background: rgba(11, 18, 32, 0.75);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: var(--radius-lg);
            padding: 2rem;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }

        .safety-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 1.5rem;
        }

        .safety-score {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .safety-score .label {
            font-size: 0.8rem;
            color: var(--color-text-muted);
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }

        .score-value {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .score-value .number {
            font-size: 2.5rem;
            font-weight: 700;
            color: #10B981; /* Success Green */
            line-height: 1;
        }

        .icon-success {
            color: #10B981;
        }

        .safety-message {
            display: flex;
            align-items: center;
            gap: 1rem;
            background: rgba(16, 185, 129, 0.1);
            padding: 0.75rem 1.25rem;
            border-radius: var(--radius-md);
            border: 1px solid rgba(16, 185, 129, 0.2);
            max-width: 400px;
        }

        .icon-shield {
            color: #10B981;
            flex-shrink: 0;
        }

        .safety-message p {
            margin: 0;
            font-size: 0.9rem;
            color: #D1FAE5;
            font-style: italic;
            max-width: none;
            line-height: 1.4;
        }

        .safety-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }

        .safety-item {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .safety-icon {
            color: var(--color-primary-light);
            background: rgba(59, 130, 246, 0.1);
            padding: 6px;
            box-sizing: content-box;
            border-radius: 50%;
            width: 24px;
            height: 24px;
        }

        .safety-detail {
            display: flex;
            flex-direction: column;
        }

        .detail-label {
            font-size: 0.75rem;
            color: var(--color-text-muted);
            text-transform: uppercase;
        }

        .detail-value {
            font-size: 1rem;
            font-weight: 600;
            color: white;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @media (max-width: 768px) {
            .safety-header {
                flex-direction: column;
                align-items: flex-start;
                gap: 1.5rem;
            }
            
            .safety-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .safety-message {
                width: 100%;
            }
        }
      `}</style>
    </section>
  )
}
