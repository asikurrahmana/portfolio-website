import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface MenuProps {
    isOpen: boolean;
    onClose: () => void;
    theme: 'light' | 'dark';
}

const SERVICE_MENU_ITEMS = [
    'Local SEO',
    'Google Business Profile Optimization',
    'On-Page SEO',
    'Off-Page SEO',
    'Local Citations',
    'Website Audit',
    'Technical SEO',
    'Keyword & Intent Strategy',
    'AI Search & GEO Optimization',
];

const INDUSTRY_MENU_ITEMS = [
    'Moving Companies',
    'Plumbing & HVAC',
    'Roofing & Solar',
    'Dental & Healthcare',
    'Law Firms & Legal',
    'Home Remodeling & Contractors',
    'Auto Repair & Towing',
    'Real Estate & Property',
    'Restaurants & Hospitality',
];

const Menu: React.FC<MenuProps> = ({ isOpen, onClose }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [openGroup, setOpenGroup] = useState<'services' | 'industries' | 'locations' | null>(null);
    const [isUsaOpen, setIsUsaOpen] = useState(false);
    const [isNyOpen, setIsNyOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const handleSectionNav = (sectionId: string) => {
        onClose();
        setOpenGroup(null);
        if (location.pathname === '/') {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate('/');
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 350);
        }
    };

    const linkStyle = (isActive: boolean): React.CSSProperties => ({
        textDecoration: 'none',
        color: isActive ? 'var(--accent-color)' : 'inherit',
        fontSize: 'clamp(22px, 5vw, 28px)',
        fontWeight: 500,
        display: 'flex',
        alignItems: 'baseline',
        gap: '12px',
        letterSpacing: '-0.02em',
        fontFamily: 'var(--font-primary)',
        padding: '8px 0',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        width: '100%',
        textAlign: 'left',
    });

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 500,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        pointerEvents: 'none',
                    }}
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: 'rgba(var(--bg-color-rgb), 0.7)',
                            cursor: 'pointer',
                            pointerEvents: 'auto',
                        }}
                    />

                    {/* Mobile Menu Drawer */}
                    <motion.div
                        initial={{ y: '-100%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: '-100%', opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="menu-container"
                        style={{
                            width: '100%',
                            maxHeight: '100svh',
                            overflowY: 'auto',
                            backgroundColor: 'var(--bg-color)',
                            color: 'var(--text-color)',
                            position: 'relative',
                            zIndex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            pointerEvents: 'auto',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                            padding: 'calc(var(--header-height, 70px) + 1.5rem) var(--section-px, 24px) 2.5rem',
                            boxSizing: 'border-box',
                        }}
                    >
                        <nav aria-label="Mobile Navigation">
                            <ul
                                style={{
                                    listStyle: 'none',
                                    padding: 0,
                                    margin: 0,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '4px',
                                    borderBottom: '1px solid var(--border-color)',
                                    paddingBottom: '1.5rem',
                                }}
                            >
                                <li>
                                    <Link to="/" onClick={onClose} style={linkStyle(location.pathname === '/')}>
                                        <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>01</span>
                                        Home
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/about" onClick={onClose} style={linkStyle(location.pathname === '/about')}>
                                        <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>02</span>
                                        About
                                    </Link>
                                </li>

                                {/* Services Accordion */}
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => setOpenGroup((prev) => (prev === 'services' ? null : 'services'))}
                                        aria-expanded={openGroup === 'services'}
                                        style={{ ...linkStyle(false), justifyContent: 'space-between' }}
                                    >
                                        <span style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                                            <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>03</span>
                                            Services
                                        </span>
                                        <span style={{ fontSize: '16px', color: 'var(--accent-color)' }}>
                                            {openGroup === 'services' ? '▴' : '▾'}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {openGroup === 'services' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', paddingLeft: '1.75rem', paddingBottom: '0.75rem' }}
                                            >
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                                                    {SERVICE_MENU_ITEMS.map((item) => (
                                                        <button
                                                            key={item}
                                                            type="button"
                                                            onClick={() => {
                                                                if (item === 'Local SEO') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/local-seo');
                                                                } else if (item === 'Google Business Profile Optimization') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/google-business-profile-optimization');
                                                                } else if (item === 'On-Page SEO') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/on-page-seo');
                                                                } else if (item === 'Off-Page SEO') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/off-page-seo');
                                                                } else if (item === 'Local Citations') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/local-citations');
                                                                } else if (item === 'Website Audit') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/website-audit');
                                                                } else if (item === 'Technical SEO') {
                                                                    onClose();
                                                                    setOpenGroup(null);
                                                                    navigate('/technical-seo');
                                                                } else {
                                                                    handleSectionNav('services');
                                                                }
                                                            }}
                                                            style={{
                                                                background: 'transparent',
                                                                border: 'none',
                                                                color: 'var(--text-color)',
                                                                opacity: 0.78,
                                                                fontSize: '14px',
                                                                textAlign: 'left',
                                                                padding: '4px 0',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            • {item}
                                                        </button>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                {/* Industries Accordion */}
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => setOpenGroup((prev) => (prev === 'industries' ? null : 'industries'))}
                                        aria-expanded={openGroup === 'industries'}
                                        style={{ ...linkStyle(false), justifyContent: 'space-between' }}
                                    >
                                        <span style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                                            <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>04</span>
                                            Industries
                                        </span>
                                        <span style={{ fontSize: '16px', color: 'var(--accent-color)' }}>
                                            {openGroup === 'industries' ? '▴' : '▾'}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {openGroup === 'industries' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', paddingLeft: '1.75rem', paddingBottom: '0.75rem' }}
                                            >
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                                                    {INDUSTRY_MENU_ITEMS.map((item) => (
                                                        <Link
                                                            key={item}
                                                            to={item === 'Moving Companies' ? '/moving-company-seo' : '/contact'}
                                                            onClick={onClose}
                                                            style={{
                                                                color: 'var(--text-color)',
                                                                opacity: 0.78,
                                                                fontSize: '14px',
                                                                textDecoration: 'none',
                                                                padding: '4px 0',
                                                            }}
                                                        >
                                                            • {item}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                {/* Locations Accordion */}
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => setOpenGroup((prev) => (prev === 'locations' ? null : 'locations'))}
                                        aria-expanded={openGroup === 'locations'}
                                        style={{ ...linkStyle(location.pathname === '/locations'), justifyContent: 'space-between' }}
                                    >
                                        <span style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                                            <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>05</span>
                                            Locations
                                        </span>
                                        <span style={{ fontSize: '16px', color: 'var(--accent-color)' }}>
                                            {openGroup === 'locations' ? '▴' : '▾'}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {openGroup === 'locations' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', paddingLeft: '1.75rem', paddingBottom: '0.75rem' }}
                                            >
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                                                    <button
                                                        type="button"
                                                        onClick={() => setIsUsaOpen((prev) => !prev)}
                                                        aria-expanded={isUsaOpen}
                                                        style={{
                                                            background: 'transparent',
                                                            border: 'none',
                                                            color: 'var(--text-color)',
                                                            opacity: 0.85,
                                                            fontSize: '14px',
                                                            fontWeight: 600,
                                                            textAlign: 'left',
                                                            padding: '4px 0',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center',
                                                        }}
                                                    >
                                                        <span>• SEO Services in USA</span>
                                                        <span style={{ color: 'var(--accent-color)', fontSize: '13px' }}>
                                                            {isUsaOpen ? '▴' : '▾'}
                                                        </span>
                                                    </button>
                                                    <AnimatePresence initial={false}>
                                                        {isUsaOpen && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}
                                                            >
                                                                <Link
                                                                    to="/seo-services-in-usa"
                                                                    onClick={() => {
                                                                        onClose();
                                                                        setOpenGroup(null);
                                                                        setIsUsaOpen(false);
                                                                        setIsNyOpen(false);
                                                                    }}
                                                                    style={{
                                                                        color: 'var(--text-color)',
                                                                        opacity: 0.78,
                                                                        fontSize: '13px',
                                                                        textDecoration: 'none',
                                                                        padding: '3px 0 3px 16px',
                                                                    }}
                                                                >
                                                                    ↳ SEO Services in USA Page
                                                                </Link>

                                                                <Link
                                                                    to="/moving-company-seo"
                                                                    onClick={() => {
                                                                        onClose();
                                                                        setOpenGroup(null);
                                                                        setIsUsaOpen(false);
                                                                        setIsNyOpen(false);
                                                                    }}
                                                                    style={{
                                                                        color: 'var(--text-color)',
                                                                        opacity: 0.78,
                                                                        fontSize: '13px',
                                                                        textDecoration: 'none',
                                                                        padding: '3px 0 3px 16px',
                                                                    }}
                                                                >
                                                                    ↳ Moving Services in New York
                                                                </Link>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => setIsNyOpen((prev) => !prev)}
                                                                    aria-expanded={isNyOpen}
                                                                    style={{
                                                                        background: 'transparent',
                                                                        border: 'none',
                                                                        color: 'var(--text-color)',
                                                                        opacity: 0.82,
                                                                        fontSize: '13px',
                                                                        fontWeight: 600,
                                                                        textAlign: 'left',
                                                                        padding: '3px 0 3px 16px',
                                                                        cursor: 'pointer',
                                                                        display: 'flex',
                                                                        justifyContent: 'space-between',
                                                                        alignItems: 'center',
                                                                    }}
                                                                >
                                                                    <span>↳ SEO Services in New York</span>
                                                                    <span style={{ color: 'var(--accent-color)', fontSize: '12px' }}>
                                                                        {isNyOpen ? '▴' : '▾'}
                                                                    </span>
                                                                </button>
                                                                <AnimatePresence initial={false}>
                                                                    {isNyOpen && (
                                                                        <motion.div
                                                                            initial={{ height: 0, opacity: 0 }}
                                                                            animate={{ height: 'auto', opacity: 1 }}
                                                                            exit={{ height: 0, opacity: 0 }}
                                                                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}
                                                                        >
                                                                            {[
                                                                                { label: '• SEO Services in New York', path: '/seo-services-in-new-york' },
                                                                                { label: '↳ SEO Services in Manhattan', path: '/seo-services-in-manhattan' },
                                                                                { label: '↳ SEO Services in Brooklyn', path: '/seo-services-in-brooklyn' },
                                                                                { label: '↳ SEO Services in Queens', path: '/seo-services-in-queens' },
                                                                                { label: '↳ SEO Services in The Bronx', path: '/seo-services-in-the-bronx' },
                                                                                { label: '↳ SEO Services in Staten Island', path: '/seo-services-in-staten-island' },
                                                                            ].map((nySub) => (
                                                                                <Link
                                                                                    key={nySub.path}
                                                                                    to={nySub.path}
                                                                                    onClick={() => {
                                                                                        onClose();
                                                                                        setOpenGroup(null);
                                                                                        setIsUsaOpen(false);
                                                                                        setIsNyOpen(false);
                                                                                    }}
                                                                                    style={{
                                                                                        color: 'var(--text-color)',
                                                                                        opacity: 0.72,
                                                                                        fontSize: '12.5px',
                                                                                        textDecoration: 'none',
                                                                                        padding: '2px 0 2px 30px',
                                                                                    }}
                                                                                >
                                                                                    {nySub.label}
                                                                                </Link>
                                                                            ))}
                                                                        </motion.div>
                                                                    )}
                                                                </AnimatePresence>

                                                                <Link
                                                                    to="/seo-services-in-new-jersey"
                                                                    onClick={() => {
                                                                        onClose();
                                                                        setOpenGroup(null);
                                                                        setIsUsaOpen(false);
                                                                        setIsNyOpen(false);
                                                                    }}
                                                                    style={{
                                                                        color: 'var(--text-color)',
                                                                        opacity: 0.78,
                                                                        fontSize: '13px',
                                                                        textDecoration: 'none',
                                                                        padding: '3px 0 3px 16px',
                                                                    }}
                                                                >
                                                                    ↳ SEO Services in New Jersey
                                                                </Link>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                <li>
                                    <Link to="/works" onClick={onClose} style={linkStyle(location.pathname === '/works')}>
                                        <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>06</span>
                                        Case Studies
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/seo-results" onClick={onClose} style={linkStyle(location.pathname === '/seo-results')}>
                                        <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>07</span>
                                        Before &amp; After
                                    </Link>
                                </li>

                                <li>
                                    <button type="button" onClick={() => handleSectionNav('gbp-ranking-guide')} style={linkStyle(false)}>
                                        <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>08</span>
                                        Blog
                                    </button>
                                </li>

                                <li>
                                    <Link to="/contact" onClick={onClose} style={linkStyle(location.pathname === '/contact')}>
                                        <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.35, fontFamily: 'monospace' }}>09</span>
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        {/* Quick Contact inside Mobile Menu */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '1.5rem' }}>
                            <a
                                href="tel:01604567736"
                                style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 700, fontSize: '15px' }}
                            >
                                Phone: 01604567736
                            </a>
                            <a
                                href="mailto:asikurrahmana608@gmail.com"
                                style={{ color: 'var(--text-color)', textDecoration: 'none', opacity: 0.8, fontSize: '14px' }}
                            >
                                Email: asikurrahmana608@gmail.com
                            </a>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Menu;
