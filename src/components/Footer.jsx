import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, MessageCircle, ArrowUp, Mail, Phone, MapPin, X, Twitter, Youtube, Github, Globe } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import { useSiteConfig } from '../context/SiteConfigContext';

const Footer = () => {
    const { events } = useEvents();
    const { siteConfig } = useSiteConfig();
    const [modalContent, setModalContent] = useState(null);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const renderContent = (text) => {
        if (!text) return null;
        return text.split('###').map((section, index) => {
            const trimmed = section.trim();
            if (!trimmed) return null;
            const firstNewLine = trimmed.indexOf('\n');
            let title = trimmed;
            let body = '';

            if (firstNewLine !== -1) {
                title = trimmed.substring(0, firstNewLine).trim();
                body = trimmed.substring(firstNewLine).trim();
            }

            return (
                <div key={index} style={{ marginBottom: '2rem' }}>
                    {title && (
                        <h3 className="gradient-text" style={{
                            fontSize: '1.4rem',
                            marginBottom: '0.8rem',
                            fontWeight: '800',
                            letterSpacing: '0.5px'
                        }}>
                            {title}
                        </h3>
                    )}
                    {body && (
                        <div style={{ fontSize: '1rem', opacity: 0.9 }}>
                            {body.split('\n').map((line, i) => {
                                const trimmedLine = line.trim();
                                if (!trimmedLine) return null;
                                if (trimmedLine.startsWith('- ')) {
                                    return (
                                        <div key={i} style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '0.7rem',
                                            marginBottom: '0.6rem',
                                            color: 'var(--text-primary)',
                                            lineHeight: '1.7'
                                        }}>
                                            <span style={{
                                                color: 'var(--accent-cyan)',
                                                fontSize: '1.1rem',
                                                animation: 'pulse 2s ease-in-out infinite',
                                                display: 'inline-block',
                                                flexShrink: 0,
                                                marginTop: '2px'
                                            }}>▸</span>
                                            <span>{trimmedLine.substring(2)}</span>
                                        </div>
                                    );
                                }
                                return (
                                    <p key={i} style={{
                                        color: 'var(--text-primary)',
                                        lineHeight: '1.8',
                                        marginBottom: '0.5rem'
                                    }}>
                                        {trimmedLine}
                                    </p>
                                );
                            })}
                        </div>
                    )}
                </div>
            );
        });
    };

    const showMessage = (title) => {
        if (title === 'Terms and Conditions') {
            setModalContent({ title, content: siteConfig.terms });
        } else if (title === 'Privacy Policy') {
            setModalContent({ title, content: siteConfig.privacy });
        }
    };

    const midpoint = Math.ceil(events.length / 2);
    const leftEvents = events.slice(0, midpoint);
    const rightEvents = events.slice(midpoint);

    return (
        <footer style={{
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            paddingTop: '4rem',
            borderTop: '1px solid var(--glass-border)',
            position: 'relative',
            zIndex: 10
        }}>

            {modalContent && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0,0,0,0.85)',
                    backdropFilter: 'blur(5px)',
                    zIndex: 10000,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '2rem'
                }} onClick={() => setModalContent(null)}>
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="glass-card"
                        style={{
                            background: '#0a0a16',
                            width: '100%',
                            maxWidth: '800px',
                            maxHeight: '80vh',
                            overflowY: 'auto',
                            padding: '2rem',
                            position: 'relative',
                            border: '1px solid var(--accent-cyan)',
                            borderRadius: '20px',
                            boxShadow: '0 0 50px rgba(0, 243, 255, 0.1)'
                        }}
                    >
                        <button
                            onClick={() => setModalContent(null)}
                            style={{
                                position: 'absolute',
                                top: '1.5rem',
                                right: '1.5rem',
                                background: 'rgba(255,255,255,0.1)',
                                border: 'none',
                                color: 'white',
                                cursor: 'pointer',
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'background 0.3s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'var(--accent-crimson)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        >
                            <X size={18} />
                        </button>
                        <h2 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>{modalContent.title}</h2>
                        <div style={{ marginTop: '1rem' }}>
                            {renderContent(modalContent.content)}
                        </div>
                    </div>
                </div>
            )}

            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', paddingBottom: '3rem' }}>

                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={siteConfig.logo} alt="USCS Logo" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: '900' }}>
                                {siteConfig.footerTitle || 'IT - UTSAV'} <span style={{ color: 'var(--accent-magenta)' }}>{siteConfig.season}</span>
                            </h3>
                            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Love Towards Technology</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                        <a href="https://www.google.com/maps/search/?api=1&query=Uttaranchal+University+Dehradun+Uttarakhand" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
                            <MapPin size={18} color="var(--accent-crimson)" />
                            <span>USCS (Uttaranchal School of Computing Sciences)</span>
                        </a>
                        <a href="tel:+919927507939" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
                            <Phone size={18} color="var(--accent-crimson)" />
                            <span>+91 9927507939</span>
                        </a>
                        <a href="mailto:uscsitutsav@gmail.com" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-cyan)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
                            <Mail size={18} color="var(--accent-crimson)" />
                            <span>uscsitutsav@gmail.com</span>
                        </a>
                    </div>

                    <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Useful Links</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li>
                            <Link to="/director-message" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-gold)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                Director’s Message
                            </Link>
                        </li>
                        <li>
                            <Link to="/hod-message" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s', textDecoration: 'none' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-gold)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                Hod Message
                            </Link>
                        </li>
                        {['Terms and Conditions', 'Privacy Policy'].map(item => (
                            <li key={item}>
                                <button
                                    onClick={() => showMessage(item)}
                                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', textAlign: 'left', padding: 0, fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}
                                    onMouseOver={(e) => e.target.style.color = 'var(--accent-gold)'}
                                    onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                                >
                                    {item}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Events</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {leftEvents.map(evt => (
                                <li key={evt.id}>
                                    <Link to={`/event/${evt.id}`} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-cyan)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                        {evt.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {rightEvents.map(evt => (
                                <li key={evt.id}>
                                    <Link to={`/event/${evt.id}`} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-cyan)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                                        {evt.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div style={{
                    border: '1px solid var(--accent-crimson)',
                    background: 'rgba(255, 0, 85, 0.1)',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    boxShadow: '0 0 15px rgba(255, 0, 85, 0.2)'
                }}>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent-crimson)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        ⚠️ Disclaimer:
                    </h4>
                    {siteConfig.disclaimers && siteConfig.disclaimers.length > 0 ? (
                        <ol style={{ paddingLeft: '1.2rem', color: 'var(--text-primary)', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontWeight: 'bold' }}>
                            {siteConfig.disclaimers.map(disclaimer => (
                                <li key={disclaimer.id}>{disclaimer.text}</li>
                            ))}
                        </ol>
                    ) : (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No disclaimers available.</p>
                    )}
                </div>
            </div>
            <div style={{
                background: 'var(--bg-primary)',
                padding: '2rem 0',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0, left: '10%', right: '10%', height: '1px',
                    background: 'linear-gradient(90deg, transparent, #00f0ff, transparent)',
                    boxShadow: '0 0 20px #00f0ff'
                }}></div>

                <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
                    <div style={{
                        background: 'var(--card-hover-bg)',
                        border: '1px solid var(--accent-cyan)',
                        borderRadius: '50px',
                        padding: '1rem 2rem',
                        display: 'inline-block',
                        boxShadow: '0 0 30px rgba(0, 240, 255, 0.15)',
                        marginBottom: '1.5rem'
                    }}>
                        <p style={{ margin: 0, fontWeight: 'bold' }}>
                            © IT-Utsav 2026 - 2029. All Rights Reserved.
                        </p>
                        <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem' }}>
                            Designed with passion & precision by
                            <a href="https://linktr.ee/dr5t" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                <span style={{ color: '#ff3e00', cursor: 'pointer' }}> !,Dr-D (Shaurya Tiwari)</span>
                            </a>
                            & <span style={{ color: '#00f0ff' }}>Yatharth Bhatt</span>. Fueling innovation, one event at a time! 🚀
                        </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
                        {siteConfig.socialLinks && siteConfig.socialLinks.map((link) => {
                            const icons = { Instagram, Linkedin, Facebook, MessageCircle, Twitter, Youtube, Github, Globe };
                            const IconComponent = icons[link.icon] || Globe;
                            return (
                                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--accent-cyan)'} onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>
                                    <IconComponent size={24} />
                                </a>
                            );
                        })}
                    </div>
                </div>
                <button
                    onClick={scrollToTop}
                    style={{
                        position: 'absolute',
                        bottom: '2rem',
                        right: '2rem',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'var(--accent-primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white',
                        boxShadow: '0 0 15px var(--accent-primary)'
                    }}
                >
                    <ArrowUp size={20} />
                </button>
            </div>
        </footer>
    );
};



export default Footer;
