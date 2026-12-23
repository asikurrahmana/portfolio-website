import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ServicesProps {
    theme: 'light' | 'dark';
}

const services = [
    {
        num: '01',
        title: 'Local SEO Services',
        tag: 'Google Maps 3-Pack',
        description:
            'Rank in the top 3 Google Maps results when local customers search for your services. I build location-targeted landing pages, track geo-grid rankings, and align local signals to drive phone calls and foot traffic.',
        deliverables: ['Google Maps 3-Pack', 'Service-Area Pages', 'Geo-Grid Tracking', 'Local Keyword Mapping'],
    },
    {
        num: '02',
        title: 'Google Business Profile Optimization',
        tag: 'GBP Management',
        description:
            'Turn your Google Business Profile into a consistent lead channel. From category tuning and service menus to weekly GBP posts, Q&A, geo-tagged photos, suspension recovery, and review growth.',
        deliverables: ['Category & Service Setup', 'Weekly GBP Posts', 'Review Velocity System', 'Spam & Duplicate Fixes'],
    },
    {
        num: '03',
        title: 'On-Page SEO Optimization',
        tag: 'Search-Intent Copy',
        description:
            'Make every page easy for Google to understand and easy for visitors to trust. Clean H1-H3 structure, high-CTR title tags and meta descriptions, smart internal linking, and intent-focused content.',
        deliverables: ['Title & Meta Tags', 'Heading Hierarchy', 'Internal Linking', 'Content Optimization'],
    },
    {
        num: '04',
        title: 'Off-Page SEO & Link Building',
        tag: 'Authority & Trust',
        description:
            'Earn safe, white-hat backlinks and brand mentions that raise your domain authority. Outrank entrenched competitors with niche guest outreach, local PR, and competitor backlink gap execution.',
        deliverables: ['White-Hat Backlinks', 'Niche Guest Outreach', 'Brand Mentions', 'Backlink Gap Audit'],
    },
    {
        num: '05',
        title: 'Local Citations & NAP Cleanup',
        tag: 'Directory Accuracy',
        description:
            'Fix inconsistent business names, addresses, and phone numbers across the web. I audit existing listings, suppress duplicates, and build accurate NAP citations on high-trust local and niche directories.',
        deliverables: ['NAP Consistency Audit', 'Duplicate Removal', 'Top Local Directories', 'Industry Citations'],
    },
    {
        num: '06',
        title: 'Technical SEO & AI Search (GEO)',
        tag: 'Google & AI Overviews',
        description:
            'Prepare your site for both traditional Google Search and AI assistants like ChatGPT, Perplexity, and Google AI Overviews. Fast Core Web Vitals, clean Schema.org markup, and crawlable architecture.',
        deliverables: ['Schema.org JSON-LD', 'Core Web Vitals', 'Crawl & Index Fixes', 'AI Search Readiness'],
    },
    {
        num: '07',
        title: 'Full SEO Audit & Growth Roadmap',
        tag: '90-Day Action Plan',
        description:
            'Get a clear, plain-English 50-point audit of your website and Google Business Profile before investing in monthly SEO. Includes a prioritized 90-day roadmap and GA4 call/lead tracking setup.',
        deliverables: ['50-Point Site Audit', '90-Day SEO Roadmap', 'GA4 & GSC Setup', 'Monthly ROI Reporting'],
    },
];

const Services: React.FC<ServicesProps> = () => {
    return (
        <section
            id="services"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(4rem, 8vw, 7rem) 0',
            }}
        >
            <div className="container">
                {/* Section Header */}
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: '1.5rem',
                        marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
                    }}
                >
                    <div>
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
                                01 / SEO SERVICES
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                fontSize: 'clamp(2rem, 5vw, 4.2rem)',
                                fontWeight: 800,
                                lineHeight: 0.95,
                                letterSpacing: '-0.04em',
                                textTransform: 'uppercase',
                                margin: 0,
                            }}
                        >
                            Local &amp; Website<br />
                            <span style={{ color: 'var(--accent-color)' }}>SEO Services.</span>
                        </motion.h2>
                    </div>

                    <p
                        style={{
                            maxWidth: '420px',
                            fontSize: '0.98rem',
                            lineHeight: 1.6,
                            fontWeight: 300,
                            opacity: 0.75,
                            margin: 0,
                        }}
                    >
                        Every service is tailored to real buyer search intent—built to win Google Maps 3-Pack spots,
                        organic Page-1 rankings, and AI Search recommendations.
                    </p>
                </div>

                {/* Scannable Service Card Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                        gap: '1.5rem',
                    }}
                >
                    {services.map((service, idx) => (
                        <motion.article
                            key={service.num}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                padding: 'clamp(1.75rem, 3vw, 2.25rem)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.1rem',
                                position: 'relative',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span
                                    style={{
                                        fontSize: '10px',
                                        fontWeight: 800,
                                        letterSpacing: '0.22em',
                                        color: 'var(--accent-color)',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    {service.tag}
                                </span>
                                <span style={{ fontSize: '12px', fontWeight: 800, opacity: 0.35 }}>
                                    {service.num}
                                </span>
                            </div>

                            <h3
                                style={{
                                    fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                                    fontWeight: 800,
                                    lineHeight: 1.2,
                                    letterSpacing: '-0.02em',
                                    margin: 0,
                                }}
                            >
                                {service.title}
                            </h3>

                            <p
                                style={{
                                    fontSize: '0.95rem',
                                    lineHeight: 1.65,
                                    fontWeight: 300,
                                    opacity: 0.78,
                                    margin: 0,
                                    flex: 1,
                                }}
                            >
                                {service.description}
                            </p>

                            <div
                                style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '0.45rem',
                                    paddingTop: '0.75rem',
                                    borderTop: '1px solid var(--border-color)',
                                }}
                            >
                                {service.deliverables.map((item) => (
                                    <span
                                        key={item}
                                        style={{
                                            fontSize: '10px',
                                            fontWeight: 700,
                                            letterSpacing: '0.08em',
                                            padding: '4px 9px',
                                            border: '1px solid var(--border-color)',
                                            opacity: 0.75,
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'flex-start' }}>
                    <Link
                        to="/contact"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            padding: '0.9rem 1.6rem',
                            border: '1px solid var(--accent-color)',
                            color: 'var(--accent-color)',
                            fontSize: '12px',
                            fontWeight: 800,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            textDecoration: 'none',
                        }}
                    >
                        Request a Custom SEO Plan ↗
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Services;
