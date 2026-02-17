import React, { useEffect, useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Rocket, Zap, Radio, Globe, Activity, Trophy, Users, Sparkles } from 'lucide-react';
import logo from '../assets/avatar.png';
import hodImage from '../assets/HoD.png';
import directorImage from '../assets/thumb.JPG';
import uscsImage from '../assets/uscs.png';
import utsavImage from '../assets/utsav.png';
import vcImage from '../assets/Vice-Chancellor.png';
import vpImage from '../assets/vice-president.png';
import presidentImage from '../assets/president.png';
import ufoImage from '../assets/360_F_247106785_GDBMPkkwjM5YWie30xXt4O1C6dTCDe2J-removebg-preview.png';

import '../index.css';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useEvents } from '../context/EventContext';
const Starfield = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const layers = useMemo(() => {
        return [1, 2, 3].map((layer) => {
            let count = layer === 1 ? 30 : layer === 2 ? 20 : 10;
            if (isMobile) {
                count = layer === 1 ? 15 : layer === 2 ? 10 : 5;
            }

            const stars = Array.from({ length: count }, (_, i) => {
                const size = layer === 1 ? 'small' : layer === 2 ? 'medium' : 'large';
                return {
                    id: `${layer}-${i}`,
                    className: `star star--${size}`,
                    style: {
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 200}%`,
                        animationDuration: `${2 + Math.random() * 4}s`,
                        animationDelay: `${Math.random() * 3}s`,
                    }
                };
            });
            return { layer, stars };
        });
    }, [isMobile]);

    return (
        <div className="starfield">
            {layers.map(({ layer, stars }) => (
                <div key={layer} className={`star-layer star-layer--${layer}`}>
                    {stars.map(star => (
                        <div key={star.id} className={star.className} style={star.style} />
                    ))}
                </div>
            ))}
        </div>
    );
};
const Typewriter = ({ text, speed = 60, delay = 500 }) => {
    const [displayed, setDisplayed] = useState('');
    const [showCursor, setShowCursor] = useState(true);
    const [done, setDone] = useState(false);

    useEffect(() => {
        let timeout;
        const startTimeout = setTimeout(() => {
            let i = 0;
            const type = () => {
                if (i < text.length) {
                    setDisplayed(text.slice(0, i + 1));
                    i++;
                    timeout = setTimeout(type, speed);
                } else {
                    setDone(true);
                    setTimeout(() => setShowCursor(false), 2000);
                }
            };
            type();
        }, delay);
        return () => {
            clearTimeout(startTimeout);
            clearTimeout(timeout);
        };
    }, [text, speed, delay]);

    return (
        <span>
            {displayed}
            {showCursor && <span className="typewriter-cursor" />}
        </span>
    );
};
const CursorParticles = ({ containerRef }) => {
    const [particles, setParticles] = useState([]);
    const frameRef = useRef(0);
    const colors = ['#00f3ff', '#bd00ff', '#ffd700', '#ff0055', '#ffffff'];
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (isMobile) return;

        const container = containerRef.current;
        if (!container) return;

        const handleMove = (e) => {
            frameRef.current++;
            if (frameRef.current % 3 !== 0) return;

            const rect = container.getBoundingClientRect();
            const x = e.clientX;
            const y = e.clientY;

            if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) return;

            const id = Date.now() + Math.random();
            const px = (Math.random() - 0.5) * 60;
            const py = (Math.random() - 0.5) * 60 - 20;
            const color = colors[Math.floor(Math.random() * colors.length)];

            setParticles(prev => [...prev.slice(-15), { id, x, y, px, py, color }]);
        };

        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, [containerRef, isMobile]);

    useEffect(() => {
        if (particles.length === 0) return;
        const timer = setTimeout(() => {
            setParticles(prev => prev.slice(1));
        }, 800);
        return () => clearTimeout(timer);
    }, [particles]);

    if (isMobile) return null;

    return (
        <>
            {particles.map(p => (
                <div
                    key={p.id}
                    className="cursor-particle"
                    style={{
                        left: p.x,
                        top: p.y,
                        background: p.color,
                        boxShadow: `0 0 6px ${p.color}`,
                        '--px': `${p.px}px`,
                        '--py': `${p.py}px`,
                    }}
                />
            ))}
        </>
    );
};
const AnimatedCounter = ({ target, suffix = '', duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (!isInView || hasAnimated.current) return;
        hasAnimated.current = true;

        const numericTarget = parseInt(target.replace(/[^0-9]/g, ''));
        if (isNaN(numericTarget)) {
            setCount(target);
            return;
        }

        const startTime = performance.now();
        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * numericTarget);
            setCount(current);
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isInView, target, duration]);

    const prefix = target.startsWith('₹') ? '₹' : '';
    const display = typeof count === 'string' ? count : `${prefix}${count.toLocaleString()}${suffix}`;

    return <span ref={ref} className="counter-value">{display}</span>;
};
const AnimatedRocket = ({ scrollX, onLaunch, isLaunching }) => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <motion.div
            onClick={!isLaunching ? onLaunch : undefined}
            style={{
                position: 'absolute',
                bottom: isMobile ? '15%' : '30%',
                right: isMobile ? '10%' : '20%',
                x: isLaunching ? '-50%' : scrollX,
                zIndex: isLaunching ? 100 : 20,
                cursor: 'pointer'
            }}
            initial={{ y: 80, opacity: 0, rotate: -45 }}
            animate={isLaunching ? {
                top: '5%',
                right: '5%',
                x: 0,
                y: 0,
                scale: [1, 1, 0.2],
                opacity: [1, 1, 0],
                rotate: 0
            } : {
                y: 0, opacity: 1, rotate: -45
            }}
            transition={isLaunching ? {
                duration: 1.5,
                times: [0, 0.8, 1],
                ease: "easeInOut"
            } : { duration: 2, delay: 1.5, ease: 'easeOut' }}
        >
            <div className="rocket-wrapper">
                <Rocket size={isMobile ? 40 : 60} color="var(--accent-cyan)" style={{ filter: 'drop-shadow(0 0 15px #00f3ff)' }} />
                <div className="rocket-flame" style={{ width: isMobile ? '14px' : '20px', height: isMobile ? '20px' : '30px', bottom: isMobile ? '-10px' : '-15px' }} />
            </div>
        </motion.div>
    );
};
const FloatingOrbs = () => (
    <>
        <div className="floating-orb floating-orb--1" />
        <div className="floating-orb floating-orb--2" />
        <div className="floating-orb floating-orb--3" />
    </>
);

const Countdown = () => {
    const { siteConfig } = useSiteConfig();
    const calculateTimeLeft = () => {
        const difference = +new Date(siteConfig.countdownDate) - +new Date();
        let timeLeft = {};
        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    const timerComponents = [];
    Object.keys(timeLeft).forEach((interval) => {
        timerComponents.push(
            <motion.div
                key={interval}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ textAlign: 'center', margin: '0 1rem' }}
            >
                <motion.span
                    key={timeLeft[interval]}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-cyan)', fontFamily: 'Orbitron', display: 'block' }}
                >
                    {String(timeLeft[interval]).padStart(2, '0')}
                </motion.span>
                <span style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                    {interval}
                </span>
            </motion.div>
        );
    });

    return (
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', padding: '2rem 0' }}>
            {timerComponents.length ? timerComponents : <span style={{ fontSize: '2rem', color: 'var(--accent-cyan)' }}>Mission Launched!</span>}
        </div>
    );
};

const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.15,
            duration: 0.6,
            type: 'spring',
            stiffness: 100,
            damping: 15,
        }
    })
};

const LeadershipCard = ({ image, name, role, imgStyle = {}, index = 0 }) => (
    <motion.div
        custom={index}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        whileHover={{ y: -10, scale: 1.03 }}
        className="glass-card glow-card"
        style={{
            padding: '0',
            borderRadius: '16px',
            overflow: 'hidden',
            background: 'var(--glass-bg)',
            textAlign: 'center',
            height: '100%',
            border: 'var(--glass-border)'
        }}
    >
        <div style={{ height: '280px', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <motion.img
                src={image}
                alt={name}
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.5 }}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    ...imgStyle
                }}
            />
        </div>
        <div style={{ padding: '1.5rem' }}>
            <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.4rem', marginBottom: '0.3rem', fontFamily: 'Orbitron' }}>{name}</h3>
            <p style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>{role}</p>
        </div>
    </motion.div>
);
const SectionTitle = ({ title }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, type: 'spring' }}
        style={{ textAlign: 'center', margin: '4rem 0 3rem' }}
    >
        <h3 style={{
            color: 'var(--text-primary)',
            fontSize: '2rem',
            fontFamily: 'Orbitron',
            display: 'inline-block',
            borderBottom: '2px solid var(--accent-magenta)',
            paddingBottom: '0.5rem'
        }}>
            {title}
        </h3>
    </motion.div>
);

const sectionAnimations = {
    slideUp: {
        hidden: { opacity: 0, y: 80 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    },
    slideLeft: {
        hidden: { opacity: 0, x: -100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    },
    slideRight: {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.85 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.7, type: 'spring', stiffness: 100 } }
    },
    fadeRotate: {
        hidden: { opacity: 0, rotateX: 15 },
        visible: { opacity: 1, rotateX: 0, transition: { duration: 0.8, ease: 'easeOut' } }
    }
};

const AnimatedSection = ({ children, animation = 'slideUp', style = {}, className = '' }) => (
    <motion.section
        variants={sectionAnimations[animation]}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        style={style}
        className={className}
    >
        {children}
    </motion.section>
);
const UFO = ({ showSpotlight, isFlyingAway, isReceiving }) => (
    <motion.div
        initial={{ y: -200, x: 200, opacity: 0 }}
        animate={isFlyingAway ? {
            x: 1000,
            y: -500,
            rotate: -15,
            opacity: 0,
            transition: { duration: 2, ease: "easeInOut" }
        } : isReceiving ? {
            y: [0, 10, 0],
            x: 0,
            rotate: 0,
            opacity: 1,
            transition: { duration: 1.5 }
        } : {
            y: [0, -15, 0],
            x: 0,
            rotate: 45,
            opacity: 1
        }}
        transition={!isFlyingAway && !isReceiving ? {
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            default: { duration: 1.5, type: 'spring' }
        } : {}}
        style={{ position: 'absolute', top: '2%', right: '2%', zIndex: 20, willChange: 'transform' }}
    >

        <div style={{ position: 'relative', zIndex: 2 }}>
            <img
                src={ufoImage}
                alt="UFO"
                style={{
                    width: '300px',
                    height: 'auto',
                    filter: 'drop-shadow(0 0 20px rgba(243, 4, 32, 0.4))'
                }}
            />
        </div>
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={showSpotlight && !isFlyingAway ? { opacity: 0.5, height: '1800px' } : { opacity: 0, height: 0 }}
            style={{
                position: 'absolute',
                top: '65%',
                left: '50%',
                x: '-50%',
                width: '2800px',
                height: '2500px',
                background: 'var(--ufo-beam-gradient)',
                mixBlendMode: 'var(--ufo-beam-blend)',
                clipPath: 'polygon(49% 0, 51% 0, 100% 100%, 0% 100%)',
                pointerEvents: 'none',
                zIndex: -1,
                transformOrigin: 'top center',
                willChange: 'opacity, height'
            }}
        />
    </motion.div>
);
const HeroAnimationSequence = ({ isLaunching }) => {
    const { siteConfig } = useSiteConfig();
    const homeData = siteConfig.homeData || {};
    const hero = homeData.hero || {};
    const [step, setStep] = useState(0);
    const [isFlyingAway, setIsFlyingAway] = useState(false);
    const [entrySide] = useState(Math.random() > 0.5 ? 'left' : 'right');

    useEffect(() => {
        const sequence = async () => {
            await new Promise(r => setTimeout(r, 500)); setStep(1);
            await new Promise(r => setTimeout(r, 1500)); setStep(2);
            await new Promise(r => setTimeout(r, 800)); setStep(3);
        };
        if (!isLaunching && step === 0) {
            sequence();
        }
    }, [isLaunching, step]);

    useEffect(() => {
        if (isLaunching) {
            const sequence = async () => {
                await new Promise(r => setTimeout(r, 1000));
                await new Promise(r => setTimeout(r, 500));
                setIsFlyingAway(true);
            }
            sequence();
        }
    }, [isLaunching]);


    return (
        <div style={{ position: 'static', display: 'inline-block', minWidth: '300px', minHeight: '300px' }}>


            {step >= 1 && <UFO showSpotlight={step >= 2 && !isLaunching} isFlyingAway={isFlyingAway} isReceiving={isLaunching && !isFlyingAway} />}
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={step >= 3 ?
                    { scale: 1, opacity: 1, filter: 'brightness(1.5) drop-shadow(0 0 10px rgba(255, 0, 132, 0.8))' } :
                    { scale: 0.5, opacity: 0.1, filter: 'brightness(0.2) grayscale(100%)' }
                }
                transition={{ duration: 2.5, ease: "easeOut" }}
                style={{ position: 'relative', zIndex: 25 }}
            >
                <div style={{ textTransform: 'uppercase', fontSize: '1rem', fontWeight: 'bold', color: 'var(--accent-cyan)', marginBottom: '1rem' }}>
                    <Typewriter text={hero.typewriter || "Initiating Launch Sequence..."} speed={55} delay={500} />
                </div>
                <h1 className="gradient-text" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: '900', marginBottom: '0.5rem', letterSpacing: '2px', lineHeight: 1, fontFamily: 'Orbitron, sans-serif' }}>
                    {siteConfig.footerTitle || 'IT - UTSAV'} {siteConfig.season} <br />
                    <span style={{ color: 'transparent', WebkitTextStroke: '1px var(--accent-magenta)', fontFamily: 'Orbitron, sans-serif' }}>2026</span>
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: 1.6, borderLeft: '2px solid var(--accent-cyan)', paddingLeft: '1rem', textAlign: 'left', background: 'rgba(0, 243, 255, 0.05)' }}>
                    {hero.description || "USCS Command Center confirms: All systems nominal. Prepare to ascend. Innovation meets navigation."}
                </p>
            </motion.div>
        </div>
    );
};
const Home = () => {
    const { events } = useEvents();
    const { siteConfig, incrementVisitorCount } = useSiteConfig();

    useEffect(() => {
        const hasVisited = sessionStorage.getItem('hasVisited');
        if (!hasVisited) {
            incrementVisitorCount();
            sessionStorage.setItem('hasVisited', 'true');
        }
    }, []);
    const homeData = siteConfig.homeData || {};
    const { scrollY } = useScroll();
    const shipX = useTransform(scrollY, [0, 800], [0, 300]);
    const textY = useTransform(scrollY, [0, 500], [0, 250]);
    const heroRef = useRef(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [launching, setLaunching] = useState(false);

    const handleLaunch = () => {
        setLaunching(true);
    };


    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const missionCards = [
        { version: '3.0', year: '2025', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&auto=format&fit=crop&q=60' },
        { version: '2.0', year: '2024', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=60' },
        { version: '1.0', year: '2023', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=60' }
    ];

    const chiefPatron = [{ name: "Shri Jitender Joshi", role: "Chancellor & Chief Patron", image: presidentImage, imgStyle: { objectFit: 'contain' } }];
    const coChiefPatron = [{ name: "Ms. Ankita Joshi", role: "Vice-President & Co-Chief Patron", image: vpImage, imgStyle: { objectFit: 'contain' } }];
    const patrons = [
        { name: "Prof. Dharam Buddhi", role: "Patron", image: vcImage },
        { name: "Prof. Rajesh Bahuguna", role: "Patron", image: logo },
        { name: "Dr. Abhishek Joshi", role: "Patron", image: logo }
    ];
    const conveners = [
        { name: "Prof (Dr.) Sonal Sharma", role: "Dean & Convener", image: directorImage },
        { name: "Dr. Sameer Dev Sharma", role: "HoD & Convener", image: hodImage }
    ];

    return (
        <div style={{ minHeight: '100vh', overflowX: 'hidden', background: 'var(--bg-primary)' }}>
            <CursorParticles containerRef={heroRef} />
            <section ref={heroRef} className="hero" style={{
                height: '100vh',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1,
                perspective: '1000px'
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, #1a1a2e 0%, #05050a 100%)', zIndex: -10 }}></div>
                <Starfield />
                <FloatingOrbs />
                <div style={{ position: 'absolute', width: '200%', height: '200%', background: 'linear-gradient(rgba(0, 243, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px', transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)', animation: 'gridMove 20s linear infinite', zIndex: -5, opacity: 0.3 }}></div>

                <motion.div
                    initial={{ x: -100, y: 100, opacity: 0 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                    style={{ position: 'absolute', top: '20%', left: isMobile ? '-5%' : '10%', zIndex: -2 }}
                >
                    <Radio size={isMobile ? 30 : 40} color="var(--accent-magenta)" style={{ filter: 'drop-shadow(0 0 10px #bc13fe)' }} />
                </motion.div>

                <AnimatedRocket scrollX={shipX} isLaunching={launching} onLaunch={handleLaunch} />

                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    style={{ position: 'absolute', top: '60%', left: '5%', zIndex: -2 }}
                >
                    <Globe size={isMobile ? 20 : 30} color="var(--accent-gold)" style={{ filter: 'drop-shadow(0 0 8px #ffd700)', opacity: 0.6 }} />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0], x: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    style={{ position: 'absolute', top: '15%', right: '35%', zIndex: -2 }}
                >
                    <Sparkles size={isMobile ? 18 : 25} color="var(--accent-cyan)" style={{ filter: 'drop-shadow(0 0 8px #00f3ff)', opacity: 0.5 }} />
                </motion.div>

                <HeroAnimationSequence isLaunching={launching} />

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 6.5 }}
                    style={{ display: 'flex', gap: '2rem', justifyContent: 'center', position: 'absolute', bottom: '20%', width: '100%', zIndex: 20 }}
                >
                    <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
                        <Link to="/events" className="btn"><span>Engage Thrusters</span></Link>
                    </motion.div>
                </motion.div>

                <div style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '15vh', background: 'var(--bg-primary)', clipPath: 'polygon(0% 100%, 20% 40%, 35% 80%, 50% 50%, 65% 80%, 80% 40%, 100% 100%)', zIndex: -1, opacity: 0.8, borderTop: '2px solid var(--accent-cyan)' }}></div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}
                >
                    <div style={{ width: '24px', height: '40px', border: '2px solid rgba(0, 243, 255, 0.4)', borderRadius: '12px', display: 'flex', justifyContent: 'center', paddingTop: '8px' }}>
                        <motion.div animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ width: '4px', height: '8px', borderRadius: '2px', background: 'var(--accent-cyan)' }} />
                    </div>
                </motion.div>
            </section>

            <AnimatedSection animation="scaleIn" className="container" style={{ position: 'relative', zIndex: 10, marginTop: '-60px', marginBottom: '4rem' }}>
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    animate={{
                        boxShadow: [
                            "0 0 20px rgba(0, 243, 255, 0.2)",
                            "0 0 40px rgba(0, 243, 255, 0.5)",
                            "0 0 20px rgba(0, 243, 255, 0.2)"
                        ],
                        borderColor: [
                            "rgba(0, 243, 255, 0.5)",
                            "rgba(0, 243, 255, 1)",
                            "rgba(0, 243, 255, 0.5)"
                        ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        background: 'rgba(10, 10, 20, 0.95)',
                        padding: '1.5rem',
                        border: '1px solid var(--accent-cyan)',
                        borderRadius: '24px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(15px)',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}
                >
                    <h3 style={{
                        color: 'white',
                        fontFamily: 'Orbitron',
                        fontSize: '1.2rem',
                        marginBottom: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>Time to Liftoff</h3>
                    <div><Countdown /></div>
                </motion.div>
            </AnimatedSection>

            <section style={{ padding: '4rem 20px', position: 'relative' }}>
                <FloatingOrbs />
                <div className="container">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
                        {(homeData.sections || []).map((section, idx) => (
                            <React.Fragment key={section.id}>
                                <AnimatedSection animation={section.layout === 'left' ? "slideLeft" : "slideRight"}>
                                    <div style={{
                                        display: 'flex',
                                        gap: '4rem',
                                        alignItems: 'center',
                                        flexWrap: section.layout === 'left' ? 'wrap-reverse' : 'wrap',
                                        flexDirection: section.layout === 'left' ? 'row' : 'row-reverse'
                                    }}>
                                        <div style={{ flex: 1, minWidth: '300px' }}>
                                            <motion.h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }} initial={{ opacity: 0, x: section.layout === 'left' ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>{section.title}</motion.h2>
                                            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
                                                {section.content}
                                            </motion.p>
                                            {section.points && section.points.length > 0 && (
                                                <motion.ul initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} style={{ marginTop: '1.5rem', color: 'var(--accent-cyan)', listStyle: 'none' }}>
                                                    {section.points.map((item, i) => (
                                                        <motion.li key={i} initial={{ opacity: 0, x: section.layout === 'left' ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1 }} style={{ marginBottom: '0.5rem' }}>⚡ {item}</motion.li>
                                                    ))}
                                                </motion.ul>
                                            )}
                                            {/* Special icons for About IT-UTSAV if detected or just generic stats */}
                                            {section.title.toLowerCase().includes('utsav') && section.points.length === 0 && (
                                                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                                    {[
                                                        { icon: Trophy, label: 'Competitions', color: 'var(--accent-gold)' },
                                                        { icon: Globe, label: 'Networking', color: 'var(--accent-magenta)' },
                                                        { icon: Zap, label: 'Innovation', color: 'var(--accent-cyan)' }
                                                    ].map((item, i) => (
                                                        <motion.div key={i} className="glass-card" style={{ padding: '1rem', flex: 1, textAlign: 'center', borderRadius: '16px' }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15 }} whileHover={{ y: -5, borderColor: item.color }}>
                                                            <item.icon size={24} color={item.color} />
                                                            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{item.label}</p>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <motion.div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }} initial={{ opacity: 0, scale: 0.8, rotate: section.layout === 'left' ? -3 : 3 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, type: 'spring' }}>
                                            <motion.img
                                                src={section.image || (section.title.toLowerCase().includes('uscs') ? uscsImage : utsavImage)}
                                                alt={section.title}
                                                whileHover={{ scale: 1.05, boxShadow: `0 0 50px ${section.layout === 'left' ? 'rgba(0, 243, 255, 0.4)' : 'rgba(189, 0, 255, 0.4)'}` }}
                                                transition={{ duration: 0.3 }}
                                                style={{ width: '100%', maxWidth: '500px', borderRadius: '20px', boxShadow: `0 0 30px ${section.layout === 'left' ? 'rgba(0, 243, 255, 0.2)' : 'rgba(189, 0, 255, 0.2)'}`, border: `1px solid ${section.layout === 'left' ? 'rgba(0, 243, 255, 0.3)' : 'rgba(189, 0, 255, 0.3)'}` }}
                                            />
                                        </motion.div>
                                    </div>
                                </AnimatedSection>
                                {idx < homeData.sections.length - 1 && <div className="section-divider" />}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>



            <AnimatedSection animation="fadeRotate" style={{ padding: '6rem 20px', background: 'rgba(255,255,255,0.01)', position: 'relative' }}>
                <FloatingOrbs />
                <div className="container">
                    <motion.div style={{ textAlign: 'center', marginBottom: '4rem' }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>{homeData.councilTitle || "High Council"}</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>{homeData.councilSubtitle || "The visionaries guiding our mission."}</p>
                        <div className="section-divider" style={{ marginTop: '1.5rem' }} />
                    </motion.div>

                    <SectionTitle title="Chief Patron" />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 400px))', gap: '2rem', justifyContent: 'center' }}>
                        {chiefPatron.map((leader, index) => <LeadershipCard key={index} index={index} {...leader} />)}
                    </div>

                    <SectionTitle title="Co-Chief Patron" />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 400px))', gap: '2rem', justifyContent: 'center' }}>
                        {coChiefPatron.map((leader, index) => <LeadershipCard key={index} index={index} {...leader} />)}
                    </div>

                    <SectionTitle title="Patrons" />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', justifyContent: 'center', maxWidth: '1000px', margin: '0 auto' }}>
                        {patrons.map((leader, index) => <LeadershipCard key={index} index={index} {...leader} />)}
                    </div>

                    <SectionTitle title="Conveners" />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', justifyContent: 'center', maxWidth: '800px', margin: '0 auto' }}>
                        {conveners.map((leader, index) => <LeadershipCard key={index} index={index} {...leader} />)}
                    </div>
                </div>
            </AnimatedSection>
            <section style={{ padding: '4rem 20px', position: 'relative' }}>
                <FloatingOrbs />
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '3rem' }}
                    >
                        <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'Orbitron' }}>{homeData.missionLogsTitle || "Mission Logs"}</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>{homeData.missionLogsSubtitle || "Reliving the legacy of previous expeditions."}</p>


                    </motion.div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        justifyContent: 'center'
                    }}>
                        {missionCards.map((mission, index) => (
                            <Link to={`/gallery?year=${mission.year}`} key={index} style={{ textDecoration: 'none' }}>
                                <motion.div
                                    whileHover={{ scale: 1.03, y: -5 }}
                                    className="glass-card"
                                    style={{
                                        overflow: 'hidden',
                                        borderRadius: '16px',
                                        border: 'var(--glass-border)',
                                        position: 'relative',
                                        aspectRatio: '4/3',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <img
                                        src={mission.image}
                                        alt={`Event ${mission.version}`}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.5s ease',
                                            filter: 'brightness(0.7)'
                                        }}
                                        onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: 'rgba(0,0,0,0.3)',
                                        zIndex: 2
                                    }}>
                                        <h3 style={{ fontSize: '3rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem', fontFamily: 'Orbitron', textShadow: '0 0 20px black' }}>{mission.version}</h3>
                                        <p style={{ color: 'white', fontSize: '1.2rem', fontFamily: 'Orbitron', letterSpacing: '2px' }}>{mission.year}</p>
                                        <div style={{
                                            marginTop: '1.5rem',
                                            padding: '8px 20px',
                                            border: '1px solid var(--accent-cyan)',
                                            borderRadius: '20px',
                                            color: 'var(--accent-cyan)',
                                            fontSize: '0.9rem',
                                            background: 'rgba(0,0,0,0.6)'
                                        }}>
                                            Mission Accomplished
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatedSection animation="slideLeft" className="container" style={{ padding: '2rem 0 6rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'Orbitron' }}>News Corner</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Our Last Mission's Highlights.</p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[
                        {
                            title: "Registration Live!",
                            date: "March 15, 2026",
                            desc: "Portals are now open. Secure your spot in the upcoming tech expeditions.",
                            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"
                        },
                        {
                            title: "Hackathon Themes Revealed",
                            date: "March 10, 2026",
                            desc: "Prepare for challenges in AI, Blockchain, and Cyber Security.",
                            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80"
                        },
                        {
                            title: "Guest Speaker Announcement",
                            date: "March 05, 2026",
                            desc: "Industry leaders from top tech giants will be joining us.",
                            image: "https://images.unsplash.com/photo-1475721027767-4d0637c609d3?w=800&q=80"
                        }
                    ].map((news, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="glass-card"
                            style={{
                                padding: '0',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                border: 'var(--glass-border)',
                                background: 'rgba(10, 10, 20, 0.6)'
                            }}
                        >
                            <div style={{ height: '200px', overflow: 'hidden' }}>
                                <img src={news.image} alt={news.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem', fontFamily: 'Orbitron' }}>{news.date}</div>
                                <h3 style={{ color: 'white', marginBottom: '0.8rem', fontSize: '1.2rem' }}>{news.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{news.desc}</p>
                                <motion.button
                                    whileHover={{ x: 5 }}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'var(--accent-magenta)',
                                        marginTop: '1rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        fontSize: '0.9rem',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    Read More <span style={{ fontSize: '1.2rem' }}>→</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </AnimatedSection>

            <AnimatedSection animation="slideUp" className="container" style={{ padding: '4rem 0' }}>
                <motion.div whileHover={{ borderColor: 'rgba(0, 243, 255, 0.3)' }} style={{ background: 'rgba(10, 10, 20, 0.4)', padding: '2rem', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', borderRadius: '20px', transition: 'border-color 0.3s ease' }}>
                    {[
                        { icon: Trophy, label: "Prize Sector", value: "₹2", suffix: " Lakh+", color: "var(--accent-gold)" },
                        { icon: Users, label: "Crew Capacity", value: "1000", suffix: "+ Cadets", color: "var(--accent-cyan)" },
                        { icon: Activity, label: "Events", value: "15", suffix: "+ Missions", color: "var(--accent-magenta)" }
                    ].map((stat, index) => (
                        <motion.div key={index} style={{ textAlign: 'center', minWidth: '200px' }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} whileHover={{ scale: 1.1 }}>
                            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}>
                                <stat.icon size={30} color={stat.color} style={{ marginBottom: '0.5rem' }} />
                            </motion.div>
                            <h3 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.2rem', fontFamily: 'Orbitron', overflow: 'hidden' }}>
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatedSection>
        </div>
    );
};

export default Home;
