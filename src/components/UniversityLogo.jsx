import React from 'react';

const UniversityLogo = ({ size = 40 }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: 'drop-shadow(0 0 10px rgba(0, 119, 190, 0.3))' }}
        >

            <defs>
                <clipPath id="shield-clip">
                    <path d="M15 10 H85 C85 10 90 10 90 20 V45 C90 75 50 95 50 95 C50 95 10 75 10 45 V20 C10 10 15 10 15 10Z" />
                </clipPath>
            </defs>

            <g clipPath="url(#shield-clip)">

                <rect width="100" height="100" fill="#0072bc" />
                <path d="M-10 60 Q 50 90 110 50 L 110 20 Q 50 60 -10 30 Z" fill="white" />
                <path d="M-10 85 Q 50 115 110 75 L 110 58 Q 50 98 -10 58 Z" fill="white" />


                <rect width="100" height="100" fill="white" />
                <path d="M10 10 H90 V40 C90 45 88 50 85 55 Q 50 90 -10 60 V10 Z" fill="#0072bc" />
                <path d="M-20 40 Q 50 80 120 40 V-10 H-20 Z" fill="#0072bc" />
                <path d="M-20 55 Q 50 95 120 55 L 120 48 Q 50 88 -20 48 Z" fill="#0072bc" />
                <path d="M-20 70 Q 50 110 120 70 L 120 63 Q 50 103 -20 63 Z" fill="#8dc63f" />
                <path d="M-20 120 Q 50 110 120 85 L 120 78 Q 50 118 -20 78 Z" fill="#0072bc" />

            </g>
        </svg>
    );
};

export default UniversityLogo;
