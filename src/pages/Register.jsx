import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { CreditCard, User, Mail, Phone, Hash, ShieldAlert, Check } from 'lucide-react';
import '../index.css';
import { useSiteConfig } from '../context/SiteConfigContext';
import { AnimatePresence, motion } from 'framer-motion';

const Register = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { events } = useEvents();
    const { siteConfig, addRegistration } = useSiteConfig();
    const [event, setEvent] = useState(null);
    const [isDisclaimerAccepted, setIsDisclaimerAccepted] = useState(false);
    const [isChecked, setIsChecked] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        collegeId: '',
        branch: '',
        year: ''
    });

    useEffect(() => {
        const foundEvent = events.find(e => e.id === parseInt(id));
        if (foundEvent) {
            setEvent(foundEvent);
        } else {
            console.warn(`Event not found with ID: ${id}`);
        }
    }, [id, navigate, events]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const loadRazorpay = (src) => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.phone) {
            alert('Please fill in all required fields');
            return;
        }

        const res = await loadRazorpay('https://checkout.razorpay.com/v1/checkout.js');

        if (!res) {
            alert('Razorpay SDK failed to load. Are you online?');
            return;
        }
        const rzpKey = 'rzp_test_PLACEHOLDER';

        const options = {
            key: rzpKey,
            amount: event.price * 100,
            currency: 'INR',
            name: `IT - UTSAV ${siteConfig.season}`,
            description: `Registration for ${event.title}`,
            image: 'https://via.placeholder.com/150',
            handler: function (response) {

                console.log(response);

                const virtualId = `ITU-${siteConfig.season.replace('.', '')}-${Math.floor(1000 + Math.random() * 9000)}`;


                const newRegistration = {
                    id: virtualId,
                    studentName: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    collegeId: formData.collegeId,
                    branch: formData.branch || 'N/A',
                    year: formData.year || 'N/A',
                    eventName: event.title,
                    eventId: event.id,
                    amount: event.price,
                    paymentId: response.razorpay_payment_id,
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString(),
                    status: 'Registered'
                };

                addRegistration(newRegistration);

                const emailData = {
                    student_name: formData.name,
                    virtual_id: virtualId,
                    event_name: event.title,
                    to_email: formData.email,
                    amount: event.price,
                    date: newRegistration.date,
                    time: newRegistration.time
                };

                fetch('http://localhost:5000/send-email', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(emailData),
                })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            console.log('Email sent successfully!');
                            alert(`Payment Successful!\n\nRegistration Confirmed.\n\nYour Virtual ID Card: ${virtualId}\n\nA confirmation email has been sent to ${formData.email} from uscsitutsav@gmail.com.`);
                        } else {
                            console.error('Failed to send email:', data.message);
                            alert(`Payment Successful!\n\nRegistration Confirmed.\n\nYour Virtual ID Card: ${virtualId}\n\nNote: We couldn't send the email automatically. Please take a screenshot.`);
                        }
                    })
                    .catch((error) => {
                        console.error('Error:', error);
                        alert(`Payment Successful!\n\nRegistration Confirmed.\n\nYour Virtual ID Card: ${virtualId}\n\n(Backend server might be offline. Email not sent.)`);
                    });

                navigate('/');
            },
            prefill: {
                name: formData.name,
                email: formData.email,
                contact: formData.phone
            },
            theme: {
                color: '#9333ea'
            }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
    };

    if (!event) return <div style={{ paddingTop: '100px', textAlign: 'center' }}>Loading...</div>;

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>

            {/* Disclaimer Modal Overlay */}
            <AnimatePresence>
                {!isDisclaimerAccepted && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'rgba(0, 0, 0, 0.85)',
                            backdropFilter: 'blur(10px)',
                            zIndex: 1000,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '1rem'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-card"
                            style={{
                                maxWidth: '600px',
                                width: '100%',
                                maxHeight: '90vh',
                                display: 'flex',
                                flexDirection: 'column',
                                padding: '0',
                                overflow: 'hidden',
                                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                            }}
                        >
                            <div style={{ padding: '2rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255, 0, 85, 0.1)' }}>
                                <h2 style={{ color: 'var(--accent-crimson)', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem' }}>
                                    <ShieldAlert size={28} /> Important Policy
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                    Please read and accept the following terms before proceeding with registration.
                                </p>
                            </div>

                            <div style={{ padding: '2rem', overflowY: 'auto', flex: 1 }}>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1.2rem' }}>
                                    {siteConfig.disclaimers?.map((disclaimer) => (
                                        <li key={disclaimer.id} style={{ color: 'var(--text-primary)', lineHeight: '1.6' }}>
                                            {disclaimer.text}
                                        </li>
                                    ))}
                                    {(!siteConfig.disclaimers || siteConfig.disclaimers.length === 0) && (
                                        <li style={{ color: 'var(--text-secondary)' }}>No specific disclaimers loaded. Please proceed with standard caution.</li>
                                    )}
                                </ul>
                            </div>

                            <div style={{ padding: '2rem', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)' }}>
                                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', cursor: 'pointer', marginBottom: '1.5rem' }}>
                                    <div style={{ position: 'relative', marginTop: '3px' }}>
                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={(e) => setIsChecked(e.target.checked)}
                                            style={{
                                                appearance: 'none',
                                                width: '20px',
                                                height: '20px',
                                                border: '2px solid var(--accent-magenta)',
                                                borderRadius: '4px',
                                                background: isChecked ? 'var(--accent-magenta)' : 'transparent',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                        />
                                        {isChecked && <Check size={14} color="white" style={{ position: 'absolute', top: '3px', left: '3px', pointerEvents: 'none' }} />}
                                    </div>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                        I have read and agree to the Terms & Conditions and Event Rules. I understand that violation of any rule may lead to disqualification.
                                    </span>
                                </label>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button
                                        onClick={() => navigate('/')}
                                        className="btn"
                                        style={{ flex: 1, background: 'transparent', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => setIsDisclaimerAccepted(true)}
                                        disabled={!isChecked}
                                        className="btn"
                                        style={{
                                            flex: 1,
                                            background: isChecked ? 'var(--accent-cyan)' : 'var(--glass-border)',
                                            borderColor: isChecked ? 'var(--accent-cyan)' : 'transparent',
                                            color: isChecked ? 'black' : 'rgba(255,255,255,0.3)',
                                            cursor: isChecked ? 'pointer' : 'not-allowed'
                                        }}
                                    >
                                        Proceed to Register
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="container" style={{ maxWidth: '800px', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem', filter: isDisclaimerAccepted ? 'none' : 'blur(5px)', pointerEvents: isDisclaimerAccepted ? 'all' : 'none' }}>

                <h1 className="gradient-text" style={{ textAlign: 'center', marginBottom: '1rem' }}>Event Registration</h1>

                <div style={{
                    background: 'var(--bg-card)',
                    padding: '2rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem'
                }}>

                    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '0.5rem' }}>{event.title}</h2>
                        <div style={{ color: 'var(--text-secondary)' }}>Ticket Price: <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>₹{event.price}</span></div>
                    </div>

                    <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name *</label>
                                <div className="input-group" style={{ position: 'relative' }}>
                                    <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#666' }} />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Harshu Tiwari"
                                        style={{ width: '100%', padding: '10px 10px 10px 40px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '4px' }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email *</label>
                                <div className="input-group" style={{ position: 'relative' }}>
                                    <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#666' }} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="dr5t@gmail.com"
                                        style={{ width: '100%', padding: '10px 10px 10px 40px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '4px' }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Phone Number *</label>
                                <div className="input-group" style={{ position: 'relative' }}>
                                    <Phone size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#666' }} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="+91 98765 43210"
                                        style={{ width: '100%', padding: '10px 10px 10px 40px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '4px' }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>College ID *</label>
                                <div className="input-group" style={{ position: 'relative' }}>
                                    <Hash size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#666' }} />
                                    <input
                                        type="text"
                                        name="collegeId"
                                        value={formData.collegeId}
                                        onChange={handleChange}
                                        required
                                        placeholder="College ID / Roll No"
                                        style={{ width: '100%', padding: '10px 10px 10px 40px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '4px' }}
                                    />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <CreditCard size={20} />
                            Pay ₹{event.price} & Register
                        </button>

                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                            Secure payment via Razorpay. You will be redirected.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
