import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import '../index.css';
import directorImage from '../assets/thumb.JPG';
import { useSiteConfig } from '../context/SiteConfigContext';

const DirectorMessage = () => {
    const { siteConfig } = useSiteConfig();
    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>Leadership Speak</h1>
                    <div style={{ width: '100px', height: '4px', background: 'var(--accent-red)', margin: '0 auto' }}></div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ position: 'relative' }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '-20px', left: '-20px',
                            width: '100%', height: '100%',
                            border: '2px solid var(--accent-gold)',
                            zIndex: 0
                        }}></div>

                        <img
                            src={directorImage}
                            alt="Prof (Dr.) Sonal Sharma"
                            style={{
                                width: '100%',
                                borderRadius: '4px',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                position: 'relative',
                                zIndex: 1,
                                filter: 'grayscale(0%) contrast(1.1)',
                                aspectRatio: '3/4',
                                objectFit: 'cover',
                                objectPosition: 'top'
                            }}
                        />

                        <div style={{
                            marginTop: '1.5rem',
                            textAlign: 'center',
                            background: 'var(--bg-secondary)',
                            padding: '1.5rem',
                            borderTop: '4px solid var(--accent-red)'
                        }}>
                            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Prof (Dr.) Sonal Sharma</h2>
                            <p style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>Director, USCS</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Quote size={60} color="var(--accent-red)" style={{ opacity: 0.3, marginBottom: '-2rem' }} />

                        <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8', textAlign: 'justify' }}>
                            {(siteConfig.directorMessage || '').split('\n\n').map((para, index) => (
                                <p key={index} style={{ marginBottom: '1.5rem' }}>
                                    {para.replace('{{season}}', siteConfig.season)}
                                </p>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default DirectorMessage;
