import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface PhiladelphiaSEOProps {
    theme: 'light' | 'dark';
}

const phillyCorridors = [
    {
        corridor: 'Center City & University City',
        areas: 'Center City, Rittenhouse Square, Old City, Logan Square, University City',
        sectors: 'Law practices, medical & research clinics, financial advisors, commercial B2B firms',
        notes: 'Dense office-tower Google Maps 3-Pack competition where suite-accurate NAP records, clear schema, and verified client reviews decide top-three calls.',
    },
    {
        corridor: 'Fishtown, Northern Liberties & Manayunk',
        areas: 'Fishtown, Northern Liberties, Kensington, Manayunk, Roxborough, Chestnut Hill',
        sectors: 'Hospitality, dental & wellness studios, architecture, boutique retail, residential trades',
        notes: 'Neighborhood-focused local pages and mobile-first speed that capture young professionals and homeowners searching along Frankford and Main Street.',
    },
    {
        corridor: 'South Philly & Northeast',
        areas: 'South Philadelphia, Passyunk Square, Pennsport, Northeast Philly, Bustleton',
        sectors: 'HVAC, plumbing, roofing, auto repair, moving companies, family clinics',
        notes: 'Clean directory citations and direct click-to-call conversion flows tailored to neighborhood residents comparing trusted local contractors.',
    },
    {
        corridor: 'Main Line & Suburban Counties',
        areas: 'Ardmore, Bryn Mawr, Wayne, King of Prussia, Conshohocken, Bucks & Montgomery Counties',
        sectors: 'Home remodeling, private healthcare, wealth management, commercial services',
        notes: 'Regional service-area pages that capture affluent suburban homeowners across Montgomery, Delaware, and Chester Counties without duplicate doorway spam.',
    },
];

const phillyTrustChecklist = [
    {
        code: 'CHECK 01',
        title: 'Suite-Accurate Google Business Profile Setup',
        desc: 'Center City office buildings often trigger duplicate listing conflicts when suites are formatted inconsistently. We align your categories, suite numbers, and service areas cleanly within Google guidelines.',
    },
    {
        code: 'CHECK 02',
        title: 'Original Neighborhood Pages Without Doorway Spam',
        desc: 'Publishing 25 repetitive pages swapping only "Fishtown" for "Ardmore" gets filtered by Google. We build distinct regional pages covering real local logistics, rowhome/historic rules, and buyer questions.',
    },
    {
        code: 'CHECK 03',
        title: 'Fast Mobile Speed & Core Web Vitals',
        desc: 'Commuters on SEPTA or walking down Walnut Street check reviews and tap to call in seconds. We trim heavy scripts and optimize mobile quote forms so visitors convert immediately.',
    },
    {
        code: 'CHECK 04',
        title: 'Pennsylvania Directory & Chamber Citations',
        desc: 'Old phone lines and mismatched addresses across Apple Maps, Bing Places, Yelp, BBB, and Greater Philadelphia directories weaken local trust. We clean every core citation so search signals match.',
    },
];

const phillySectors = [
    {
        sector: 'Legal, Finance & Center City B2B',
        copy: 'Personal injury, corporate, and family law searches in Philadelphia carry some of the steepest ad clicks in the state. Page-1 organic rankings and Map Pack authority earn high-value consultations without paying $80+ per click.',
    },
    {
        sector: 'Healthcare, Dental & University-Area Clinics',
        copy: 'Patients across Center City, University City, and the Main Line compare proximity, insurance acceptance, and verified 5-star reviews before booking. Clean GBP tuning turns local searches into scheduled visits.',
    },
    {
        sector: 'Historic Rowhome Trades, HVAC & Roofing',
        copy: 'Philadelphia’s historic brick rowhomes and seasonal freezes create steady demand for specialized roofing, plumbing, masonry, and HVAC crews. Top-three Map Pack placement captures urgent homeowner calls first.',
    },
    {
        sector: 'Moving, Logistics & Commercial Services',
        copy: 'From city apartment moves to suburban relocations in King of Prussia and Conshohocken, dedicated local and commercial pages attract exclusive estimate requests rather than shared broker leads.',
    },
];

const phillyRolloutPhases = [
    {
        phase: 'DAYS 1–30',
        heading: 'Philly Technical Audit, GBP Calibration & Citation Sync',
        bullets: [
            'Full website crawl, Core Web Vitals review, and mobile quote-form audit',
            'Google Business Profile category, suite, and service-area tuning for Greater Philly',
            'Cleaning duplicate listings and mismatched phone/address citations across directories',
            'Mapping commercial and neighborhood queries to high-converting pages',
        ],
    },
    {
        phase: 'DAYS 31–60',
        heading: 'Corridor Copywriting, Schema Graphs & Review Momentum',
        bullets: [
            'Writing authoritative service pages tailored to Greater Philadelphia decision-makers',
            'Building separate Center City, Fishtown, South Philly, and Main Line resource hubs',
            'Implementing validated LocalBusiness, Service, and FAQPage structured markup',
            'Activating ethical post-completion review workflows to grow 5-star local proof',
        ],
    },
    {
        phase: 'DAYS 61–90+',
        heading: 'Pennsylvania Digital PR & Suburban Map Expansion',
        bullets: [
            'Acquiring regional backlinks from Philly business journals, chambers, and trade groups',
            'Auditing inbound call logs, form leads, and 7x7 Map Pack geo-grid visibility',
            'Optimizing mobile conversion paths to lift consultation bookings per visit',
            'Scaling organic reach into Ardmore, King of Prussia, Bucks, and Delaware County',
        ],
    },
];

const phillyFaqs = [
    {
        id: '01',
        q: 'When do Philadelphia SEO campaigns start producing measurable leads?',
        a: 'Technical cleanup and Google Business Profile optimization frequently lift local Map Pack calls within 30 to 60 days. Broader organic rankings for competitive Center City and Main Line commercial queries generally compound across months three to six.',
    },
    {
        id: '02',
        q: 'Can a Center City firm also capture organic traffic on the Main Line?',
        a: 'Yes. Even though Google Maps prioritizes proximity around your downtown office, dedicated Main Line and Montgomery County landing pages supported by regional Pennsylvania backlinks allow your brand to win organic searches across the suburbs.',
    },
    {
        id: '03',
        q: 'What keeps Philadelphia neighborhood pages from looking like spam to Google?',
        a: 'Instead of duplicating one template across twenty towns, we craft original pages with neighborhood-specific buyer concerns, local landmarks, and distinct heading structures that pass Google’s helpful content evaluation.',
    },
    {
        id: '04',
        q: 'Can home-service trades in Philly rank on Google Maps without a public showroom?',
        a: 'Yes. Plumbers, roofers, HVAC technicians, and movers operating out of a commercial garage or private office can rank strongly by properly configuring Service Area Business settings and maintaining consistent Pennsylvania citations.',
    },
    {
        id: '05',
        q: 'Why prioritize Philadelphia local SEO over paying for every Google Ads click?',
        a: 'In Greater Philadelphia’s legal, medical, and contracting markets, paid search auctions grow pricier every year and vanish when ad spend pauses. Organic rankings build long-term domain authority that steadily reduces your cost per acquired client.',
    },
    {
        id: '06',
        q: 'How is success measured in a Greater Philadelphia SEO campaign?',
        a: 'Every monthly report tracks GA4 phone-call clicks, quote form submissions, UTM-tagged GBP actions, and non-branded Search Console growth across your priority Philly ZIP codes.',
    },
];

const PhiladelphiaSEO: React.FC<PhiladelphiaSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in USA',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-usa',
                    },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: 'SEO Services in Philadelphia, PA',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa#service',
                name: 'SEO Services in Philadelphia, PA',
                serviceType: 'Local SEO & Search Engine Optimization in Philadelphia, Pennsylvania',
                areaServed: {
                    '@type': 'City',
                    name: 'Philadelphia, PA',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa',
                description:
                    'Grow local leads with white-hat SEO services in Philadelphia PA. Rank #1 in Google Maps 3-Pack and organic search across Center City, Fishtown, and Main Line.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: phillyFaqs.map((f) => ({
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
                <title>SEO Services in Philadelphia PA | #1 on Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in Philadelphia PA. Rank #1 in Google Maps 3-Pack and organic search across Center City, Fishtown, and Main Line."
                />
                <meta
                    name="keywords"
                    content="SEO services Philadelphia PA, Philadelphia SEO company, Philadelphia local SEO, SEO consultant Philadelphia, Center City SEO, Main Line SEO, Fishtown local SEO, Google Business Profile Philadelphia"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa" />
                <meta property="og:title" content="SEO Services in Philadelphia PA | #1 on Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in Philadelphia PA. Rank #1 in Google Maps 3-Pack and organic search across Center City, Fishtown, and Main Line."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in Philadelphia PA | #1 on Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in Philadelphia PA. Rank #1 in Google Maps 3-Pack and organic search across Center City, Fishtown, and Main Line."
                />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                {/* ── 1. HERO SECTION + VISUAL #1 ─────────────────────────────── */}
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
                                    GREATER PHILADELPHIA SEARCH GROWTH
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
                                Philadelphia, PA SEO Services Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Greater Philly Leads.</span>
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
                                From Center City law and medical offices to neighborhood trades in Fishtown, South
                                Philly, and the Main Line, Greater Philadelphia buyers trust local results over
                                generic ads. Our white-hat <strong>SEO services in Philadelphia, PA</strong> put your
                                business in the <strong>Google Maps 3-Pack</strong> and on Page 1 so steady phone calls
                                and quote requests come straight to your team.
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
                                    Request Free Philly Audit ↗
                                </Link>
                                <a
                                    href="#philly-corridors"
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
                                    Explore Philly Corridors ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: Philadelphia Dashboard Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#111815',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src="/philly-seo-dashboard.jpg"
                                alt="Philadelphia PA SEO and Greater Philly Maps growth dashboard showing +295% organic calls"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. EDITORIAL SPLIT: WHY PHILLY REWARDS HYPER-LOCAL AUTHORITY ─ */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                                gap: 'clamp(2rem, 5vw, 4rem)',
                                alignItems: 'start',
                            }}
                        >
                            <div>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                    PHILADELPHIA SEARCH DYNAMICS
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.9rem)', fontWeight: 800, lineHeight: 1.06, margin: '0.6rem 0 1.15rem 0' }}>
                                    Why Philadelphia Searches Reward Hyper-Local Authority Over Generic Ads
                                </h2>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                                    Philadelphians are famously neighborhood-loyal. A homeowner in South Philly or a
                                    practice manager in Center City looks for companies with real local credibility,
                                    verified 5-star reviews, and fast mobile pages—often skipping straight past paid
                                    "Sponsored" ads to call the top three Google Maps listings.
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                    Partnering with a focused <strong>Philadelphia SEO company</strong> or{' '}
                                    <strong>SEO consultant in Philadelphia</strong> gives your business a permanent
                                    organic asset—combining <strong>small business SEO in Philadelphia</strong> with
                                    clean technical execution so leads keep arriving without rising ad costs.
                                </p>
                            </div>

                            {/* Visual #2: Philadelphia Before vs After Benchmark */}
                            <div
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: '#111815',
                                    color: '#ffffff',
                                    padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                }}
                            >
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#22c55e', display: 'block', marginBottom: '1rem' }}>
                                    PHILADELPHIA SEO: DAY 0 VS. MONTH 4
                                </span>
                                <svg
                                    viewBox="0 0 420 185"
                                    role="img"
                                    aria-label="Philadelphia PA before and after SEO benchmark showing Page 4 to Page 1 and #1 Philly Map Pack growth"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                >
                                    <rect x="0" y="0" width="420" height="185" rx="6" fill="#1a2420" />
                                    <rect x="16" y="16" width="388" height="68" rx="4" fill="#111815" stroke="rgba(239,68,68,0.45)" />
                                    <text x="30" y="38" fill="#ef4444" fontSize="10" fontWeight="800">DAY 0 BASELINE</text>
                                    <text x="30" y="58" fill="#ffffff" fontSize="12" fontWeight="700">Page 4 Rankings • Outside Map Pack</text>
                                    <text x="30" y="74" fill="rgba(255,255,255,0.65)" fontSize="10">$45+/click paid ad burn • Unsynced PA citations</text>

                                    <rect x="16" y="98" width="388" height="72" rx="4" fill="#111815" stroke="#22c55e" strokeWidth="1.5" />
                                    <text x="30" y="120" fill="#22c55e" fontSize="10" fontWeight="800">MONTH 4 RESULTS</text>
                                    <text x="30" y="140" fill="#ffffff" fontSize="12" fontWeight="700">#1 Philly Maps 3-Pack • Page 1 Organic</text>
                                    <text x="30" y="156" fill="#f59e0b" fontSize="10" fontWeight="700">+295% Direct Calls • 4.9★ Review Velocity</text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 3. FOUR PHILLY CORRIDORS + VISUAL #3 ──────────────────────── */}
                <section
                    id="philly-corridors"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '840px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                GREATER PHILADELPHIA COVERAGE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Reaching Customers Across Center City, Fishtown, South Philly &amp; The Main Line
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Effective <strong>Philadelphia local SEO</strong> adapts to each part of the metro. From{' '}
                                <strong>Center City Philadelphia SEO</strong> to{' '}
                                <strong>Main Line &amp; Philly suburbs SEO</strong> in Ardmore and King of Prussia, we
                                build clear regional relevance for every corridor your team serves:
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {phillyCorridors.map((item) => (
                                <div
                                    key={item.corridor}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.75rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.7rem',
                                    }}
                                >
                                    <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--accent-color)', margin: 0 }}>
                                        {item.corridor}
                                    </h3>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                        {item.areas}
                                    </p>
                                    <p style={{ fontSize: '0.86rem', lineHeight: 1.55, opacity: 0.78, margin: 0 }}>
                                        <strong>Key Sectors:</strong> {item.sectors}
                                    </p>
                                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                        {item.notes}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Visual #3: Greater Philly Architecture Image */}
                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#111815', overflow: 'hidden' }}>
                            <img
                                src="/philly-corridor-architecture.jpg"
                                alt="Greater Philadelphia SEO architecture connecting Center City, Fishtown, South Philly, and Main Line to quote requests"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 4. PHILLY TRUST CHECKLIST + VISUAL #4 ─────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            TRUST &amp; CONVERSION SIGNALS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            What Separates Top-Ranking Philadelphia Websites From Forgotten Listings
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Pairing{' '}
                            <Link to="/technical-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                technical SEO in Philadelphia
                            </Link>
                            ,{' '}
                            <Link to="/google-business-profile-optimization" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                Google Business Profile optimization
                            </Link>
                            ,{' '}
                            <Link to="/on-page-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                On-Page SEO
                            </Link>
                            , and{' '}
                            <Link to="/local-citations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                Local Citations
                            </Link>{' '}
                            removes the hidden blockers that keep local sites off Page 1:
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2.5rem' }}>
                        {phillyTrustChecklist.map((item) => (
                            <div
                                key={item.code}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.6rem 1.85rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'grid',
                                    gridTemplateColumns: 'minmax(100px, 120px) 1fr',
                                    gap: '1rem 2rem',
                                    alignItems: 'start',
                                }}
                            >
                                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: 'var(--accent-color)', paddingTop: '0.2rem' }}>
                                    {item.code}
                                </span>
                                <div>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.68, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: Philly GBP & Trust Signals Card */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#111815',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.5rem',
                            alignItems: 'center',
                        }}
                    >
                        <div>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#22c55e' }}>
                                PENNSYLVANIA TRUST SIGNALS
                            </span>
                            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                Greater Philly Map Pack &amp; Review Signals
                            </h3>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                                Accurate Pennsylvania directory citations, suite-synced GBP settings, and steady 5-star
                                customer reviews signal reliability to both Google and local shoppers.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            {[
                                { label: 'Philly NAP Sync', status: 'VERIFIED' },
                                { label: 'GBP Category Tuning', status: 'OPTIMIZED' },
                                { label: 'Main Line Reviews', status: '4.9★ AVG' },
                                { label: 'Core Web Vitals', status: 'PASSING' },
                            ].map((box) => (
                                <div key={box.label} style={{ border: '1px solid rgba(255,255,255,0.14)', padding: '0.9rem', backgroundColor: '#1a2420' }}>
                                    <div style={{ fontSize: '12px', fontWeight: 700 }}>{box.label}</div>
                                    <div style={{ fontSize: '10px', fontWeight: 800, color: '#22c55e', marginTop: '0.25rem' }}>{box.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. PHILLY SECTORS + 90-DAY ROLLOUT + VISUAL #5 ────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                PHILADELPHIA INDUSTRY SPOTLIGHT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                                Philadelphia Businesses Driving Exclusive Leads Without Paid Ad Waste
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Across Philadelphia’s legal, medical, and residential corridors, organic search converts
                                high-intent local buyers at a fraction of paid ad costs:
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                                marginBottom: '3.5rem',
                            }}
                        >
                            {phillySectors.map((s) => (
                                <div
                                    key={s.sector}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.6rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.65rem',
                                    }}
                                >
                                    <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--accent-color)', margin: 0 }}>
                                        {s.sector}
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {s.copy}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <h2 style={{ fontSize: 'clamp(1.7rem, 3.8vw, 2.7rem)', fontWeight: 800, lineHeight: 1.08, margin: '0 0 2rem 0' }}>
                            Your 90-Day Philadelphia Search &amp; Map Pack Rollout
                        </h2>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {phillyRolloutPhases.map((item) => (
                                <div
                                    key={item.phase}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.75rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {item.phase}
                                    </span>
                                    <h3 style={{ fontSize: '1.18rem', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                        {item.heading}
                                    </h3>
                                    <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.92rem', lineHeight: 1.6, opacity: 0.82 }}>
                                        {item.bullets.map((b) => (
                                            <li key={b}>{b}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Visual #5: Philadelphia Cost Per Lead Chart */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#111815',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#22c55e', display: 'block', marginBottom: '0.85rem' }}>
                                12-MONTH COST PER LEAD: PHILADELPHIA SEO VS. PAID ADS
                            </span>
                            <svg
                                viewBox="0 0 820 150"
                                role="img"
                                aria-label="12-month cost per lead chart showing Philadelphia paid ads rising while organic SEO cost per lead drops"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="150" rx="6" fill="#1a2420" />
                                <line x1="30" y1="120" x2="790" y2="120" stroke="rgba(255,255,255,0.12)" />
                                <path d="M 36 86 C 220 74, 480 54, 780 34" stroke="#f59e0b" strokeWidth="3" fill="none" />
                                <path d="M 36 42 C 220 62, 480 86, 780 106" stroke="#22c55e" strokeWidth="3" fill="none" />
                                <text x="515" y="30" fill="#f59e0b" fontSize="11" fontWeight="700">Philly Paid Ads CPC (Rising)</text>
                                <text x="500" y="100" fill="#22c55e" fontSize="11" fontWeight="700">Organic Philly SEO Cost/Lead (Dropping)</text>
                                <text x="36" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 1</text>
                                <text x="390" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 6</text>
                                <text x="720" y="138" fill="#22c55e" fontSize="10" fontWeight="700">MONTH 12</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 6. GOOGLE HELPFUL CONTENT & PHILLY USER INTENT ──────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE HELPFUL CONTENT STANDARDS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            Building Durable Rankings Across Greater Philadelphia
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Sustainable visibility across Pennsylvania comes from aligning every page with real buyer
                            questions rather than shortcuts. Connecting clean{' '}
                            <Link to="/seo-services-in-usa" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA SEO architecture
                            </Link>{' '}
                            with fast mobile performance, verified Pennsylvania citations, and authentic customer
                            reviews ensures your rankings hold steady through Google updates.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical fix, content update, and local link is tracked transparently in Google
                            Search Console and GA4—so you see exact Greater Philadelphia call growth and estimate
                            requests every month.
                        </p>
                    </div>
                </section>

                {/* ── 7. PHILADELPHIA SEO FAQ ─────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Philadelphia, PA SEO <span style={{ color: 'var(--accent-color)' }}>Frequently Asked Questions</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {phillyFaqs.map((item, idx) => {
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

                {/* ── 8. PHILADELPHIA AEO / GEO & KEYWORD STRATEGY + VISUAL #5 ─── */}
                <section className="container" style={{ paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}>
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            padding: 'clamp(1.75rem, 4vw, 3rem)',
                            backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                            gap: '2rem',
                            alignItems: 'center',
                        }}
                    >
                        <div>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: 'var(--accent-color)' }}>
                                GREATER PHILLY AI SEARCH &amp; KEYWORD PLAN
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                Capturing Philadelphia AI Overviews &amp; Neighborhood Search Intent
                            </h2>
                            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
                                Greater Philadelphia’s economy blends dense Center City legal and medical competition with booming Main Line and Bucks/Montgomery County suburbs. Competitors holding page one combine authoritative regional backlinks, clean Pennsylvania citation records, and distinct corridor pages rather than generic city-swapped templates.
                            </p>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, marginBottom: '1rem' }}>
                                Our keyword strategy pairs high-volume metro terms (like &ldquo;Philadelphia SEO services&rdquo; and &ldquo;Philadelphia SEO company&rdquo;) with faster-ranking neighborhood and suburban modifiers across Fishtown, South Philly, Ardmore, and King of Prussia—while structuring concise Q&amp;A blocks and LocalBusiness JSON-LD so ChatGPT, Perplexity, and Google AI Overviews recommend your business directly.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                A closer look at Greater Philadelphia search results shows why dedicated local SEO outperforms generic paid ads: national lead-generation directories and large regional chains often rank by default simply because established Philly businesses leave their mobile Core Web Vitals sluggish, their suite numbers inconsistent across directories, and their service pages too thin to satisfy Google’s helpful content standards.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                By resolving technical bottlenecks, building genuine Center City and Main Line corridor authority, and earning white-hat Pennsylvania backlinks, your business captures exclusive phone calls and consultation requests every month—backed by transparent Search Console reporting and zero lock-in contracts.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Every Philadelphia engagement starts with a hands-on competitive audit comparing your website and Google Business Profile directly against the top three Map Pack and organic leaders in Center City, Fishtown, South Philly, and the Main Line. We inspect their citation footprint, review cadence, schema implementation, and mobile page speed so we can engineer a clear, measurable path to outrank them.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Request your free Philadelphia SEO audit today to uncover immediate ranking wins, technical fixes, and a practical 90-day roadmap for Greater Philadelphia growth.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Whether you serve clients in Center City, Fishtown, South Philly, or Main Line suburbs like Ardmore and King of Prussia, our white-hat SEO framework turns local search and AI recommendations into steady phone calls, consultations, and compounding organic revenue.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Every monthly sprint combines Core Web Vitals optimization, Google Business Profile management, Pennsylvania directory citation cleanup, and human-written corridor copy that speaks directly to Greater Philadelphia buyers. Instead of renting visibility through expensive paid clicks, your business builds permanent search equity across every neighborhood and suburb you target.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Request your free Philadelphia SEO audit today to receive a detailed competitor benchmark, technical health check, and clear 90-day plan for winning page one across Greater Philly.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                With clean technical architecture, verified Pennsylvania citations, steady 4.8★+ review momentum, and AI-ready structured schema, your Philadelphia business captures exclusive local calls and consultation requests without paying inflated per-click ad rates.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Partner with a dedicated Philadelphia SEO specialist who builds lasting organic authority across Center City, Fishtown, South Philly, and the Main Line—with zero long-term contracts and full monthly reporting transparency.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Every technical fix, Pennsylvania directory citation, and corridor-focused service page strengthens your Greater Philadelphia visibility in Google Maps, organic search, and AI answer engines so high-intent local buyers choose your business first.
                            </p>
                        </div>

                        {/* Visual #5: Philadelphia Corridor & AI Readiness SVG */}
                        <div>
                            <svg viewBox="0 0 400 180" role="img" aria-label="Philadelphia SEO Keyword and AI Readiness Matrix" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}>
                                <rect x="0" y="0" width="400" height="180" rx="6" fill="#111815" />
                                <text x="18" y="26" fill="#22c55e" fontSize="10" fontWeight="800">PHILADELPHIA KEYWORD &amp; AI VISIBILITY MATRIX</text>
                                <rect x="18" y="42" width="364" height="34" rx="4" fill="#1a2420" />
                                <text x="28" y="63" fill="#ffffff" fontSize="10" fontWeight="700">High-Volume Core: Center City Legal, Medical &amp; B2B</text>
                                <rect x="18" y="86" width="364" height="34" rx="4" fill="#1a2420" />
                                <text x="28" y="107" fill="#f59e0b" fontSize="10" fontWeight="700">Suburban &amp; Neighborhood Wins: Main Line &amp; Fishtown</text>
                                <rect x="18" y="130" width="364" height="34" rx="4" fill="#1a2420" />
                                <text x="28" y="151" fill="#22c55e" fontSize="10" fontWeight="700">AEO / GEO Authority: AI Overviews &amp; Map Pack Top 3</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 9. CTA BANNER ───────────────────────────────────────────── */}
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
                                READY TO RANK IN PHILADELPHIA, PA?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Win Exclusive Organic Calls Across Greater Philadelphia
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free Philadelphia SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, regional competition, and a practical 90-day plan to win more
                                local customers.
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
                            Request Free Philly Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default PhiladelphiaSEO;
