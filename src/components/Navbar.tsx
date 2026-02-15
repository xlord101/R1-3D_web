import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                padding: '24px 48px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 100,
                color: '#fff',
                fontFamily: 'var(--font-body)',
                background: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
            }}
        >
            {/* Left */}
            <div style={{ flex: 1, fontWeight: 700, fontSize: '24px', letterSpacing: '-0.05em' }}>
                rabbit
            </div>

            {/* Center */}
            <div style={{
                flex: 2,
                display: 'flex',
                justifyContent: 'center',
                gap: '40px',
                fontSize: '14px',
                fontWeight: 500
            }}>
                {['r1', 'rabbitOS 2', 'OpenClaw', 'Specs'].map((link) => (
                    <a key={link} href="#" style={{ opacity: 0.8, transition: 'opacity 0.2s' }} className="nav-link">
                        {link}
                    </a>
                ))}
            </div>

            {/* Right */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                <button style={{
                    background: 'linear-gradient(135deg, #FF5705 0%, #FF8A00 100%)',
                    color: '#000',
                    padding: '12px 24px',
                    borderRadius: '24px',
                    fontSize: '14px',
                    fontWeight: 700,
                    boxShadow: '0 4px 24px rgba(255, 87, 5, 0.25)'
                }}>
                    Get R1 — $199
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
