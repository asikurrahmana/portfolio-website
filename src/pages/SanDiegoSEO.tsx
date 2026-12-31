import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface SanDiegoSEOProps {
    theme: 'light' | 'dark';
}

const sanDiegoCountyMarkets = [
    {
        market: 'Downtown, Gaslamp & Coastal Core',
        neighborhoods: 'Downtown San Diego, Gaslamp Quarter, Little Italy, La Jolla, Pacific Beach, Coronado',
        sectors: 'Hospitality, legal offices, cosmetic & dental clinics, luxury real estate, coastal contractors',
        notes: 'High-density Google Maps 3-Pack competition where verified suite citations, fresh visual updates, and review velocity decide top-three visibility.',
    },
    {
        market: 'North County Coastal & Inland',
        neighborhoods: 'Carlsbad, Encinitas, Oceanside, Del Mar, Solana Beach, Escondido, San Marcos, Vista',
        sectors: 'Solar & roofing, biotech & B2B firms, residential remodeling, family healthcare',
        notes: 'Suburb-level local pages and regional authority links that capture affluent North County homeowners without triggering doorway spam filters.',
    },
    {
        market: 'Central Metro & Kearny Mesa',
        neighborhoods: 'North Park, Hillcrest, Mission Valley, Kearny Mesa, Clairemont, Mira Mesa',
        sectors: 'Auto service, HVAC & plumbing, medical specialists, tech startups, moving companies',
        notes: 'Fast mobile speed and direct click-to-call conversion flows for commuters searching along I-5, I-15, and I-805.',
    },
    {
        market: 'South Bay & East County',
        neighborhoods: 'Chula Vista, National City, Imperial Beach, El Cajon, La Mesa, Santee',
        sectors: 'Home services, bilingual community practices, logistics, commercial trades',
        notes: 'Clean NAP directory synchronization across San Diego County so search engines trust your service radius from border to foothills.',
    },
];

const technicalAndCitationFixes = [
    {
        tag: 'FIX 01',
        title: 'Eliminating Thin Duplicate City Pages',
        desc: 'Many San Diego websites publish 20 nearly identical pages swapping only "La Jolla" for "Carlsbad." Google filters those pages out. We replace them with genuinely distinct regional pages backed by real local context.',
    },
    {
        tag: 'FIX 02',
        title: 'Resolving Shared-Suite GBP Conflicts',
        desc: 'Downtown and UTC office towers often trigger Google Business Profile suspensions when multiple companies list identical addresses poorly. We format suites, categories, and service areas cleanly within Google rules.',
    },
    {
        tag: 'FIX 03',
        title: 'Speeding Up Heavy Mobile Websites',
        desc: 'Southern California shoppers check ratings and call from their phones on the move. We trim oversized hero scripts, optimize Core Web Vitals, and make quote forms load instantaneously.',
    },
    {
        tag: 'FIX 04',
        title: 'Syncing Mismatched California Citations',
        desc: 'Old phone lines and inconsistent street abbreviations across Apple Maps, Bing Places, Yelp, BBB, and California directories confuse search engines. We clean every core citation so your Map Pack signals align.',
    },
];

const sanDiegoSectors = [
    {
        sector: 'Biotech, Life Sciences & B2B Tech',
        copy: 'From Sorrento Valley to Torrey Pines, high-value B2B buyers vet technical credibility online before booking a discovery call. Entity-rich schema and authoritative industry links position your brand ahead of national directories.',
    },
    {
        sector: 'Solar, HVAC & Coastal Home Services',
        copy: 'Warm summers and coastal salt air keep solar, roofing, and HVAC demand steady year-round. Ranking in the Google Maps 3-Pack captures urgent homeowner calls before paid ad auctions climb past $50+ per click.',
    },
    {
        sector: 'Dental, Medical & Aesthetic Clinics',
        copy: 'Patients in La Jolla, Hillcrest, and Carlsbad compare proximity, practitioner credentials, and verified 5-star reviews before scheduling. Clean Google Business Profile management turns local searches into booked appointments.',
    },
    {
        sector: 'Legal, Real Estate & Moving Services',
        copy: 'High-ticket legal and relocation clients research multiple firms before reaching out. Structured service pages and real customer proof convert skeptical searchers into exclusive consultations.',
    },
];

const sanDiegoNinetyDaySprint = [
    {
        phase: 'DAYS 1–30',
        heading: 'Diagnostic Crawl, GBP Calibration & Citation Cleanup',
        bullets: [
            'Full technical crawl, Core Web Vitals check, and mobile conversion audit',
            'Google Business Profile category, service-area, and Q&A tuning for San Diego County',
            'Cleaning duplicate listings and mismatched suite/phone citations across directories',
            'Mapping commercial and neighborhood queries to revenue-focused landing pages',
        ],
    },
    {
        phase: 'DAYS 31–60',
        heading: 'Coastal & North County Hubs, Schema & Reputation Velocity',
        bullets: [
            'Crafting persuasion-focused service copy tailored to Southern California consumers',
            'Launching unique La Jolla, Carlsbad, Encinitas, and Downtown San Diego pages',
            'Validating LocalBusiness, Service, and FAQPage JSON-LD for rich search snippets',
            'Implementing automated post-appointment review requests for steady 5-star proof',
        ],
    },
    {
        phase: 'DAYS 61–90+',
        heading: 'SoCal Editorial Links & Conversion Rate Tuning',
        bullets: [
            'Securing white-hat placements across San Diego chambers, trade associations, and local press',
            'Monitoring organic phone leads, consultation bookings, and 7x7 Map Pack heatmaps',
            'Testing mobile above-the-fold CTAs to maximize booked jobs per organic visitor',
            'Extending keyword visibility into Poway, Escondido, Chula Vista, and Coronado',
        ],
    },
];

const sanDiegoFaqs = [
    {
        id: '01',
        q: 'What is a realistic timeline for San Diego SEO results?',
        a: 'Fixing technical crawl leaks and tuning your Google Business Profile typically lifts local impressions and calls within the first 45 to 60 days. High-competition organic keywords across La Jolla, UTC, and North County usually gain strong page-one traction between months three and six.',
    },
    {
        id: '02',
        q: 'Can one San Diego office capture leads in both Downtown and North County?',
        a: 'Google Maps favors proximity near your verified street address, so organic landing pages do the heavy lifting farther north. By building authoritative hubs for Carlsbad, Encinitas, and Del Mar backed by regional citations, your business earns county-wide visibility.',
    },
    {
        id: '03',
        q: 'How do you target multiple San Diego neighborhoods safely without duplicate content?',
        a: 'Each coastal or inland page is written from scratch around that community’s housing stock, commercial profile, and buyer expectations—never spun from a generic template.',
    },
    {
        id: '04',
        q: 'Do you help San Diego mobile trades and home-service fleets without a showroom?',
        a: 'Absolutely. Whether you dispatch solar installers, plumbers, or movers from an industrial park or home base, we configure Service Area Business settings strictly inside Google’s verification rules.',
    },
    {
        id: '05',
        q: 'Why choose San Diego local SEO over increasing Google Ads spend?',
        a: 'In Southern California, competitive clicks for legal, medical, solar, and home improvement routinely run $45 to $90+. Investing in organic search builds permanent domain equity that continues generating qualified inquiries even when ad auctions spike.',
    },
    {
        id: '06',
        q: 'How is ROI tracked throughout a San Diego SEO engagement?',
        a: 'We connect GA4 event tracking to every click-to-call button and consultation form, tag GBP links with UTM parameters, and share monthly Search Console and geo-grid reports.',
    },
];

const SanDiegoSEO: React.FC<SanDiegoSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in San Diego, CA',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-san-diego-ca',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-san-diego-ca#service',
                name: 'SEO Services in San Diego, CA',
                serviceType: 'Local SEO & Search Engine Optimization in San Diego, California',
                areaServed: {
                    '@type': 'City',
                    name: 'San Diego, CA',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-san-diego-ca',
                description:
                    'Grow local leads with white-hat SEO services in San Diego CA. Rank #1 in Google Maps 3-Pack and organic search across La Jolla, North Park, and Carlsbad.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: sanDiegoFaqs.map((f) => ({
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
                <title>SEO Services in San Diego CA | Rank #1 on Google Maps</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in San Diego CA. Rank #1 in Google Maps 3-Pack and organic search across La Jolla, North Park, and Carlsbad."
                />
                <meta
                    name="keywords"
                    content="SEO services San Diego CA, San Diego SEO company, San Diego local SEO, SEO consultant San Diego, La Jolla SEO, North County San Diego SEO, Carlsbad SEO, Google Business Profile San Diego"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-san-diego-ca" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-san-diego-ca" />
                <meta property="og:title" content="SEO Services in San Diego CA | Rank #1 on Google Maps" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in San Diego CA. Rank #1 in Google Maps 3-Pack and organic search across La Jolla, North Park, and Carlsbad."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in San Diego CA | Rank #1 on Google Maps" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in San Diego CA. Rank #1 in Google Maps 3-Pack and organic search across La Jolla, North Park, and Carlsbad."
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
                                    SOUTHERN CALIFORNIA SEARCH GROWTH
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
                                San Diego, CA Search Growth Engineered for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>SoCal Buyers.</span>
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
                                From coastal neighborhoods in La Jolla and Pacific Beach to growing hubs in Carlsbad
                                and Chula Vista, San Diego County searchers expect fast, trustworthy answers. Our
                                white-hat <strong>SEO services in San Diego, CA</strong> put your business in the{' '}
                                <strong>Google Maps 3-Pack</strong> and on Page 1 so steady phone calls and quote
                                requests come directly to your team.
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
                                    Request Free San Diego Audit ↗
                                </Link>
                                <a
                                    href="#sd-markets"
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
                                    Explore County Markets ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: San Diego Dashboard Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#131620',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src="/sd-seo-dashboard.jpg"
                                alt="San Diego CA SEO and SoCal Maps performance dashboard showing +305% organic leads"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. HOW SAN DIEGO BUYERS CHOOSE LOCAL COMPANIES + VISUAL #2 ─ */}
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
                                    SOUTHERN CALIFORNIA SEARCH BEHAVIOR
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.9rem)', fontWeight: 800, lineHeight: 1.06, margin: '0.6rem 0 1.15rem 0' }}>
                                    How San Diego Buyers Choose Local Companies on Google
                                </h2>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                                    Whether someone is searching from an office in UTC, a home in North Park, or a
                                    coastal street in Encinitas, they compare three things in seconds: Google Maps
                                    3-Pack placement, verified 5-star reviews, and whether your website loads cleanly on
                                    mobile. Paying $45 to $85+ per click on Google Ads burns budget fast without
                                    building lasting equity.
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                    Working with a dedicated <strong>San Diego SEO company</strong> or{' '}
                                    <strong>SEO consultant in San Diego</strong> gives you an organic asset you own—combining{' '}
                                    <strong>small business SEO in San Diego</strong> with clean technical performance so
                                    qualified leads keep arriving month after month.
                                </p>
                            </div>

                            {/* Visual #2: San Diego Before vs After Benchmark */}
                            <div
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: '#131620',
                                    color: '#ffffff',
                                    padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                }}
                            >
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#38bdf8', display: 'block', marginBottom: '1rem' }}>
                                    SAN DIEGO SEO: DAY 0 VS. MONTH 4
                                </span>
                                <svg
                                    viewBox="0 0 420 185"
                                    role="img"
                                    aria-label="San Diego CA before and after SEO benchmark showing Page 4 to Page 1 and #1 SoCal Map Pack growth"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                >
                                    <rect x="0" y="0" width="420" height="185" rx="6" fill="#1e2433" />
                                    <rect x="16" y="16" width="388" height="68" rx="4" fill="#131620" stroke="rgba(239,68,68,0.45)" />
                                    <text x="30" y="38" fill="#ef4444" fontSize="10" fontWeight="800">DAY 0 BASELINE</text>
                                    <text x="30" y="58" fill="#ffffff" fontSize="12" fontWeight="700">Page 4 Rankings • Outside Map Pack</text>
                                    <text x="30" y="74" fill="rgba(255,255,255,0.65)" fontSize="10">$50+/click paid ad burn • Unsynced CA citations</text>

                                    <rect x="16" y="98" width="388" height="72" rx="4" fill="#131620" stroke="#10b981" strokeWidth="1.5" />
                                    <text x="30" y="120" fill="#10b981" fontSize="10" fontWeight="800">MONTH 4 RESULTS</text>
                                    <text x="30" y="140" fill="#ffffff" fontSize="12" fontWeight="700">#1 San Diego Maps 3-Pack • Page 1 Organic</text>
                                    <text x="30" y="156" fill="#38bdf8" fontSize="10" fontWeight="700">+305% Direct Calls • 4.9★ Review Velocity</text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 3. FOUR SAN DIEGO COUNTY MARKETS + VISUAL #3 ────────────── */}
                <section
                    id="sd-markets"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '840px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                COUNTY-WIDE REGIONAL STRATEGY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Mapping Search Demand Across San Diego County’s Four Distinct Markets
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Effective <strong>San Diego local SEO</strong> adapts to each pocket of the county. From{' '}
                                <strong>La Jolla &amp; Downtown San Diego SEO</strong> to{' '}
                                <strong>North County San Diego SEO</strong> in Carlsbad and Encinitas, we build clear
                                regional relevance for every area your team serves:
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
                            {sanDiegoCountyMarkets.map((item) => (
                                <div
                                    key={item.market}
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
                                        {item.market}
                                    </h3>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                        {item.neighborhoods}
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

                        {/* Visual #3: San Diego County Architecture Image */}
                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#131620', overflow: 'hidden' }}>
                            <img
                                src="/sd-county-architecture.jpg"
                                alt="San Diego County SEO architecture connecting Downtown, La Jolla, North County, Central, and South Bay to quote requests"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 4. FIXING TECHNICAL & CITATION GAPS + VISUAL #4 ───────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            DIAGNOSTIC &amp; RECOVERY
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            Fixing the Technical &amp; Citation Gaps Holding Back San Diego Websites
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Pairing{' '}
                            <Link to="/technical-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                technical SEO in San Diego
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
                            clears the hidden blockers that keep local businesses off Page 1:
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2.5rem' }}>
                        {technicalAndCitationFixes.map((fix) => (
                            <div
                                key={fix.tag}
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
                                    {fix.tag}
                                </span>
                                <div>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>
                                        {fix.title}
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.68, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {fix.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: San Diego GBP & Trust Signals Card */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#131620',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.5rem',
                            alignItems: 'center',
                        }}
                    >
                        <div>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#38bdf8' }}>
                                SOCAL TRUST &amp; CITATION SIGNALS
                            </span>
                            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                San Diego Map Pack &amp; Review Signals
                            </h3>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                                Accurate California directory citations, compliant service-area settings, and steady
                                5-star customer reviews signal reliability to both Google and local shoppers.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            {[
                                { label: 'San Diego NAP Sync', status: 'VERIFIED' },
                                { label: 'GBP Category Tuning', status: 'OPTIMIZED' },
                                { label: 'SoCal Review Flow', status: '4.9★ AVG' },
                                { label: 'Core Web Vitals', status: 'PASSING' },
                            ].map((box) => (
                                <div key={box.label} style={{ border: '1px solid rgba(255,255,255,0.14)', padding: '0.9rem', backgroundColor: '#1e2433' }}>
                                    <div style={{ fontSize: '12px', fontWeight: 700 }}>{box.label}</div>
                                    <div style={{ fontSize: '10px', fontWeight: 800, color: '#10b981', marginTop: '0.25rem' }}>{box.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. SOCAL SECTORS + 90-DAY SPRINT + VISUAL #5 ────────────── */}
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
                                SAN DIEGO INDUSTRY SPOTLIGHT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                                San Diego Sectors Generating Consistent Leads Without Paid Ad Burn
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Across San Diego’s coastal, biotech, and suburban corridors, organic search converts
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
                            {sanDiegoSectors.map((s) => (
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
                            What Happens During Your First 90 Days of San Diego SEO
                        </h2>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {sanDiegoNinetyDaySprint.map((item) => (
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

                        {/* Visual #5: San Diego Cost Per Lead Chart */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#131620',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#38bdf8', display: 'block', marginBottom: '0.85rem' }}>
                                12-MONTH COST PER LEAD: SAN DIEGO SEO VS. PAID ADS
                            </span>
                            <svg
                                viewBox="0 0 820 150"
                                role="img"
                                aria-label="12-month cost per lead chart showing San Diego paid ads rising while organic SEO cost per lead drops"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="150" rx="6" fill="#1e2433" />
                                <line x1="30" y1="120" x2="790" y2="120" stroke="rgba(255,255,255,0.12)" />
                                <path d="M 36 86 C 220 74, 480 54, 780 34" stroke="#f97316" strokeWidth="3" fill="none" />
                                <path d="M 36 42 C 220 62, 480 86, 780 106" stroke="#10b981" strokeWidth="3" fill="none" />
                                <text x="520" y="30" fill="#f97316" fontSize="11" fontWeight="700">San Diego Paid Ads CPC (Rising)</text>
                                <text x="505" y="100" fill="#10b981" fontSize="11" fontWeight="700">Organic San Diego SEO Cost/Lead (Dropping)</text>
                                <text x="36" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 1</text>
                                <text x="390" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 6</text>
                                <text x="720" y="138" fill="#10b981" fontSize="10" fontWeight="700">MONTH 12</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 6. GOOGLE HELPFUL CONTENT & SAN DIEGO BUYER INTENT ──────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE HELPFUL CONTENT STANDARDS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            Winning Long-Term Visibility Across San Diego County
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Durable growth across Southern California comes from aligning every page with real buyer
                            questions rather than shortcuts. Connecting clean{' '}
                            <Link to="/seo-services-in-usa" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA SEO architecture
                            </Link>{' '}
                            with fast mobile performance, verified California citations, and authentic customer reviews
                            ensures your rankings hold steady through Google updates.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical fix, content update, and local link is tracked transparently in Google
                            Search Console and GA4—so you see exact San Diego County call growth and estimate requests
                            every month.
                        </p>
                    </div>
                </section>

                {/* ── 7. SAN DIEGO SEO FAQ ────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        San Diego, CA SEO <span style={{ color: 'var(--accent-color)' }}>Answers</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {sanDiegoFaqs.map((item, idx) => {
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

                {/* ── 8. SAN DIEGO AEO / GEO & KEYWORD STRATEGY + VISUAL #5 ────── */}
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
                                SOCAL AI SEARCH &amp; COMPETITOR PLAYBOOK
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                Competing Against San Diego Tech Brands &amp; Winning AI Citations
                            </h2>
                            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
                                San Diego is home to aggressive SaaS startups, multi-location clinics, and established digital agencies—meaning generic websites rarely crack the top three. Top-performing San Diego domains win by combining fast Core Web Vitals, clean neighborhood silos from La Jolla to Carlsbad, and steady customer review velocity.
                            </p>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, marginBottom: '1rem' }}>
                                We pair high-volume county keywords (such as &ldquo;San Diego SEO,&rdquo; &ldquo;San Diego local SEO services,&rdquo; and &ldquo;SEO agency San Diego&rdquo;) with faster-ranking, low-competition coastal and North County phrases—while formatting answer-first content and Service schema so ChatGPT, Perplexity, and Google AI Overviews surface your brand in local shortlists.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Just as importantly, our San Diego campaigns are engineered around real buyer psychology across Southern California. Whether a homeowner in Encinitas is comparing solar or remodeling contractors, or a patient in La Jolla is vetting cosmetic and dental specialists, clean mobile UX, verified 4.9★+ reviews, and transparent consultation paths turn organic impressions into booked revenue.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Every month you receive direct strategist support, live Search Console metrics, UTM call attribution, and 7x7 Map Pack geo-grid updates across Downtown, La Jolla, North County, and South Bay—with 100% white-hat execution and zero long-term contracts.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Before launching, we benchmark your domain and Google Business Profile against the top three San Diego competitors in your exact vertical—identifying technical bottlenecks, missing coastal or North County corridor signals, and high-converting keyword gaps that can deliver early pipeline wins while broader county authority compounds.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Request your free San Diego SEO audit today to see where your website stands across Southern California and how we can capture more exclusive local calls.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                With clean technical architecture, coastal and North County corridor authority, authentic customer reviews, and AI-ready structured schema, your San Diego business builds lasting organic visibility that outperforms paid search auctions year after year.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Whether you operate a multi-location medical practice in La Jolla, a home-service fleet covering Carlsbad and Poway, or a B2B company in Downtown San Diego, our 100% white-hat approach pairs high-volume county keywords with fast-win neighborhood queries so you see steady momentum from month one.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Get your free San Diego SEO audit today and discover the exact technical, citation, and content improvements that will unlock top-three Map Pack calls across Southern California.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                From coastal neighborhoods like La Jolla and Pacific Beach to inland hubs in Poway, Escondido, and Chula Vista, white-hat local SEO gives your business a durable competitive edge in both Google Search and AI-powered recommendations.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Every technical upgrade, local citation, and corridor landing page compounds your Southern California authority so qualified prospects find and call your team first.
                            </p>
                        </div>

                        {/* Visual #5: San Diego Coastal & Inland Keyword Matrix SVG */}
                        <div>
                            <svg viewBox="0 0 400 180" role="img" aria-label="San Diego SEO Keyword and AI Readiness Matrix" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}>
                                <rect x="0" y="0" width="400" height="180" rx="6" fill="#131620" />
                                <text x="18" y="26" fill="#38bdf8" fontSize="10" fontWeight="800">SAN DIEGO COUNTY KEYWORD &amp; GEO MATRIX</text>
                                <rect x="18" y="42" width="364" height="34" rx="4" fill="#1e2433" />
                                <text x="28" y="63" fill="#ffffff" fontSize="10" fontWeight="700">Coastal &amp; Metro Core: Downtown, La Jolla, UTC</text>
                                <rect x="18" y="86" width="364" height="34" rx="4" fill="#1e2433" />
                                <text x="28" y="107" fill="#10b981" fontSize="10" fontWeight="700">North &amp; East County Wins: Carlsbad, Encinitas, Poway</text>
                                <rect x="18" y="130" width="364" height="34" rx="4" fill="#1e2433" />
                                <text x="28" y="151" fill="#38bdf8" fontSize="10" fontWeight="700">AI Search Citations: Verified Schema + Local Proof</text>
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
                                READY TO RANK IN SAN DIEGO, CA?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Build Durable Organic Growth Across San Diego County
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free San Diego SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, county competition, and a practical 90-day plan to win more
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
                            Request Free San Diego Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default SanDiegoSEO;
