import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { type ThemeToggleOrigin } from './ThemeToggle';
import BrandLogo from './BrandLogo';
import { smoothScrollTo } from '../utils/lenis';

interface HeaderProps {
    onOpenMenu: () => void;
    isOpen: boolean;
    theme: 'light' | 'dark';
    onToggleTheme: (origin?: ThemeToggleOrigin) => void;
    isInverted?: boolean;
}

const HEADER_EASE = [0.16, 1, 0.3, 1] as const;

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

const Header: React.FC<HeaderProps> = ({ onOpenMenu, isOpen, theme, isInverted }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === '/';

    const [isVisible, setIsVisible] = useState(true);
    const [inHeroView, setInHeroView] = useState(isHome);
    const [openDropdown, setOpenDropdown] = useState<'services' | 'industries' | 'locations' | null>(null);
    const [isUsaSubmenuOpen, setIsUsaSubmenuOpen] = useState(false);
    const [isNySubmenuOpen, setIsNySubmenuOpen] = useState(false);
    const navRef = useRef<HTMLElement | null>(null);
    const lastScrollYRef = useRef(0);

    useEffect(() => {
        const handleOutside = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setOpenDropdown(null);
                setIsUsaSubmenuOpen(false);
                setIsNySubmenuOpen(false);
            }
        };
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpenDropdown(null);
                setIsUsaSubmenuOpen(false);
                setIsNySubmenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutside);
        window.addEventListener('keydown', handleEsc);
        return () => {
            document.removeEventListener('mousedown', handleOutside);
            window.removeEventListener('keydown', handleEsc);
        };
    }, []);

    const handleSectionLink = (sectionId: string) => {
        setOpenDropdown(null);
        if (isHome) {
            const el = document.getElementById(sectionId);
            if (el) smoothScrollTo(el);
        } else {
            navigate('/');
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) smoothScrollTo(el);
            }, 350);
        }
    };

    useEffect(() => {
        const evaluateHeader = (forceShow = false) => {
            const y = Math.max(0, window.scrollY || 0);
            const homeEl = isHome ? document.getElementById('home') : null;
            const heroCutoff = homeEl
                ? Math.max(120, homeEl.offsetHeight - 90)
                : window.innerHeight * 0.85;

            setInHeroView(isHome && y < heroCutoff);

            if (forceShow || y <= 24) {
                setIsVisible(true);
                lastScrollYRef.current = y;
                return;
            }

            const delta = y - lastScrollYRef.current;
            if (delta > 6) {
                setIsVisible(false);
                lastScrollYRef.current = y;
            } else if (delta < -6) {
                setIsVisible(true);
                lastScrollYRef.current = y;
            }
        };

        const handleScroll = () => evaluateHeader(false);
        const rafId = requestAnimationFrame(() => evaluateHeader(true));

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, [isHome, location.pathname]);

    const shouldShow = !isInverted && (isOpen || isVisible);
    const showSolidBg = !isOpen && !inHeroView;

    return (
        <motion.header
            role="banner"
            initial={{ opacity: 0, y: -20 }}
            animate={{
                opacity: shouldShow ? 1 : 0,
                y: shouldShow ? 0 : '-100%',
            }}
            transition={{ duration: 0.42, ease: HEADER_EASE }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 600,
                pointerEvents: 'none',
                color: 'var(--text-color)',
            }}
        >
            <div
                style={{
                    width: '100%',
                    height: 'var(--header-height)',
                    padding: '0 var(--section-px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: showSolidBg ? 'var(--bg-color)' : 'transparent',
                    transition: 'background-color 0.38s cubic-bezier(0.16, 1, 0.3, 1)',
                    pointerEvents: shouldShow ? 'auto' : 'none',
                }}
            >
                {/* Left: Logo */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flexShrink: 0 }}>
                    <Link to="/" style={{ display: 'flex', width: 'fit-content', textDecoration: 'none' }} aria-label="Asikur Rahman Asik - Go to homepage">
                        <BrandLogo theme={theme} height="clamp(22px, 2.4vw, 30px)" className="header-logo" />
                    </Link>
                </div>

                {/* Center: Desktop Horizontal Navigation */}
                <nav ref={navRef} aria-label="Primary Navigation" className="header-desktop-nav">
                    {[
                        { label: 'Home', path: '/' },
                        { label: 'About', path: '/about' },
                    ].map((item) => {
                        const active = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`header-nav-link ${active ? 'is-active' : ''}`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}

                    {/* Services Dropdown */}
                    <div
                        className="header-nav-dropdown"
                        onMouseEnter={() => setOpenDropdown('services')}
                        onMouseLeave={() => setOpenDropdown(null)}
                    >
                        <button
                            type="button"
                            className="header-nav-link"
                            aria-expanded={openDropdown === 'services'}
                            onClick={() => setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))}
                        >
                            Services <span style={{ fontSize: '11px', marginLeft: '3px' }}>▾</span>
                        </button>
                        <AnimatePresence>
                            {openDropdown === 'services' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 6 }}
                                    transition={{ duration: 0.18 }}
                                    className="header-dropdown-panel"
                                >
                                    {SERVICE_MENU_ITEMS.map((serviceName) => (
                                        <button
                                            key={serviceName}
                                            type="button"
                                            className="header-dropdown-item"
                                            onClick={() => {
                                                if (serviceName === 'Local SEO') {
                                                    setOpenDropdown(null);
                                                    navigate('/local-seo');
                                                } else if (serviceName === 'Google Business Profile Optimization') {
                                                    setOpenDropdown(null);
                                                    navigate('/google-business-profile-optimization');
                                                } else if (serviceName === 'On-Page SEO') {
                                                    setOpenDropdown(null);
                                                    navigate('/on-page-seo');
                                                } else if (serviceName === 'Off-Page SEO') {
                                                    setOpenDropdown(null);
                                                    navigate('/off-page-seo');
                                                } else if (serviceName === 'Local Citations') {
                                                    setOpenDropdown(null);
                                                    navigate('/local-citations');
                                                } else if (serviceName === 'Website Audit') {
                                                    setOpenDropdown(null);
                                                    navigate('/website-audit');
                                                } else if (serviceName === 'Technical SEO') {
                                                    setOpenDropdown(null);
                                                    navigate('/technical-seo');
                                                } else {
                                                    handleSectionLink('services');
                                                }
                                            }}
                                        >
                                            {serviceName}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Industries Dropdown */}
                    <div
                        className="header-nav-dropdown"
                        onMouseEnter={() => setOpenDropdown('industries')}
                        onMouseLeave={() => setOpenDropdown(null)}
                    >
                        <button
                            type="button"
                            className="header-nav-link"
                            aria-expanded={openDropdown === 'industries'}
                            onClick={() => setOpenDropdown((prev) => (prev === 'industries' ? null : 'industries'))}
                        >
                            Industries <span style={{ fontSize: '11px', marginLeft: '3px' }}>▾</span>
                        </button>
                        <AnimatePresence>
                            {openDropdown === 'industries' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 6 }}
                                    transition={{ duration: 0.18 }}
                                    className="header-dropdown-panel"
                                >
                                    {INDUSTRY_MENU_ITEMS.map((industryName) => (
                                        <Link
                                            key={industryName}
                                            to={industryName === 'Moving Companies' ? '/moving-company-seo' : '/contact'}
                                            className="header-dropdown-item"
                                            onClick={() => setOpenDropdown(null)}
                                        >
                                            {industryName}
                                        </Link>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Locations Dropdown */}
                    <div
                        className="header-nav-dropdown"
                        onMouseEnter={() => setOpenDropdown('locations')}
                        onMouseLeave={() => {
                            setOpenDropdown(null);
                            setIsUsaSubmenuOpen(false);
                            setIsNySubmenuOpen(false);
                        }}
                    >
                        <button
                            type="button"
                            className={`header-nav-link ${location.pathname === '/seo-services-in-usa' || location.pathname === '/locations' || location.pathname.startsWith('/seo-services-in-') ? 'is-active' : ''}`}
                            aria-expanded={openDropdown === 'locations'}
                            onClick={() => {
                                setOpenDropdown((prev) => (prev === 'locations' ? null : 'locations'));
                            }}
                        >
                            Locations <span style={{ fontSize: '11px', marginLeft: '3px' }}>▾</span>
                        </button>
                        <AnimatePresence>
                            {openDropdown === 'locations' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 6 }}
                                    transition={{ duration: 0.18 }}
                                    className="header-dropdown-panel"
                                >
                                    <button
                                        type="button"
                                        className="header-dropdown-item"
                                        aria-expanded={isUsaSubmenuOpen}
                                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                                        onClick={() => setIsUsaSubmenuOpen((prev) => !prev)}
                                    >
                                        <span>SEO Services in USA</span>
                                        <span style={{ fontSize: '11px', color: 'var(--accent-color)' }}>
                                            {isUsaSubmenuOpen ? '▴' : '▾'}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isUsaSubmenuOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.16 }}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <Link
                                                    to="/seo-services-in-usa"
                                                    className="header-dropdown-item"
                                                    style={{ paddingLeft: '1.35rem', fontSize: '0.84rem', opacity: 0.88 }}
                                                    onClick={() => {
                                                        setOpenDropdown(null);
                                                        setIsUsaSubmenuOpen(false);
                                                        setIsNySubmenuOpen(false);
                                                    }}
                                                >
                                                    • SEO Services in USA Page
                                                </Link>

                                                <Link
                                                    to="/moving-company-seo"
                                                    className="header-dropdown-item"
                                                    style={{ paddingLeft: '1.35rem', fontSize: '0.86rem', opacity: 0.88 }}
                                                    onClick={() => {
                                                        setOpenDropdown(null);
                                                        setIsUsaSubmenuOpen(false);
                                                        setIsNySubmenuOpen(false);
                                                    }}
                                                >
                                                    ↳ Moving Services in New York
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="header-dropdown-item"
                                                    aria-expanded={isNySubmenuOpen}
                                                    style={{
                                                        paddingLeft: '1.35rem',
                                                        fontSize: '0.86rem',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                    }}
                                                    onClick={() => setIsNySubmenuOpen((prev) => !prev)}
                                                >
                                                    <span>↳ SEO Services in New York</span>
                                                    <span style={{ fontSize: '11px', color: 'var(--accent-color)' }}>
                                                        {isNySubmenuOpen ? '▴' : '▾'}
                                                    </span>
                                                </button>
                                                <AnimatePresence initial={false}>
                                                    {isNySubmenuOpen && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            transition={{ duration: 0.16 }}
                                                            style={{ overflow: 'hidden' }}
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
                                                                    className="header-dropdown-item"
                                                                    style={{ paddingLeft: '2.25rem', fontSize: '0.82rem', opacity: 0.85 }}
                                                                    onClick={() => {
                                                                        setOpenDropdown(null);
                                                                        setIsUsaSubmenuOpen(false);
                                                                        setIsNySubmenuOpen(false);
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
                                                    className="header-dropdown-item"
                                                    style={{ paddingLeft: '1.35rem', fontSize: '0.86rem', opacity: 0.88 }}
                                                    onClick={() => {
                                                        setOpenDropdown(null);
                                                        setIsUsaSubmenuOpen(false);
                                                        setIsNySubmenuOpen(false);
                                                    }}
                                                >
                                                    ↳ SEO Services in New Jersey
                                                </Link>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link
                        to="/works"
                        className={`header-nav-link ${location.pathname === '/works' ? 'is-active' : ''}`}
                    >
                        Case Studies
                    </Link>

                    <Link
                        to="/seo-results"
                        className={`header-nav-link ${location.pathname === '/seo-results' ? 'is-active' : ''}`}
                    >
                        Before &amp; After
                    </Link>

                    <button
                        type="button"
                        className="header-nav-link"
                        onClick={() => handleSectionLink('gbp-ranking-guide')}
                    >
                        Blog
                    </button>

                    <Link
                        to="/contact"
                        className={`header-nav-link ${location.pathname === '/contact' ? 'is-active' : ''}`}
                    >
                        Contact
                    </Link>
                </nav>

                {/* Right Area: Mobile Menu Button Only */}
                <div
                    className="header-controls"
                    style={{
                        pointerEvents: shouldShow ? 'auto' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: 'clamp(10px, 3vw, 20px)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px, 2vw, 16px)' }}>

                        <motion.div
                            className="header-menu-button"
                            onClick={onOpenMenu}
                            whileHover={{ opacity: 0.7 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                cursor: 'pointer',
                                padding: '8px 0',
                                backgroundColor: 'transparent',
                                color: 'var(--text-color)',
                            }}
                        >
                            <div style={{ width: 'clamp(45px, 6vw, 55px)', overflow: 'hidden' }}>
                                <span
                                    style={{
                                        fontSize: '16px',
                                        fontWeight: 500,
                                        letterSpacing: '-0.01em',
                                        fontFamily: 'var(--font-primary)',
                                        display: 'block',
                                    }}
                                >
                                    {isOpen ? 'Close' : 'Menu'}
                                </span>
                            </div>
                            <motion.div
                                animate={{ rotate: isOpen ? 45 : 0 }}
                                transition={{ duration: 0.6, ease: HEADER_EASE }}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 4px)',
                                    gap: '5px',
                                    marginTop: '1px',
                                }}
                            >
                                {[...Array(4)].map((_, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            width: '4px',
                                            height: '4px',
                                            borderRadius: '50%',
                                            backgroundColor: 'currentColor',
                                        }}
                                    />
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <style>{`
                .header-desktop-nav {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex: 1;
                    gap: clamp(1rem, 1.8vw, 2.1rem);
                    padding: 0 clamp(1rem, 2.5vw, 2.5rem);
                }
                .header-nav-link {
                    background: transparent;
                    border: none;
                    color: var(--text-color);
                    text-decoration: none;
                    font-size: 16px;
                    font-weight: 600;
                    padding: 8px 3px;
                    cursor: pointer;
                    position: relative;
                    white-space: nowrap;
                    font-family: inherit;
                    transition: color 0.2s ease;
                    display: inline-flex;
                    align-items: center;
                }
                .header-nav-link:hover,
                .header-nav-link.is-active {
                    color: var(--accent-color);
                }
                .header-nav-link.is-active::after {
                    content: '';
                    position: absolute;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    height: 2px;
                    background-color: var(--accent-color);
                }
                .header-nav-dropdown {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                }
                .header-dropdown-panel {
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 0;
                    min-width: 260px;
                    background-color: var(--bg-color);
                    border: 1px solid var(--border-color);
                    padding: 0.5rem 0;
                    z-index: 700;
                    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
                    display: flex;
                    flex-direction: column;
                }
                .header-dropdown-item {
                    background: transparent;
                    border: none;
                    color: var(--text-color);
                    text-decoration: none;
                    text-align: left;
                    font-size: 13px;
                    font-weight: 400;
                    padding: 0.6rem 1.1rem;
                    cursor: pointer;
                    font-family: inherit;
                    transition: background-color 0.2s ease, color 0.2s ease;
                }
                .header-dropdown-item:hover {
                    background-color: rgba(var(--text-color-rgb), 0.06);
                    color: var(--accent-color);
                }
                @media (min-width: 1025px) {
                    .header-controls {
                        display: none !important;
                    }
                }
                @media (max-width: 1024px) {
                    .header-desktop-nav {
                        display: none !important;
                    }
                }
            `}</style>
        </motion.header>
    );
};

export default Header;
