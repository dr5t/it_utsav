import React from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { useEvents } from '../context/EventContext';
import '../index.css';

const Events = () => {
    const navigate = useNavigate();
    const { events } = useEvents();

    return (
        <div className="container" style={{ padding: '80px 20px 40px' }}>
            <h1 className="gradient-text" style={{
                textAlign: 'center',
                fontSize: '2.5rem',
                marginBottom: '2rem'
            }}>All Events</h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {events.map(event => (
                    <EventCard
                        key={event.id}
                        event={event}
                        onClick={() => navigate(`/event/${event.id}`)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Events;
