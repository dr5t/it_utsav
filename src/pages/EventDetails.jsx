import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { Clock, MapPin, Calendar, Trophy, Share2 } from 'lucide-react';
import '../index.css';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { events } = useEvents();
    const [event, setEvent] = useState(null);
    useEffect(() => {
        const foundEvent = events.find(e => e.id === parseInt(id));
        if (foundEvent) {
            setEvent(foundEvent);
        } else {
            console.warn(`Event not found with ID: ${id}`);
        }
    }, [id, navigate, events]);

    if (!event) return <div style={{ paddingTop: '100px', textAlign: 'center', color: 'white' }}>Loading Event Details...</div>;

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
            <div style={{ height: '40vh', position: 'relative', overflow: 'hidden' }}>
                <img
                    src={event.image}
                    alt={event.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }}
                />
                <div className="container" style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', width: '100%' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{event.title}</h1>
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.8rem', borderRadius: '4px' }}>{event.category}</span>
                    </div>
                </div>
            </div>

            <div className="container" style={{ padding: '2rem 20px', display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
                <div style={{ flex: 2, minWidth: '300px' }}>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>About the Event</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.8' }}>
                        {event.description}
                    </p>

                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Rules & Regulations</h3>
                    <ul style={{ color: 'var(--text-secondary)', marginLeft: '1.5rem', marginBottom: '2rem' }}>
                        <li>Participants must carry a valid College ID card.</li>
                        <li>Reporting time is 15 minutes before the event.</li>
                        <li>Decision of judges will be final and binding.</li>
                        <li>Unfair means will lead to immediate disqualification.</li>
                    </ul>
                </div>

                <div style={{ flex: 1, minWidth: '280px' }}>
                    <div className="glass-card" style={{ padding: '2rem', borderRadius: '12px' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Event Details</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                                <Calendar size={20} color="var(--accent-cyan)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Date</div>
                                    <div style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{event.date}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                                <Clock size={20} color="var(--accent-magenta)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Time</div>
                                    <div style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{event.time}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                                <MapPin size={20} color="var(--accent-crimson)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Venue</div>
                                    <div style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{event.venue}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                                <Trophy size={20} color="var(--accent-gold)" />
                                <div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Entry Fee</div>
                                    <div style={{ fontSize: '1.5rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>₹{event.price}</div>
                                </div>
                            </div>
                        </div>

                        <button
                            className="btn"
                            style={{ width: '100%', marginTop: '2rem', fontSize: '1.1rem' }}
                            onClick={() => navigate(`/register/${event.id}`)}
                        >
                            Register Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
