import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'var(--bg-primary)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            flexDirection: 'column'
        }}>
            <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        border: '2px solid transparent',
                        borderTop: '2px solid var(--accent-cyan)',
                        position: 'absolute',
                        inset: 0,
                        margin: 'auto'
                    }}
                />

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        border: '2px solid transparent',
                        borderBottom: '2px solid var(--accent-magenta)',
                        position: 'absolute',
                        inset: 0,
                        margin: 'auto'
                    }}
                />

                <motion.div
                    animate={{
                        scale: [0.8, 1.2, 0.8],
                        boxShadow: [
                            "0 0 10px var(--accent-cyan)",
                            "0 0 30px var(--accent-cyan)",
                            "0 0 10px var(--accent-cyan)"
                        ]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
                        zIndex: 1
                    }}
                />
            </div>
            <motion.h2
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{
                    marginTop: '100px',
                    color: 'var(--text-primary)',
                    fontFamily: 'Orbitron, sans-serif',
                    letterSpacing: '5px',
                    fontSize: '1rem',
                    textAlign: 'center'
                }}
            >
                SYSTEM INITIALIZING...
            </motion.h2>
        </div>
    );
};

export default Loader;
