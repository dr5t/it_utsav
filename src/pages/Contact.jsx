import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram, MessageCircle, Twitter, Youtube, Github, Globe } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import '../index.css';

const Contact = () => {
    const { siteConfig } = useSiteConfig();
    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)', paddingBottom: '4rem' }}>

            <div className="container">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="gradient-text"
                    style={{
                        fontSize: '3.5rem',
                        textAlign: 'center',
                        marginBottom: '3rem',
                        textTransform: 'uppercase'
                    }}
                >
                    Contact Us
                </motion.h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    alignItems: 'start'
                }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card"
                        style={{
                            borderRadius: '12px',
                            overflow: 'hidden',
                            height: '500px',
                            border: 'var(--glass-border)'
                        }}
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.63073733237!2d77.93043232077994!3d30.33418290333216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d53a99252c4b%3A0xe67db511387d55e8!2sUttaranchal%20University!5e0!3m2!1sen!2sin!4v1739525149313!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="University Map"
                        ></iframe>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card"
                        style={{
                            padding: '3rem',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            borderRadius: '12px',
                            border: 'var(--glass-border)',
                            background: 'var(--glass-bg)'
                        }}
                    >
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Contact Details</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
                            Get In Touch With Us For Expert Guidance, Inquiries, Or Collaborations. We're Here To Assist You—Reach Out Today!
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    background: 'rgba(230, 0, 0, 0.1)',
                                    padding: '10px',
                                    borderRadius: '50%',
                                    color: 'var(--accent-red)'
                                }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.2rem' }}>Address</h4>
                                    <p style={{ color: 'var(--text-primary)' }}>Uttaranchal University, Dehradun</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    background: 'rgba(230, 0, 0, 0.1)',
                                    padding: '10px',
                                    borderRadius: '50%',
                                    color: 'var(--accent-red)'
                                }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.2rem' }}>Ms. Manisha Saini</h4>
                                    <a href="tel:+919927507939" style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>+91 9927507939</a>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    background: 'rgba(230, 0, 0, 0.1)',
                                    padding: '10px',
                                    borderRadius: '50%',
                                    color: 'var(--accent-red)'
                                }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.2rem' }}>Ms. Manisha Khanduja</h4>
                                    <a href="tel:+919719143709" style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>+91 9719143709</a>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    background: 'rgba(230, 0, 0, 0.1)',
                                    padding: '10px',
                                    borderRadius: '50%',
                                    color: 'var(--accent-red)'
                                }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.2rem' }}>E-Mail</h4>
                                    <a href="mailto:uscsitutsav@gmail.com" style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>uscsitutsav@gmail.com</a>
                                </div>
                            </div>

                        </div>
                        <div style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem' }}>
                            {siteConfig.socialLinks && siteConfig.socialLinks.map((link) => {
                                const icons = { Instagram, Linkedin, Facebook, MessageCircle, Twitter, Youtube, Github, Globe };
                                const IconComponent = icons[link.icon] || Globe;
                                return (
                                    <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="social-icon" style={{
                                        color: 'var(--text-secondary)',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        <IconComponent size={24} onMouseOver={(e) => e.target.style.color = 'var(--accent-red)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'} />
                                    </a>
                                );
                            })}
                        </div>

                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
