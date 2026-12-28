import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface QueensSEOProps {
    theme: 'light' | 'dark';
}

const whyQueensSeoMatters = [
    {
        num: '01',
        title: 'Stand Out Across Diverse Queens Neighborhoods',
        desc: 'Queens stretches from waterfront high-rises in Long Island City to busy commercial avenues in Flushing, Forest Hills, and Jamaica. Ranking in the top three Google Maps spots ensures local residents call your business before scrolling down to competitors.',
    },
    {
        num: '02',
        title: 'Stop Overpaying for Steep Metro Google Ads Clicks',
        desc: 'Paid search clicks in Queens frequently carry $25 to $75+ per-click costs for contractors, dental clinics, legal offices, and home service crews. Building organic visibility through white-hat SEO services in Queens creates steady inbound inquiries without paying for every click.',
    },
    {
        num: '03',
        title: 'Match How Locals Search by Neighborhood & Boulevard',
        desc: 'Residents in Queens rarely search generically when they need help nearby. They search by neighborhood or avenue—such as Astoria, Sunnyside, Jackson Heights, Bayside, or Queens Boulevard. Structuring your website around real neighborhood intent puts your brand where buyers look.',
    },
    {
        num: '04',
        title: 'Convert Mobile "Near Me" Searches Into Walk-Ins & Calls',
        desc: 'Commuters and families search on their phones along Steinway Street, Austin Street, Roosevelt Avenue, and Northern Boulevard. A tuned Google Business Profile with accurate hours, real storefront or team photos, and fast click-to-call buttons turns mobile searches into booked appointments.',
    },
    {
        num: '05',
        title: 'Build Immediate Trust With Selective Queens Homeowners',
        desc: 'Whether someone is hiring an HVAC technician in Bayside or a family dentist in Rego Park, they check reviews, credentials, and mobile speed before reaching out. Consistent directory listings and authentic 5-star feedback give local shoppers confidence to choose you first.',
    },
    {
        num: '06',
        title: 'Appear in Google AI Overviews & Local Recommendations',
        desc: 'More local residents now ask full questions in Google AI Overviews and voice assistants before selecting a provider. Clear service copy, structured schema markup, and trusted Queens citations help search engines recommend your business accurately.',
    },
];

const queensGrowthDrivers = [
    {
        title: 'Dedicated Queens SEO Company & Local Consultant',
        desc: 'Working with a hands-on SEO consultant in Queens means your website never gets pushed through generic templates. Whether you run a neighborhood practice or need small business SEO in Queens, every technical fix and page update targets local revenue.',
    },
    {
        title: 'Astoria, Long Island City & Western Queens Visibility',
        desc: 'From Astoria SEO services for hospitality, clinics, and local trades to Long Island City local SEO for B2B firms and studios, we structure each page around real neighborhood demand rather than broad, low-converting phrases.',
    },
    {
        title: 'Flushing, Forest Hills & Eastern Queens Coverage',
        desc: 'Our Flushing SEO services and Forest Hills local SEO strategies help medical offices, retail shops, and residential contractors win Google Maps 3-Pack calls across Central and Eastern Queens.',
    },
    {
        title: 'Google Business Profile Optimization Queens & Technical Speed',
        desc: 'Pairing Google Business Profile optimization in Queens with fast technical SEO services in Queens and white-hat link building keeps mobile pages responsive and builds lasting domain authority.',
    },
];

const queensCorridors = [
    {
        corridor: 'Western Queens',
        neighborhoods: 'Astoria, Long Island City, Sunnyside, Woodside',
        focus: 'High-volume dining, dental, fitness, B2B studio, and commuter Map Pack competition—requiring crisp category alignment and steady review velocity.',
    },
    {
        corridor: 'Central Queens',
        neighborhoods: 'Forest Hills, Rego Park, Jackson Heights, Elmhurst, Corona, Kew Gardens',
        focus: 'Residential home services, medical clinics, legal offices, and retail corridors—pairing fast mobile landing pages with street-accurate local trust signals.',
    },
    {
        corridor: 'Eastern & Southern Queens',
        neighborhoods: 'Flushing, Bayside, Fresh Meadows, Whitestone, Jamaica, Ozone Park, Howard Beach',
        focus: 'Clean NAP directory listings, neighborhood service-area pages, and direct click-to-call conversion flows for local trades and family practices.',
    },
];

const queensDeliverables = [
    {
        num: '01',
        title: 'Queens Google Business Profile & Map Pack Tuning',
        desc: 'Selecting accurate primary and secondary categories, configuring neighborhood service areas safely, publishing local updates, adding real storefront or crew photos, and building a guideline-safe review workflow.',
    },
    {
        num: '02',
        title: 'Neighborhood & Service Pages Without Doorway Spam',
        desc: 'Writing original, genuinely helpful pages for your core services and Queens neighborhoods—reflecting real local logistics and customer questions instead of publishing thin copy-pasted templates.',
    },
    {
        num: '03',
        title: 'On-Page SEO for Queens Search Intent',
        desc: 'Crafting clear H1–H3 headings, concise title tags, persuasive meta descriptions, and internal link paths that guide Queens visitors straight to your quote form or phone line.',
    },
    {
        num: '04',
        title: 'Queens Directory Citations & NAP Cleanup',
        desc: 'Auditing and fixing mismatched suite numbers, old phone lines, and duplicate listings across Apple Maps, Bing Places, Yelp, BBB, Angi, and Queens business directories so search engines trust your address.',
    },
    {
        num: '05',
        title: 'Technical SEO, Mobile Speed & Schema',
        desc: 'Resolving crawl bottlenecks, heavy mobile scripts, and canonical issues while adding LocalBusiness, Service, and FAQPage JSON-LD schema so Google reads your Queens footprint accurately.',
    },
    {
        num: '06',
        title: 'White-Hat Queens Digital PR & Local Backlinks',
        desc: 'Earning real editorial links from Queens chambers of commerce, neighborhood blogs, trade associations, and community partners to strengthen domain authority safely.',
    },
];

const queensRoadmap = [
    {
        period: 'MONTH 1 • AUDIT & SYNC',
        title: 'Queens Technical Audit, GBP Fixes & Citations',
        points: [
            'Complete website crawl, mobile Core Web Vitals check, and conversion review',
            'Google Business Profile category, service-area, and Q&A optimization for Queens',
            'Cleaning duplicate listings and mismatched suite/phone citations across directories',
            'Mapping neighborhood and service keywords to high-intent landing pages',
        ],
    },
    {
        period: 'MONTH 2 • CONTENT & ON-PAGE',
        title: 'Service Pages, Neighborhood Copy & Schema Rollout',
        points: [
            'Rewriting core service pages around natural Queens buyer intent',
            'Publishing original Western, Central, and Eastern Queens service-area pages',
            'Implementing LocalBusiness, Service, and FAQPage JSON-LD structured data',
            'Launching a simple post-service review workflow for steady 5-star growth',
        ],
    },
    {
        period: 'MONTH 3–4 • AUTHORITY & LEADS',
        title: 'Local Queens Backlinks & Map Pack Expansion',
        points: [
            'Building white-hat links from Queens community and industry publications',
            'Tracking organic phone calls, form submissions, and Map Pack grid rankings',
            'Refining call-to-action placement to lift booked estimates per visit',
            'Expanding keyword reach across adjacent Queens neighborhoods',
        ],
    },
];

const queensFaqs = [
    {
        id: '01',
        q: 'How long do SEO services in Queens take to generate more calls?',
        a: 'Most Queens businesses see early Google Maps visibility and call growth within 30 to 60 days after Google Business Profile tuning and citation cleanup. Competitive Page-1 organic rankings across Astoria, Flushing, or Forest Hills typically build steadily over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'Can a local business in Queens outrank big regional chains on Google Maps?',
        a: 'Yes. Google Maps heavily weights local proximity, accurate category selection, consistent Queens citations, and authentic customer reviews. An independent business with strong neighborhood signals regularly outranks larger chains within its service radius.',
    },
    {
        id: '03',
        q: 'Do you build separate pages for every Queens neighborhood?',
        a: 'Only when your business genuinely serves those neighborhoods and each page provides real, distinct value. We avoid thin, repetitive templates that only swap neighborhood names, because Google filters doorway pages.',
    },
    {
        id: '04',
        q: 'How do you handle service-area businesses in Queens without a storefront?',
        a: 'If you dispatch crews from a warehouse, studio, or home office without walk-in hours, we configure your Google Business Profile as a service-area business following Google guidelines so your listing stays compliant and avoids suspension.',
    },
    {
        id: '05',
        q: 'Why invest in Queens local SEO instead of running Google Ads alone?',
        a: 'Paid clicks in Queens can easily cost $25 to $75+ in competitive trades and professional services, and calls stop the moment you pause your ad budget. Organic SEO builds lasting visibility in Google Maps and Page 1 that lowers your cost per lead over time.',
    },
    {
        id: '06',
        q: 'How do we measure ROI from Queens SEO?',
        a: 'We track click-to-call taps, quote request forms in GA4, Google Business Profile call and direction insights, and keyword rankings across your target Queens zip codes every month.',
    },
];

const QueensSEO: React.FC<QueensSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in Queens',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-queens',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-queens#service',
                name: 'SEO Services in Queens',
                serviceType: 'Local SEO & Search Engine Optimization in Queens',
                areaServed: {
                    '@type': 'Place',
                    name: 'Queens',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-queens',
                description:
                    'Grow local leads with white-hat SEO services in Queens. Rank #1 in Google Maps 3-Pack and organic search across Astoria, Long Island City, and Flushing.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: queensFaqs.map((f) => ({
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
                <title>SEO Services in Queens | #1 on Google Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in Queens. Rank #1 in Google Maps 3-Pack and organic search across Astoria, Long Island City, and Flushing."
                />
                <meta
                    name="keywords"
                    content="SEO services Queens, Queens local SEO, Queens SEO company, SEO consultant Queens, Astoria SEO services, Long Island City SEO, Flushing SEO, Forest Hills local SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-queens" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-queens" />
                <meta property="og:title" content="SEO Services in Queens | #1 on Google Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in Queens. Rank #1 in Google Maps 3-Pack and organic search across Astoria, Long Island City, and Flushing."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in Queens | #1 on Google Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in Queens. Rank #1 in Google Maps 3-Pack and organic search across Astoria, Long Island City, and Flushing."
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
                                    QUEENS SEARCH &amp; MAP PACK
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
                                SEO Services in Queens Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Neighborhood Calls.</span>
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
                                Ranking across Queens takes genuine neighborhood precision—not cookie-cutter templates.
                                Our white-hat <strong>SEO services in Queens</strong> help local clinics, storefronts,
                                offices, and service crews win the <strong>Google Maps 3-Pack</strong> and Page-1
                                organic rankings across Astoria, Long Island City, Flushing, Forest Hills, and Bayside
                                so steady calls and quote requests come straight to your team.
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
                                    Get a Free Queens Audit ↗
                                </Link>
                                <a
                                    href="#queens-services"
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
                                    Explore Queens SEO ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: Queens Neighborhood Growth Dashboard */}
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
                                    QUEENS ORGANIC &amp; MAPS GROWTH
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>ALL QUEENS ZIPS</span>
                            </div>

                            <svg
                                viewBox="0 0 420 175"
                                role="img"
                                aria-label="Queens SEO growth chart showing rising organic calls across Western, Central, and Eastern Queens"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="420" height="175" rx="6" fill="#1a1a1a" />
                                <line x1="24" y1="140" x2="396" y2="140" stroke="rgba(255,255,255,0.12)" />
                                <path
                                    d="M 28 134 C 98 124, 165 98, 232 68 C 298 40, 346 27, 392 19"
                                    fill="none"
                                    stroke="#10b981"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <circle cx="28" cy="134" r="4" fill="#ff4212" />
                                <circle cx="165" cy="98" r="4" fill="#ff4212" />
                                <circle cx="298" cy="40" r="4" fill="#ff4212" />
                                <circle cx="392" cy="19" r="5" fill="#10b981" />
                                <text x="28" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">ASTORIA</text>
                                <text x="165" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">FOREST HILLS</text>
                                <text x="322" y="160" fill="#10b981" fontSize="10" fontWeight="700">FLUSHING</text>
                            </svg>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                                {[
                                    { val: '#1–3', label: 'Queens Map Pack' },
                                    { val: '+295%', label: 'Organic Calls' },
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

                {/* ── 2. WHY QUEENS BUSINESSES NEED LOCAL SEO + VISUAL #2 ─────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY QUEENS SEARCH IS DIFFERENT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why Queens Businesses Rely on Local SEO Over Expensive Paid Ads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Search behavior in Queens is deeply neighborhood-driven. Whether a resident is comparing
                                local options along Queens Boulevard or searching near the Astoria waterfront, they
                                trust businesses sitting at the top of Google Maps and organic results. Here is why{' '}
                                <strong>Queens local SEO</strong> builds stronger margins:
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
                            {whyQueensSeoMatters.map((item) => (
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

                        {/* Visual #2: Queens Before vs. After 120 Days */}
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
                                    QUEENS SEO: BEFORE VS. AFTER 120 DAYS
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>ASTORIA, LIC &amp; FLUSHING BENCHMARK</span>
                            </div>
                            <svg
                                viewBox="0 0 820 155"
                                role="img"
                                aria-label="Before and after Queens SEO comparison showing Page 4 to Page 1 and #1 Map Pack growth"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="155" rx="6" fill="#1a1a1a" />
                                <rect x="20" y="20" width="375" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="38" y="46" fill="#ef4444" fontSize="11" fontWeight="800">BEFORE QUEENS SEO (DAY 0)</text>
                                <text x="38" y="72" fill="#ffffff" fontSize="14" fontWeight="700">Page 4 Rankings • Outside Map Pack</text>
                                <text x="38" y="96" fill="rgba(255,255,255,0.65)" fontSize="11">$25–$75/click paid ad burn</text>
                                <text x="38" y="116" fill="rgba(255,255,255,0.65)" fontSize="11">Mismatched Queens directory listings</text>

                                <rect x="425" y="20" width="375" height="115" rx="5" fill="#19211d" stroke="#10b981" strokeWidth="1.5" />
                                <text x="443" y="46" fill="#10b981" fontSize="11" fontWeight="800">AFTER QUEENS SEO (MONTH 4)</text>
                                <text x="443" y="72" fill="#ffffff" fontSize="14" fontWeight="700">#1 Queens Maps 3-Pack • Page 1</text>
                                <text x="443" y="96" fill="rgba(255,255,255,0.8)" fontSize="11">+295% Direct Calls &amp; Quote Requests</text>
                                <text x="443" y="116" fill="#ff4212" fontSize="11" fontWeight="700">Clean Citations &amp; 4.9★ Local Reviews</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 3. FULL-SERVICE QUEENS SEO GROWTH DRIVERS + VISUAL #3 ───── */}
                <section
                    id="queens-services"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                FULL-STACK QUEENS STRATEGY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                How Our Queens SEO Company Turns Neighborhood Searches Into Clients
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                When business owners look for a reliable <strong>Queens SEO company</strong> or an
                                experienced <strong>SEO consultant in Queens</strong>, they want real phone calls and
                                booked jobs—not generic traffic charts. Our campaigns connect{' '}
                                <strong>Astoria SEO services</strong>, <strong>Long Island City local SEO</strong>,{' '}
                                <strong>Flushing SEO services</strong>, and <strong>Forest Hills local SEO</strong> with
                                fast technical execution so your brand wins across every neighborhood you serve.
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
                            {queensGrowthDrivers.map((item) => (
                                <div
                                    key={item.title}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.65rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.7rem',
                                    }}
                                >
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: 1.3, margin: 0 }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Visual #3: Queens Search-to-Lead Funnel */}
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
                                    QUEENS BUYER SEARCH FUNNEL
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>NEIGHBORHOOD QUERY TO BOOKED CALL</span>
                            </div>
                            <svg
                                viewBox="0 0 820 135"
                                role="img"
                                aria-label="Queens buyer search funnel from neighborhood queries to Maps 3-Pack and booked calls"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="10" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="97" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Neighborhood Queries</text>
                                <text x="97" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Astoria, LIC, Flushing</text>

                                <line x1="185" y1="67" x2="220" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="220" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="#ff4212" />
                                <text x="307" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Queens Maps 3-Pack</text>
                                <text x="307" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">GBP + Neighborhood Pages</text>

                                <line x1="395" y1="67" x2="430" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="430" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="517" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Citations &amp; Reviews</text>
                                <text x="517" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Local Homeowner Trust</text>

                                <line x1="605" y1="67" x2="640" y2="67" stroke="#10b981" strokeWidth="2" />

                                <rect x="640" y="22" width="170" height="90" rx="6" fill="#1e1e1e" stroke="#10b981" />
                                <text x="725" y="56" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Direct Queens Leads</text>
                                <text x="725" y="76" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">Calls &amp; Estimate Forms</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 4. QUEENS CORRIDORS & NEIGHBORHOODS + VISUAL #4 ─────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WESTERN, CENTRAL &amp; EASTERN QUEENS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                            Tailored SEO Across Every Queens Corridor
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Search habits in Long Island City differ from residential neighborhoods in Bayside or
                            Forest Hills. We align your{' '}
                            <Link to="/locations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA search plan
                            </Link>{' '}
                            with each Queens corridor’s competition and customer expectations:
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
                        {queensCorridors.map((item) => (
                            <div
                                key={item.corridor}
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
                                    {item.corridor}
                                </h3>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                    {item.neighborhoods}
                                </p>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                    {item.focus}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: Priority Queens Neighborhood Map Pack Grid */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#141414',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                        }}
                    >
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212', display: 'block', marginBottom: '1rem' }}>
                            PRIORITY QUEENS NEIGHBORHOOD MAP PACK COVERAGE
                        </span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                            {[
                                { name: 'Astoria', rank: 'TOP 3 TARGET' },
                                { name: 'Long Island City', rank: 'TOP 3 TARGET' },
                                { name: 'Flushing', rank: 'TOP 3 TARGET' },
                                { name: 'Forest Hills', rank: 'TOP 3 TARGET' },
                                { name: 'Bayside', rank: 'TOP 3 TARGET' },
                                { name: 'Jamaica', rank: 'TOP 3 TARGET' },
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
                                WHAT WE EXECUTE FOR QUEENS BRANDS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Deliverables in Every Queens SEO Campaign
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
                                built around how Queens customers evaluate local businesses.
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
                            {queensDeliverables.map((item) => (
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

                        {/* Visual #5: Queens Trust & Citation Card */}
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
                                    QUEENS TRUST SIGNALS
                                </span>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                    Neighborhood Citations &amp; Local Ranking Signals
                                </h3>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                                    Accurate Name, Address, and Phone records across Queens directories, steady 5-star
                                    reviews, and clean GBP categories signal reliability to both Google and local
                                    shoppers.
                                </p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { label: 'Queens NAP Sync', status: 'VERIFIED' },
                                    { label: 'GBP Category Tuning', status: 'OPTIMIZED' },
                                    { label: 'Neighborhood Reviews', status: '4.9★ AVG' },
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

                {/* ── 6. 90-120 DAY QUEENS SEO ROADMAP ────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEP-BY-STEP QUEENS EXECUTION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How Your Queens Rankings Grow in 90–120 Days
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {queensRoadmap.map((phase) => (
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

                {/* ── 6.5 GOOGLE HELPFUL CONTENT & QUEENS BUYER INTENT ────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            BUILT FOR QUEENS BUYER INTENT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            What Separates Top-Ranking Queens Websites From Thin Templates
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies pitch Queens business owners on automated directory blasts or cookie-cutter
                            neighborhood pages that swap only a zip code. Google’s helpful-content and spam filters
                            regularly demote those shortcuts, leaving companies stuck on Page 3.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Sustainable growth in Queens comes from matching how local customers actually evaluate a
                            provider. A homeowner in Forest Hills or a founder in Long Island City checks your service
                            scope, recent reviews, mobile speed, and contact options within seconds. When your pages
                            answer real questions clearly and back every claim with verified citations, Google rewards
                            your site with durable Page-1 positions.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical fix, content update, and local link is tracked transparently inside Google
                            Search Console and GA4—so you see exact neighborhood call growth and quote requests every
                            month.
                        </p>
                    </div>
                </section>

                {/* ── 7. QUEENS SEO FAQ ───────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Queens SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {queensFaqs.map((item, idx) => {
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
                                READY TO RANK IN QUEENS?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Turn Queens Searches Into Steady Calls &amp; Leads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free Queens SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, neighborhood competition, and a practical 90-day plan to win
                                more local customers.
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
                            Request Free Queens Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default QueensSEO;
