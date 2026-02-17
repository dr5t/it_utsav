import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import '../index.css';
import { useTheme } from '../context/ThemeContext';
import { useSiteConfig } from '../context/SiteConfigContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { theme, setTheme } = useTheme();
    const { siteConfig } = useSiteConfig();
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const toggleTheme = () => {
        if (theme === 'light') setTheme('dark');
        else if (theme === 'dark') setTheme('system');
        else setTheme('light');
    };

    const ThemeIcon = () => {
        if (theme === 'light') return <Sun size={20} color="var(--accent-gold)" />;
        if (theme === 'dark') return <Moon size={20} color="var(--accent-cyan)" />;
        return <Monitor size={20} color="var(--text-secondary)" />;
    };

    return (
        <nav style={{
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 1000,
            background: scrolled ? 'var(--bg-secondary)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
            transition: 'all 0.4s ease'
        }}>
            <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {/* Logo Image */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={siteConfig.logo} alt="USCS Logo" style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                    <Link to="/" style={{ fontSize: '1.4rem', fontWeight: '900', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', lineHeight: '0.9', letterSpacing: '-1px', textDecoration: 'none' }}>
                        IT - <span style={{ color: 'var(--accent-crimson)' }}>UTSAV</span> {siteConfig.season}
                    </Link>
                </div>
            </div>
            <div className="desktop-menu">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/events" className="nav-link">The Events</Link>
                <Link to="/gallery" className="nav-link">Gallery</Link>
                <Link to="/about" className="nav-link">Legacy</Link>
                <Link to="/contact" className="nav-link">Contact</Link>


                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid var(--glass-border)',
                        cursor: 'pointer',
                        padding: '8px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease'
                    }}
                    title={`Theme: ${theme}`}
                >
                    <ThemeIcon />
                </button>

                <Link to="/schedule" className="btn" style={{
                    padding: '8px 24px',
                    fontSize: '0.8rem',
                    skewX: '-10deg',
                    background: 'linear-gradient(45deg, var(--accent-magenta), var(--accent-cyan))',
                    marginRight: '0.5rem',
                    color: 'white',
                    border: 'none'
                }}>
                    <span>Schedules</span>
                </Link>
                <Link to="/events" className="btn" style={{ padding: '8px 24px', fontSize: '0.8rem', skewX: '-10deg' }}>
                    <span>Register</span>
                </Link>
            </div>


            <div className="mobile-toggle">
                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '8px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <ThemeIcon />
                </button>
                <div onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>
                    {isOpen ? <X color="var(--accent-crimson)" /> : <Menu color="var(--text-primary)" />}
                </div>
            </div>
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    width: '100%',
                    height: '100vh',
                    background: 'var(--bg-primary)',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem',
                    alignItems: 'center',
                    zIndex: 999
                }}>
                    <Link to="/" className="nav-link" style={{ fontSize: '1.5rem' }}>Home</Link>
                    <Link to="/events" className="nav-link" style={{ fontSize: '1.5rem' }}>Events</Link>
                    <Link to="/about" className="nav-link" style={{ fontSize: '1.5rem' }}>Legacy</Link>
                    <Link to="/contact" className="nav-link" style={{ fontSize: '1.5rem' }}>Contact</Link>
                    <Link to="/events" className="btn" style={{ width: '80%', textAlign: 'center' }}><span>Register</span></Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
