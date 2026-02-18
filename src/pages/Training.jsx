import { motion } from 'framer-motion'

export default function Training() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container"
            style={{ paddingTop: '100px', minHeight: '100vh' }}
        >
            <div className="container" style={{ textAlign: 'center' }}>
                <h1>Mission Training Center</h1>
                <p className="lead" style={{ maxWidth: '600px', margin: '2rem auto', color: 'var(--color-text-muted)' }}>
                    Prepare for the void with our world-class astronaut curriculum.
                    From zero-g acclimatization to emergency protocols, we ensure you are mission-ready.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginTop: '4rem'
                }}>
                    {['Physical Conditioning', 'Zero-G Simulation', 'System Operations'].map((item, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                            <h3>{item}</h3>
                            <p style={{ marginTop: '1rem', color: 'var(--color-text-muted)' }}>
                                Rigorous modules designed to adapt your body and mind for space travel.
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}
