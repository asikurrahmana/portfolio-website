import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface ManhattanSEOProps {
    theme: 'light' | 'dark';
}

const whyManhattanSeoMatters = [
    {
        num: '01',
        title: 'Compete Block by Block in High-Density Zip Codes',
        desc: 'In Manhattan, dozens of competing clinics, law offices, boutiques, and service companies often share a single ten-block radius. Winning a top-three Google Maps spot ensures professionals and residents call your office before ever scrolling past the fold.',
    },
    {
        num: '02',
        title: 'Escape $50–$110+ Midtown & FiDi Google Ads Clicks',
        desc: 'Paid search auctions in Manhattan are among the costliest anywhere. Law firms, dental practices, cosmetic clinics, and B2B vendors regularly pay steep per-click fees just to stay visible. Building organic rankings through white-hat SEO services in Manhattan creates steady inbound demand without paying for every click.',
    },
    {
        num: '03',
        title: 'Capture Neighborhood-First Mobile Searches',
        desc: 'Manhattanites rarely search broadly when they need a service nearby. They search by avenue, cross-street, or neighborhood—such as Midtown East, SoHo, Tribeca, Chelsea, Flatiron, or the Upper East Side. Structuring your site around real neighborhood intent puts your brand right where buyers look.',
    },
    {
        num: '04',
        title: 'Convert Commuters & Walk-In Shoppers Between Meetings',
        desc: 'Millions of residents, commuters, and visitors search on their phones while walking between subway stations and office towers. A tuned Google Business Profile with accurate suite details, real interior photos, and fast click-to-call buttons turns quick mobile searches into booked appointments.',
    },
    {
        num: '05',
        title: 'Build Instant Credibility With Selective Manhattan Clients',
        desc: 'Decision-makers in Manhattan check reviews, credentials, and page speed in seconds before reaching out. A crisp, fast-loading website paired with consistent directory records and authentic 5-star feedback builds immediate trust over generic aggregator listings.',
    },
    {
        num: '06',
        title: 'Stay Visible in Google AI Overviews & Voice Queries',
        desc: 'More local professionals now ask conversational questions in Google AI Overviews and mobile assistants before choosing a vendor. Clear service copy, structured JSON-LD schema, and verified Manhattan citations help search engines recommend your business accurately.',
    },
];

const manhattanKeywordResearch = [
    { keyword: 'SEO services Manhattan', intent: 'Commercial / Hire SEO', competition: 'High', targetPage: 'Main Manhattan SEO Page' },
    { keyword: 'Manhattan local SEO', intent: 'Commercial / Map Pack', competition: 'Medium–High', targetPage: 'Maps & Neighborhood SEO' },
    { keyword: 'Manhattan SEO company', intent: 'Vendor Comparison', competition: 'High', targetPage: 'Case Studies & Proof' },
    { keyword: 'SEO consultant Manhattan', intent: 'High-Intent Buyer', competition: 'Medium', targetPage: 'Audit & Consultation Page' },
    { keyword: 'Midtown Manhattan SEO services', intent: 'Neighborhood-Specific', competition: 'Low–Medium', targetPage: 'Midtown & Commercial SEO' },
    { keyword: 'SoHo & Tribeca local SEO', intent: 'Neighborhood-Specific', competition: 'Low', targetPage: 'Downtown Retail & Studio SEO' },
    { keyword: 'Financial District SEO services', intent: 'B2B & Legal / Finance', competition: 'Low–Medium', targetPage: 'FiDi Professional Services SEO' },
    { keyword: 'Upper East Side local SEO', intent: 'Medical & Boutique', competition: 'Low', targetPage: 'UES Clinic & Local SEO' },
    { keyword: 'Google Business Profile optimization Manhattan', intent: 'Solution / Map Pack', competition: 'Low–Medium', targetPage: 'Manhattan GBP Management' },
    { keyword: 'small business SEO Manhattan', intent: 'Commercial / SMB', competition: 'Medium', targetPage: 'Manhattan SMB Growth' },
    { keyword: 'technical SEO services Manhattan', intent: 'Technical / Speed', competition: 'Low', targetPage: 'Core Web Vitals & Crawl Fixes' },
    { keyword: 'white-hat link building Manhattan', intent: 'Authority / Off-Page', competition: 'Low', targetPage: 'Digital PR & NYC Links' },
];

const manhattanDistricts = [
    {
        district: 'Midtown & Flatiron',
        areas: 'Midtown East, Midtown West, Hudson Yards, Flatiron, NoMad, Murray Hill, Gramercy',
        focus: 'Intense B2B, agency, dental, and commercial suite Map Pack competition—requiring crisp category alignment, suite-accurate NAP, and steady review velocity.',
    },
    {
        district: 'Downtown & Financial District',
        areas: 'Financial District, SoHo, Tribeca, West Village, Greenwich Village, Lower East Side, Chinatown',
        focus: 'Legal, financial, boutique retail, and hospitality search visibility—pairing fast mobile pages with neighborhood-level local trust signals.',
    },
    {
        district: 'Uptown & Harlem',
        areas: 'Upper East Side, Upper West Side, Morningside Heights, Central Harlem, Washington Heights',
        focus: 'Medical practices, residential home services, fitness studios, and family clinics—capturing high-intent "near me" searches along major avenues.',
    },
];

const manhattanDeliverables = [
    {
        num: '01',
        title: 'Manhattan Google Business Profile & Suite-Level Tuning',
        desc: 'Configuring primary and secondary categories, verifying commercial suite numbers without duplicate conflicts, publishing local updates, adding real office or storefront photos, and building a guideline-safe review workflow.',
    },
    {
        num: '02',
        title: 'Neighborhood & Service Pages Without Doorway Spam',
        desc: 'Writing distinct, genuinely helpful pages for your core services and Manhattan neighborhoods—reflecting real street-level logistics, transit proximity, and client expectations instead of thin copy-pasted templates.',
    },
    {
        num: '03',
        title: 'On-Page SEO for High-Intent Manhattan Queries',
        desc: 'Structuring clear H1–H3 headings, concise title tags, persuasive meta descriptions, and internal link paths that guide busy Manhattan visitors directly to your consultation form or phone line.',
    },
    {
        num: '04',
        title: 'Manhattan Citations & Suite NAP Cleanup',
        desc: 'Auditing and fixing mismatched suite numbers, old office lines, and duplicate listings across Apple Maps, Bing Places, Yelp, BBB, and New York business directories so search engines trust your address.',
    },
    {
        num: '05',
        title: 'Technical SEO, Mobile Speed & Schema',
        desc: 'Resolving crawl bottlenecks, heavy mobile scripts, and canonical issues while adding LocalBusiness, Service, and FAQPage JSON-LD schema so Google reads your Manhattan business profile accurately.',
    },
    {
        num: '06',
        title: 'White-Hat NYC Digital PR & Local Backlinks',
        desc: 'Earning real editorial links from Manhattan business associations, New York trade publications, neighborhood blogs, and local partners to strengthen domain authority safely.',
    },
];

const manhattanRoadmap = [
    {
        period: 'MONTH 1 • AUDIT & SYNC',
        title: 'Manhattan Technical Audit, GBP Fixes & Suite Citations',
        points: [
            'Complete website crawl, mobile Core Web Vitals check, and conversion review',
            'Google Business Profile category, suite, and Q&A optimization for Manhattan',
            'Cleaning duplicate listings and mismatched suite/phone citations across directories',
            'Mapping neighborhood and service keywords to high-intent landing pages',
        ],
    },
    {
        period: 'MONTH 2 • CONTENT & ON-PAGE',
        title: 'Service Pages, Neighborhood Copy & Schema Rollout',
        points: [
            'Rewriting core service pages around natural Manhattan buyer intent',
            'Publishing original Midtown, Downtown, and Uptown service-area pages',
            'Implementing LocalBusiness, Service, and FAQPage JSON-LD structured data',
            'Launching a simple post-appointment review workflow for steady 5-star growth',
        ],
    },
    {
        period: 'MONTH 3–4 • AUTHORITY & LEADS',
        title: 'Local NYC Backlinks & Map Pack Expansion',
        points: [
            'Building white-hat links from New York community and industry publications',
            'Tracking organic phone calls, form submissions, and Map Pack grid rankings',
            'Refining call-to-action placement to lift booked consultations per visit',
            'Expanding keyword reach across adjacent neighborhoods and boroughs',
        ],
    },
];

const manhattanFaqs = [
    {
        id: '01',
        q: 'How long does it take to rank in Manhattan with local SEO?',
        a: 'Because Manhattan is one of the densest search markets in the country, Google Business Profile tuning and citation cleanup typically lift Maps visibility and calls within 30 to 60 days. Competitive Page-1 organic rankings for Midtown, SoHo, or island-wide Manhattan keywords build steadily over 90 to 150 days.',
    },
    {
        id: '02',
        q: 'Can a small business in Manhattan outrank big national brands on Google Maps?',
        a: 'Yes. Google Maps heavily weights local proximity, accurate category selection, consistent suite citations, and authentic customer reviews. A focused Manhattan business with strong local signals regularly outranks larger national brands within its immediate neighborhood radius.',
    },
    {
        id: '03',
        q: 'How do you handle shared office buildings and suite numbers in Manhattan?',
        a: 'Shared commercial towers in Midtown and the Financial District often cause Google Business Profile conflicts if multiple firms list identical addresses poorly. We follow strict Google guidelines for suite formatting, distinct phone numbers, and verification to keep your listing compliant.',
    },
    {
        id: '04',
        q: 'Should we create separate pages for every Manhattan neighborhood?',
        a: 'Only when your business genuinely serves those neighborhoods and each page provides real, distinct value. We avoid thin, repetitive templates that only swap neighborhood names, because Google filters doorway pages.',
    },
    {
        id: '05',
        q: 'Why invest in Manhattan SEO instead of running Google Ads alone?',
        a: 'Manhattan paid clicks can easily exceed $50 to $110+ in legal, medical, and home-service categories, and calls stop the day you pause your budget. Organic SEO builds lasting visibility in Google Maps and Page 1 that lowers your cost per lead over time.',
    },
    {
        id: '06',
        q: 'How do we measure ROI from Manhattan SEO services?',
        a: 'We track click-to-call taps, quote and consultation forms in GA4, Google Business Profile call and direction insights, and keyword rankings across your target Manhattan zip codes every month.',
    },
];

const ManhattanSEO: React.FC<ManhattanSEOProps> = ({ theme }) => {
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
                        item: 'https://www.localseoexpertpro.com/locations',
                    },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: 'SEO Services in Manhattan',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-manhattan',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-manhattan#service',
                name: 'SEO Services in Manhattan',
                serviceType: 'Local SEO & Search Engine Optimization in Manhattan, New York',
                areaServed: {
                    '@type': 'Place',
                    name: 'Manhattan, New York',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-manhattan',
                description:
                    'Grow local leads with white-hat SEO services in Manhattan. Rank #1 in Google Maps 3-Pack and organic search across Midtown, SoHo, Chelsea, and FiDi today.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: manhattanFaqs.map((f) => ({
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
                <title>SEO Services in Manhattan | Rank #1 in NYC Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in Manhattan. Rank #1 in Google Maps 3-Pack and organic search across Midtown, SoHo, Chelsea, and FiDi today."
                />
                <meta
                    name="keywords"
                    content="SEO services Manhattan, Manhattan local SEO, Manhattan SEO company, SEO consultant Manhattan, Midtown SEO services, SoHo local SEO, Financial District SEO, Upper East Side SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-manhattan" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-manhattan" />
                <meta property="og:title" content="SEO Services in Manhattan | Rank #1 in NYC Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in Manhattan. Rank #1 in Google Maps 3-Pack and organic search across Midtown, SoHo, Chelsea, and FiDi today."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in Manhattan | Rank #1 in NYC Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in Manhattan. Rank #1 in Google Maps 3-Pack and organic search across Midtown, SoHo, Chelsea, and FiDi today."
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
                                    MANHATTAN SEARCH &amp; MAP PACK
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
                                SEO Services in Manhattan Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Block-Level Dominance.</span>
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
                                Standing out in Manhattan requires sharp neighborhood precision—not generic agency
                                checklists. Our white-hat <strong>SEO services in Manhattan</strong> help local offices,
                                clinics, studios, and service providers win the <strong>Google Maps 3-Pack</strong> and
                                Page-1 organic rankings across Midtown, SoHo, Chelsea, Tribeca, the Financial District,
                                and Uptown so steady client calls come straight to your team.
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
                                    Get a Free Manhattan Audit ↗
                                </Link>
                                <a
                                    href="#manhattan-keywords"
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
                                    See Manhattan Keywords ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: Manhattan Zip-Code & Avenue Growth Dashboard */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#111111',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.25rem',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    MANHATTAN ORGANIC &amp; MAPS GROWTH
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>MIDTOWN TO FIDI</span>
                            </div>

                            <svg
                                viewBox="0 0 420 175"
                                role="img"
                                aria-label="Manhattan SEO growth chart showing rising organic calls across Midtown, Downtown, and Uptown"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="420" height="175" rx="6" fill="#1a1a1a" />
                                <line x1="24" y1="140" x2="396" y2="140" stroke="rgba(255,255,255,0.12)" />
                                <path
                                    d="M 28 132 C 100 122, 168 96, 235 66 C 300 38, 348 26, 392 18"
                                    fill="none"
                                    stroke="#10b981"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <circle cx="28" cy="132" r="4" fill="#ff4212" />
                                <circle cx="168" cy="96" r="4" fill="#ff4212" />
                                <circle cx="300" cy="38" r="4" fill="#ff4212" />
                                <circle cx="392" cy="18" r="5" fill="#10b981" />
                                <text x="28" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">DOWNTOWN</text>
                                <text x="182" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">MIDTOWN</text>
                                <text x="332" y="160" fill="#10b981" fontSize="10" fontWeight="700">UPTOWN</text>
                            </svg>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                                {[
                                    { val: '#1–3', label: 'NYC Map Pack' },
                                    { val: '+325%', label: 'Organic Calls' },
                                    { val: '0%', label: 'Ad Click Waste' },
                                ].map((m) => (
                                    <div key={m.label} style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '0.75rem' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ff4212' }}>{m.val}</div>
                                        <div style={{ fontSize: '11px', opacity: 0.72 }}>{m.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHY MANHATTAN BUSINESSES NEED LOCAL SEO + VISUAL #2 ──── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY MANHATTAN SEARCH IS UNIQUE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why Manhattan Companies Invest in Organic SEO Over Steep Paid Clicks
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Search competition in Manhattan is packed into tight vertical corridors. Whether a
                                prospective client is searching from a Midtown office tower or a Chelsea loft, they
                                evaluate top Google Maps listings and Page-1 results in seconds. Here is why{' '}
                                <strong>Manhattan local SEO</strong> delivers stronger long-term margins:
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {whyManhattanSeoMatters.map((item) => (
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
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Visual #2: Manhattan Before vs. After 120 Days */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    MANHATTAN SEO: BEFORE VS. AFTER 120 DAYS
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>MIDTOWN, SOHO &amp; FIDI BENCHMARK</span>
                            </div>
                            <svg
                                viewBox="0 0 820 155"
                                role="img"
                                aria-label="Before and after Manhattan SEO comparison showing Page 4 to Page 1 and #1 Map Pack growth"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="155" rx="6" fill="#1a1a1a" />
                                <rect x="20" y="20" width="375" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="38" y="46" fill="#ef4444" fontSize="11" fontWeight="800">BEFORE MANHATTAN SEO (DAY 0)</text>
                                <text x="38" y="72" fill="#ffffff" fontSize="14" fontWeight="700">Page 4 Rankings • Buried in Maps</text>
                                <text x="38" y="96" fill="rgba(255,255,255,0.65)" fontSize="11">$50–$110/click paid ad burn</text>
                                <text x="38" y="116" fill="rgba(255,255,255,0.65)" fontSize="11">Conflicting suite numbers across directories</text>

                                <rect x="425" y="20" width="375" height="115" rx="5" fill="#19211d" stroke="#10b981" strokeWidth="1.5" />
                                <text x="443" y="46" fill="#10b981" fontSize="11" fontWeight="800">AFTER MANHATTAN SEO (MONTH 4)</text>
                                <text x="443" y="72" fill="#ffffff" fontSize="14" fontWeight="700">#1 NYC Maps 3-Pack • Page 1 Organic</text>
                                <text x="443" y="96" fill="rgba(255,255,255,0.8)" fontSize="11">+325% Direct Calls &amp; Consultations</text>
                                <text x="443" y="116" fill="#ff4212" fontSize="11" fontWeight="700">Suite-Synced Citations &amp; 4.9★ Reviews</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 3. MANHATTAN KEYWORD RESEARCH + VISUAL #3 ───────────────── */}
                <section
                    id="manhattan-keywords"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                MANHATTAN SEARCH INTENT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                What Manhattan Business Owners Search When Hiring SEO Help
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Rather than repeating a single keyword awkwardly, we map natural Manhattan search
                                queries—covering neighborhood modifiers, service deliverables, and local Maps queries—to
                                focused pages that satisfy buyer intent:
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Manhattan Keyword</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Search Intent</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Competition</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Page Focus</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {manhattanKeywordResearch.map((row) => (
                                        <tr key={row.keyword} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 700 }}>{row.keyword}</td>
                                            <td style={{ padding: '0.95rem 1rem', opacity: 0.8 }}>{row.intent}</td>
                                            <td style={{ padding: '0.95rem 1rem', color: 'var(--accent-color)', fontWeight: 700 }}>{row.competition}</td>
                                            <td style={{ padding: '0.95rem 1rem', opacity: 0.8 }}>{row.targetPage}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Visual #3: Manhattan Search-to-Lead Funnel */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    MANHATTAN BUYER SEARCH FUNNEL
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>NEIGHBORHOOD QUERY TO CONSULTATION</span>
                            </div>
                            <svg
                                viewBox="0 0 820 135"
                                role="img"
                                aria-label="Manhattan buyer search funnel from neighborhood queries to Maps 3-Pack and booked consultations"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="10" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="97" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Neighborhood Queries</text>
                                <text x="97" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Midtown, SoHo, Chelsea, FiDi</text>

                                <line x1="185" y1="67" x2="220" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="220" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="#ff4212" />
                                <text x="307" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">NYC Maps 3-Pack</text>
                                <text x="307" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">GBP + Suite-Synced Pages</text>

                                <line x1="395" y1="67" x2="430" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="430" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="517" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Citations &amp; Reviews</text>
                                <text x="517" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Instant Client Confidence</text>

                                <line x1="605" y1="67" x2="640" y2="67" stroke="#10b981" strokeWidth="2" />

                                <rect x="640" y="22" width="170" height="90" rx="6" fill="#1e1e1e" stroke="#10b981" />
                                <text x="725" y="56" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Booked Leads</text>
                                <text x="725" y="76" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">Direct Calls &amp; Forms</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 4. MANHATTAN DISTRICTS & NEIGHBORHOODS + VISUAL #4 ──────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            DOWNTOWN, MIDTOWN &amp; UPTOWN
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                            Tailored SEO Across Every Manhattan District
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Search habits in the Financial District differ sharply from residential neighborhoods on the
                            Upper West Side. We connect your{' '}
                            <Link to="/seo-services-in-new-york" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                New York SEO strategy
                            </Link>{' '}
                            and{' '}
                            <Link to="/locations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA search plan
                            </Link>{' '}
                            to each Manhattan corridor:
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
                            gap: '1.25rem',
                            marginBottom: '2.5rem',
                        }}
                    >
                        {manhattanDistricts.map((item) => (
                            <div
                                key={item.district}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.6rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.65rem',
                                }}
                            >
                                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--accent-color)', margin: 0 }}>
                                    {item.district}
                                </h3>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                    {item.areas}
                                </p>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                    {item.focus}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: Priority Manhattan Neighborhood Map Pack Grid */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#141414',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                        }}
                    >
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212', display: 'block', marginBottom: '1rem' }}>
                            PRIORITY MANHATTAN NEIGHBORHOOD MAP PACK COVERAGE
                        </span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                            {[
                                { name: 'Midtown & Flatiron', rank: 'TOP 3 TARGET' },
                                { name: 'Financial District', rank: 'TOP 3 TARGET' },
                                { name: 'SoHo & Tribeca', rank: 'TOP 3 TARGET' },
                                { name: 'Chelsea & NoMad', rank: 'TOP 3 TARGET' },
                                { name: 'Upper East Side', rank: 'TOP 3 TARGET' },
                                { name: 'Upper West Side', rank: 'TOP 3 TARGET' },
                            ].map((n) => (
                                <div key={n.name} style={{ border: '1px solid rgba(255,255,255,0.14)', padding: '0.95rem', backgroundColor: '#1a1a1a' }}>
                                    <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>{n.name}</div>
                                    <div style={{ fontSize: '10px', fontWeight: 800, color: '#10b981', marginTop: '0.3rem' }}>{n.rank}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. CORE DELIVERABLES + VISUAL #5 ────────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHAT WE EXECUTE FOR MANHATTAN BRANDS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Deliverables in Every Manhattan SEO Campaign
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Combining{' '}
                                <Link to="/local-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Local SEO
                                </Link>
                                ,{' '}
                                <Link to="/google-business-profile-optimization" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Google Business Profile management
                                </Link>
                                ,{' '}
                                <Link to="/local-citations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Local Citations
                                </Link>
                                , and{' '}
                                <Link to="/technical-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Technical SEO
                                </Link>{' '}
                                tailored to Manhattan’s high-competition search environment.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {manhattanDeliverables.map((item) => (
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

                        {/* Visual #5: Manhattan Trust & Suite Citation Card */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                                alignItems: 'center',
                            }}
                        >
                            <div>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    MANHATTAN TRUST SIGNALS
                                </span>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                    Suite-Accurate Citations &amp; Local Ranking Signals
                                </h3>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                                    Exact street and suite Name, Address, and Phone records across New York directories,
                                    steady 5-star reviews, and clean GBP categories signal credibility to both Google
                                    and Manhattan buyers.
                                </p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { label: 'Suite-Level NAP Sync', status: 'VERIFIED' },
                                    { label: 'Manhattan GBP Categories', status: 'OPTIMIZED' },
                                    { label: 'Client Review Velocity', status: '4.9★ AVG' },
                                    { label: 'Mobile Speed & Schema', status: 'PASSING' },
                                ].map((box) => (
                                    <div key={box.label} style={{ border: '1px solid rgba(255,255,255,0.12)', padding: '0.9rem', backgroundColor: '#1a1a1a' }}>
                                        <div style={{ fontSize: '12px', fontWeight: 700 }}>{box.label}</div>
                                        <div style={{ fontSize: '10px', fontWeight: 800, color: '#10b981', marginTop: '0.25rem' }}>{box.status}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 6. 90-120 DAY MANHATTAN SEO ROADMAP ─────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEP-BY-STEP MANHATTAN EXECUTION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How Your Manhattan Rankings Grow in 90–120 Days
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {manhattanRoadmap.map((phase) => (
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
                                <h3 style={{ fontSize: '1.18rem', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                    {phase.title}
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.92rem', lineHeight: 1.6, opacity: 0.82 }}>
                                    {phase.points.map((pt) => (
                                        <li key={pt}>{pt}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── 6.5 GOOGLE HELPFUL CONTENT & MANHATTAN INTENT ───────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            BUILT FOR MANHATTAN BUYER INTENT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            What Separates Top-Ranking Manhattan Pages From Thin Templates
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies pitch Manhattan businesses on automated directory blasts or repetitive
                            neighborhood pages that swap only a street name or zip code. Google’s helpful-content and
                            spam systems routinely filter out those shortcuts, leaving companies stuck on Page 3.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Durable visibility in Manhattan comes from matching how busy local buyers actually evaluate
                            a service. A prospect in SoHo or Midtown checks your service scope, recent reviews, mobile
                            speed, and contact options within seconds. When your pages answer real questions clearly and
                            back every claim with verified citations, Google rewards your business with lasting Page-1
                            rankings.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical fix, content update, and local link is tracked transparently inside Google
                            Search Console and GA4—so you see exact neighborhood call growth and consultation requests
                            every month.
                        </p>
                    </div>
                </section>

                {/* ── 7. MANHATTAN SEO FAQ ────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Manhattan SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {manhattanFaqs.map((item, idx) => {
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

                {/* ── 8. CTA BANNER ───────────────────────────────────────────── */}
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
                                READY TO RANK IN MANHATTAN?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Turn Manhattan Searches Into Steady Calls &amp; Leads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free Manhattan SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, neighborhood competition, and a practical 90-day plan to win
                                more local clients.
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
                            Request Free Manhattan Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default ManhattanSEO;
