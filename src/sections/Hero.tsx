import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { smoothScrollTo } from '../utils/lenis';

interface HeroProps {
    theme?: 'light' | 'dark';
}

const EASE = [0.16, 1, 0.3, 1] as const;

const Hero: React.FC<HeroProps> = () => {
    const scrollToServices = useCallback(() => {
        const el = document.getElementById('services');
        if (el) {
            smoothScrollTo(el);
        }
    }, []);

    return (
        <section
            id="home"
            className="hero-section"
            style={{
                position: 'relative',
                width: '100%',
                minHeight: '100svh',
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                paddingTop: 'calc(var(--header-height, 80px) + clamp(2rem, 4vw, 4rem))',
                paddingBottom: 'clamp(3rem, 6vw, 5rem)',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
            }}
        >
            {/* Subtle background grid */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                        'radial-gradient(circle, rgba(var(--text-color-rgb), 0.08) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                    opacity: 0.35,
                    pointerEvents: 'none',
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                        gap: 'clamp(2.5rem, 5vw, 5rem)',
                        alignItems: 'center',
                    }}
                >
                    {/* Left Column: Buyer-Intent Headline, Keywords & CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, ease: EASE }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        {/* Brand & Domain Pill */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                            <span
                                style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--accent-color)',
                                    display: 'inline-block',
                                }}
                            />
                            <span
                                style={{
                                    fontSize: '11px',
                                    fontWeight: 800,
                                    letterSpacing: '0.22em',
                                    textTransform: 'uppercase',
                                    opacity: 0.8,
                                }}
                            >
                                Asikur Rahan Asik • Local SEO Expert Pro
                            </span>
                        </div>

                        {/* Visible SEO H1 */}
                        <h1
                            style={{
                                fontSize: 'clamp(2.2rem, 4.8vw, 4.2rem)',
                                fontWeight: 900,
                                lineHeight: 1.02,
                                letterSpacing: '-0.04em',
                                margin: 0,
                            }}
                        >
                            Rank Your Website #1 on Google &amp;{' '}
                            <span style={{ color: 'var(--accent-color)' }}>Get More Qualified Leads.</span>
                        </h1>

                        {/* Natural, Buyer-Intent Subheadline */}
                        <p
                            style={{
                                fontSize: 'clamp(1rem, 1.35vw, 1.2rem)',
                                lineHeight: 1.65,
                                fontWeight: 300,
                                opacity: 0.85,
                                maxWidth: '600px',
                                margin: 0,
                            }}
                        >
                            Looking to hire a reliable <strong>Website SEO &amp; Local SEO expert</strong>? I&apos;m{' '}
                            <strong>Asikur Rahan Asik</strong>. I help businesses rank their <strong>website</strong>{' '}
                            higher on Google Search, optimize their <strong>Google Business Profile</strong>, fix{' '}
                            <strong>Technical &amp; On-Page SEO</strong>, build <strong>Off-Page authority</strong> and{' '}
                            <strong>Local Citations</strong>, and show up in <strong>AI Search</strong>—so ready-to-buy
                            customers find your website first.
                        </p>

                        {/* Primary & Secondary CTAs */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
                            <Link
                                to="/contact"
                                style={{
                                    backgroundColor: 'var(--accent-color)',
                                    color: '#ffffff',
                                    padding: '0.95rem 1.8rem',
                                    fontSize: '12px',
                                    fontWeight: 800,
                                    letterSpacing: '0.14em',
                                    textTransform: 'uppercase',
                                    textDecoration: 'none',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.6rem',
                                    transition: 'transform 0.25s ease, opacity 0.25s ease',
                                }}
                            >
                                Get a Free SEO Audit ↗
                            </Link>

                            <button
                                type="button"
                                onClick={scrollToServices}
                                style={{
                                    backgroundColor: 'transparent',
                                    color: 'var(--text-color)',
                                    border: '1px solid var(--border-color)',
                                    padding: '0.95rem 1.8rem',
                                    fontSize: '12px',
                                    fontWeight: 700,
                                    letterSpacing: '0.14em',
                                    textTransform: 'uppercase',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.6rem',
                                }}
                            >
                                Explore SEO Services ↓
                            </button>
                        </div>

                        {/* Trust Signals Strip */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
                                gap: '1rem',
                                paddingTop: '1.5rem',
                                marginTop: '0.5rem',
                                borderTop: '1px solid var(--border-color)',
                            }}
                        >
                            {[
                                { label: '100% White-Hat', sub: 'Safe, lasting rankings' },
                                { label: 'Google Maps 3-Pack', sub: 'GBP & Local Citations' },
                                { label: 'AI Search Ready', sub: 'ChatGPT & AI Overviews' },
                                { label: 'No Lock-In', sub: 'Transparent monthly ROI' },
                            ].map((item) => (
                                <div key={item.label}>
                                    <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.02em' }}>
                                        {item.label}
                                    </div>
                                    <div style={{ fontSize: '11px', opacity: 0.6, marginTop: '0.2rem' }}>
                                        {item.sub}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: User's Existing Portrait Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
                        style={{
                            position: 'relative',
                            maxWidth: '460px',
                            width: '100%',
                            justifySelf: 'center',
                        }}
                    >
                        <div
                            style={{
                                position: 'relative',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
                                overflow: 'hidden',
                                aspectRatio: '4 / 5',
                            }}
                        >
                            <img
                                src="/asikur-portrait.webp"
                                alt="Asikur Rahan Asik — Local SEO Expert and Google Business Profile Specialist"
                                width="650"
                                height="812"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: 'top center',
                                    display: 'block',
                                }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 45%)',
                                    pointerEvents: 'none',
                                }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: '1.25rem',
                                    left: '1.25rem',
                                    right: '1.25rem',
                                    color: '#ffffff',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-end',
                                    gap: '1rem',
                                }}
                            >
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '0.04em' }}>
                                        ASIKUR RAHAN ASIK
                                    </div>
                                    <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '0.2rem' }}>
                                        Local SEO &amp; Google Business Profile Specialist
                                    </div>
                                </div>
                                <span
                                    style={{
                                        fontSize: '10px',
                                        fontWeight: 800,
                                        letterSpacing: '0.15em',
                                        padding: '4px 8px',
                                        backgroundColor: 'var(--accent-color)',
                                        color: '#fff',
                                        textTransform: 'uppercase',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    Available
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
