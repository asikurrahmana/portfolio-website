import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const rankingVisuals = [
    {
        src: '/images/google-maps-3-pack-ranking-effect.jpg',
        alt: 'Google Maps 3-Pack local SEO ranking effect showing increased map pin positions and phone calls',
        label: 'GOOGLE MAPS 3-PACK EFFECT',
        title: 'Higher Map Pack Visibility Means More Local Calls',
        caption:
            'Moving a Google Business Profile from position #8 into the top 3 Map Pack results directly increases phone calls, direction requests, and high-intent local leads.',
    },
    {
        src: '/images/google-business-profile-optimization-insights.jpg',
        alt: 'Google Business Profile optimization insights dashboard showing review velocity, website clicks, and direction requests',
        label: 'GOOGLE BUSINESS PROFILE INSIGHTS',
        title: 'Verified Signals That Build Customer Trust',
        caption:
            'Accurate categories, consistent weekly updates, real customer reviews, and complete service menus give searchers confidence to choose your business on the spot.',
    },
    {
        src: '/images/website-seo-audit-ranking-growth.jpg',
        alt: 'Website SEO audit and organic ranking growth chart showing Core Web Vitals, On-Page SEO, and Local Citations',
        label: 'WEBSITE & CITATION AUTHORITY',
        title: 'Website SEO + Local Citations Reinforce Every Ranking',
        caption:
            'A fast, audited website with clean On-Page SEO and matching NAP citations confirms your authority to Google Search, Google Maps, and AI Search assistants.',
    },
];

const GBPAndRankingGuide: React.FC = () => {
    return (
        <section
            id="gbp-ranking-guide"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(4rem, 8vw, 7rem) 0',
                borderTop: '1px solid var(--border-color)',
                borderBottom: '1px solid var(--border-color)',
            }}
        >
            <div className="container">
                {/* Section Header */}
                <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)', maxWidth: '860px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}
                    >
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
                            02 / GOOGLE BUSINESS PROFILE &amp; WEBSITE RANKING
                        </span>
                    </motion.div>

                    <h2
                        style={{
                            fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
                            fontWeight: 800,
                            lineHeight: 1.02,
                            letterSpacing: '-0.03em',
                            margin: '0 0 1.25rem 0',
                        }}
                    >
                        How Google Business Profile Optimization &amp; Website SEO{' '}
                        <span style={{ color: 'var(--accent-color)' }}>Drive Real Local Rankings</span>
                    </h2>

                    <p style={{ fontSize: '1.05rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                        Most business owners ask the same question before hiring a local SEO specialist: why do some
                        companies show up in the top three Google Maps results across the entire city while others stay
                        buried on page three? The answer comes down to how well your{' '}
                        <strong>Google Business Profile</strong> and your <strong>website</strong> work together under
                        Google&apos;s local ranking guidelines.
                    </p>
                </div>

                {/* 3 SEO Ranking & Trust Visuals */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                        gap: '1.5rem',
                        marginBottom: 'clamp(3.5rem, 6vw, 5rem)',
                    }}
                >
                    {rankingVisuals.map((item, idx) => (
                        <motion.figure
                            key={item.src}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: idx * 0.08 }}
                            style={{
                                margin: 0,
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#121212' }}>
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block',
                                    }}
                                />
                            </div>
                            <figcaption style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                <span
                                    style={{
                                        fontSize: '10px',
                                        fontWeight: 800,
                                        letterSpacing: '0.2em',
                                        color: 'var(--accent-color)',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    {item.label}
                                </span>
                                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: 1.3, margin: 0 }}>
                                    {item.title}
                                </h3>
                                <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.78, margin: 0 }}>
                                    {item.caption}
                                </p>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>

                {/* Deep, Helpful, Google-Compliant SEO Content (E-E-A-T & User Intent) */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                        gap: 'clamp(2rem, 4vw, 3.5rem)',
                        alignItems: 'start',
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', margin: 0 }}>
                            1. Google Business Profile Ranking: What Actually Moves the Needle
                        </h3>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Google evaluates every local listing using three core factors: <strong>Relevance</strong>,{' '}
                            <strong>Distance</strong>, and <strong>Prominence</strong>. While you cannot change your
                            physical address, you have full control over how relevant and trustworthy your Google
                            Business Profile looks to both Google&apos;s algorithm and real local searchers.
                        </p>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Many agencies take shortcuts like stuffing keywords into the business name or creating fake
                            listings—tactics that violate Google&apos;s guidelines and lead to sudden profile suspensions.
                            Instead, <strong>Asikur Rahan Asik</strong> builds lasting Map Pack rankings through clean,
                            compliant optimization: choosing the exact primary and secondary categories, writing clear
                            service-level descriptions, answering real customer questions in the Q&amp;A section,
                            publishing helpful weekly GBP updates, and building a steady flow of authentic customer
                            reviews.
                        </p>

                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0.5rem 0 0 0' }}>
                            2. Why Your Website Ranking Powers Your Google Business Profile
                        </h3>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Your Google Business Profile does not rank in isolation—it is directly connected to the
                            website linked on your profile. When your website has fast loading speed, clean{' '}
                            <strong>On-Page SEO</strong>, dedicated service and city landing pages, and accurate{' '}
                            <strong>LocalBusiness Schema</strong>, Google gains stronger confidence in what services
                            you provide and which neighborhoods you serve.
                        </p>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            That is why every campaign starts with a thorough <strong>Website Audit</strong>. Fixing
                            broken internal links, duplicate title tags, weak heading hierarchies, and slow Core Web
                            Vitals helps your organic pages climb onto Page 1 of Google Search while simultaneously
                            lifting your Google Maps 3-Pack visibility.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', margin: 0 }}>
                            3. Local Citations, Off-Page SEO &amp; AI Search Readiness
                        </h3>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            If your business name, address, or phone number (NAP) appears differently across Apple Maps,
                            Bing Places, Yelp, Yellow Pages, or industry directories, search engines lose trust in your
                            listing data. Cleaning up duplicate listings and building accurate{' '}
                            <strong>Local Citations</strong> creates a consistent digital footprint that reinforces
                            your location signals.
                        </p>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Alongside citations, targeted <strong>Off-Page SEO</strong>—earning relevant local
                            backlinks, community sponsorships, and genuine brand mentions—builds the prominence needed to
                            outrank long-standing competitors. Even better, these exact trust signals are what modern{' '}
                            <strong>AI Search</strong> platforms (including Google AI Overviews, ChatGPT, and
                            Perplexity) rely on when recommending trusted local providers to users.
                        </p>

                        {/* 90-Day Clear Roadmap Card */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
                                padding: '1.75rem',
                                marginTop: '0.5rem',
                            }}
                        >
                            <span
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.22em',
                                    color: 'var(--accent-color)',
                                    textTransform: 'uppercase',
                                    display: 'block',
                                    marginBottom: '0.75rem',
                                }}
                            >
                                90-DAY LOCAL SEO EXECUTION PLAN
                            </span>
                            <ul
                                style={{
                                    margin: 0,
                                    paddingLeft: '1.1rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.7rem',
                                    fontSize: '0.94rem',
                                    lineHeight: 1.6,
                                    opacity: 0.85,
                                }}
                            >
                                <li>
                                    <strong>Month 1 — Audit &amp; Foundation:</strong> Full Website Audit, Google
                                    Business Profile tune-up, NAP citation cleanup, and GA4 + Search Console tracking.
                                </li>
                                <li>
                                    <strong>Month 2 — On-Page &amp; Local Pages:</strong> Search-intent service pages,
                                    Schema markup, internal linking, and top directory citation building.
                                </li>
                                <li>
                                    <strong>Month 3 — Authority &amp; Map Pack Scale:</strong> White-hat Off-Page link
                                    building, review velocity system, geo-grid tracking, and monthly ROI reporting.
                                </li>
                            </ul>
                            <div style={{ marginTop: '1.25rem' }}>
                                <Link
                                    to="/contact"
                                    style={{
                                        fontSize: '12px',
                                        fontWeight: 800,
                                        letterSpacing: '0.12em',
                                        textTransform: 'uppercase',
                                        color: 'var(--accent-color)',
                                        textDecoration: 'none',
                                    }}
                                >
                                    Book Your Free Local SEO Strategy Call ↗
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GBPAndRankingGuide;
