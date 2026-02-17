import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Star, Clock, Award } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import logo from '../assets/avatar.png';
import '../index.css';

const Legacy = () => {
    const { siteConfig } = useSiteConfig();

    const studentLeads = siteConfig.studentLeads || [];
    const facultyCoordinators = siteConfig.facultyCoordinators || [];
    const facultyMentors = siteConfig.facultyMentors || [];
    const coreTeam = siteConfig.coreTeam || [];
    const pastEvents = siteConfig.pastEvents || [];

    const SectionHeader = ({ title }) => (
        <div style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '5rem' }}>
            <h2 style={{
                color: 'white',
                fontSize: '2.5rem',
                textTransform: 'uppercase',
                display: 'inline-block',
                borderBottom: '3px solid var(--accent-magenta)',
                paddingBottom: '0.5rem',
                textShadow: '0 0 10px rgba(188, 19, 254, 0.5)'
            }}>
                {title}
            </h2>
        </div>
    );

    const MemberCard = ({ member, compact = false }) => (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="glass-card"
            style={{
                padding: 0,
                textAlign: 'center',
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.03)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
            }}
        >
            <div style={{
                height: compact ? '200px' : '280px',
                width: '100%',
                overflow: 'hidden',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                position: 'relative'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.8))',
                    zIndex: 1
                }}></div>
                <img
                    src={member.image || logo}
                    alt={member.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
            </div>

            <div style={{ padding: '1.5rem', position: 'relative', zIndex: 2 }}>
                <h3 style={{
                    color: 'var(--accent-cyan)',
                    fontSize: compact ? '1.2rem' : '1.5rem',
                    marginBottom: '0.3rem',
                    textShadow: '0 0 5px rgba(0, 243, 255, 0.3)'
                }}>
                    {member.name}
                </h3>
                <p style={{
                    color: 'var(--accent-gold)',
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontWeight: 'bold',
                    marginBottom: member.description ? '1rem' : '0'
                }}>
                    {member.role}
                </p>
                {member.description && (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{member.description}</p>
                )}
            </div>
        </motion.div>
    );

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)', paddingBottom: '6rem' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <h1 className="gradient-text" style={{ fontSize: '4rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '5px' }}>Legacy of Excellence</h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}>
                        IT-Utsav celebrates the spirit of innovation. Meet the legends who built this legacy.
                    </p>
                </div>
                <SectionHeader title="Event Commanders" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', justifyContent: 'center', maxWidth: '900px', margin: '0 auto' }}>
                    {studentLeads.map((m, i) => <MemberCard key={i} member={m} />)}
                </div>
                <SectionHeader title="Faculty Coordinators" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', justifyContent: 'center', maxWidth: '900px', margin: '0 auto' }}>
                    {facultyCoordinators.map((m, i) => <MemberCard key={i} member={m} />)}
                </div>
                <SectionHeader title="Faculty Mentors" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {facultyMentors.map((m, i) => <MemberCard key={i} member={m} compact={true} />)}
                </div>

                <SectionHeader title="Core Unit" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
                    {coreTeam.map((m, i) => <MemberCard key={i} member={m} compact={true} />)}
                </div>
                <SectionHeader title="Mission Logs" />
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
                    {pastEvents.map((evt, index) => (
                        <Link to={`/gallery?year=${evt.year}`} key={index} style={{ textDecoration: 'none' }}>
                            <motion.div
                                whileHover={{ scale: 1.05, translateY: -10 }}
                                className="glass-card"
                                style={{
                                    padding: '3rem',
                                    minWidth: '280px',
                                    textAlign: 'center',
                                    borderRadius: '20px',
                                    background: 'linear-gradient(145deg, rgba(255,255,255,0.05), rgba(0,0,0,0.2))',
                                    border: '1px solid rgba(0, 243, 255, 0.3)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer'
                                }}
                            >
                                <h3 style={{ fontSize: '3.5rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem', textShadow: '0 0 20px var(--accent-cyan)' }}>{evt.version}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.4rem', letterSpacing: '2px', textTransform: 'uppercase' }}>IT-UTSAV {evt.year}</p>
                                <div style={{
                                    marginTop: '2rem',
                                    padding: '0.8rem 1.5rem',
                                    background: 'rgba(0, 243, 255, 0.1)',
                                    borderRadius: '30px',
                                    fontSize: '0.9rem',
                                    color: 'var(--accent-cyan)',
                                    border: '1px solid rgba(0, 243, 255, 0.2)'
                                }}>
                                    View Gallery
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Legacy;
