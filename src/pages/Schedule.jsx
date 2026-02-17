import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Tag } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import '../index.css';

const Schedule = () => {
    const { events } = useEvents();
    const uniqueDates = [...new Set(events.map(e => e.date))];

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>Event Schedule</h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        Plan your day at IT-UTSAV 2026. Don't miss out on the action!
                    </p>
                </div>

                {uniqueDates.map((date, index) => (
                    <div key={index} style={{ marginBottom: '4rem' }}>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            style={{
                                color: 'var(--accent-gold)',
                                fontSize: '2rem',
                                marginBottom: '2rem',
                                borderLeft: '4px solid var(--accent-red)',
                                paddingLeft: '1rem'
                            }}
                        >
                            {date}
                        </motion.h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {events.filter(e => e.date === date).map((event) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="glass-card"
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        padding: '1.5rem',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '12px',
                                        gap: '2rem',
                                        flexWrap: 'wrap'
                                    }}
                                >
                                    <div style={{ minWidth: '100px', textAlign: 'center', borderRight: '1px solid rgba(255,255,255,0.1)', paddingRight: '2rem' }}>
                                        <div style={{ color: 'var(--accent-red)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                            {event.time.split(' ')[0]}
                                        </div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                            {event.time.split(' ')[1]}
                                        </div>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                            <h3 style={{ fontSize: '1.5rem', color: 'white', margin: 0 }}>{event.title}</h3>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                padding: '4px 8px',
                                                background: 'rgba(255,255,255,0.1)',
                                                borderRadius: '4px',
                                                color: 'var(--accent-cyan)'
                                            }}>
                                                {event.category}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <MapPin size={14} color="var(--accent-gold)" />
                                                {event.venue}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Tag size={14} color="var(--accent-gold)" />
                                                ₹{event.price}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
                {events.length === 0 && (
                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                        <p>Schedule will be announced soon.</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Schedule;
