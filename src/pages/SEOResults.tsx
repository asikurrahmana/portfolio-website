import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface SEOResultsProps {
    theme: 'light' | 'dark';
}

const comparisonMetrics = [
    {
        metric: 'Google Maps Ranking',
        before: '#14 (Outside Map Pack)',
        after: '#1 – #3 (Maps 3-Pack Leader)',
    },
    {
        metric: 'Organic Search Position',
        before: 'Page 4 (#34 Average)',
        after: 'Page 1 (#1.8 Average)',
    },
    {
        metric: 'Monthly Organic Clicks',
        before: '120 clicks / month',
        after: '1,850+ clicks / month',
    },
    {
        metric: 'Direct Organic Calls & Quotes',
        before: '6 leads / month',
        after: '85+ exclusive leads / month',
    },
    {
        metric: 'Paid Ad Dependency',
        before: '84% reliance on expensive ads',
        after: '0% ad dependency (owned traffic)',
    },
];

const keyFixesApplied = [
    {
        num: '01',
        title: 'Technical Cleanup & Speed Optimization',
        desc: 'Fixed broken canonical tags, duplicate headings, slow hero scripts, and crawl errors so Googlebot indexed every core service page cleanly.',
    },
    {
        num: '02',
        title: 'Google Business Profile & Map Pack Tuning',
        desc: 'Aligned primary and secondary categories, expanded service-area coverage, corrected NAP citations, and launched a steady 5-star review workflow.',
    },
    {
        num: '03',
        title: 'Search-Intent Service Pages & Internal Links',
        desc: 'Replaced thin generic copy with structured, helpful service pages targeting high-intent commercial keywords and clear quote-request CTAs.',
    },
    {
        num: '04',
        title: 'White-Hat Authority & Local Citations',
        desc: 'Cleaned inconsistent directory listings and earned relevant editorial backlinks to strengthen domain trust and stabilize Page-1 rankings.',
    },
];

const SEOResults: React.FC<SEOResultsProps> = ({ theme }) => {
    const schemaData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: 'https://www.localseoexpertpro.com/',
                    },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: 'Before & After SEO Results',
                        item: 'https://www.localseoexpertpro.com/seo-results',
                    },
                ],
            },
            {
                '@type': 'WebPage',
                '@id': 'https://www.localseoexpertpro.com/seo-results#webpage',
                url: 'https://www.localseoexpertpro.com/seo-results',
                name: 'Before & After SEO Results | Real Google Ranking Growth',
                description:
                    'See real before and after SEO results: how white-hat local SEO, Google Business Profile optimization, and on-page fixes turn low traffic into #1 Map Pack leads.',
            },
        ],
    };

    return (
        <div style={{ width: '100%', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
            <Helmet>
                <title>Before &amp; After SEO Results | Real Google Ranking Growth</title>
                <meta
                    name="description"
                    content="See real before and after SEO results: how white-hat local SEO, Google Business Profile optimization, and on-page fixes turn low traffic into #1 Map Pack leads."
                />
                <meta
                    name="keywords"
                    content="before and after SEO results, local SEO case study, Google Maps 3-Pack results, organic traffic growth SEO, SEO ranking proof"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-results" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-results" />
                <meta property="og:title" content="Before &amp; After SEO Results | Real Google Ranking Growth" />
                <meta
                    property="og:description"
                    content="See real before and after SEO results: how white-hat local SEO, Google Business Profile optimization, and on-page fixes turn low traffic into #1 Map Pack leads."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Before &amp; After SEO Results | Real Google Ranking Growth" />
                <meta
                    name="twitter:description"
                    content="See real before and after SEO results: how white-hat local SEO, Google Business Profile optimization, and on-page fixes turn low traffic into #1 Map Pack leads."
                />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                {/* ── 1. HERO HEADER ──────────────────────────────────────────── */}
                <section className="container" style={{ paddingBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ maxWidth: '840px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                            <span
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.3em',
                                    opacity: 0.75,
                                    textTransform: 'uppercase',
                                }}
                            >
                                BEFORE &amp; AFTER SEO TRANSFORMATION
                            </span>
                        </div>

                        <h1
                            style={{
                                fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)',
                                fontWeight: 900,
                                lineHeight: 1.04,
                                letterSpacing: '-0.04em',
                                margin: 0,
                            }}
                        >
                            Before SEO vs. After SEO:{' '}
                            <span style={{ color: 'var(--accent-color)' }}>Measurable Ranking Growth.</span>
                        </h1>

                        <p
                            style={{
                                fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
                                lineHeight: 1.7,
                                fontWeight: 300,
                                opacity: 0.85,
                                margin: 0,
                            }}
                        >
                            See the exact difference structured Technical SEO, On-Page optimization, Local Citations,
                            and Google Business Profile tuning make in 90–120 days—moving a business from Page 4
                            invisibility and costly ad dependence to Page 1 rankings and consistent inbound leads.
                        </p>
                    </motion.div>
                </section>

                {/* ── 2. TWO-IMAGE BEFORE & AFTER SHOWCASE ────────────────────── */}
                <section
                    className="container"
                    style={{
                        paddingBottom: 'clamp(3.5rem, 7vw, 5.5rem)',
                    }}
                >
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                            gap: 'clamp(1.5rem, 3vw, 2.5rem)',
                        }}
                    >
                        {/* Image 1: Before SEO */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#ef4444' }}>
                                    01 • BEFORE SEO
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>DAY 0 BASELINE</span>
                            </div>
                            <div style={{ backgroundColor: '#111111' }}>
                                <img
                                    src="/seo-before-state.jpg"
                                    alt="Before SEO dashboard showing low organic clicks, Page 4 rankings, outside Map Pack, and high paid ad dependency"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.65rem 0' }}>
                                    Stagnant Traffic &amp; Heavy Ad Spend
                                </h2>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                    Before optimization, the website sat on Page 4 (#34 average), appeared outside the
                                    Google Maps 3-Pack (#14), and generated only 6 organic calls per month—forcing the
                                    business to rely on expensive paid clicks for nearly all inquiries.
                                </p>
                            </div>
                        </motion.div>

                        {/* Image 2: After SEO */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--accent-color)',
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#10b981' }}>
                                    02 • AFTER SEO
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>90–120 DAYS</span>
                            </div>
                            <div style={{ backgroundColor: '#111111' }}>
                                <img
                                    src="/seo-after-results.jpg"
                                    alt="After SEO dashboard showing +420% organic clicks, Page 1 average position #1.8, #1 Google Maps 3-Pack, and 85+ monthly calls"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.65rem 0' }}>
                                    Page 1 Rankings &amp; Google Maps 3-Pack #1
                                </h2>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                    After white-hat On-Page, Technical, Citation, and Google Business Profile optimization,
                                    organic clicks climbed past 1,850/month (+420%), Google Maps hit #1 in the 3-Pack,
                                    and exclusive organic calls grew to 85+ per month with zero ad spend.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── 3. METRICS COMPARISON TABLE ─────────────────────────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                SIDE-BY-SIDE PERFORMANCE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.8vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 0 0' }}>
                                What Changed Between Day 0 and Month 4
                            </h2>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Metric</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Before SEO</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-color)' }}>After SEO</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonMetrics.map((row) => (
                                        <tr key={row.metric} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '1rem', fontWeight: 700 }}>{row.metric}</td>
                                            <td style={{ padding: '1rem', opacity: 0.72 }}>{row.before}</td>
                                            <td style={{ padding: '1rem', fontWeight: 700 }}>{row.after}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* ── 4. WHAT DROVE THESE RESULTS ─────────────────────────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                EXECUTION BREAKDOWN
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.8vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 0 0' }}>
                                4 Core Fixes That Turned Rankings Around
                            </h2>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {keyFixesApplied.map((item) => (
                                <div
                                    key={item.num}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.65rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.7rem',
                                    }}
                                >
                                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)' }}>
                                        {item.num}
                                    </span>
                                    <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: 0 }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. CTA BANNER ───────────────────────────────────────────── */}
                <section className="container" style={{ paddingBottom: 'clamp(4rem, 8vw, 7rem)' }}>
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            padding: 'clamp(2rem, 5vw, 4rem)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '2rem',
                            backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                        }}
                    >
                        <div style={{ maxWidth: '620px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WANT RESULTS LIKE THIS?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Get a Free SEO Audit for Your Website &amp; Map Pack
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                I will review your current rankings, Google Business Profile, and competitors—then show
                                you the exact roadmap to move from Page 4 to Page 1.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            style={{
                                backgroundColor: 'var(--accent-color)',
                                color: '#ffffff',
                                padding: '1.1rem 2.1rem',
                                fontSize: '12px',
                                fontWeight: 800,
                                letterSpacing: '0.14em',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                            }}
                        >
                            Request Free Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default SEOResults;
