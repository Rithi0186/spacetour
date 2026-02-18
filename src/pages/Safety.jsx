import { motion } from 'framer-motion'
import { Shield, CheckCircle, Activity } from 'lucide-react'

export default function Safety() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container"
            style={{ paddingTop: '100px', minHeight: '100vh' }}
        >
            <div className="container" style={{ textAlign: 'center' }}>
                <h1>Safety First Protocols</h1>
                <p className="lead" style={{ maxWidth: '600px', margin: '2rem auto', color: 'var(--color-text-muted)' }}>
                    Your safety is our absolute priority. We operate with a 100% safety rating
                    backed by redundant systems and elite medical support.
                </p>

                <div style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
                    <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '800px', display: 'flex', alignItems: 'center', gap: '2rem', textAlign: 'left' }}>
                        <Shield size={48} color="#10B981" />
                        <div>
                            <h3>Launch Reliability</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>Partnered with certified launch providers with a proven track record.</p>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '800px', display: 'flex', alignItems: 'center', gap: '2rem', textAlign: 'left' }}>
                        <Activity size={48} color="#3B82F6" />
                        <div>
                            <h3>Medical Monitoring</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>Real-time biometric tracking for every passenger during ascent and descent.</p>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '800px', display: 'flex', alignItems: 'center', gap: '2rem', textAlign: 'left' }}>
                        <CheckCircle size={48} color="#F59E0B" />
                        <div>
                            <h3>Emergency Return</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>Automated abort sequences available at any stage of the flight.</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
