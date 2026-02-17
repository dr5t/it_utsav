import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import '../index.css';
import { useGallery } from '../context/GalleryContext';

const Gallery = () => {
    const { galleryImages } = useGallery();
    const [selectedId, setSelectedId] = useState(null);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const filterYear = searchParams.get('year');

    const filteredImages = useMemo(() => {
        if (!filterYear) return galleryImages;
        return galleryImages.filter(img => img.year === filterYear);
    }, [filterYear]);

    const title = filterYear ? `IT - UTSAV ${filterYear} Archives` : "The Archives";


    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--bg-primary)' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{title}</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
                    {filterYear
                        ? `Witnessing the moments of ${filterYear}.`
                        : "Relive the glory of the past. From IT - UTSAV 1.0 to 3.0, witness the journey that built this legacy."}
                </p>
                {filterYear && (
                    <button
                        onClick={() => navigate('/gallery')}
                        style={{
                            marginTop: '2rem',
                            padding: '10px 24px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid var(--accent-cyan)',
                            color: 'var(--accent-cyan)',
                            borderRadius: '30px',
                            cursor: 'pointer',
                            fontSize: '1rem'
                        }}
                    >
                        View Full Gallery
                    </button>
                )}
            </div>
            <div className="container" style={{
                columns: '3 300px',
                gap: '1.5rem',
                paddingBottom: '4rem'
            }}>
                {filteredImages.length > 0 ? (
                    filteredImages.map((image) => (
                        <motion.div
                            key={image.id}
                            layoutId={`card-${image.id}`}
                            onClick={() => setSelectedId(image.id)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
                            className="gallery-item-wrapper"
                            style={{
                                breakInside: 'avoid',
                                marginBottom: '1.5rem',
                                cursor: 'zoom-in',
                                position: 'relative',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}
                        >
                            <img
                                src={image.url}
                                alt={image.caption}
                                style={{ width: '100%', display: 'block' }}
                            />
                            <div className="gallery-overlay" style={{
                                position: 'absolute',
                                bottom: 0, left: 0, right: 0,
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                                padding: '1rem',
                                opacity: 0,
                                transition: 'opacity 0.3s'
                            }}>
                                <span style={{ color: 'white', fontWeight: 'bold' }}>{image.year}</span>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '4rem', gridColumn: '1 / -1' }}>
                        No images found for this year.
                    </div>
                )}
            </div>
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        layoutId={`card-${selectedId}`}
                        className="lightbox-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        style={{
                            position: 'fixed',
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.95)',
                            zIndex: 2000,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'zoom-out',
                            backdropFilter: 'blur(10px)'
                        }}
                    >

                        <button
                            onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                            style={{
                                position: 'absolute',
                                top: '2rem',
                                right: '2rem',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '50%',
                                width: '50px',
                                height: '50px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white'
                            }}
                        >
                            <X size={24} />
                        </button>
                        <motion.div
                            className="lightbox-content"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                maxWidth: '90vw',
                                maxHeight: '90vh',
                                position: 'relative'
                            }}
                        >
                            <img
                                src={galleryImages.find(img => img.id === selectedId).url}
                                alt="Gallery Fullscreen"
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '85vh',
                                    objectFit: 'contain',
                                    borderRadius: '4px',
                                    boxShadow: '0 0 50px rgba(0,0,0,0.5)'
                                }}
                            />

                            <div style={{
                                marginTop: '1rem',
                                textAlign: 'center',
                                color: 'white'
                            }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-gold)' }}>
                                    {galleryImages.find(img => img.id === selectedId).year}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)' }}>
                                    {galleryImages.find(img => img.id === selectedId).caption}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
