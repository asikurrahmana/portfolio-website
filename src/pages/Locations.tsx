import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface LocationsProps {
    theme: 'light' | 'dark';
}

const locationRegions = [
    {
        code: 'US',
        region: 'United States',
        headline: 'Local SEO & Google Business Profile Services Across the USA',
        description:
            'Helping US service businesses—plumbers, roofers, HVAC contractors, dental clinics, and law firms—rank in the Google Maps 3-Pack and capture high-intent local phone calls.',
        cities: ['New York', 'Los Angeles', 'Chicago', 'Dallas', 'Houston', 'Miami', 'Austin', 'Phoenix'],
    },
    {
        code: 'UK',
        region: 'United Kingdom',
        headline: 'Local SEO, Citations & Website Ranking Across the UK',
        description:
            'Tailored Local SEO, UK directory citation building, On-Page optimization, and Google Business Profile management for local trades and professional service providers.',
        cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Bristol', 'Glasgow', 'Edinburgh', 'Liverpool'],
    },
    {
        code: 'CA',
        region: 'Canada',
        headline: 'Bilingual & Regional Local Search Growth in Canada',
        description:
            'Clean NAP citations, geo-targeted service pages, and Map Pack optimization for Canadian home service, healthcare, and B2B companies.',
        cities: ['Toronto', 'Vancouver', 'Calgary', 'Montreal', 'Ottawa', 'Edmonton'],
    },
    {
        code: 'AU',
        region: 'Australia',
        headline: 'Google Maps & Organic Website SEO in Australia',
        description:
            'Helping Australian local businesses improve Core Web Vitals, build trusted local backlinks, and convert local Google searches into booked jobs.',
        cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
    },
];

const Locations: React.FC<LocationsProps> = ({ theme }) => {
    return (
        <div style={{ width: '100%', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
            <Helmet>
                <title>Locations | Asikur Rahman Asik — Local SEO Services Worldwide</title>
                <meta
                    name="description"
                    content="Asikur Rahman Asik provides Local SEO, Google Business Profile optimization, On-Page SEO, Off-Page SEO, and Local Citations for businesses across the USA, UK, Canada, and Australia."
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/locations" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/locations" />
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                <div className="container" style={{ paddingBottom: 'clamp(4rem, 8vw, 7rem)' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ maxWidth: '820px', marginBottom: 'clamp(3rem, 6vw, 4.5rem)' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                            <span
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.3em',
                                    opacity: 0.7,
                                    textTransform: 'uppercase',
                                }}
                            >
                                SERVICE LOCATIONS
                            </span>
                        </div>

                        <h1
                            style={{
                                fontSize: 'clamp(2.2rem, 5vw, 4.2rem)',
                                fontWeight: 900,
                                lineHeight: 1.02,
                                letterSpacing: '-0.04em',
                                margin: '0 0 1.25rem 0',
                            }}
                        >
                            Local SEO &amp; Website Ranking{' '}
                            <span style={{ color: 'var(--accent-color)' }}>Across Key Markets.</span>
                        </h1>

                        <p style={{ fontSize: '1.05rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Whether your business serves a single neighborhood or multiple metro areas, I tailor every
                            Google Business Profile, Local Citation, and On-Page SEO strategy to your exact local market.
                        </p>
                    </motion.div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {locationRegions.map((loc, idx) => (
                            <motion.article
                                key={loc.code}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: idx * 0.06 }}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.025)',
                                    padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1.1rem',
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span
                                        style={{
                                            fontSize: '11px',
                                            fontWeight: 800,
                                            letterSpacing: '0.2em',
                                            color: 'var(--accent-color)',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {loc.region}
                                    </span>
                                    <span style={{ fontSize: '12px', fontWeight: 800, opacity: 0.35 }}>{loc.code}</span>
                                </div>

                                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1.25, margin: 0 }}>
                                    {loc.headline}
                                </h2>

                                <p style={{ fontSize: '0.95rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                    {loc.description}
                                </p>

                                <div
                                    style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: '0.45rem',
                                        paddingTop: '0.85rem',
                                        borderTop: '1px solid var(--border-color)',
                                    }}
                                >
                                    {loc.cities.map((city) => (
                                        <span
                                            key={city}
                                            style={{
                                                fontSize: '10px',
                                                fontWeight: 700,
                                                letterSpacing: '0.08em',
                                                padding: '4px 9px',
                                                border: '1px solid var(--border-color)',
                                                opacity: 0.8,
                                                textTransform: 'uppercase',
                                            }}
                                        >
                                            {city}
                                        </span>
                                    ))}
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div style={{ marginTop: '3rem' }}>
                        <Link
                            to="/contact"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.6rem',
                                padding: '0.95rem 1.75rem',
                                backgroundColor: 'var(--accent-color)',
                                color: '#ffffff',
                                fontSize: '12px',
                                fontWeight: 800,
                                letterSpacing: '0.14em',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                            }}
                        >
                            Request a Local Market Audit ↗
                        </Link>
                    </div>
                </div>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default Locations;
