import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { events as defaultEvents } from '../data/events';

const EventContext = createContext();

export const useEvents = () => useContext(EventContext);

export const EventProvider = ({ children }) => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('events')
                .select('*')
                .order('date', { ascending: true });

            if (error) {
                console.error('Error fetching events:', error);
                setEvents([]);
            } else {
                setEvents(data || []);
            }
        } catch (err) {
            console.error('Unexpected error fetching events:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
        const subscription = supabase
            .channel('public:events')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'events' }, payload => {
                fetchEvents();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, []);

    const addEvent = async (newEvent) => {
        try {
            const { id, ...eventData } = newEvent;

            const { data, error } = await supabase
                .from('events')
                .insert([eventData])
                .select();

            if (error) throw error;
        } catch (error) {
            console.error('Error adding event:', error);
            alert('Error adding event: ' + error.message);
        }
    };

    const updateEvent = async (id, updatedEvent) => {
        try {
            const { error } = await supabase
                .from('events')
                .update(updatedEvent)
                .eq('id', id);

            if (error) throw error;
        } catch (error) {
            console.error('Error updating event:', error);
            alert('Error updating event: ' + error.message);
        }
    };

    const deleteEvent = async (id) => {
        try {
            const { error } = await supabase
                .from('events')
                .delete()
                .eq('id', id);

            if (error) throw error;
        } catch (error) {
            console.error('Error deleting event:', error);
            alert('Error deleting event: ' + error.message);
        }
    };

    return (
        <EventContext.Provider value={{ events, loading, addEvent, updateEvent, deleteEvent }}>
            {children}
        </EventContext.Provider>
    );
};
