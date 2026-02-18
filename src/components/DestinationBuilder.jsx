import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Minus, Plus, Shield, Maximize, Camera } from 'lucide-react'

const destinations = [
    { id: 'leo', name: 'Low Earth Orbit', basePrice: 200000, dailyRate: 10000, minDays: 3, maxDays: 7, image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop' },
    { id: 'lunar', name: 'Lunar Flyby', basePrice: 45000000, dailyRate: 100000, minDays: 6, maxDays: 10, image: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?q=80&w=1973&auto=format&fit=crop' },
    { id: 'station', name: 'Orbital Station', basePrice: 5000000, dailyRate: 50000, minDays: 5, maxDays: 14, image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop' },
    { id: 'mars', name: 'Mars Colony', basePrice: 10000, dailyRate: 500, minDays: 2, maxDays: 30, image: 'https://plus.unsplash.com/premium_photo-1678829878263-54776180df69?q=80&w=2070&auto=format&fit=crop' },
    { id: 'jupiter', name: 'Jupiter Orbital', basePrice: 120000000, dailyRate: 1000000, minDays: 300, maxDays: 400, image: 'https://images.unsplash.com/photo-1630839437035-1f6cc9713b43?q=80&w=2070&auto=format&fit=crop' },
    { id: 'titan', name: 'Titan Explorer', basePrice: 200000000, dailyRate: 500000, minDays: 600, maxDays: 800, image: 'https://images.unsplash.com/photo-1506443432602-ac2fcd6f54e0?q=80&w=2070&auto=format&fit=crop' },
]

const tiers = [
    { id: 'explorer', name: 'Explorer', multiplier: 1, features: ['Basic Training', 'Shared Quarters'] },
    { id: 'voyager', name: 'Voyager', multiplier: 1.25, features: ['Priority Launch', 'Private Cabin', 'Premium Meals'] },
    { id: 'elite', name: 'Elite', multiplier: 1.75, features: ['VIP Training', 'Luxury Suite', 'Spacewalk Option', 'Concierge'] },
]

const availableAddons = [
    { id: 'insurance', name: 'Full Insurance', price: 5000 },
    { id: 'window', name: 'Window Seat', price: 25000 },
    { id: 'photo', name: 'Pro Photography', price: 2000 },
]

export default function DestinationBuilder() {
    const [selectedDest, setSelectedDest] = useState(destinations[0])
    const [selectedTier, setSelectedTier] = useState(tiers[0])
    const [duration, setDuration] = useState(destinations[0].minDays)
    const [selectedAddons, setSelectedAddons] = useState([])
    const [totalCost, setTotalCost] = useState(0)

    // Update duration limits when destination changes
    useEffect(() => {
        if (duration < selectedDest.minDays) setDuration(selectedDest.minDays)
        if (duration > selectedDest.maxDays) setDuration(selectedDest.maxDays)
    }, [selectedDest])

    // Calculate generic cost
    useEffect(() => {
        const flightCost = (selectedDest.basePrice + (selectedDest.dailyRate * (duration - selectedDest.minDays))) * selectedTier.multiplier
        const addonsCost = selectedAddons.reduce((acc, addonId) => {
            const addon = availableAddons.find(a => a.id === addonId)
            return acc + (addon ? addon.price : 0)
        }, 0)
        setTotalCost(Math.floor(flightCost + addonsCost))
    }, [selectedDest, selectedTier, duration, selectedAddons])

    const toggleAddon = (id) => {
        if (selectedAddons.includes(id)) {
            setSelectedAddons(selectedAddons.filter(a => a !== id))
        } else {
            setSelectedAddons([...selectedAddons, id])
        }
    }

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
    }

    return (
        <section className="builder-section" id="destinations">
            <div className="container">
                <h2>Configure Your <span style={{ color: 'var(--color-primary)' }}>Skyvora</span> Mission</h2>

                <div className="builder-grid">

                    {/* Left Configuration Panel */}
                    <div className="config-panel">

                        {/* Destination Selection */}
                        <div className="config-group">
                            <label>Select Destination</label>
                            <div className="dest-grid-selector">
                                {destinations.map(dest => (
                                    <button
                                        key={dest.id}
                                        className={`dest-card-option ${selectedDest.id === dest.id ? 'active' : ''}`}
                                        onClick={() => {
                                            setSelectedDest(dest);
                                            setDuration(dest.minDays);
                                        }}
                                    >
                                        <div className="dest-card-img">
                                            <img src={dest.image} alt={dest.name} />
                                        </div>
                                        <span>{dest.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tier Selection */}
                        <div className="config-group">
                            <label>Service Tier</label>
                            <div className="tier-cards">
                                {tiers.map(tier => (
                                    <div
                                        key={tier.id}
                                        className={`tier-card ${selectedTier.id === tier.id ? 'active' : ''}`}
                                        onClick={() => setSelectedTier(tier)}
                                    >
                                        <div className="tier-header">
                                            <h4>{tier.name}</h4>
                                            {selectedTier.id === tier.id && <Check size={16} />}
                                        </div>
                                        <ul className="tier-features">
                                            {tier.features.slice(0, 2).map((f, i) => <li key={i}>{f}</li>)}
                                            {tier.features.length > 2 && <li className="more">+{tier.features.length - 2} more</li>}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Duration Slider */}
                        <div className="config-group">
                            <label>Mission Duration: <span className="highlight">{duration} Days</span></label>
                            <div className="slider-container">
                                <button
                                    className="slider-btn"
                                    onClick={() => duration > selectedDest.minDays && setDuration(duration - 1)}
                                    disabled={duration <= selectedDest.minDays}
                                >
                                    <Minus size={16} />
                                </button>
                                <div className="range-track">
                                    <input
                                        type="range"
                                        min={selectedDest.minDays}
                                        max={selectedDest.maxDays}
                                        value={duration}
                                        onChange={(e) => setDuration(parseInt(e.target.value))}
                                    />
                                </div>
                                <button
                                    className="slider-btn"
                                    onClick={() => duration < selectedDest.maxDays && setDuration(duration + 1)}
                                    disabled={duration >= selectedDest.maxDays}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                            <div className="range-labels">
                                <span>{selectedDest.minDays} Days</span>
                                <span>{selectedDest.maxDays} Days</span>
                            </div>
                        </div>

                        {/* Add-ons */}
                        <div className="config-group">
                            <label>Mission Add-ons</label>
                            <div className="addons-list">
                                {availableAddons.map(addon => (
                                    <div
                                        key={addon.id}
                                        className={`addon-item ${selectedAddons.includes(addon.id) ? 'active' : ''}`}
                                        onClick={() => toggleAddon(addon.id)}
                                    >
                                        <div className="addon-icon">
                                            {addon.id === 'insurance' && <Shield size={24} />}
                                            {addon.id === 'window' && <Maximize size={24} />}
                                            {addon.id === 'photo' && <Camera size={24} />}
                                        </div>
                                        <div className="addon-info">
                                            <span>{addon.name}</span>
                                            <span className="addon-price">+{formatCurrency(addon.price)}</span>
                                        </div>
                                        <div className={`checkbox ${selectedAddons.includes(addon.id) ? 'checked' : ''}`}>
                                            {selectedAddons.includes(addon.id) && <Check size={14} />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Summary Panel (Sticky) */}
                    <div className="summary-panel-wrapper">
                        <div className="summary-card glass-panel sticky">
                            <h3>Mission Summary</h3>

                            <div className="summary-row">
                                <span>Destination</span>
                                <strong>{selectedDest.name}</strong>
                            </div>

                            <div className="summary-row">
                                <span>Tier</span>
                                <strong>{selectedTier.name}</strong>
                            </div>

                            <div className="summary-row">
                                <span>Duration</span>
                                <strong>{duration} Days</strong>
                            </div>

                            {selectedAddons.length > 0 && (
                                <div className="summary-addons">
                                    <span>Add-ons:</span>
                                    <div className="summary-addon-tags">
                                        {selectedAddons.map(id => {
                                            const a = availableAddons.find(ad => ad.id === id);
                                            return <span key={id}>{a.name}</span>
                                        })}
                                    </div>
                                </div>
                            )}

                            <div className="divider"></div>

                            <div className="total-section">
                                <span>Estimated Total</span>
                                <motion.div
                                    key={totalCost}
                                    initial={{ scale: 1.1, color: 'var(--color-primary)' }}
                                    animate={{ scale: 1, color: 'white' }}
                                    className="total-price"
                                >
                                    {formatCurrency(totalCost)}
                                </motion.div>
                            </div>

                            <button
                                className="btn-primary full-width"
                                onClick={() => {
                                    const el = document.getElementById('contact');
                                    if (el) {
                                        el.scrollIntoView({ behavior: 'smooth' });
                                        // Optional: Highlight that we carried over context?
                                        // For now just scroll.
                                    }
                                }}
                            >
                                Proceed to Booking
                            </button>

                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .builder-section {
          padding: 4rem 2rem;
          background-color: var(--color-bg);
          position: relative;
        }

        .builder-section h2 {
            font-size: 2.5rem;
            margin-bottom: 3rem;
            text-align: center;
        }

        .builder-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
          max-width: 1200px;
          margin: 0 auto;
          align-items: start;
        }

        .config-group {
          margin-bottom: 3rem;
        }

        label {
          display: block;
          font-size: 0.9rem;
          color: var(--color-text-muted);
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .highlight {
            color: var(--color-primary);
            font-weight: 600;
        }

        /* Dest Grid Selector (New) */
        .dest-grid-selector {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 1rem;
        }

        .dest-card-option {
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: var(--radius-md);
            padding: 0.75rem;
            cursor: pointer;
            text-align: center;
            transition: all 0.2s;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.75rem;
        }
        
        .dest-card-option:hover, .dest-card-option.active {
            background: rgba(29, 78, 216, 0.1);
            border-color: var(--color-primary);
            transform: translateY(-2px);
        }
        
        .dest-card-img {
            width: 100%;
            aspect-ratio: 1;
            border-radius: 8px;
            overflow: hidden;
        }
        
        .dest-card-img img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .dest-card-option span {
            font-size: 0.9rem;
            color: white;
            font-weight: 500;
        }

        /* Tiers */
        .tier-cards {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
        }

        .tier-card {
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: var(--radius-md);
            padding: 1.5rem;
            cursor: pointer;
            transition: all 0.2s;
        }

        .tier-card:hover, .tier-card.active {
            border-color: var(--color-primary);
            background: rgba(29, 78, 216, 0.05);
            transform: translateY(-2px);
        }

        .tier-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }

        .tier-header h4 {
            font-weight: 600;
        }

        .tier-features {
            list-style: none;
            font-size: 0.85rem;
            color: var(--color-text-muted);
        }

        .tier-features li {
            margin-bottom: 0.25rem;
        }
        
        .tier-features .more {
            margin-top: 0.5rem;
            font-style: italic;
            opacity: 0.7;
        }

        /* Slider */
        .slider-container {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .slider-btn {
            background: rgba(255,255,255,0.1);
            border: none;
            color: white;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }
        
        .slider-btn:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }

        .range-track {
            flex-grow: 1;
        }
        
        input[type=range] {
            width: 100%;
            accent-color: var(--color-primary);
        }

        .range-labels {
            display: flex;
            justify-content: space-between;
            font-size: 0.8rem;
            color: var(--color-text-muted);
            margin-top: 0.5rem;
            padding: 0 3rem; 
        }

        /* Addons */
        .addons-list {
            display:grid;
            gap: 0.75rem;
        }

        .addon-item {
            display: flex;
            align-items: center;
            padding: 1rem;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: var(--radius-md);
            cursor: pointer;
            transition: all 0.2s;
            gap: 1rem;
        }

        .addon-icon {
            color: var(--color-primary);
            background: rgba(29, 78, 216, 0.1);
            padding: 0.5rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .addon-info {
            flex-grow: 1;
            display: flex;
            flex-direction: column;
        }

        .addon-item.active {
            border-color: var(--color-primary);
            background: rgba(29, 78, 216, 0.1);
        }

        .addon-price {
            font-size: 0.85rem;
            color: var(--color-text-muted);
        }

        .checkbox {
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .checkbox.checked {
            background: var(--color-primary);
            border-color: var(--color-primary);
        }

        /* Summary Panel */
        .summary-card.sticky {
            position: sticky;
            top: 2rem;
        }

        .summary-card {
            padding: 2rem;
        }

        .summary-card h3 {
            margin-bottom: 1.5rem;
        }

        .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 1rem;
            font-size: 0.95rem;
        }

        .summary-addons {
            margin-top: 1rem;
        }

        .summary-addon-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 0.5rem;
        }
        
        .summary-addon-tags span {
            background: rgba(255,255,255,0.1);
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            font-size: 0.8rem;
        }

        .divider {
            height: 1px;
            background: rgba(255,255,255,0.1);
            margin: 1.5rem 0;
        }

        .total-section {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 2rem;
        }

        .total-price {
            font-size: 2rem;
            font-weight: 700;
            line-height: 1;
        }

        .btn-primary.full-width {
            width: 100%;
            justify-content: center;
        }
        
        @media (max-width: 768px) {
            .builder-grid {
                grid-template-columns: 1fr;
                gap: 2rem;
            }
            
            .tier-cards {
                grid-template-columns: 1fr;
            }
            
            /* Mobile adjustment for summary card */
             .summary-card.sticky {
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                top: auto;
                margin: 0;
                border-radius: 16px 16px 0 0;
                z-index: 100;
                background: #0B1220; 
                padding: 1.5rem;
                box-shadow: 0 -4px 20px rgba(0,0,0,0.5);
                border-top: 1px solid rgba(255,255,255,0.1);
            }
            
             .builder-section {
                padding-bottom: 280px; 
            }
            
            .dest-grid-selector {
                 grid-template-columns: repeat(2, 1fr);
            }
        }
      `}</style>
        </section>
    )
}
