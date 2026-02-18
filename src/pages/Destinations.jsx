import DestinationBuilder from '../components/DestinationBuilder'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'

export default function Destinations() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div style={{ paddingTop: '80px' }}> {/* Add padding for fixed navbar */}
                <DestinationBuilder />

            </div>
        </motion.div >
    )
}
