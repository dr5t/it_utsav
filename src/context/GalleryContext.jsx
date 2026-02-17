import React, { createContext, useState, useContext, useEffect } from 'react';

const GalleryContext = createContext();

export const useGallery = () => useContext(GalleryContext);

const initialImages = [
    {
        id: 1,
        url: "https://uscsitutsav.in/assets/img/gallery/P1330783.webp",
        caption: "IT - UTSAV 3.0 Highlights",
        year: "2025"
    },
    {
        id: 2,
        url: "https://uscsitutsav.in/assets/img/gallery/P1330764.webp",
        caption: "Stage Performance",
        year: "2025"
    },
    {
        id: 3,
        url: "https://uscsitutsav.in/assets/img/gallery/P1330654.webp",
        caption: "Audience Cheering",
        year: "2025"
    },
    {
        id: 4,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3860.webp",
        caption: "Cultural Events",
        year: "2025"
    },
    {
        id: 5,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3782.webp",
        caption: "Prize Distribution",
        year: "2025"
    },
    {
        id: 6,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3591.webp",
        caption: "Event Moments",
        year: "2025"
    },
    {
        id: 7,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3588.webp",
        caption: "Student Activities",
        year: "2025"
    },
    {
        id: 8,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3584.webp",
        caption: "Campus Vibes",
        year: "2025"
    },
    {
        id: 9,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3582.webp",
        caption: "Team Spirit",
        year: "2025"
    },
    {
        id: 10,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3446.webp",
        caption: "Celebration",
        year: "2025"
    },
    {
        id: 11,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3419.webp",
        caption: "Faculty & Students",
        year: "2025"
    },
    {
        id: 12,
        url: "https://uscsitutsav.in/assets/img/gallery/IMG_3397.webp",
        caption: "Opening Ceremony",
        year: "2025"
    },
    {
        id: 13,
        url: "https://uscsitutsav.in/assets/img/gallery/WhatsApp%20Image%202025-03-11%20at%2016.27.46_9e06753f.webp",
        caption: "Group Photo",
        year: "2025"
    },
    {
        id: 14,
        url: "https://uscsitutsav.in/assets/img/gallery/WhatsApp%20Image%202025-03-11%20at%2017.36.06_73b27e4b.webp",
        caption: "Winners",
        year: "2025"
    },
    {
        id: 15,
        url: "https://uscsitutsav.in/assets/img/gallery/WhatsApp%20Image%202025-03-17%20at%2020.31.02_ff6ec565.webp",
        caption: "Music & Dance",
        year: "2025"
    }
];

export const GalleryProvider = ({ children }) => {
    const [galleryImages, setGalleryImages] = useState(() => {
        const savedImages = localStorage.getItem('galleryImages');
        return savedImages ? JSON.parse(savedImages) : initialImages;
    });

    useEffect(() => {
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
    }, [galleryImages]);

    const addImage = (newImage) => {
        const imageWithId = { ...newImage, id: Date.now() };
        setGalleryImages(prev => [imageWithId, ...prev]);
    };

    const deleteImage = (id) => {
        setGalleryImages(prev => prev.filter(img => img.id !== id));
    };

    return (
        <GalleryContext.Provider value={{ galleryImages, addImage, deleteImage }}>
            {children}
        </GalleryContext.Provider>
    );
};
