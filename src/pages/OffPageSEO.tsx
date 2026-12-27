import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface OffPageSEOProps {
    theme: 'light' | 'dark';
}

const authorityPillars = [
    {
        tag: 'PILLAR 01',
        title: 'Editorial Relevance Over Raw Metrics',
        desc: 'One genuine backlink from a respected trade blog, local news outlet, or industry association carries far more ranking weight than fifty random links from unrelated websites. Search engines look closely at whether the linking page actually belongs in your topic neighborhood.',
    },
    {
        tag: 'PILLAR 02',
        title: 'Real Human Traffic on Referring Sites',
        desc: 'Google checks whether real people actually visit the websites linking to you. We inspect every prospect for genuine organic readership, consistent publishing history, and clean editorial standards before ever sending an outreach email.',
    },
    {
        tag: 'PILLAR 03',
        title: 'Natural Anchor-Text Diversity',
        desc: 'Forcing exact-match commercial keywords into every backlink looks artificial to Google SpamBrain. We keep anchor text natural—balancing brand names, naked URLs, and conversational descriptive phrases that match how real editors link.',
    },
];

const linkSources = [
    {
        num: '01',
        title: 'Industry & Trade Publications',
        desc: 'Contributing practical, experience-backed insights to respected blogs and trade magazines in your field so both readers and search engines recognize your business as a credible authority.',
    },
    {
        num: '02',
        title: 'Unlinked Brand Mention Reclamation',
        desc: 'Finding articles, podcasts, and community roundups that already mention your business name without a clickable link—and politely requesting a proper attribution link back to your site.',
    },
    {
        num: '03',
        title: 'Community Sponsorships & Associations',
        desc: 'Partnering with local chambers, trade guilds, charity events, and neighborhood organizations that naturally list and link to verified member businesses on trusted domains.',
    },
    {
        num: '04',
        title: 'Supplier, Partner & Resource Pages',
        desc: 'Securing legitimate "Find a Certified Provider" or "Recommended Partners" links from manufacturers, distributors, and complementary businesses you already work with.',
    },
    {
        num: '05',
        title: 'Digital PR & Expert Commentary',
        desc: 'Responding to journalist requests and publishing original data or helpful seasonal checklists that earn natural editorial citations from high-trust news and consumer sites.',
    },
    {
        num: '06',
        title: 'Competitor Link Gap Replication',
        desc: 'Auditing the exact referring domains that helped your top three competitors reach Page 1 and systematically earning placements on the strongest shared opportunities.',
    },
];

const cadencePhases = [
    {
        period: 'MONTH 1',
        title: 'Backlink Audit & Prospecting',
        items: [
            'Audit current referring domains, anchor ratios, and any harmful legacy links',
            'Benchmark top-3 competitors to uncover repeatable authority link gaps',
            'Reclaim existing unlinked brand mentions and easy partner/supplier links',
            'Build a vetted prospect list filtered for real organic traffic and relevance',
        ],
    },
    {
        period: 'MONTH 2',
        title: 'Manual Outreach & Digital PR',
        items: [
            'Launch personalized outreach to vetted industry blogs and trade publications',
            'Pitch helpful expert quotes and community spotlight features',
            'Direct new authority links to priority service pages, not just the homepage',
            'Maintain a safe, natural anchor-text mix across every placement',
        ],
    },
    {
        period: 'MONTH 3–4',
        title: 'Authority Compounding & Reporting',
        items: [
            'Expand local association, sponsorship, and resource-page placements',
            'Verify every live link is crawled and indexed cleanly by Google Search',
            'Track organic position gains across competitive commercial keywords',
            'Deliver transparent monthly link sheets with every live referring URL',
        ],
    },
];

const neverTouchList = [
    'Private Blog Networks (PBNs) or expired domains spun up purely to sell links',
    'Automated $20 bulk link blasts, forum spam, or blog comment software',
    'Zero-traffic "write for us" link farms that accept any article for a fee',
    'Keyword-stuffed exact-match anchor text repeated across dozens of domains',
    'Reciprocal link-exchange rings that leave obvious footprints for SpamBrain',
];

const offPageFaqs = [
    {
        id: '01',
        q: 'How is Off-Page SEO different from On-Page SEO?',
        a: 'On-Page SEO focuses on improving the content, headings, and structure inside your own website. Off-Page SEO builds external proof—earning backlinks, digital PR coverage, and third-party brand mentions from other trusted websites so Google sees your brand as an authority worth ranking #1.',
    },
    {
        id: '02',
        q: 'Why do I need manual outreach instead of buying link packages?',
        a: 'Google ignores or penalizes automated link packages and paid link farms. Manual outreach earns placements on real websites with genuine readers, protecting your domain through every Google core and spam update.',
    },
    {
        id: '03',
        q: 'How soon do new backlinks affect search rankings?',
        a: 'Google typically crawls and indexes a new referring page within 1 to 3 weeks. Meaningful ranking lift on competitive service keywords usually builds over 60 to 120 days as your referring domain profile grows steadily.',
    },
    {
        id: '04',
        q: 'Should backlinks point only to my homepage?',
        a: 'No. While branded links to your homepage are natural, pointing relevant editorial links directly to your core service pages helps those specific revenue pages rank much faster.',
    },
    {
        id: '05',
        q: 'Can you review my existing backlinks if a past agency built bad ones?',
        a: 'Yes. Every campaign starts with a full backlink hygiene check to spot spammy scrapers or risky anchor patterns before we build fresh authority.',
    },
    {
        id: '06',
        q: 'Do off-page brand mentions help with AI Search tools like ChatGPT and Perplexity?',
        a: 'Yes. AI search engines look closely at which credible third-party publications and directories mention your business. Strong off-page mentions increase the chance that AI assistants recommend your brand.',
    },
    {
        id: '07',
        q: 'What makes a backlink "safe" under Google Spam Policies?',
        a: 'A safe backlink comes from a real website with genuine organic traffic, editorial oversight, topical relevance to your business, and natural anchor text—earned without automated link schemes.',
    },
    {
        id: '08',
        q: 'Will I see a list of every link built each month?',
        a: 'Yes. You receive a clear monthly report with every live referring URL, the target page it links to, the anchor text used, and indexing status.',
    },
];

const OffPageSEO: React.FC<OffPageSEOProps> = ({ theme }) => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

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
                        name: 'Off-Page SEO Services',
                        item: 'https://www.localseoexpertpro.com/off-page-seo',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/off-page-seo#service',
                name: 'Off-Page SEO Services',
                serviceType: 'Off-Page SEO & White-Hat Link Building',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/off-page-seo',
                image: 'https://www.localseoexpertpro.com/images/digital-pr-link-outreach.jpg',
                description:
                    'White-hat off-page SEO services: manual backlink outreach, digital PR, unlinked brand mention reclamation, competitor link gap analysis, and toxic link hygiene.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: offPageFaqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: f.a,
                    },
                })),
            },
        ],
    };

    return (
        <div style={{ width: '100%', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
            <Helmet>
                <title>Off-Page SEO Services for Authority &amp; Link Building</title>
                <meta
                    name="description"
                    content="Grow your website authority with white-hat off-page SEO services. Manual backlink outreach, digital PR, brand mentions, and competitor link gap analysis."
                />
                <meta
                    name="keywords"
                    content="off-page SEO services, white-hat link building service, manual backlink outreach, digital PR for SEO, competitor backlink gap analysis, brand mention SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/off-page-seo" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/off-page-seo" />
                <meta property="og:title" content="Off-Page SEO Services for Authority & Link Building" />
                <meta
                    property="og:description"
                    content="Grow your website authority with white-hat off-page SEO services. Manual backlink outreach, digital PR, brand mentions, and competitor link gap analysis."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/digital-pr-link-outreach.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Off-Page SEO Services for Authority & Link Building" />
                <meta
                    name="twitter:description"
                    content="Grow your website authority with white-hat off-page SEO services. Manual backlink outreach, digital PR, brand mentions, and competitor link gap analysis."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/digital-pr-link-outreach.jpg"
                />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                {/* ── 1. HERO SECTION + CUSTOM AUTHORITY GRAPHIC ──────────────── */}
                <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 7vw, 6rem)' }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                            gap: 'clamp(2rem, 5vw, 4.5rem)',
                            alignItems: 'center',
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}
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
                                    OFF-PAGE SEO &amp; LINK BUILDING
                                </span>
                            </div>

                            <h1
                                style={{
                                    fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)',
                                    fontWeight: 900,
                                    lineHeight: 1.03,
                                    letterSpacing: '-0.04em',
                                    margin: 0,
                                }}
                            >
                                Earn Third-Party Trust That{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Outranks Competitors.</span>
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
                                When two websites have similar service pages, Google breaks the tie by asking a simple
                                question: which business do other credible websites actually reference and recommend?
                                Our <strong>off-page SEO services</strong> build genuine authority through manual
                                outreach, digital PR, and brand mention reclamation—never spammy link packages.
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.25rem' }}>
                                <Link
                                    to="/contact"
                                    style={{
                                        backgroundColor: 'var(--accent-color)',
                                        color: '#ffffff',
                                        padding: '1rem 1.85rem',
                                        fontSize: '12px',
                                        fontWeight: 800,
                                        letterSpacing: '0.14em',
                                        textTransform: 'uppercase',
                                        textDecoration: 'none',
                                    }}
                                >
                                    Get a Free Backlink Gap Audit ↗
                                </Link>
                                <a
                                    href="#offpage-before-after"
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-color)',
                                        padding: '1rem 1.85rem',
                                        fontSize: '12px',
                                        fontWeight: 700,
                                        letterSpacing: '0.14em',
                                        textTransform: 'uppercase',
                                        textDecoration: 'none',
                                    }}
                                >
                                    See Authority Results ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Hero Right Image: Digital PR & Link Outreach */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#121212',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src="/images/digital-pr-link-outreach.jpg"
                                alt="Digital PR and white-hat link outreach showing editorial pitching, trade publications, and referring domain growth"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. HOW GOOGLE JUDGES OFF-PAGE TRUST ─────────────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                HOW GOOGLE MEASURES AUTHORITY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                3 Signals Behind Every Safe Backlink
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {authorityPillars.map((p) => (
                                <div
                                    key={p.tag}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.5rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {p.tag}
                                    </span>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0.5rem 0 0.6rem 0' }}>{p.title}</h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {p.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 3. OFF-PAGE BEFORE & AFTER TRANSFORMATION ───────────────── */}
                <section
                    id="offpage-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', color: 'var(--accent-color)' }}>
                                AUTHORITY TRANSFORMATION
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Before &amp; After Off-Page Link Building
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Closing the referring-domain gap against top competitors gives Google the confidence to
                                move your commercial pages from page 3 onto Page 1—without risking a link spam penalty.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                                gap: '2rem',
                                alignItems: 'center',
                            }}
                        >
                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#121212', overflow: 'hidden' }}>
                                <img
                                    src="/images/offpage-seo-before-after.jpg"
                                    alt="Before and after off-page SEO backlinks comparison showing 8 referring domains growing to 38+ vetted domains"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', opacity: 0.78 }}>
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', display: 'block', marginBottom: '0.75rem' }}>
                                        BEFORE OUTREACH
                                    </span>
                                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>8 referring domains</li>
                                        <li>Low domain trust</li>
                                        <li>Unlinked brand mentions</li>
                                        <li>Outranked by older rivals</li>
                                        <li>Page 3–4 service ranks</li>
                                    </ul>
                                </div>

                                <div
                                    style={{
                                        padding: '1.5rem',
                                        border: '1px solid var(--accent-color)',
                                        backgroundColor: 'rgba(255, 66, 18, 0.06)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', color: '#ff4212', display: 'block', marginBottom: '0.75rem' }}>
                                        AFTER (120 DAYS)
                                    </span>
                                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>38+ vetted domains</li>
                                        <li>Editorial PR placements</li>
                                        <li>Reclaimed brand links</li>
                                        <li>Balanced anchor ratio</li>
                                        <li>Page 1 Top 3 visibility</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. SAFE ANCHOR TEXT & QUALITY VETTING VISUAL ────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                            gap: 'clamp(2rem, 4vw, 4rem)',
                            alignItems: 'center',
                        }}
                    >
                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#121212', overflow: 'hidden' }}>
                            <img
                                src="/images/safe-anchor-text-link-quality.jpg"
                                alt="Safe anchor text distribution and link quality checklist showing 55% branded anchors and zero PBNs"
                                width="800"
                                height="500"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                LINK QUALITY &amp; ANCHOR SAFETY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                Why Link Quality &amp; Anchor Balance Protect Your Rankings
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                Most penalties happen not because a business built too many links, but because every
                                link looked unnatural. Repeating exact-match service keywords as anchor text or placing
                                links on empty sites with zero organic traffic leaves an obvious footprint.
                            </p>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                We keep your backlink profile natural: roughly 55% branded anchors, 25% naked URL or
                                generic phrases, and 20% descriptive topic anchors—placed strictly on real websites with
                                verified human readership.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── 5. 6 LINK SOURCES WE ACTUALLY BUILD ─────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHITE-HAT SOURCES
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Types of Backlinks &amp; Mentions We Earn
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Every link is earned through real outreach and genuine business relationships—built to
                                stay valuable for years.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {linkSources.map((item) => (
                                <div
                                    key={item.num}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.75rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.8rem',
                                    }}
                                >
                                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)' }}>
                                        {item.num}
                                    </span>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: 1.3, margin: 0 }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 6. 30 / 60 / 120-DAY CADENCE + SVG CHART ────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEADY LINK VELOCITY
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How Your Authority Compounds Over Time
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {cadencePhases.map((phase) => (
                            <div
                                key={phase.period}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.75rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                }}
                            >
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                    {phase.period}
                                </span>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                    {phase.title}
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.92rem', lineHeight: 1.6, opacity: 0.82 }}>
                                    {phase.items.map((pt) => (
                                        <li key={pt}>{pt}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── 7. ZERO-RISK GUARANTEE (WHAT WE NEVER TOUCH) ────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 6vw, 5rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                ZERO-RISK LINK SAFETY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                                What We Never Touch Under Any Circumstances
                            </h2>
                            <ul
                                style={{
                                    margin: 0,
                                    paddingLeft: '1.25rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.85rem',
                                    fontSize: '0.96rem',
                                    lineHeight: 1.65,
                                    opacity: 0.84,
                                }}
                            >
                                {neverTouchList.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* ── 8. OFF-PAGE SEO FAQ ─────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Off-Page SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {offPageFaqs.map((item, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                                        aria-expanded={isOpen}
                                        style={{
                                            width: '100%',
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'inherit',
                                            padding: '1.4rem 0',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                        }}
                                    >
                                        <span style={{ fontSize: '1.08rem', fontWeight: 700 }}>{item.q}</span>
                                        <span style={{ fontSize: '1.25rem', color: 'var(--accent-color)' }}>
                                            {isOpen ? '−' : '+'}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <p style={{ margin: '0 0 1.5rem 0', maxWidth: '760px', lineHeight: 1.7, opacity: 0.8, fontWeight: 300 }}>
                                                    {item.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* ── 9. CONVERSION CTA BLOCK ─────────────────────────────────── */}
                <section className="container" style={{ paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
                            padding: 'clamp(2rem, 4vw, 3.5rem)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '2rem',
                        }}
                    >
                        <div style={{ maxWidth: '600px' }}>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)', fontWeight: 800, margin: '0 0 0.75rem 0' }}>
                                Ready to Outrank Older Competitors Safely?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Share your domain and top two competitors for a free backlink gap review—see exactly
                                which authority placements can lift your rankings.
                            </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <Link
                                to="/contact"
                                style={{
                                    backgroundColor: 'var(--accent-color)',
                                    color: '#ffffff',
                                    padding: '1rem 1.85rem',
                                    fontSize: '12px',
                                    fontWeight: 800,
                                    letterSpacing: '0.14em',
                                    textTransform: 'uppercase',
                                    textDecoration: 'none',
                                    textAlign: 'center',
                                }}
                            >
                                Request Backlink Gap Audit ↗
                            </Link>
                            <span style={{ fontSize: '13px', opacity: 0.8 }}>
                                Phone: <strong>01604567736</strong> • Email: <strong>asikurrahmana608@gmail.com</strong>
                            </span>
                        </div>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default OffPageSEO;
