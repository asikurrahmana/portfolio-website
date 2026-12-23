import React from 'react';

interface BrandLogoProps {
    theme: 'light' | 'dark';
    className?: string;
    height?: string | number;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ theme, className, height = 36 }) => {
    const textColor = theme === 'light' ? '#FFFFFF' : '#111111';
    const dividerColor = theme === 'light' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(17, 17, 17, 0.75)';

    return (
        <span
            className={className}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.7em',
                height: typeof height === 'number' ? `${height}px` : height,
                fontSize: typeof height === 'number' ? `${Math.round(height * 0.52)}px` : `calc(${height} * 0.52)`,
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                letterSpacing: '0.06em',
                lineHeight: 1,
                color: textColor,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                userSelect: 'none',
            }}
        >
            <svg
                viewBox="0 0 40 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{ height: '100%', width: 'auto', display: 'block', flexShrink: 0 }}
            >
                <path d="M2 17.5L18 1.5C20 3.5 20 7.5 18 9.5L2 25.5C0.5 23.5 0.5 19.5 2 17.5Z" fill="#ff4212" />
                <path d="M12 20L30 2C32 4 32 8 30 10L12 28C10.5 26 10.5 22 12 20Z" fill="#ff4212" />
                <path d="M2 34L20 16C22 18 22 22 20 24L2 42C0.5 40 0.5 36 2 34Z" fill="#ff4212" />
                <path d="M14 34.5L30 18.5C32 20.5 32 24.5 30 26.5L14 42.5C12.5 40.5 12.5 36.5 14 34.5Z" fill="#ff4212" />
            </svg>
            <span
                aria-hidden="true"
                style={{
                    width: '1.5px',
                    height: '92%',
                    backgroundColor: dividerColor,
                    display: 'inline-block',
                    flexShrink: 0,
                }}
            />
            <span>ASIKUR RAHMAN ASIK</span>
        </span>
    );
};

export default BrandLogo;
