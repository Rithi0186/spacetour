import { motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <motion.nav
            className="navbar"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="container nav-container">
                <Link to="/" className="logo-container">
                    <img src="/logo.png" alt="Skyvora Logo" className="logo-img" />
                </Link>

                <div className="nav-links">
                    <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Home
                    </NavLink>
                    <NavLink to="/destinations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Destinations
                    </NavLink>
                    <NavLink to="/training" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Training
                    </NavLink>
                    <NavLink to="/safety" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                        Safety
                    </NavLink>
                </div>

                <Link to="/destinations" className="btn-primary nav-cta">
                    Book Flight
                </Link>
            </div>

            <style>{`
            .navbar {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                padding: 2rem 0;
                z-index: 10;
            }
            
            .nav-container {
                display: flex;
                justify-content: center; /* Centered as requested */
                align-items: center;
                gap: 4rem; /* Add gap since we removed space-between */
                position: relative;
            }
            
            /* Logo absolute on left to keep nav centered or just keep it in flow?
               "Centerly align" usually means navigation links are in the middle. 
               Let's try a centered layout with logo on left, links center, CTA right.
               BUT standard center align request often implies the whole block.
               
               Let's go with:
               Logo | Links (Centered) | CTA
            */
            
            .nav-container {
                display: grid;
                grid-template-columns: 1fr auto 1fr;
                align-items: center;
            }
            
            .nav-links {
                justify-self: center;
            }
            
            .nav-cta {
                justify-self: end;
            }
            
            .logo-container {
                justify-self: start;
            }
            
            .logo-container {
                display: flex;
                align-items: center;
            }

            .logo-img {
                height: 40px; 
                width: auto;
                object-fit: contain;
            }

            .nav-links {
                display: flex;
                gap: 2rem;
                background: rgba(255, 255, 255, 0.05); /* Glass pill styling */
                padding: 0.5rem 2rem;
                border-radius: 50px;
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            .nav-link {
                color: rgba(255, 255, 255, 0.7);
                font-size: 0.95rem;
                font-weight: 500;
                transition: all 0.2s;
                position: relative;
            }

            .nav-link:hover {
                color: white;
            }

            .nav-link.active {
                color: white;
            }
            
            .nav-link.active::after {
                content: '';
                position: absolute;
                bottom: -4px;
                left: 0;
                width: 100%;
                height: 2px;
                background: var(--color-primary);
                border-radius: 2px;
            }

            .nav-cta {
                padding: 0.6rem 1.5rem;
                font-size: 0.9rem;
            }

            @media (max-width: 768px) {
                .navbar {
                    padding: 1rem 0;
                }
                
                .nav-container {
                     flex-direction: column;
                     gap: 1rem;
                }
                
                .nav-links {
                    width: 100%;
                    justify-content: center;
                    padding: 1rem;
                    border-radius: 12px;
                }
                
                .nav-cta {
                    display: none; /* Hide CTA on mobile to save space, redundant with Hero CTA */
                }
            }
        `}</style>
        </motion.nav>
    )
}
