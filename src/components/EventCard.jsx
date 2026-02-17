import React from 'react';
import { Calendar, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const EventCard = ({ event, onClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{
                y: -10,
                scale: 1.02,
                boxShadow: "0 0 30px rgba(0, 243, 255, 0.25), inset 0 0 20px rgba(0, 243, 255, 0.05)",
                borderColor: "rgba(0, 243, 255, 0.6)"
            }}
            onClick={onClick}
            style={{
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '20px',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                height: '100%'
            }}
        >

            <div className="image-container" style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>

                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 50%, rgba(3, 3, 5, 0.9) 100%)',
                    zIndex: 2,
                    pointerEvents: 'none'
                }}></div>

                <img
                    src={event.image || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800'}
                    alt={event.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                    className="card-img"
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1) rotate(2deg)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1.0) rotate(0deg)'}
                />


                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(0, 243, 255, 0.1)',
                    border: '1px solid rgba(0, 243, 255, 0.4)',
                    color: 'var(--accent-cyan)',
                    padding: '0.4rem 1rem',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    borderRadius: '30px',
                    zIndex: 3,
                    backdropFilter: 'blur(5px)',
                    boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)'
                }}>
                    {event.category}
                </div>
            </div>


            <div style={{ padding: '1.8rem', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 3 }}>
                <h3 style={{
                    fontSize: '1.6rem',
                    marginBottom: '0.8rem',
                    color: 'white',
                    fontFamily: 'var(--font-heading)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    textShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
                }}>
                    {event.title}
                </h3>


                <div style={{
                    width: '100%',
                    height: '1px',
                    background: 'linear-gradient(90deg, var(--accent-magenta), transparent)',
                    marginBottom: '1.2rem',
                    boxShadow: '0 0 8px var(--accent-magenta)'
                }}></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.8rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Calendar size={16} color="var(--accent-cyan)" />
                        <span style={{ fontWeight: 500 }}>{event.date}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Clock size={16} color="var(--accent-magenta)" />
                        <span style={{ fontWeight: 500 }}>{event.time}</span>
                    </div>
                </div>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>Entry Fee</span>
                        <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'white', textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>₹{event.price}</span>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: 'var(--accent-cyan)', color: 'black' }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            background: 'transparent',
                            border: '1px solid var(--accent-cyan)',
                            color: 'var(--accent-cyan)',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '50px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.9rem',
                            fontWeight: 'bold',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        View <ArrowUpRight size={18} />
                    </motion.button>
                </div>
            </div>
            <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(0, 243, 255, 0.05) 0%, transparent 70%)',
                opacity: 0,
                transition: 'opacity 0.5s ease',
                pointerEvents: 'none',
                zIndex: 1
            }} className="hover-glow"></div>

            <style>{`
                .glass-card:hover .hover-glow {
                    opacity: 1;
                }
            `}</style>
        </motion.div>
    );
};

export default EventCard;
