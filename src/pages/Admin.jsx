
import React, { useState, useEffect } from 'react';
import { useEvents as useEventsContext } from '../context/EventContext';
import { useGallery } from '../context/GalleryContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { Trash2, Edit, Plus, X, Save, Lock, Eye, EyeOff, Image, Link as LinkIcon, Upload, Settings, Rocket, Activity, Trophy, Users, Zap, Globe, Sparkles, Facebook, Instagram, Linkedin, MessageCircle, Twitter, Youtube, Github, Search, CreditCard, BarChart2, TrendingUp, DollarSign, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
    console.log('Admin Component Rendered');
    const { events, loading, addEvent, updateEvent, deleteEvent } = useEventsContext();
    const { galleryImages, addImage, deleteImage } = useGallery();
    const { siteConfig, updateConfig, addDisclaimer, updateDisclaimer, deleteDisclaimer,
        addStudentLead, updateStudentLead, deleteStudentLead,
        addFacultyCoordinator, updateFacultyCoordinator, deleteFacultyCoordinator,
        addFacultyMentor, updateFacultyMentor, deleteFacultyMentor,
        addCoreTeamMember, updateCoreTeamMember, deleteCoreTeamMember,
        addPastEvent, updatePastEvent, deletePastEvent,

        updateHomeData, addHomeSection, updateHomeSection, deleteHomeSection,
        addHomeStat, updateHomeStat, deleteHomeStat,
        addSocialLink, updateSocialLink, deleteSocialLink,
        registrations,
        visitorCount,
        updateAdminPassword
    } = useSiteConfig();
    console.log('Admin Render:', { loading, isAuthenticated: false });
    const [backendRegistrations, setBackendRegistrations] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentEvent, setCurrentEvent] = useState(null);
    const [activeTab, setActiveTab] = useState('events');
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
    const [galleryForm, setGalleryForm] = useState({
        type: 'link',
        url: '',
        caption: '',
        year: new Date().getFullYear().toString()
    });
    const [galleryItemIndex, setGalleryItemIndex] = useState(0);
    const [settingsForm, setSettingsForm] = useState({
        logo: '',
        favicon: '',
        season: '',
        footerTitle: '',
        countdownDate: '',
        directorMessage: '',
        hodMessage: '',
        terms: '',
        privacy: ''
    });
    const [passwordChangeForm, setPasswordChangeForm] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [disclaimerForm, setDisclaimerForm] = useState('');
    const [editingDisclaimer, setEditingDisclaimer] = useState(null);
    const [disclaimerIndex, setDisclaimerIndex] = useState(0);

    const [legacyCategory, setLegacyCategory] = useState('studentLeads');
    const [legacyForm, setLegacyForm] = useState({ name: '', role: '', image: '', description: '' });
    const [editingLegacy, setEditingLegacy] = useState(null);
    const [legacyItemIndex, setLegacyItemIndex] = useState(0);

    const [homeHeroForm, setHomeHeroForm] = useState({ typewriter: '', description: '' });
    const [homeTitlesForm, setHomeTitlesForm] = useState({ councilTitle: '', councilSubtitle: '', missionLogsTitle: '', missionLogsSubtitle: '' });
    const [homeSectionForm, setHomeSectionForm] = useState({ title: '', content: '', points: '', image: '', layout: 'left' });
    const [editingHomeSection, setEditingHomeSection] = useState(null);
    const [homeSectionIndex, setHomeSectionIndex] = useState(0);

    const [homeStatForm, setHomeStatForm] = useState({ label: '', value: '', icon: 'Trophy', color: '#00F3FF' });
    const [editingHomeStat, setEditingHomeStat] = useState(null);
    const [homeStatIndex, setHomeStatIndex] = useState(0);


    const [socialForm, setSocialForm] = useState({ platform: 'Instagram', url: '', icon: 'Instagram' });
    const [editingSocial, setEditingSocial] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');

    const filteredRegistrations = registrations ? registrations.filter(reg =>
        reg.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.email.toLowerCase().includes(searchQuery.toLowerCase())
    ) : [];


    const [analyticsEventIndex, setAnalyticsEventIndex] = useState(0);

    const handleNextEventStats = () => {
        setAnalyticsEventIndex((prev) => (prev + 1) % eventStats.length);
    };

    const handlePrevEventStats = () => {
        setAnalyticsEventIndex((prev) => (prev - 1 + eventStats.length) % eventStats.length);
    };

    useEffect(() => {
        setLegacyItemIndex(0);
    }, [legacyCategory]);

    useEffect(() => {
        if (siteConfig) {
            setSettingsForm({
                logo: siteConfig.logo,
                favicon: siteConfig.favicon,
                season: siteConfig.season,
                footerTitle: siteConfig.footerTitle || '',
                countdownDate: siteConfig.countdownDate,
                directorMessage: siteConfig.directorMessage || '',
                hodMessage: siteConfig.hodMessage || '',
                terms: siteConfig.terms || '',
                privacy: siteConfig.privacy || ''
            });

            if (siteConfig.homeData) {
                setHomeHeroForm({
                    typewriter: siteConfig.homeData.hero.typewriter || '',
                    description: siteConfig.homeData.hero.description || ''
                });
                setHomeTitlesForm({
                    councilTitle: siteConfig.homeData.councilTitle || '',
                    councilSubtitle: siteConfig.homeData.councilSubtitle || '',
                    missionLogsTitle: siteConfig.homeData.missionLogsTitle || '',
                    missionLogsSubtitle: siteConfig.homeData.missionLogsSubtitle || ''
                });
            }
        }
    }, [siteConfig]);

    const initialFormState = {
        title: '',
        category: '',
        date: '',
        time: '',
        venue: '',
        price: '',
        image: '',
        description: ''
    };
    const [formData, setFormData] = useState(initialFormState);

    const handleLogin = (e) => {
        e.preventDefault();
        const currentAdminPassword = siteConfig?.adminPassword || 'admin123';
        if (password.trim() === currentAdminPassword) {
            setIsAuthenticated(true);
        } else {
            alert('Invalid Password');
        }
    };

    const handleForgotPassword = (e) => {
        e.preventDefault();
        const email = forgotPasswordEmail.trim();
        if (email === 'uscsitutsav@gmail.com') {
            updateAdminPassword('admin123');
            alert(`Password Reset Successful!\n\nYour password has been reset to: admin123\n\nPlease login and change your password immediately.`);
            setShowForgotPassword(false);
            setForgotPasswordEmail('');
        } else {
            alert('Email address not recognized. Please use the official admin email.');
        }
    };

    const handlePasswordChange = (e) => {
        e.preventDefault();
        const currentAdminPassword = siteConfig?.adminPassword || 'admin123';
        const oldPass = passwordChangeForm.oldPassword.trim();
        const newPass = passwordChangeForm.newPassword.trim();
        const confirmPass = passwordChangeForm.confirmPassword.trim();

        if (oldPass !== currentAdminPassword) {
            alert('Incorrect Old Password!');
            return;
        }

        if (newPass !== confirmPass) {
            alert('New passwords do not match!');
            return;
        }

        if (newPass.length < 5) {
            alert('New password must be at least 5 characters long.');
            return;
        }

        updateAdminPassword(newPass);
        alert('Password Updated Successfully! Please login again completely next time.');
        setPasswordChangeForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isEditing && currentEvent) {
            await updateEvent(currentEvent.id, formData);
            setIsEditing(false);
            setCurrentEvent(null);
        } else {
            await addEvent(formData);
        }
        setFormData(initialFormState);
    };

    const handleGallerySubmit = (e) => {
        e.preventDefault();
        if (!galleryForm.url && galleryForm.type === 'link') {
            alert('Please enter an image URL');
            return;
        }

        addImage({
            url: galleryForm.url,
            caption: galleryForm.caption,
            year: galleryForm.year
        });

        setGalleryForm({
            type: 'link',
            url: '',
            caption: '',
            year: new Date().getFullYear().toString()
        });
        alert('Image added successfully!');
    };

    const handleSettingsSubmit = (e) => {
        e.preventDefault();
        updateConfig({
            logo: settingsForm.logo || siteConfig.logo,
            favicon: settingsForm.favicon || siteConfig.favicon,
            season: settingsForm.season,
            countdownDate: settingsForm.countdownDate,
            directorMessage: settingsForm.directorMessage,
            hodMessage: settingsForm.hodMessage,
            terms: settingsForm.terms,
            privacy: settingsForm.privacy
        });
        alert('Site settings updated!');
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setGalleryForm({ ...galleryForm, url: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSettingsForm(prev => ({ ...prev, logo: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFaviconChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSettingsForm(prev => ({ ...prev, favicon: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleEdit = (event) => {
        setIsEditing(true);
        setCurrentEvent(event);
        setFormData(event);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            await deleteEvent(id);
        }
    };

    const handleDeleteImage = (id) => {
        if (window.confirm('Are you sure you want to delete this image?')) {
            deleteImage(id);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDisclaimerSubmit = (e) => {
        e.preventDefault();
        if (!disclaimerForm.trim()) {
            alert('Please enter disclaimer text');
            return;
        }

        if (editingDisclaimer) {
            updateDisclaimer(editingDisclaimer.id, disclaimerForm);
            setEditingDisclaimer(null);
        } else {
            addDisclaimer(disclaimerForm);
        }
        setDisclaimerForm('');
    };

    const handleEditDisclaimer = (disclaimer) => {
        setEditingDisclaimer(disclaimer);
        setDisclaimerForm(disclaimer.text);
    };

    const handleDeleteDisclaimer = (id) => {
        if (window.confirm('Are you sure you want to delete this disclaimer?')) {
            deleteDisclaimer(id);
        }
    };

    const handleCancelDisclaimerEdit = () => {
        setEditingDisclaimer(null);
        setDisclaimerForm('');
    };
    const handleLegacyImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setLegacyForm(prev => ({ ...prev, image: reader.result }));
            reader.readAsDataURL(file);
        }
    };

    const handleHomeImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setHomeSectionForm(prev => ({ ...prev, image: reader.result }));
            reader.readAsDataURL(file);
        }
    };

    const handleLegacySubmit = (e) => {
        e.preventDefault();
        if (!legacyForm.name.trim() || !legacyForm.role.trim()) {
            alert('Please enter name and role');
            return;
        }

        const categoryFunctions = {
            studentLeads: { add: addStudentLead, update: updateStudentLead },
            facultyCoordinators: { add: addFacultyCoordinator, update: updateFacultyCoordinator },
            facultyMentors: { add: addFacultyMentor, update: updateFacultyMentor },
            coreTeam: { add: addCoreTeamMember, update: updateCoreTeamMember },
            pastEvents: { add: addPastEvent, update: updatePastEvent }
        };

        if (editingLegacy) {
            categoryFunctions[legacyCategory].update(editingLegacy.id, legacyForm);
            setEditingLegacy(null);
        } else {
            categoryFunctions[legacyCategory].add(legacyForm);
        }
        setLegacyForm({ name: '', role: '', image: '', description: '' });
    };

    const handleEditLegacy = (item) => {
        setEditingLegacy(item);
        setLegacyForm({
            name: item.name,
            role: item.role,
            image: item.image || '',
            description: item.description || ''
        });
    };

    const handleDeleteLegacy = (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            const deleteFunctions = {
                studentLeads: deleteStudentLead,
                facultyCoordinators: deleteFacultyCoordinator,
                facultyMentors: deleteFacultyMentor,
                coreTeam: deleteCoreTeamMember,
                pastEvents: deletePastEvent
            };
            deleteFunctions[legacyCategory](id);
        }
    };

    const handleCancelLegacyEdit = () => {
        setEditingLegacy(null);
        setLegacyForm({ name: '', role: '', image: '', description: '' });
    };
    const handleSocialSubmit = (e) => {
        e.preventDefault();
        if (editingSocial) {
            updateSocialLink(editingSocial.id, socialForm);
            setEditingSocial(null);
        } else {
            addSocialLink(socialForm);
        }
        setSocialForm({ platform: 'Instagram', url: '', icon: 'Instagram' });
    };

    const handleEditSocial = (link) => {
        setEditingSocial(link);
        setSocialForm({ platform: link.platform, url: link.url, icon: link.icon });
    };

    const handleDeleteSocial = (id) => {
        if (window.confirm('Are you sure you want to delete this link?')) {
            deleteSocialLink(id);
        }
    };

    const getSocialIcon = (iconName) => {
        const icons = { Instagram, Linkedin, Facebook, MessageCircle, Twitter, Youtube, Github, Globe };
        const IconComponent = icons[iconName] || Globe;
        return <IconComponent size={20} />;
    };


    if (!isAuthenticated) {
        return (
            <div style={{
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)'
            }}>
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="glass-card"
                        style={{ padding: '3rem', textAlign: 'center', maxWidth: '400px', width: '90%' }}
                    >
                        <form onSubmit={handleLogin}>
                            <Lock size={48} color="var(--accent-cyan)" style={{ marginBottom: '1rem' }} />
                            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'Orbitron' }}>Admin Access</h2>
                            <div style={{ position: 'relative', width: '100%', marginBottom: '1rem' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter Admin Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '10px 40px 10px 10px',
                                        background: 'var(--glass-bg)',
                                        border: 'var(--glass-border)',
                                        color: 'var(--text-primary)',
                                        borderRadius: '8px',
                                        fontSize: '1rem'
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: '10px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--text-secondary)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                            <button type="submit" className="btn" style={{ width: '100%' }}>Login</button>
                        </form>

                        <div style={{ marginTop: '1.5rem' }}>
                            <button
                                onClick={() => setShowForgotPassword(true)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--accent-cyan)',
                                    textDecoration: 'underline',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem'
                                }}
                            >
                                Forgot Password?
                            </button>
                        </div>
                    </motion.div>
                </AnimatePresence>
                <AnimatePresence>
                    {showForgotPassword && (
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
                                background: 'rgba(0,0,0,0.85)',
                                backdropFilter: 'blur(5px)',
                                zIndex: 1100,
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
                                style={{ maxWidth: '400px', width: '100%', padding: '2rem', textAlign: 'center' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h3 style={{ margin: 0, color: 'white' }}>Reset Password</h3>
                                    <button onClick={() => setShowForgotPassword(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                        <X size={20} />
                                    </button>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
                                    Enter your registered admin email address.<br />
                                    We will send your current password to you.
                                </p>
                                <form onSubmit={handleForgotPassword}>
                                    <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                        <input
                                            type="email"
                                            value={forgotPasswordEmail}
                                            onChange={(e) => setForgotPasswordEmail(e.target.value)}
                                            placeholder="Enter Admin Email"
                                            required
                                            style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '4px' }}
                                        />
                                    </div>
                                    <button type="submit" className="btn" style={{ width: '100%' }}>
                                        Send Password
                                    </button>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    if (loading) return <div style={{ paddingTop: '100px', textAlign: 'center', color: 'white' }}>Loading events...</div>;

    const displayRegistrations = backendRegistrations.length > 0 ? backendRegistrations : registrations;

    const totalRevenue = displayRegistrations ? displayRegistrations.reduce((sum, reg) => sum + (parseInt(reg.amount) || 0), 0) : 0;
    const totalRegistrations = displayRegistrations ? displayRegistrations.length : 0;

    const eventStats = events.map(event => {
        const eventRegs = displayRegistrations ? displayRegistrations.filter(r => r.eventId === event.id) : [];
        return {
            id: event.id,
            title: event.title,
            count: eventRegs.length,
            revenue: eventRegs.reduce((sum, r) => sum + (parseInt(r.amount) || 0), 0)
        };
    }).sort((a, b) => b.revenue - a.revenue);
    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '50px', minHeight: '100vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontFamily: 'Orbitron' }}>Admin Dashboard</h1>
                <button
                    onClick={() => setIsAuthenticated(false)}
                    className="btn"
                    style={{
                        background: 'var(--accent-crimson)',
                        borderColor: 'var(--accent-crimson)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <LogOut size={20} /> Logout
                </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <button
                    onClick={() => setActiveTab('events')}
                    className="btn"
                    style={{
                        background: activeTab === 'events' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'events' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'events' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Manage Events
                </button>
                <button
                    onClick={() => setActiveTab('gallery')}
                    className="btn"
                    style={{
                        background: activeTab === 'gallery' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'gallery' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'gallery' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Manage Gallery
                </button>
                <button
                    onClick={() => setActiveTab('settings')}
                    className="btn"
                    style={{
                        background: activeTab === 'settings' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'settings' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'settings' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Site Settings
                </button>
                <button
                    onClick={() => setActiveTab('legacy')}
                    className="btn"
                    style={{
                        background: activeTab === 'legacy' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'legacy' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'legacy' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Manage Legacy
                </button>
                <button
                    onClick={() => setActiveTab('home')}
                    className="btn"
                    style={{
                        background: activeTab === 'home' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'home' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'home' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Manage Home
                </button>
                <button
                    onClick={() => setActiveTab('socials')}
                    className="btn"
                    style={{
                        background: activeTab === 'socials' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'socials' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'socials' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Manage Socials
                </button>
                <button
                    onClick={() => setActiveTab('studentCards')}
                    className="btn"
                    style={{
                        background: activeTab === 'studentCards' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'studentCards' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'studentCards' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Student Cards
                </button>
                <button
                    onClick={() => setActiveTab('analytics')}
                    className="btn"
                    style={{
                        background: activeTab === 'analytics' ? 'var(--accent-cyan)' : 'transparent',
                        borderColor: activeTab === 'analytics' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        color: activeTab === 'analytics' ? 'black' : 'var(--text-secondary)'
                    }}
                >
                    Analytics
                </button>
            </div>

            {
                activeTab === 'events' ? (
                    <div className="admin-grid">
                        {/* FORM SECTION */}
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h2 style={{ color: 'var(--accent-cyan)', fontSize: '1.5rem' }}>{isEditing ? 'Edit Event' : 'Add New Event'}</h2>
                                {isEditing && (
                                    <button onClick={() => { setIsEditing(false); setFormData(initialFormState); setCurrentEvent(null); }} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                        <X size={20} /> Cancel
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input name="title" placeholder="Event Title" value={formData.title} onChange={handleChange} required className="admin-input" />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} required className="admin-input" />
                                    <input name="price" type="number" placeholder="Price (₹)" value={formData.price} onChange={handleChange} required className="admin-input" />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input name="date" type="text" placeholder="Date (e.g., March 15, 2026)" value={formData.date} onChange={handleChange} required className="admin-input" />
                                    <input name="time" type="text" placeholder="Time (e.g., 10:00 AM)" value={formData.time} onChange={handleChange} required className="admin-input" />
                                </div>
                                <input name="venue" placeholder="Venue" value={formData.venue} onChange={handleChange} required className="admin-input" />
                                <input name="image" placeholder="Image URL (Unsplash/Direct Link)" value={formData.image} onChange={handleChange} required className="admin-input" />
                                <textarea name="description" placeholder="Event Description" value={formData.description} onChange={handleChange} required className="admin-input" rows="4" />

                                <button type="submit" className="btn" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    {isEditing ? <Save size={18} /> : <Plus size={18} />}
                                    {isEditing ? 'Update Event' : 'Add Event'}
                                </button>
                            </form>
                        </div>


                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <h2 style={{ color: 'var(--text-primary)', fontSize: '1.8rem', marginBottom: '1rem' }}>All Events ({events.length})</h2>
                            <AnimatePresence>
                                {events.map(event => (
                                    <motion.div
                                        key={event.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="glass-card"
                                        style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}
                                    >
                                        <img src={event.image} alt={event.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px' }} />
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.2rem', marginBottom: '0.3rem' }}>{event.title}</h3>
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{event.date} • {event.time}</p>
                                            <p style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', fontWeight: 'bold' }}>₹{event.price}</p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => handleEdit(event)} style={{ background: 'rgba(0, 243, 255, 0.1)', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}>
                                                <Edit size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(event.id)} style={{ background: 'rgba(255, 0, 85, 0.1)', border: '1px solid var(--accent-crimson)', color: 'var(--accent-crimson)', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                ) : activeTab === 'socials' ? (
                    <div className="admin-grid">
                        {/* SOCIALS FORM */}
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h2 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>{editingSocial ? 'Edit Social Link' : 'Add Social Link'}</h2>
                            <form onSubmit={handleSocialSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <select
                                    value={socialForm.platform}
                                    onChange={(e) => {
                                        const iconMap = {
                                            Instagram: 'Instagram',
                                            LinkedIn: 'Linkedin',
                                            Facebook: 'Facebook',
                                            WhatsApp: 'MessageCircle',
                                            Twitter: 'Twitter',
                                            YouTube: 'Youtube',
                                            GitHub: 'Github',
                                            Website: 'Globe'
                                        };
                                        setSocialForm({ ...socialForm, platform: e.target.value, icon: iconMap[e.target.value] });
                                    }}
                                    className="admin-input"
                                    style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}
                                >
                                    <option value="Instagram" style={{ color: 'black' }}>Instagram</option>
                                    <option value="LinkedIn" style={{ color: 'black' }}>LinkedIn</option>
                                    <option value="Facebook" style={{ color: 'black' }}>Facebook</option>
                                    <option value="WhatsApp" style={{ color: 'black' }}>WhatsApp</option>
                                    <option value="Twitter" style={{ color: 'black' }}>Twitter</option>
                                    <option value="YouTube" style={{ color: 'black' }}>YouTube</option>
                                    <option value="GitHub" style={{ color: 'black' }}>GitHub</option>
                                    <option value="Website" style={{ color: 'black' }}>Website</option>
                                </select>
                                <input
                                    placeholder="Social Link URL"
                                    value={socialForm.url}
                                    onChange={(e) => setSocialForm({ ...socialForm, url: e.target.value })}
                                    required
                                    className="admin-input"
                                />
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button type="submit" className="btn" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                        {editingSocial ? <Save size={18} /> : <Plus size={18} />}
                                        {editingSocial ? 'Update Link' : 'Add Link'}
                                    </button>
                                    {editingSocial && (
                                        <button
                                            type="button"
                                            onClick={() => { setEditingSocial(null); setSocialForm({ platform: 'Instagram', url: '', icon: 'Instagram' }); }}
                                            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <h2 style={{ color: 'var(--text-primary)', fontSize: '1.8rem', marginBottom: '1rem' }}>Social Links ({siteConfig.socialLinks?.length || 0})</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <AnimatePresence>
                                    {siteConfig.socialLinks && siteConfig.socialLinks.map(link => (
                                        <motion.div
                                            key={link.id}
                                            layout
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="glass-card"
                                            style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div style={{ color: 'var(--accent-gold)' }}>
                                                    {getSocialIcon(link.icon)}
                                                </div>
                                                <div>
                                                    <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>{link.platform}</h4>
                                                    <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textDecoration: 'none' }}>
                                                        {link.url}
                                                    </a>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button onClick={() => handleEditSocial(link)} style={{ background: 'rgba(0, 243, 255, 0.1)', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                    <Edit size={16} />
                                                </button>
                                                <button onClick={() => handleDeleteSocial(link.id)} style={{ background: 'rgba(255, 0, 85, 0.1)', border: '1px solid var(--accent-crimson)', color: 'var(--accent-crimson)', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'studentCards' ? (
                    <div className="admin-grid">
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h2 style={{ color: 'var(--accent-magenta)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Student Virtual ID Cards</h2>

                            <div style={{ position: 'relative', marginBottom: '2rem' }}>
                                <Search size={20} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-secondary)' }} />
                                <input
                                    type="text"
                                    placeholder="Search by Student Name, ID, or Email..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="admin-input"
                                    style={{ paddingLeft: '40px' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                <AnimatePresence>
                                    {filteredRegistrations.length > 0 ? (
                                        filteredRegistrations.map(reg => (
                                            <motion.div
                                                key={reg.id}
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="glass-card"
                                                style={{
                                                    padding: '0',
                                                    overflow: 'hidden',
                                                    border: '1px solid rgba(255,255,255,0.1)',
                                                    position: 'relative'
                                                }}
                                            >
                                                <div style={{ background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-magenta))', padding: '1rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <div style={{ fontWeight: 'bold' }}>IT-Utsav {siteConfig.season}</div>
                                                    <CreditCard size={20} />
                                                </div>
                                                <div style={{ padding: '1.5rem' }}>
                                                    <h3 style={{ margin: '0 0 0.5rem', color: 'white', fontSize: '1.2rem' }}>{reg.studentName}</h3>
                                                    <div style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem', marginBottom: '1rem', fontFamily: 'monospace' }}>ID: {reg.id}</div>

                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <span>Branch:</span>
                                                            <span style={{ color: 'white' }}>{reg.branch}</span>
                                                        </div>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <span>Event:</span>
                                                            <span style={{ color: 'white' }}>{reg.eventName}</span>
                                                        </div>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <span>Fee Paid:</span>
                                                            <span style={{ color: 'var(--accent-gold)' }}>₹{reg.amount}</span>
                                                        </div>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <span>Date:</span>
                                                            <span style={{ color: 'white' }}>{reg.date}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                                    Contact: {reg.email}
                                                </div>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                                            No registrations found matching your search.
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'analytics' ? (
                    <div className="admin-grid">
                        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(0, 243, 255, 0.1)', borderColor: 'var(--accent-cyan)' }}>
                                <div style={{ background: 'var(--accent-cyan)', padding: '1rem', borderRadius: '12px', color: 'black' }}>
                                    <Globe size={32} />
                                </div>
                                <div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Visitors</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>{visitorCount}</div>
                                </div>
                            </div>

                            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(189, 0, 255, 0.1)', borderColor: 'var(--accent-magenta)' }}>
                                <div style={{ background: 'var(--accent-magenta)', padding: '1rem', borderRadius: '12px', color: 'white' }}>
                                    <Users size={32} />
                                </div>
                                <div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Registrations</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>{totalRegistrations}</div>
                                </div>
                            </div>

                            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255, 215, 0, 0.1)', borderColor: 'var(--accent-gold)' }}>
                                <div style={{ background: 'var(--accent-gold)', padding: '1rem', borderRadius: '12px', color: 'black' }}>
                                    <DollarSign size={32} />
                                </div>
                                <div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Revenue</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>₹{totalRevenue}</div>
                                </div>
                            </div>
                        </div>
                        <div className="glass-card" style={{ gridColumn: '1 / -1', padding: '2rem' }}>
                            <h2 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <BarChart2 /> Event Performance Insights
                            </h2>

                            {eventStats.length > 0 ? (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
                                    <button
                                        onClick={handlePrevEventStats}
                                        style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            color: 'var(--text-primary)',
                                            padding: '1rem',
                                            borderRadius: '50%',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s'
                                        }}
                                        className="hover-scale"
                                    >
                                        <ChevronLeft size={24} />
                                    </button>

                                    <div style={{ flex: 1, maxWidth: '600px', textAlign: 'center' }}>
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={eventStats[analyticsEventIndex].id}
                                                initial={{ opacity: 0, x: 50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -50 }}
                                                transition={{ duration: 0.3 }}
                                                style={{
                                                    background: 'rgba(0,0,0,0.3)',
                                                    border: '1px solid var(--accent-magenta)',
                                                    borderRadius: '16px',
                                                    padding: '2rem',
                                                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
                                                }}
                                            >
                                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                                    Event {analyticsEventIndex + 1} of {eventStats.length}
                                                </div>
                                                <h3 style={{ fontSize: '2rem', color: 'white', marginBottom: '2rem' }}>{eventStats[analyticsEventIndex].title}</h3>

                                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                                    <div>
                                                        <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Registrations</div>
                                                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-cyan)' }}>
                                                            {eventStats[analyticsEventIndex].count}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Revenue</div>
                                                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-gold)' }}>
                                                            ₹{eventStats[analyticsEventIndex].revenue}
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>

                                    <button
                                        onClick={handleNextEventStats}
                                        style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            color: 'var(--text-primary)',
                                            padding: '1rem',
                                            borderRadius: '50%',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s'
                                        }}
                                        className="hover-scale"
                                    >
                                        <ChevronRight size={24} />
                                    </button>
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                                    No event data available to display.
                                </div>
                            )}
                        </div>
                    </div>
                ) : activeTab === 'gallery' ? (
                    <div className="admin-grid">
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h2 style={{ color: 'var(--accent-magenta)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Add Gallery Image</h2>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setGalleryForm({ ...galleryForm, type: 'link' })}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: galleryForm.type === 'link' ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)',
                                        background: galleryForm.type === 'link' ? 'rgba(0, 243, 255, 0.1)' : 'transparent',
                                        color: 'var(--text-primary)',
                                        cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                                    }}
                                >
                                    <LinkIcon size={18} /> Image URL
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setGalleryForm({ ...galleryForm, type: 'file' })}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: galleryForm.type === 'file' ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)',
                                        background: galleryForm.type === 'file' ? 'rgba(0, 243, 255, 0.1)' : 'transparent',
                                        color: 'var(--text-primary)',
                                        cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                                    }}
                                >
                                    <Upload size={18} /> Upload File
                                </button>
                            </div>

                            <form onSubmit={handleGallerySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {galleryForm.type === 'link' ? (
                                    <input
                                        placeholder="Image URL"
                                        value={galleryForm.url}
                                        onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                                        className="admin-input"
                                    />
                                ) : (
                                    <div style={{ position: 'relative' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="admin-input"
                                            style={{ padding: '10px' }}
                                        />
                                        {galleryForm.url && <p style={{ color: 'var(--accent-cyan)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Image selected!</p>}
                                    </div>
                                )}

                                <input
                                    placeholder="Caption"
                                    value={galleryForm.caption}
                                    onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                                    required
                                    className="admin-input"
                                />
                                <input
                                    placeholder="Year (e.g., 2026)"
                                    value={galleryForm.year}
                                    onChange={(e) => setGalleryForm({ ...galleryForm, year: e.target.value })}
                                    required
                                    className="admin-input"
                                />

                                <button type="submit" className="btn" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    <Plus size={18} /> Add to Gallery
                                </button>
                            </form>
                        </div>

                        {/* GALLERY LIST */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <h2 style={{ color: 'var(--text-primary)', fontSize: '1.8rem', marginBottom: '1rem' }}>Gallery Images ({galleryImages.length})</h2>
                            <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '10px' }}>
                                <AnimatePresence mode="wait">
                                    {galleryImages && galleryImages.length > 0 ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                            {/* Gallery Navigation Header */}
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                                <button
                                                    onClick={() => setGalleryItemIndex(prev => (prev > 0 ? prev - 1 : galleryImages.length - 1))}
                                                    style={{ background: 'var(--glass-bg)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-cyan)'}
                                                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                                                >
                                                    &lt; Previous
                                                </button>
                                                <div style={{ color: 'var(--accent-cyan)', fontWeight: '600', fontSize: '0.9rem' }}>
                                                    Image {galleryItemIndex + 1} of {galleryImages.length}
                                                </div>
                                                <button
                                                    onClick={() => setGalleryItemIndex(prev => (prev < galleryImages.length - 1 ? prev + 1 : 0))}
                                                    style={{ background: 'var(--glass-bg)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                                    onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-cyan)'}
                                                    onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                                                >
                                                    Next &gt;
                                                </button>
                                            </div>
                                            <motion.div
                                                key={`gallery-${galleryItemIndex}`}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="glass-card"
                                                style={{
                                                    padding: '1.5rem',
                                                    borderRadius: '16px',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '1.25rem',
                                                    border: '1px solid rgba(255,255,255,0.1)',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                                    <img
                                                        src={galleryImages[galleryItemIndex].url}
                                                        alt={galleryImages[galleryItemIndex].caption}
                                                        style={{
                                                            width: '120px',
                                                            height: '120px',
                                                            borderRadius: '12px',
                                                            objectFit: 'cover',
                                                            flexShrink: 0,
                                                            border: '2px solid var(--accent-cyan)',
                                                            boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)'
                                                        }}
                                                    />
                                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                        <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>
                                                            {galleryImages[galleryItemIndex].caption}
                                                        </div>
                                                        <div style={{ color: 'var(--accent-cyan)', fontSize: '1rem', fontWeight: '500' }}>
                                                            Year: {galleryImages[galleryItemIndex].year}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.25rem' }}>
                                                    <button
                                                        onClick={() => {
                                                            if (window.confirm('Are you sure you want to delete this image?')) {
                                                                handleDeleteImage(galleryImages[galleryItemIndex].id);
                                                                if (galleryItemIndex > 0) setGalleryItemIndex(prev => prev - 1);
                                                            }
                                                        }}
                                                        style={{
                                                            flex: 1,
                                                            background: 'rgba(255, 0, 85, 0.1)',
                                                            border: '1px solid var(--accent-crimson)',
                                                            color: 'var(--accent-crimson)',
                                                            padding: '10px',
                                                            borderRadius: '8px',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            gap: '8px',
                                                            fontWeight: '600'
                                                        }}
                                                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 0, 85, 0.2)'}
                                                        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 0, 85, 0.1)'}
                                                    >
                                                        <Trash2 size={18} /> Delete Image
                                                    </button>
                                                </div>
                                            </motion.div>
                                        </div>
                                    ) : (
                                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '3rem 2rem' }}>
                                            No images in gallery yet. Add your first image above.
                                        </p>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'legacy' ? (
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                        <h2 style={{ color: 'var(--accent-crimson)', marginBottom: '2rem', textAlign: 'center' }}>Legacy Management</h2>

                        {/* Category Selector */}
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                            {[
                                { key: 'studentLeads', label: 'Student Leads', count: siteConfig.studentLeads?.length || 0 },
                                { key: 'facultyCoordinators', label: 'Faculty Coordinators', count: siteConfig.facultyCoordinators?.length || 0 },
                                { key: 'facultyMentors', label: 'Faculty Mentors', count: siteConfig.facultyMentors?.length || 0 },
                                { key: 'coreTeam', label: 'Core Team', count: siteConfig.coreTeam?.length || 0 },
                                { key: 'pastEvents', label: 'Past Events', count: siteConfig.pastEvents?.length || 0 }
                            ].map(cat => (
                                <button
                                    key={cat.key}
                                    onClick={() => { setLegacyCategory(cat.key); setEditingLegacy(null); setLegacyForm({ name: '', role: '', image: '', description: '' }); }}
                                    className="btn"
                                    style={{
                                        background: legacyCategory === cat.key ? 'var(--accent-cyan)' : 'transparent',
                                        borderColor: legacyCategory === cat.key ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                                        color: legacyCategory === cat.key ? 'black' : 'var(--text-secondary)',
                                        fontSize: '0.85rem',
                                        padding: '8px 16px'
                                    }}
                                >
                                    {cat.label} ({cat.count})
                                </button>
                            ))}
                        </div>

                        <div className="admin-grid">
                            {/* Add/Edit Form */}
                            <div className="glass-card" style={{ padding: '2rem' }}>
                                <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '1.5rem' }}>
                                    {editingLegacy ? 'Edit' : 'Add'} {legacyCategory === 'studentLeads' ? 'Student Lead' :
                                        legacyCategory === 'facultyCoordinators' ? 'Faculty Coordinator' :
                                            legacyCategory === 'facultyMentors' ? 'Faculty Mentor' :
                                                legacyCategory === 'coreTeam' ? 'Core Team Member' : 'Past Event'}
                                </h3>

                                <form onSubmit={handleLegacySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                                            {legacyCategory === 'pastEvents' ? 'Version' : 'Name'} *
                                        </label>
                                        <input
                                            type="text"
                                            value={legacyForm.name}
                                            onChange={(e) => setLegacyForm({ ...legacyForm, name: e.target.value })}
                                            className="admin-input"
                                            placeholder={legacyCategory === 'pastEvents' ? 'e.g., 4.0' : 'Enter name'}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                                            {legacyCategory === 'pastEvents' ? 'Year' : 'Role'} *
                                        </label>
                                        <input
                                            type="text"
                                            value={legacyForm.role}
                                            onChange={(e) => setLegacyForm({ ...legacyForm, role: e.target.value })}
                                            className="admin-input"
                                            placeholder={legacyCategory === 'pastEvents' ? 'e.g., 2026' : 'Enter role'}
                                            required
                                        />
                                    </div>

                                    {legacyCategory !== 'pastEvents' && (
                                        <>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Image</label>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleLegacyImageChange}
                                                    className="admin-input"
                                                />
                                                {legacyForm.image && (
                                                    <div style={{ marginTop: '0.5rem' }}>
                                                        <img src={legacyForm.image} alt="Preview" style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
                                                    </div>
                                                )}
                                            </div>

                                            {(legacyCategory === 'studentLeads' || legacyCategory === 'facultyCoordinators') && (
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Description</label>
                                                    <textarea
                                                        value={legacyForm.description}
                                                        onChange={(e) => setLegacyForm({ ...legacyForm, description: e.target.value })}
                                                        className="admin-input"
                                                        rows="3"
                                                        placeholder="Enter description"
                                                    />
                                                </div>
                                            )}
                                        </>
                                    )}

                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button type="submit" className="btn" style={{ background: 'var(--accent-cyan)', borderColor: 'var(--accent-cyan)', color: 'black', flex: 1 }}>
                                            <Plus size={16} /> {editingLegacy ? 'Update' : 'Add'}
                                        </button>
                                        {editingLegacy && (
                                            <button type="button" onClick={handleCancelLegacyEdit} className="btn" style={{ background: 'transparent', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}>
                                                <X size={16} /> Cancel
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </div>

                            <div className="glass-card" style={{ padding: '2rem' }}>
                                <h3 style={{ color: 'var(--accent-magenta)', marginBottom: '1.5rem' }}>
                                    Current {legacyCategory === 'studentLeads' ? 'Student Leads' :
                                        legacyCategory === 'facultyCoordinators' ? 'Faculty Coordinators' :
                                            legacyCategory === 'facultyMentors' ? 'Faculty Mentors' :
                                                legacyCategory === 'coreTeam' ? 'Core Team' : 'Past Events'}
                                </h3>

                                <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '8px' }}>
                                    <AnimatePresence mode="wait">
                                        {siteConfig[legacyCategory] && siteConfig[legacyCategory].length > 0 ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                                    <button
                                                        onClick={() => setLegacyItemIndex(prev => (prev > 0 ? prev - 1 : siteConfig[legacyCategory].length - 1))}
                                                        style={{ background: 'var(--glass-bg)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                                        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-cyan)'}
                                                        onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                                                    >
                                                        &lt; Previous
                                                    </button>
                                                    <div style={{ color: 'var(--accent-cyan)', fontWeight: '600', fontSize: '0.9rem' }}>
                                                        {legacyCategory === 'pastEvents' ? 'Event' : 'Member'} {legacyItemIndex + 1} of {siteConfig[legacyCategory].length}
                                                    </div>
                                                    <button
                                                        onClick={() => setLegacyItemIndex(prev => (prev < siteConfig[legacyCategory].length - 1 ? prev + 1 : 0))}
                                                        style={{ background: 'var(--glass-bg)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                                        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-cyan)'}
                                                        onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
                                                    >
                                                        Next &gt;
                                                    </button>
                                                </div>
                                                <motion.div
                                                    key={`${legacyCategory}-${legacyItemIndex}`}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    style={{
                                                        padding: '1.5rem',
                                                        borderRadius: '16px',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '1.25rem',
                                                        background: editingLegacy?.id === siteConfig[legacyCategory][legacyItemIndex].id ? 'rgba(0, 243, 255, 0.08)' : 'var(--glass-bg)',
                                                        border: editingLegacy?.id === siteConfig[legacyCategory][legacyItemIndex].id ? '2px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.1)',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                >
                                                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                                        {siteConfig[legacyCategory][legacyItemIndex].image && legacyCategory !== 'pastEvents' && (
                                                            <img
                                                                src={siteConfig[legacyCategory][legacyItemIndex].image}
                                                                alt={siteConfig[legacyCategory][legacyItemIndex].name}
                                                                style={{
                                                                    width: '100px',
                                                                    height: '100px',
                                                                    borderRadius: '12px',
                                                                    objectFit: 'cover',
                                                                    flexShrink: 0,
                                                                    border: '2px solid var(--accent-cyan)',
                                                                    boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)'
                                                                }}
                                                            />
                                                        )}
                                                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                            <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.25rem', letterSpacing: '0.05em' }}>
                                                                {siteConfig[legacyCategory][legacyItemIndex].name || siteConfig[legacyCategory][legacyItemIndex].version}
                                                            </div>
                                                            <div style={{ color: 'var(--accent-cyan)', fontSize: '1rem', fontWeight: '500' }}>
                                                                {siteConfig[legacyCategory][legacyItemIndex].role || siteConfig[legacyCategory][legacyItemIndex].year}
                                                            </div>
                                                            {siteConfig[legacyCategory][legacyItemIndex].description && (
                                                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5', marginTop: '0.5rem' }}>
                                                                    {siteConfig[legacyCategory][legacyItemIndex].description}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.25rem' }}>
                                                        <button
                                                            onClick={() => handleEditLegacy(siteConfig[legacyCategory][legacyItemIndex])}
                                                            style={{
                                                                flex: 1,
                                                                background: 'rgba(0, 243, 255, 0.1)',
                                                                border: '1px solid var(--accent-cyan)',
                                                                color: 'var(--accent-cyan)',
                                                                padding: '10px',
                                                                borderRadius: '8px',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                gap: '8px',
                                                                fontWeight: '600'
                                                            }}
                                                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0, 243, 255, 0.2)'}
                                                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0, 243, 255, 0.1)'}
                                                        >
                                                            <Edit size={18} /> Edit Current
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteLegacy(siteConfig[legacyCategory][legacyItemIndex].id)}
                                                            style={{
                                                                flex: 1,
                                                                background: 'rgba(255, 0, 85, 0.1)',
                                                                border: '1px solid var(--accent-crimson)',
                                                                color: 'var(--accent-crimson)',
                                                                padding: '10px',
                                                                borderRadius: '8px',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                gap: '8px',
                                                                fontWeight: '600'
                                                            }}
                                                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 0, 85, 0.2)'}
                                                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 0, 85, 0.1)'}
                                                        >
                                                            <Trash2 size={18} /> Delete Current
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        ) : (
                                            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '3rem 2rem' }}>
                                                No items added yet. Add your first item above.
                                            </p>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : activeTab === 'home' ? (
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                        <h2 style={{ color: 'var(--accent-cyan)', marginBottom: '2rem', textAlign: 'center' }}>Manage Home Page</h2>

                        <div className="admin-grid">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <div className="glass-card" style={{ padding: '2rem' }}>
                                    <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Rocket size={20} /> Hero Section
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Typewriter Text</label>
                                            <input
                                                value={homeHeroForm.typewriter}
                                                onChange={(e) => setHomeHeroForm({ ...homeHeroForm, typewriter: e.target.value })}
                                                className="admin-input"
                                                placeholder="e.g., Initiating Launch Sequence..."
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Description</label>
                                            <textarea
                                                value={homeHeroForm.description}
                                                onChange={(e) => setHomeHeroForm({ ...homeHeroForm, description: e.target.value })}
                                                className="admin-input"
                                                rows="4"
                                                placeholder="Hero description text..."
                                            />
                                        </div>
                                        <button
                                            onClick={() => updateHomeData({ hero: homeHeroForm })}
                                            className="btn"
                                            style={{ background: 'var(--accent-cyan)', borderColor: 'var(--accent-cyan)', color: 'black' }}
                                        >
                                            <Save size={18} /> Update Hero
                                        </button>
                                    </div>
                                </div>

                                <div className="glass-card" style={{ padding: '2rem' }}>
                                    <h3 style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Settings size={20} /> Section Titles
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Council Section Title</label>
                                            <input
                                                value={homeTitlesForm.councilTitle}
                                                onChange={(e) => setHomeTitlesForm({ ...homeTitlesForm, councilTitle: e.target.value })}
                                                className="admin-input"
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Council Subtitle</label>
                                            <input
                                                value={homeTitlesForm.councilSubtitle}
                                                onChange={(e) => setHomeTitlesForm({ ...homeTitlesForm, councilSubtitle: e.target.value })}
                                                className="admin-input"
                                            />
                                        </div>
                                        <div style={{ marginTop: '0.5rem' }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Mission Logs Title</label>
                                            <input
                                                value={homeTitlesForm.missionLogsTitle}
                                                onChange={(e) => setHomeTitlesForm({ ...homeTitlesForm, missionLogsTitle: e.target.value })}
                                                className="admin-input"
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Mission Logs Subtitle</label>
                                            <input
                                                value={homeTitlesForm.missionLogsSubtitle}
                                                onChange={(e) => setHomeTitlesForm({ ...homeTitlesForm, missionLogsSubtitle: e.target.value })}
                                                className="admin-input"
                                            />
                                        </div>
                                        <button
                                            onClick={() => updateHomeData(homeTitlesForm)}
                                            className="btn"
                                            style={{ background: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', color: 'black' }}
                                        >
                                            <Save size={18} /> Update Titles
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <div className="glass-card" style={{ padding: '2rem' }}>
                                    <h3 style={{ color: 'var(--accent-magenta)', marginBottom: '1.5rem' }}>
                                        {editingHomeSection ? 'Edit Section' : 'Add Home Section'}
                                    </h3>
                                    <form onSubmit={(e) => {
                                        e.preventDefault();
                                        const sectionData = {
                                            ...homeSectionForm,
                                            points: homeSectionForm.points.split('\n').filter(p => p.trim())
                                        };
                                        if (editingHomeSection) {
                                            updateHomeSection(editingHomeSection.id, sectionData);
                                            setEditingHomeSection(null);
                                        } else {
                                            addHomeSection(sectionData);
                                        }
                                        setHomeSectionForm({ title: '', content: '', points: '', image: '', layout: 'left' });
                                    }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <input
                                            placeholder="Section Title"
                                            value={homeSectionForm.title}
                                            onChange={(e) => setHomeSectionForm({ ...homeSectionForm, title: e.target.value })}
                                            className="admin-input"
                                            required
                                        />
                                        <textarea
                                            placeholder="Content"
                                            value={homeSectionForm.content}
                                            onChange={(e) => setHomeSectionForm({ ...homeSectionForm, content: e.target.value })}
                                            className="admin-input"
                                            rows="4"
                                            required
                                        />
                                        <textarea
                                            placeholder="Bullet Points (one per line)"
                                            value={homeSectionForm.points}
                                            onChange={(e) => setHomeSectionForm({ ...homeSectionForm, points: e.target.value })}
                                            className="admin-input"
                                            rows="3"
                                        />
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                            <select
                                                value={homeSectionForm.layout}
                                                onChange={(e) => setHomeSectionForm({ ...homeSectionForm, layout: e.target.value })}
                                                className="admin-input"
                                                style={{ color: 'var(--text-primary)' }}
                                            >
                                                <option value="left" style={{ background: 'var(--bg-primary)' }}>Layout: Text Left</option>
                                                <option value="right" style={{ background: 'var(--bg-primary)' }}>Layout: Image Left</option>
                                            </select>
                                            <div>
                                                <input
                                                    placeholder="Image URL"
                                                    value={homeSectionForm.image}
                                                    onChange={(e) => setHomeSectionForm({ ...homeSectionForm, image: e.target.value })}
                                                    className="admin-input"
                                                    style={{ marginBottom: '0.5rem' }}
                                                />
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <label className="btn" style={{
                                                        flex: 1,
                                                        background: 'rgba(255, 255, 255, 0.1)',
                                                        fontSize: '0.8rem',
                                                        padding: '0.5rem',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        gap: '0.5rem'
                                                    }}>
                                                        <Upload size={14} /> Upload File
                                                        <input type="file" accept="image/*" onChange={handleHomeImageChange} style={{ display: 'none' }} />
                                                    </label>
                                                    {homeSectionForm.image && (
                                                        <div style={{ width: '40px', height: '40px', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--accent-cyan)' }}>
                                                            <img src={homeSectionForm.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button type="submit" className="btn" style={{ flex: 1, background: 'var(--accent-magenta)', borderColor: 'var(--accent-magenta)', color: 'white' }}>
                                                {editingHomeSection ? 'Update Section' : 'Add Section'}
                                            </button>
                                            {editingHomeSection && (
                                                <button type="button" onClick={() => { setEditingHomeSection(null); setHomeSectionForm({ title: '', content: '', points: '', image: '', layout: 'left' }); }} className="btn" style={{ background: 'transparent', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}>
                                                    Cancel
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <h4 style={{ color: 'var(--text-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span>Existing Sections ({siteConfig.homeData?.sections?.length > 0 ? homeSectionIndex + 1 : 0} of {siteConfig.homeData?.sections?.length || 0})</span>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => setHomeSectionIndex(prev => Math.max(0, prev - 1))}
                                                disabled={homeSectionIndex === 0}
                                                className="btn"
                                                style={{ padding: '0.5rem', fontSize: '0.9rem', opacity: homeSectionIndex === 0 ? 0.5 : 1 }}
                                            >
                                                &lt; Previous
                                            </button>
                                            <button
                                                onClick={() => setHomeSectionIndex(prev => Math.min((siteConfig.homeData?.sections?.length || 1) - 1, prev + 1))}
                                                disabled={!siteConfig.homeData?.sections || homeSectionIndex === siteConfig.homeData.sections.length - 1}
                                                className="btn"
                                                style={{ padding: '0.5rem', fontSize: '0.9rem', opacity: (!siteConfig.homeData?.sections || homeSectionIndex === siteConfig.homeData.sections.length - 1) ? 0.5 : 1 }}
                                            >
                                                Next &gt;
                                            </button>
                                        </div>
                                    </h4>
                                    <div style={{ minHeight: '120px' }}>
                                        {siteConfig.homeData?.sections && siteConfig.homeData.sections.length > 0 ? (
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={siteConfig.homeData.sections[homeSectionIndex]?.id || 'empty'}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="glass-card"
                                                    style={{
                                                        padding: '1rem',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        marginBottom: '0.75rem',
                                                        background: editingHomeSection?.id === siteConfig.homeData.sections[homeSectionIndex].id ? 'rgba(0, 243, 255, 0.05)' : 'var(--glass-bg)'
                                                    }}
                                                >
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                        {siteConfig.homeData.sections[homeSectionIndex].image && (
                                                            <div style={{ width: '50px', height: '50px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(0, 243, 255, 0.3)' }}>
                                                                <img src={siteConfig.homeData.sections[homeSectionIndex].image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                            </div>
                                                        )}
                                                        <div>
                                                            <span style={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
                                                                {siteConfig.homeData.sections[homeSectionIndex].id === 1 && siteConfig.homeData.sections[homeSectionIndex].title !== 'About USCS'
                                                                    ? `About USCS (${siteConfig.homeData.sections[homeSectionIndex].title})`
                                                                    : siteConfig.homeData.sections[homeSectionIndex].title}
                                                            </span>
                                                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>({siteConfig.homeData.sections[homeSectionIndex].layout})</span>
                                                        </div>
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button onClick={() => {
                                                            const section = siteConfig.homeData.sections[homeSectionIndex];
                                                            setEditingHomeSection(section);
                                                            setHomeSectionForm({
                                                                title: section.title,
                                                                content: section.content,
                                                                points: (section.points || []).join('\n'),
                                                                image: section.image || '',
                                                                layout: section.layout || 'left'
                                                            });
                                                        }} style={{ background: 'rgba(0, 243, 255, 0.1)', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                            <Edit size={16} />
                                                        </button>
                                                        <button onClick={() => {
                                                            if (window.confirm('Delete this section?')) {
                                                                deleteHomeSection(siteConfig.homeData.sections[homeSectionIndex].id);
                                                                if (homeSectionIndex > 0) setHomeSectionIndex(prev => prev - 1);
                                                            }
                                                        }} style={{ background: 'rgba(255, 0, 85, 0.1)', border: '1px solid var(--accent-crimson)', color: 'var(--accent-crimson)', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            </AnimatePresence>
                                        ) : (
                                            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
                                                No sections added yet.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="admin-grid">
                        <div className="glass-card" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
                            <h2 style={{ color: 'var(--accent-gold)', fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Settings size={24} /> Site Settings
                            </h2>

                            <form onSubmit={handleSettingsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Website Logo</label>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid var(--accent-gold)', flexShrink: 0 }}>
                                            <img src={settingsForm.logo || siteConfig.logo} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <input
                                                placeholder="Logo URL"
                                                value={settingsForm.logo}
                                                onChange={(e) => setSettingsForm({ ...settingsForm, logo: e.target.value })}
                                                className="admin-input"
                                            />
                                            <label className="btn" style={{
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                fontSize: '0.8rem',
                                                padding: '0.5rem',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem'
                                            }}>
                                                <Upload size={14} /> Upload Logo File
                                                <input type="file" accept="image/*" onChange={handleLogoChange} style={{ display: 'none' }} />
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Favicon (Browser Tab Icon)</label>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '40px', height: '40px', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid var(--accent-gold)', borderRadius: '4px' }}>
                                            {(settingsForm.favicon || siteConfig.favicon) && (
                                                <img src={settingsForm.favicon || siteConfig.favicon} alt="Preview" style={{ width: '24px', height: '24px' }} />
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFaviconChange}
                                            className="admin-input"
                                            style={{ padding: '10px' }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Season Version (e.g., 4.0)</label>
                                    <input
                                        type="text"
                                        placeholder={siteConfig.season}
                                        value={settingsForm.season}
                                        onChange={(e) => setSettingsForm({ ...settingsForm, season: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Footer Title (e.g., IT - UTSAV)</label>
                                    <input
                                        type="text"
                                        placeholder={siteConfig.footerTitle}
                                        value={settingsForm.footerTitle}
                                        onChange={(e) => setSettingsForm({ ...settingsForm, footerTitle: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Countdown Target Date (YYYY-MM-DD)</label>
                                    <input
                                        type="date"
                                        placeholder={siteConfig.countdownDate}
                                        value={settingsForm.countdownDate}
                                        onChange={(e) => setSettingsForm({ ...settingsForm, countdownDate: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>

                                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                                    <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem' }}>Content Management</h3>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Director's Message</label>
                                        <textarea
                                            value={settingsForm.directorMessage}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, directorMessage: e.target.value })}
                                            className="admin-input"
                                            rows="6"
                                            placeholder="Enter Director's Message (Use new lines for paragraphs)"
                                        />
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>HoD's Message</label>
                                        <textarea
                                            value={settingsForm.hodMessage}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, hodMessage: e.target.value })}
                                            className="admin-input"
                                            rows="6"
                                            placeholder="Enter HoD's Message"
                                        />
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Terms & Conditions</label>
                                        <textarea
                                            value={settingsForm.terms}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, terms: e.target.value })}
                                            className="admin-input"
                                            rows="8"
                                            placeholder="Enter Terms & Conditions..."
                                        />
                                    </div>

                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Privacy Policy</label>
                                        <textarea
                                            value={settingsForm.privacy}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, privacy: e.target.value })}
                                            className="admin-input"
                                            rows="8"
                                            placeholder="Enter Privacy Policy..."
                                        />
                                    </div>

                                    <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                                        <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Lock size={20} /> Change Admin Password
                                        </h3>
                                        <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                                            <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                <div>
                                                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Old Password</label>
                                                    <input
                                                        type="password"
                                                        value={passwordChangeForm.oldPassword}
                                                        onChange={(e) => setPasswordChangeForm({ ...passwordChangeForm, oldPassword: e.target.value })}
                                                        required
                                                        className="admin-input"
                                                        placeholder="Enter current password"
                                                    />
                                                </div>
                                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                    <div>
                                                        <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>New Password</label>
                                                        <input
                                                            type="password"
                                                            value={passwordChangeForm.newPassword}
                                                            onChange={(e) => setPasswordChangeForm({ ...passwordChangeForm, newPassword: e.target.value })}
                                                            required
                                                            className="admin-input"
                                                            placeholder="Min 5 characters"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Confirm New Password</label>
                                                        <input
                                                            type="password"
                                                            value={passwordChangeForm.confirmPassword}
                                                            onChange={(e) => setPasswordChangeForm({ ...passwordChangeForm, confirmPassword: e.target.value })}
                                                            required
                                                            className="admin-input"
                                                            placeholder="Re-enter new password"
                                                        />
                                                    </div>
                                                </div>
                                                <button type="submit" className="btn" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
                                                    Update Password
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', marginBottom: '2rem' }}>
                                    <h3 style={{ color: 'var(--accent-magenta)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Activity size={20} /> Home Stats Management
                                    </h3>
                                    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Label</label>
                                                <input
                                                    type="text"
                                                    value={homeStatForm.label}
                                                    onChange={(e) => setHomeStatForm({ ...homeStatForm, label: e.target.value })}
                                                    placeholder="e.g. Prize Pool"
                                                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Value</label>
                                                <input
                                                    type="text"
                                                    value={homeStatForm.value}
                                                    onChange={(e) => setHomeStatForm({ ...homeStatForm, value: e.target.value })}
                                                    placeholder="e.g. ₹2 Lakh+"
                                                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Icon</label>
                                                <select
                                                    value={homeStatForm.icon}
                                                    onChange={(e) => setHomeStatForm({ ...homeStatForm, icon: e.target.value })}
                                                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                                >
                                                    <option value="Trophy">Trophy</option>
                                                    <option value="Users">Users</option>
                                                    <option value="Activity">Activity</option>
                                                    <option value="Zap">Zap</option>
                                                    <option value="Globe">Globe</option>
                                                    <option value="Rocket">Rocket</option>
                                                    <option value="Sparkles">Sparkles</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Color</label>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <input
                                                        type="color"
                                                        value={homeStatForm.color}
                                                        onChange={(e) => setHomeStatForm({ ...homeStatForm, color: e.target.value })}
                                                        style={{ height: '42px', width: '50px', padding: '0', border: 'none', background: 'transparent' }}
                                                    />
                                                    <input
                                                        type="text"
                                                        value={homeStatForm.color}
                                                        onChange={(e) => setHomeStatForm({ ...homeStatForm, color: e.target.value })}
                                                        placeholder="#RRGGBB"
                                                        style={{ flex: 1, padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (editingHomeStat) {
                                                        updateHomeStat(editingHomeStat.id, homeStatForm);
                                                        setEditingHomeStat(null);
                                                    } else {
                                                        addHomeStat(homeStatForm);
                                                    }
                                                    setHomeStatForm({ label: '', value: '', icon: 'Trophy', color: '#00F3FF' });
                                                }}
                                                className="btn"
                                                style={{ flex: 1, background: editingHomeStat ? 'var(--accent-cyan)' : 'var(--accent-magenta)', borderColor: editingHomeStat ? 'var(--accent-cyan)' : 'var(--accent-magenta)', color: 'white' }}
                                            >
                                                {editingHomeStat ? 'Update Stat' : 'Add Stat'}
                                            </button>
                                            {editingHomeStat && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingHomeStat(null);
                                                        setHomeStatForm({ label: '', value: '', icon: 'Trophy', color: '#00F3FF' });
                                                    }}
                                                    className="btn"
                                                    style={{ background: 'transparent', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}
                                                >
                                                    Cancel
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <h4 style={{ color: 'var(--text-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                        <span>Existing Stats ({siteConfig.homeData?.stats?.length > 0 ? homeStatIndex + 1 : 0} of {siteConfig.homeData?.stats?.length || 0})</span>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                type="button"
                                                onClick={() => setHomeStatIndex(prev => Math.max(0, prev - 1))}
                                                disabled={homeStatIndex === 0}
                                                className="btn"
                                                style={{ padding: '0.5rem', fontSize: '0.9rem', opacity: homeStatIndex === 0 ? 0.5 : 1 }}
                                            >
                                                &lt; Previous
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setHomeStatIndex(prev => Math.min((siteConfig.homeData?.stats?.length || 1) - 1, prev + 1))}
                                                disabled={!siteConfig.homeData?.stats || homeStatIndex === siteConfig.homeData.stats.length - 1}
                                                className="btn"
                                                style={{ padding: '0.5rem', fontSize: '0.9rem', opacity: (!siteConfig.homeData?.stats || homeStatIndex === siteConfig.homeData.stats.length - 1) ? 0.5 : 1 }}
                                            >
                                                Next &gt;
                                            </button>
                                        </div>
                                    </h4>

                                    {siteConfig.homeData?.stats && siteConfig.homeData.stats.length > 0 ? (
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={siteConfig.homeData.stats[homeStatIndex]?.id || 'empty'}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                transition={{ duration: 0.2 }}
                                                className="glass-card"
                                                style={{
                                                    padding: '1.5rem',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    borderLeft: `4px solid ${siteConfig.homeData.stats[homeStatIndex].color}`,
                                                    background: editingHomeStat?.id === siteConfig.homeData.stats[homeStatIndex].id ? 'rgba(0, 243, 255, 0.05)' : 'var(--glass-bg)'
                                                }}
                                            >
                                                <div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: siteConfig.homeData.stats[homeStatIndex].color, marginBottom: '0.2rem' }}>
                                                        {(() => {
                                                            const Icon = { Trophy, Users, Activity, Zap, Globe, Rocket, Sparkles }[siteConfig.homeData.stats[homeStatIndex].icon] || Trophy;
                                                            return <Icon size={18} />;
                                                        })()}
                                                        <span style={{ fontWeight: 'bold' }}>{siteConfig.homeData.stats[homeStatIndex].label}</span>
                                                    </div>
                                                    <div style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{siteConfig.homeData.stats[homeStatIndex].value}</div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const stat = siteConfig.homeData.stats[homeStatIndex];
                                                            setEditingHomeStat(stat);
                                                            setHomeStatForm({ label: stat.label, value: stat.value, icon: stat.icon, color: stat.color });
                                                        }}
                                                        style={{ background: 'rgba(0, 243, 255, 0.1)', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}
                                                    >
                                                        <Edit size={16} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (window.confirm('Delete this stat?')) {
                                                                deleteHomeStat(siteConfig.homeData.stats[homeStatIndex].id);
                                                                if (homeStatIndex > 0) setHomeStatIndex(prev => prev - 1);
                                                            }
                                                        }}
                                                        style={{ background: 'rgba(255, 0, 85, 0.1)', border: '1px solid var(--accent-crimson)', color: 'var(--accent-crimson)', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    ) : (
                                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
                                            No stats added yet.
                                        </p>
                                    )}
                                </div>

                                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                                    <h3 style={{ color: 'var(--accent-crimson)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        ⚠️ Disclaimer Management
                                    </h3>






                                    <form onSubmit={handleDisclaimerSubmit} style={{ marginBottom: '1.5rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'end' }}>
                                            <div style={{ flex: 1 }}>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                                    {editingDisclaimer ? 'Edit Disclaimer' : 'Add New Disclaimer'}
                                                </label>
                                                <textarea
                                                    value={disclaimerForm}
                                                    onChange={(e) => setDisclaimerForm(e.target.value)}
                                                    className="admin-input"
                                                    rows="2"
                                                    placeholder="Enter disclaimer text..."
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                className="btn"
                                                style={{
                                                    background: editingDisclaimer ? 'var(--accent-cyan)' : 'var(--accent-crimson)',
                                                    borderColor: editingDisclaimer ? 'var(--accent-cyan)' : 'var(--accent-crimson)',
                                                    color: 'white',
                                                    padding: '12px 24px',
                                                    height: 'fit-content'
                                                }}
                                            >
                                                {editingDisclaimer ? <><Save size={16} /> Update</> : <><Plus size={16} /> Add</>}
                                            </button>
                                            {editingDisclaimer && (
                                                <button
                                                    type="button"
                                                    onClick={handleCancelDisclaimerEdit}
                                                    className="btn"
                                                    style={{
                                                        background: 'transparent',
                                                        borderColor: 'var(--text-secondary)',
                                                        color: 'var(--text-secondary)',
                                                        padding: '12px 24px',
                                                        height: 'fit-content'
                                                    }}
                                                >
                                                    <X size={16} /> Cancel
                                                </button>
                                            )}
                                        </div>
                                    </form>

                                    {/* Disclaimer Carousel */}
                                    <div style={{ marginTop: '1.5rem', background: 'var(--glass-bg)', padding: '1.5rem', borderRadius: '15px', border: '1px solid var(--glass-border)' }}>
                                        <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span>Current Disclaimer ({siteConfig.disclaimers?.length > 0 ? disclaimerIndex + 1 : 0} of {siteConfig.disclaimers?.length || 0})</span>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button
                                                    onClick={() => setDisclaimerIndex(prev => Math.max(0, prev - 1))}
                                                    disabled={disclaimerIndex === 0}
                                                    className="btn"
                                                    style={{ padding: '0.5rem', fontSize: '0.9rem', opacity: disclaimerIndex === 0 ? 0.5 : 1 }}
                                                >
                                                    &lt; Previous
                                                </button>
                                                <button
                                                    onClick={() => setDisclaimerIndex(prev => Math.min((siteConfig.disclaimers?.length || 1) - 1, prev + 1))}
                                                    disabled={!siteConfig.disclaimers || disclaimerIndex === siteConfig.disclaimers.length - 1}
                                                    className="btn"
                                                    style={{ padding: '0.5rem', fontSize: '0.9rem', opacity: (!siteConfig.disclaimers || disclaimerIndex === siteConfig.disclaimers.length - 1) ? 0.5 : 1 }}
                                                >
                                                    Next &gt;
                                                </button>
                                            </div>
                                        </h4>

                                        {siteConfig.disclaimers && siteConfig.disclaimers.length > 0 ? (
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={siteConfig.disclaimers[disclaimerIndex]?.id || 'empty'}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="glass-card"
                                                    style={{
                                                        padding: '1.5rem',
                                                        background: editingDisclaimer?.id === siteConfig.disclaimers[disclaimerIndex].id ? 'rgba(0, 243, 255, 0.05)' : 'rgba(0,0,0,0.2)',
                                                        border: '1px solid var(--glass-border)',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '1rem'
                                                    }}
                                                >
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
                                                        <div style={{ flex: 1 }}>
                                                            <span style={{
                                                                display: 'inline-block',
                                                                color: 'var(--accent-crimson)',
                                                                fontWeight: 'bold',
                                                                marginRight: '0.5rem',
                                                                fontSize: '1.2rem'
                                                            }}>
                                                                {disclaimerIndex + 1}.
                                                            </span>
                                                            <span style={{ color: 'var(--text-primary)', fontSize: '1rem', lineHeight: '1.6' }}>
                                                                {siteConfig.disclaimers[disclaimerIndex].text}
                                                            </span>
                                                        </div>
                                                        <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                                                            <button
                                                                onClick={() => handleEditDisclaimer(siteConfig.disclaimers[disclaimerIndex])}
                                                                style={{
                                                                    background: 'rgba(0, 243, 255, 0.1)',
                                                                    border: '1px solid var(--accent-cyan)',
                                                                    color: 'var(--accent-cyan)',
                                                                    padding: '8px',
                                                                    borderRadius: '6px',
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center'
                                                                }}
                                                                title="Edit Disclaimer"
                                                            >
                                                                <Edit size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    handleDeleteDisclaimer(siteConfig.disclaimers[disclaimerIndex].id);
                                                                    if (disclaimerIndex > 0) setDisclaimerIndex(prev => prev - 1);
                                                                }}
                                                                style={{
                                                                    background: 'rgba(255, 0, 85, 0.1)',
                                                                    border: '1px solid var(--accent-crimson)',
                                                                    color: 'var(--accent-crimson)',
                                                                    padding: '8px',
                                                                    borderRadius: '6px',
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center'
                                                                }}
                                                                title="Delete Disclaimer"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </AnimatePresence>
                                        ) : (
                                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                                                No disclaimers added yet. Add one above.
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button type="submit" className="btn" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', color: 'black' }}>
                                    <Save size={18} /> Save Settings
                                </button>
                            </form>
                        </div>
                    </div>
                )
            }

            <style>{`
                .admin-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                    align-items: start;
                }

                @media(min-width: 768px) {
                    .admin-grid {
                        grid-template-columns: 1fr 1fr;
                        gap: 4rem;
                    }
                    .glass-card:first-child {
                        position: sticky;
                        top: 100px;
                    }
                }

                .admin-input {
                    background: var(--glass-bg);
                    border: var(--glass-border);
                    color: var(--text-primary);
                    padding: 12px;
                    border-radius: 8px;
                    font-size: 0.95rem;
                    width: 100%;
                }
                .admin-input:focus {
                    border-color: var(--accent-cyan);
                    outline: none;
                    background: var(--card-hover-bg);
                }
            `}</style>
        </div >
    );
};

export default Admin;
