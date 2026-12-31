import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface JacksonvilleSEOProps {
    theme: 'light' | 'dark';
}

const firstCoastZones = [
    {
        zone: 'Urban Core, Riverside & San Marco',
        areas: 'Downtown Jacksonville, Riverside, Avondale, San Marco, Springfield, Murray Hill',
        profile: 'Law practices, specialty clinics, architecture studios, restaurants, and historic-home contractors',
        approach: 'Hyper-local Google Business Profile tuning, verified review velocity, and street-level neighborhood relevance to stand out in dense Duval zip codes.',
    },
    {
        zone: 'Southside, Mandarin & St. Johns Corridor',
        areas: 'Southside, Mandarin, Baymeadows, Deerwood, Bartram Park, St. Johns',
        profile: 'Family medical practices, home remodeling, HVAC, roofing, financial advisors, and B2B offices',
        approach: 'Dedicated service-area landing pages targeting suburban homeowner searches along I-95 and San Jose Boulevard without duplicate doorway spam.',
    },
    {
        zone: 'The Beaches & Intracoastal East',
        areas: 'Jacksonville Beach, Neptune Beach, Atlantic Beach, Ponte Vedra Beach, Intracoastal West',
        profile: 'Coastal real estate, hospitality, marine services, dental studios, and residential trades',
        approach: 'Mobile-first speed optimization and clean coastal directory citations so weekend visitors and local residents call you first.',
    },
    {
        zone: 'Westside, Northside & Orange Park',
        areas: 'Orange Park, Fleming Island, Arlington, Northside, Oakleaf Plantation',
        profile: 'Logistics, moving and storage, auto repair, commercial contractors, and family healthcare',
        approach: 'Duval and Clay County NAP synchronization, service-area radius calibration, and direct click-to-call conversion flows.',
    },
];

const jaxFourPillars = [
    {
        code: 'PILLAR 01',
        title: 'Duval & First Coast Technical Foundation',
        desc: 'We audit every URL for crawl traps, duplicate canonicals, slow mobile hero assets, and missing LocalBusiness or Service JSON-LD schema—ensuring Googlebot indexes your Jacksonville service pages effortlessly.',
    },
    {
        code: 'PILLAR 02',
        title: 'Google Business Profile & Map Pack Calibration',
        desc: 'Because Jacksonville spans more than 800 square miles, uncalibrated profiles lose visibility outside a two-mile circle. We align categories, service areas, real crew photos, and review workflows to expand your Maps 3-Pack reach.',
    },
    {
        code: 'PILLAR 03',
        title: 'Intent-Driven Jacksonville Service & Area Content',
        desc: 'Working with an experienced SEO consultant in Jacksonville, FL means replacing generic copy with helpful, original pages tailored to First Coast climate, coastal building needs, and neighborhood buyer questions.',
    },
    {
        code: 'PILLAR 04',
        title: 'Florida Citations & White-Hat Regional Authority',
        desc: 'We clean mismatched phone numbers and suite addresses across Apple Maps, Bing Places, Yelp, BBB, Angi, and Northeast Florida directories, then build real editorial links from local chambers and trade partners.',
    },
];

const jaxIndustries = [
    {
        name: 'HVAC, Roofing & Coastal Home Services',
        detail: 'Florida heat, humidity, and seasonal storm prep drive urgent "near me" searches. Top-three Map Pack visibility captures emergency calls before paid ad auctions spike.',
    },
    {
        name: 'Healthcare, Dental & Specialty Clinics',
        detail: 'From Riverside practices to clinics near the Mayo Corridor, patients compare distance, insurance, and verified 5-star reviews before scheduling an appointment.',
    },
    {
        name: 'Marine, Logistics & Moving Companies',
        detail: 'Jacksonville’s port economy and steady residential growth fuel year-round commercial logistics and relocation demand—where organic Page-1 rankings beat shared lead brokers.',
    },
    {
        name: 'Law Firms, Real Estate & B2B Offices',
        detail: 'High-value legal and commercial buyers research multiple First Coast firms before making contact. Authoritative content and clean local backlinks build immediate trust.',
    },
];

const jaxVsAds = [
    {
        metric: 'Cost Per Lead Trajectory',
        seo: 'Drops steadily as Jacksonville rankings compound',
        ppc: 'Rises every quarter in competitive Duval auctions',
    },
    {
        metric: 'Traffic When You Pause',
        seo: 'Page-1 pages and Maps 3-Pack keep generating calls',
        ppc: 'Calls and quote forms stop immediately',
    },
    {
        metric: 'Click Trust & Conversion',
        seo: 'High buyer trust in organic & Map Pack listings',
        ppc: 'Many local searchers skip "Sponsored" tags',
    },
    {
        metric: 'Geographic Reach',
        seo: 'Captures Beaches, Mandarin & Southside organically',
        ppc: 'Wider radius requires higher daily ad budgets',
    },
];

const jaxFaqs = [
    {
        id: '01',
        q: 'How soon do First Coast businesses see call growth from Jacksonville SEO?',
        a: 'Early Map Pack momentum—especially around your primary Duval County office—frequently appears within four to eight weeks once GBP categories and directory citations are corrected. Broader page-one organic rankings across Mandarin, Southside, and the Beaches typically build over months three through five.',
    },
    {
        id: '02',
        q: 'Why does ranking across all of Jacksonville require a different playbook than smaller Florida towns?',
        a: 'Because Jacksonville covers over 840 square miles, Google Maps proximity drops off quickly across the St. Johns River bridges. Reaching San Marco, Orange Park, and Ponte Vedra requires dedicated corridor hubs, localized customer reviews, and regional First Coast backlinks.',
    },
    {
        id: '03',
        q: 'Should we publish separate pages for Jacksonville Beach, Mandarin, and Riverside?',
        a: 'Only when your crews actively serve those neighborhoods and each page delivers original project context, local FAQs, and distinct service details. Thin city-swapped pages get filtered out by Google.',
    },
    {
        id: '04',
        q: 'How do you set up Google Business Profiles for mobile Jacksonville contractors?',
        a: 'For plumbers, roofers, and movers dispatching from a warehouse or residential address, we hide the street address per Google guidelines, define compliant Duval and St. Johns County service areas, and verify documentation cleanly.',
    },
    {
        id: '05',
        q: 'How does Jacksonville local SEO compare to buying Google Ads or Angi leads?',
        a: 'Paid clicks and shared lead platforms force you to bid repeatedly for the same customer. Search engine optimization creates lasting organic real estate on your own website that keeps generating exclusive First Coast calls long after ad budgets pause.',
    },
    {
        id: '06',
        q: 'What reporting metrics prove Jacksonville SEO is working?',
        a: 'Monthly reports tie Search Console non-branded impressions directly to click-to-call events, quote form submissions, and 7x7 geo-grid Map Pack rankings across your target Duval County ZIP codes.',
    },
];

const JacksonvilleSEO: React.FC<JacksonvilleSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in Jacksonville, FL',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl#service',
                name: 'SEO Services in Jacksonville, FL',
                serviceType: 'Local SEO & Search Engine Optimization in Jacksonville, Florida',
                areaServed: {
                    '@type': 'City',
                    name: 'Jacksonville, FL',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl',
                description:
                    'Grow local leads with white-hat SEO services in Jacksonville FL. Rank #1 in Google Maps 3-Pack and organic search across Duval County, Mandarin, and Beaches.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: jaxFaqs.map((f) => ({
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
                <title>SEO Services in Jacksonville FL | #1 on Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in Jacksonville FL. Rank #1 in Google Maps 3-Pack and organic search across Duval County, Mandarin, and Beaches."
                />
                <meta
                    name="keywords"
                    content="SEO services Jacksonville FL, Jacksonville SEO company, Jacksonville local SEO, SEO consultant Jacksonville FL, First Coast SEO, Duval County local SEO, Mandarin SEO, Jacksonville Beach SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl" />
                <meta property="og:title" content="SEO Services in Jacksonville FL | #1 on Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in Jacksonville FL. Rank #1 in Google Maps 3-Pack and organic search across Duval County, Mandarin, and Beaches."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in Jacksonville FL | #1 on Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in Jacksonville FL. Rank #1 in Google Maps 3-Pack and organic search across Duval County, Mandarin, and Beaches."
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
                                    FIRST COAST SEARCH VISIBILITY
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
                                Jacksonville, FL SEO Services Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>First Coast Calls.</span>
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
                                Spanning from Riverside and San Marco out to Mandarin and Jacksonville Beach, Duval
                                County covers massive ground. Our white-hat <strong>SEO services in Jacksonville, FL</strong>{' '}
                                help local businesses win the <strong>Google Maps 3-Pack</strong> and Page-1 organic
                                rankings across Northeast Florida so steady phone calls and quote requests come
                                straight to your team.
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
                                    Request Free Jacksonville Audit ↗
                                </Link>
                                <a
                                    href="#jax-zones"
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
                                    Explore Duval Coverage ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: Jacksonville First Coast Dashboard Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#0d1b2a',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src="/jax-seo-dashboard.jpg"
                                alt="Jacksonville FL SEO and First Coast Maps growth dashboard showing Duval County organic calls"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. EDITORIAL SPLIT: DUVAL GEOGRAPHY & SEARCH PRECISION ──── */}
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
                                    DUVAL COUNTY SEARCH DYNAMICS
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.9rem)', fontWeight: 800, lineHeight: 1.06, margin: '0.6rem 0 1.15rem 0' }}>
                                    Why Ranking on Google in Jacksonville, Florida Requires Duval-Wide Precision
                                </h2>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                                    Because Jacksonville spans over 800 square miles across the St. Johns River, local
                                    search results shift dramatically from one side of town to the other. A homeowner
                                    searching in Mandarin sees a completely different Google Maps 3-Pack than someone
                                    searching near Jacksonville Beach or Arlington.
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                    Working with a focused <strong>Jacksonville SEO company</strong> or{' '}
                                    <strong>SEO consultant in Jacksonville, FL</strong> bridges those bridges and
                                    neighborhoods—pairing clean technical health with{' '}
                                    <strong>small business SEO in Jacksonville, FL</strong> so your company wins calls
                                    across the entire First Coast without overpaying for Google Ads.
                                </p>
                            </div>

                            {/* Visual #2: Jacksonville Before vs After Benchmark */}
                            <div
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: '#0d1b2a',
                                    color: '#ffffff',
                                    padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                }}
                            >
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#06b6d4', display: 'block', marginBottom: '1rem' }}>
                                    JACKSONVILLE SEO: DAY 0 VS. MONTH 4
                                </span>
                                <svg
                                    viewBox="0 0 420 185"
                                    role="img"
                                    aria-label="Jacksonville FL before and after SEO benchmark showing Page 4 to Page 1 and #1 Duval Map Pack growth"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                >
                                    <rect x="0" y="0" width="420" height="185" rx="6" fill="#1b263b" />
                                    <rect x="16" y="16" width="388" height="68" rx="4" fill="#0d1b2a" stroke="rgba(239,68,68,0.45)" />
                                    <text x="30" y="38" fill="#ef4444" fontSize="10" fontWeight="800">DAY 0 BASELINE</text>
                                    <text x="30" y="58" fill="#ffffff" fontSize="12" fontWeight="700">Page 4 Rankings • Limited to 2-Mile Radius</text>
                                    <text x="30" y="74" fill="rgba(255,255,255,0.65)" fontSize="10">High CPC ad spend • Mismatched FL citations</text>

                                    <rect x="16" y="98" width="388" height="72" rx="4" fill="#0d1b2a" stroke="#10b981" strokeWidth="1.5" />
                                    <text x="30" y="120" fill="#10b981" fontSize="10" fontWeight="800">MONTH 4 RESULTS</text>
                                    <text x="30" y="140" fill="#ffffff" fontSize="12" fontWeight="700">#1 Duval Maps 3-Pack • Page 1 Beaches &amp; Mandarin</text>
                                    <text x="30" y="156" fill="#06b6d4" fontSize="10" fontWeight="700">+290% Direct Calls • 4.9★ Review Velocity</text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 3. FIRST COAST ZONES & NEIGHBORHOODS + VISUAL #3 ─────────── */}
                <section
                    id="jax-zones"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '840px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                FIRST COAST COVERAGE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                How Local Search Splits Across Downtown, Southside, Mandarin &amp; The Beaches
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Effective <strong>Jacksonville local SEO</strong> adapts to each side of the river. From{' '}
                                <strong>San Marco &amp; Riverside SEO</strong> to <strong>Jacksonville Beach SEO</strong>{' '}
                                and <strong>Duval County local SEO</strong>, we build clean regional relevance for every
                                neighborhood you serve:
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
                            {firstCoastZones.map((item) => (
                                <div
                                    key={item.zone}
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
                                        {item.zone}
                                    </h3>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                        {item.areas}
                                    </p>
                                    <p style={{ fontSize: '0.86rem', lineHeight: 1.55, opacity: 0.78, margin: 0 }}>
                                        <strong>Key Sectors:</strong> {item.profile}
                                    </p>
                                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                        {item.approach}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Visual #3: First Coast Site Architecture Image */}
                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#0d1b2a', overflow: 'hidden' }}>
                            <img
                                src="/jax-first-coast-architecture.jpg"
                                alt="Jacksonville and First Coast local SEO website architecture connecting Downtown, San Marco, Mandarin, and Beaches"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 4. FOUR PILLARS BEHIND DUVAL MAP PACK RANKINGS + VISUAL #4 ─ */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            EXECUTION FRAMEWORK
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            Four Core Drivers Behind Top-Three Google Maps Rankings in Jacksonville
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Connecting{' '}
                            <Link to="/technical-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                technical SEO in Jacksonville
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
                            into one measurable local growth system:
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2.5rem' }}>
                        {jaxFourPillars.map((step) => (
                            <div
                                key={step.code}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.6rem 1.85rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'grid',
                                    gridTemplateColumns: 'minmax(110px, 140px) 1fr',
                                    gap: '1rem 2rem',
                                    alignItems: 'start',
                                }}
                            >
                                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: 'var(--accent-color)', paddingTop: '0.2rem' }}>
                                    {step.code}
                                </span>
                                <div>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>
                                        {step.title}
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.68, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: Jacksonville GBP & Trust Signals Card */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#0d1b2a',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.5rem',
                            alignItems: 'center',
                        }}
                    >
                        <div>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#06b6d4' }}>
                                DUVAL TRUST &amp; CITATION SIGNALS
                            </span>
                            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                First Coast Map Pack &amp; Review Signals
                            </h3>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                                Accurate Jacksonville directory citations, compliant service-area settings, and steady
                                5-star customer reviews signal reliability to both Google and local shoppers.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            {[
                                { label: 'Duval NAP Sync', status: 'VERIFIED' },
                                { label: 'GBP Category Tuning', status: 'OPTIMIZED' },
                                { label: 'First Coast Reviews', status: '4.9★ AVG' },
                                { label: 'Mobile Speed & Schema', status: 'PASSING' },
                            ].map((box) => (
                                <div key={box.label} style={{ border: '1px solid rgba(255,255,255,0.14)', padding: '0.9rem', backgroundColor: '#1b263b' }}>
                                    <div style={{ fontSize: '12px', fontWeight: 700 }}>{box.label}</div>
                                    <div style={{ fontSize: '10px', fontWeight: 800, color: '#10b981', marginTop: '0.25rem' }}>{box.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. JACKSONVILLE INDUSTRIES + PAID ADS VS ORGANIC + VISUAL #5 */}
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
                                HIGH-ROI LOCAL SECTORS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                                Jacksonville Industries Seeing Strong ROI From Organic Search
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Whether you dispatch crews across Duval County or welcome patients into a clinic,
                                organic rankings turn high-intent local searches into exclusive phone calls:
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                                marginBottom: '3rem',
                            }}
                        >
                            {jaxIndustries.map((ind) => (
                                <div
                                    key={ind.name}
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
                                        {ind.name}
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {ind.detail}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1.25rem 0' }}>
                            Why First Coast Businesses Choose Organic Search Over Costly Ad Clicks
                        </h2>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.25rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Factor</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-color)' }}>Jacksonville Organic SEO</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Google Ads (PPC)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {jaxVsAds.map((r) => (
                                        <tr key={r.metric} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 700 }}>{r.metric}</td>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 600 }}>{r.seo}</td>
                                            <td style={{ padding: '0.95rem 1rem', opacity: 0.75 }}>{r.ppc}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Visual #5: Jacksonville Cost Per Lead Chart */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#0d1b2a',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#06b6d4', display: 'block', marginBottom: '0.85rem' }}>
                                12-MONTH COST PER LEAD: JACKSONVILLE SEO VS. PAID ADS
                            </span>
                            <svg
                                viewBox="0 0 820 150"
                                role="img"
                                aria-label="12-month cost per lead chart showing Jacksonville paid ads rising while organic SEO cost per lead drops"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="150" rx="6" fill="#1b263b" />
                                <line x1="30" y1="120" x2="790" y2="120" stroke="rgba(255,255,255,0.12)" />
                                <path d="M 36 86 C 220 74, 480 54, 780 34" stroke="#ef4444" strokeWidth="3" fill="none" />
                                <path d="M 36 42 C 220 62, 480 86, 780 106" stroke="#10b981" strokeWidth="3" fill="none" />
                                <text x="515" y="30" fill="#ef4444" fontSize="11" fontWeight="700">Jacksonville Paid Ads CPC (Rising)</text>
                                <text x="500" y="100" fill="#10b981" fontSize="11" fontWeight="700">Organic Jacksonville SEO Cost/Lead (Dropping)</text>
                                <text x="36" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 1</text>
                                <text x="390" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 6</text>
                                <text x="720" y="138" fill="#10b981" fontSize="10" fontWeight="700">MONTH 12</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 6. GOOGLE HELPFUL CONTENT & DUVAL USER INTENT ────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE HELPFUL CONTENT STANDARDS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            Building Durable Rankings Across Jacksonville Without Doorway Spam
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies pitch Jacksonville businesses on mass-produced neighborhood pages that swap
                            out only a zip code. Google’s helpful-content and spam filters routinely demote those
                            shortcuts, leaving companies stuck on Page 3 when they expected steady local calls.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Our approach connects clean <Link to="/seo-services-in-usa" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>USA SEO architecture</Link> with
                            genuine First Coast substance. Whether a homeowner in Mandarin or a business manager near
                            the Beaches lands on your site, they immediately see clear service deliverables, verified
                            reviews, fast mobile speed, and friction-free ways to request a quote.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical improvement, content update, and local citation is tracked transparently in
                            Google Search Console and GA4—so you see exact Duval County call growth and estimate
                            requests every month.
                        </p>
                    </div>
                </section>

                {/* ── 7. JACKSONVILLE SEO FAQ ─────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Jacksonville, FL SEO <span style={{ color: 'var(--accent-color)' }}>Questions Answered</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {jaxFaqs.map((item, idx) => {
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

                {/* ── 8. JACKSONVILLE AEO / GEO & COMPETITOR STRATEGY + VISUAL #5 */}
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
                                DUVAL COUNTY AI SEARCH &amp; KEYWORD STRATEGY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                Outranking First Coast Directories &amp; Winning Jacksonville AI Search
                            </h2>
                            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
                                Jacksonville spans more land area than any other city in the contiguous United States, yet most local service websites still rely on a single thin homepage. Competitors that dominate Duval County Map Packs combine fast mobile speed, clean St. Johns River corridor pages, and consistent Florida directory citations.
                            </p>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, marginBottom: '1rem' }}>
                                Our Jacksonville keyword blueprint balances high-volume terms like &ldquo;Jacksonville FL SEO&rdquo; and &ldquo;best local SEO Jacksonville&rdquo; with lower-competition neighborhood modifiers across San Marco, Mandarin, Southside, Ponte Vedra, and Jacksonville Beach. That dual approach captures urgent local phone calls quickly while steadily building First Coast domain authority.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                We also structure concise answer-first blocks and validated LocalBusiness + FAQPage schema so Google AI Overviews, ChatGPT, and Perplexity verify your Jacksonville address, specialties, and 4.8★+ reviews before recommending providers to First Coast residents.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                When we audit competing Jacksonville websites across home services, medical clinics, legal practices, and marine or commercial trades, the biggest missed opportunity is almost always fragmented geographic signals. Many local businesses have strong reputations offline, yet their Google Business Profile categories are incomplete, their mobile pages load slowly along coastal cellular networks, and their directory citations conflict between Jacksonville, Jacksonville Beach, and St. Johns County records.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Fixing those technical and citation foundations—paired with genuinely helpful neighborhood copy and ethical review workflows—unlocks steady top-three Map Pack calls across Downtown, Southside, Mandarin, Riverside, and the Beaches without paying inflated ad clicks. Every month includes clear Search Console and call-tracking reporting with zero long-term contracts.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                In addition, we monitor Duval County Map Pack competitors for keyword-stuffed fake business names and virtual-office violations—submitting documented redressal requests so legitimate Jacksonville companies earn fair top-three visibility. Combined with fast mobile Core Web Vitals and structured LocalBusiness schema, your website becomes a reliable lead-generation asset across the entire First Coast.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Request your free Jacksonville SEO audit today to review your current Duval County visibility, citation accuracy, and a prioritized 90-day growth plan tailored to your exact service areas.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                From San Marco and Riverside to Mandarin, Southside, and Jacksonville Beach, every technical fix, local citation, and service page we ship is built to earn durable page-one rankings, AI search recommendations, and consistent First Coast phone calls without relying on expensive paid ads.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Rather than handing your Duval County account to a generic national agency template, you work directly with a dedicated local SEO specialist who monitors your 7x7 Map Pack geo-grid, removes spam competitor listings, optimizes Core Web Vitals, and crafts persuasive, human-written local content tailored to Northeast Florida buyers.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Every action is tracked against real phone calls, direction requests, and qualified quote submissions—giving your Jacksonville business a measurable, compounding return on investment.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Whether you operate a single clinic in San Marco, a home-service fleet covering Mandarin and Southside, or a multi-location brand stretching out to Ponte Vedra and Amelia Island, consistent First Coast SEO builds lasting organic authority that outlasts paid ad budgets.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                By uniting clean technical Core Web Vitals, Duval County citation hygiene, and AI-ready structured schema, your Jacksonville website turns local intent into steady phone calls and booked estimates year-round.
                            </p>
                        </div>

                        {/* Visual #5: Jacksonville First Coast Keyword & AI Matrix SVG */}
                        <div>
                            <svg viewBox="0 0 400 185" role="img" aria-label="Jacksonville FL Keyword and AI Search Matrix" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}>
                                <rect x="0" y="0" width="400" height="185" rx="6" fill="#0d1b2a" />
                                <text x="18" y="26" fill="#06b6d4" fontSize="10" fontWeight="800">JACKSONVILLE KEYWORD &amp; AI VISIBILITY MATRIX</text>
                                <rect x="18" y="42" width="364" height="36" rx="4" fill="#1b263b" />
                                <text x="28" y="64" fill="#ffffff" fontSize="10" fontWeight="700">High-Volume Duval Core: Jacksonville FL SEO &amp; Maps</text>
                                <rect x="18" y="88" width="364" height="36" rx="4" fill="#1b263b" />
                                <text x="28" y="110" fill="#10b981" fontSize="10" fontWeight="700">Fast-Win Corridors: Mandarin, Beaches &amp; San Marco</text>
                                <rect x="18" y="134" width="364" height="36" rx="4" fill="#1b263b" />
                                <text x="28" y="156" fill="#38bdf8" fontSize="10" fontWeight="700">AEO / GEO Clarity: AI Overviews &amp; Voice Queries</text>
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
                                READY TO RANK IN JACKSONVILLE, FL?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Claim Top-Three Map Pack Visibility Across Duval County
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free Jacksonville SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, Duval County competition, and a practical 90-day plan to win more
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
                            Request Free Jacksonville Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default JacksonvilleSEO;
