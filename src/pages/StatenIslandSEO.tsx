import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface StatenIslandSEOProps {
    theme: 'light' | 'dark';
}

const whyStatenIslandSeoMatters = [
    {
        num: '01',
        title: 'Stand Out Across North, Mid-Island & South Shore Towns',
        desc: 'Staten Island stretches from ferry-side commercial blocks in St. George to residential neighborhoods in Great Kills and Tottenville. Ranking in the top three Google Maps spots ensures local homeowners call your business before scrolling down to off-island competitors.',
    },
    {
        num: '02',
        title: 'Stop Losing Margin to Expensive Regional Paid Clicks',
        desc: 'Paid search clicks on Staten Island often carry steep regional bidding costs—$20 to $65+ per click for contractors, dental clinics, legal offices, and auto repair shops. Building organic visibility through white-hat SEO services in Staten Island brings steady inquiries without paying for every click.',
    },
    {
        num: '03',
        title: 'Match How Locals Search by Neighborhood & Boulevard',
        desc: 'Staten Island residents rarely search generically when they need help nearby. They search by neighborhood or avenue—such as New Dorp, Great Kills, Port Richmond, Hylan Boulevard, or Victory Boulevard. Structuring your website around real neighborhood intent puts your brand where buyers look.',
    },
    {
        num: '04',
        title: 'Convert Mobile "Near Me" Searches Into Walk-Ins & Calls',
        desc: 'Homeowners and commuters search on their phones along Hylan Boulevard, Richmond Avenue, and Forest Avenue. A tuned Google Business Profile with accurate hours, real storefront or crew photos, and fast click-to-call buttons turns mobile searches into booked appointments.',
    },
    {
        num: '05',
        title: 'Build Immediate Trust With Selective Staten Island Homeowners',
        desc: 'Whether someone is hiring a roofer in Eltingville or a family dentist in Willowbrook, they check reviews, credentials, and mobile speed before making contact. Consistent directory listings and authentic 5-star feedback give local shoppers confidence to choose you first.',
    },
    {
        num: '06',
        title: 'Appear in Google AI Overviews & Local Recommendations',
        desc: 'More local residents now ask full questions in Google AI Overviews and voice assistants before selecting a provider. Clear service explanations, clean schema markup, and trusted Staten Island citations help search engines recommend your business accurately.',
    },
];

const statenIslandGrowthDrivers = [
    {
        title: 'Dedicated Staten Island SEO Company & Local Consultant',
        desc: 'Working with a hands-on SEO consultant in Staten Island means your website never gets pushed through generic templates. Whether you run a neighborhood practice or need small business SEO in Staten Island, every technical fix and page update targets local revenue.',
    },
    {
        title: 'St. George, New Dorp & Mid-Island Visibility',
        desc: 'From St. George SEO services for offices, restaurants, and legal firms to New Dorp local SEO along busy shopping corridors, we structure each page around real neighborhood demand rather than broad, low-converting phrases.',
    },
    {
        title: 'Tottenville, Great Kills & South Shore Coverage',
        desc: 'Our Tottenville SEO services and Great Kills local SEO strategies help residential contractors, clinics, and family businesses win Google Maps 3-Pack calls across South Shore zip codes.',
    },
    {
        title: 'Google Business Profile Optimization Staten Island & Technical Speed',
        desc: 'Pairing Google Business Profile optimization in Staten Island with fast technical SEO services in Staten Island and white-hat link building keeps mobile pages responsive and builds lasting domain authority.',
    },
];

const statenIslandCorridors = [
    {
        corridor: 'North Shore',
        neighborhoods: 'St. George, Tompkinsville, Stapleton, West Brighton, Port Richmond',
        focus: 'Commercial, legal, hospitality, and commuter Map Pack competition—requiring crisp category alignment and steady review velocity.',
    },
    {
        corridor: 'Mid-Island',
        neighborhoods: 'New Dorp, Dongan Hills, Oakwood, Willowbrook, Bulls Head',
        focus: 'Medical clinics, retail corridors, and residential home services—pairing fast mobile landing pages with street-accurate local trust signals.',
    },
    {
        corridor: 'South Shore',
        neighborhoods: 'Great Kills, Eltingville, Annadale, Huguenot, Tottenville',
        focus: 'Clean NAP directory listings, neighborhood service-area pages, and direct click-to-call conversion flows for local trades and family practices.',
    },
];

const statenIslandDeliverables = [
    {
        num: '01',
        title: 'Staten Island Google Business Profile & Map Pack Tuning',
        desc: 'Selecting accurate primary and secondary categories, configuring neighborhood service areas safely, publishing local updates, adding real storefront or crew photos, and building a guideline-safe review workflow.',
    },
    {
        num: '02',
        title: 'Neighborhood & Service Pages Without Doorway Spam',
        desc: 'Writing original, genuinely helpful pages for your core services and Staten Island neighborhoods—reflecting real local logistics and customer questions instead of publishing thin copy-pasted templates.',
    },
    {
        num: '03',
        title: 'On-Page SEO for Staten Island Search Intent',
        desc: 'Crafting clear H1–H3 headings, concise title tags, persuasive meta descriptions, and internal link paths that guide Staten Island visitors straight to your quote form or phone line.',
    },
    {
        num: '04',
        title: 'Staten Island Directory Citations & NAP Cleanup',
        desc: 'Auditing and fixing mismatched suite numbers, old phone lines, and duplicate listings across Apple Maps, Bing Places, Yelp, BBB, Angi, and Staten Island business directories so search engines trust your address.',
    },
    {
        num: '05',
        title: 'Technical SEO, Mobile Speed & Schema',
        desc: 'Resolving crawl bottlenecks, heavy mobile scripts, and canonical issues while adding LocalBusiness, Service, and FAQPage JSON-LD schema so Google reads your Staten Island footprint accurately.',
    },
    {
        num: '06',
        title: 'White-Hat Staten Island Digital PR & Local Backlinks',
        desc: 'Earning real editorial links from Staten Island chambers of commerce, neighborhood blogs, trade associations, and community partners to strengthen domain authority safely.',
    },
];

const statenIslandRoadmap = [
    {
        period: 'MONTH 1 • AUDIT & SYNC',
        title: 'Staten Island Technical Audit, GBP Fixes & Citations',
        points: [
            'Complete website crawl, mobile Core Web Vitals check, and conversion review',
            'Google Business Profile category, service-area, and Q&A optimization for Staten Island',
            'Cleaning duplicate listings and mismatched suite/phone citations across directories',
            'Mapping neighborhood and service keywords to high-intent landing pages',
        ],
    },
    {
        period: 'MONTH 2 • CONTENT & ON-PAGE',
        title: 'Service Pages, Neighborhood Copy & Schema Rollout',
        points: [
            'Rewriting core service pages around natural Staten Island buyer intent',
            'Publishing original North Shore, Mid-Island, and South Shore service-area pages',
            'Implementing LocalBusiness, Service, and FAQPage JSON-LD structured data',
            'Launching a simple post-service review workflow for steady 5-star growth',
        ],
    },
    {
        period: 'MONTH 3–4 • AUTHORITY & LEADS',
        title: 'Local Staten Island Backlinks & Map Pack Expansion',
        points: [
            'Building white-hat links from Staten Island community and industry publications',
            'Tracking organic phone calls, form submissions, and Map Pack grid rankings',
            'Refining call-to-action placement to lift booked estimates per visit',
            'Expanding keyword reach across adjacent Staten Island neighborhoods',
        ],
    },
];

const statenIslandFaqs = [
    {
        id: '01',
        q: 'How long do SEO services in Staten Island take to generate more calls?',
        a: 'Most Staten Island businesses see early Google Maps visibility and call growth within 30 to 60 days after Google Business Profile tuning and citation cleanup. Competitive Page-1 organic rankings across St. George, New Dorp, or Tottenville typically build steadily over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'Can a local business on Staten Island outrank off-island competitors on Google Maps?',
        a: 'Yes. Google Maps heavily weights local proximity, accurate category selection, consistent Staten Island citations, and authentic customer reviews. An on-island business with strong neighborhood signals regularly outranks off-island firms within its service radius.',
    },
    {
        id: '03',
        q: 'Do you build separate pages for every Staten Island neighborhood?',
        a: 'Only when your business genuinely serves those neighborhoods and each page provides real, distinct value. We avoid thin, repetitive templates that only swap neighborhood names, because Google filters doorway pages.',
    },
    {
        id: '04',
        q: 'How do you handle service-area businesses on Staten Island without a storefront?',
        a: 'If you dispatch crews from a warehouse, shop, or home office without walk-in hours, we configure your Google Business Profile as a service-area business following Google guidelines so your listing stays compliant and avoids suspension.',
    },
    {
        id: '05',
        q: 'Why invest in Staten Island local SEO instead of running Google Ads alone?',
        a: 'Paid clicks on Staten Island can easily cost $20 to $65+ in competitive trades and professional services, and calls stop the moment you pause your ad budget. Organic SEO builds lasting visibility in Google Maps and Page 1 that lowers your cost per lead over time.',
    },
    {
        id: '06',
        q: 'How do we measure ROI from Staten Island SEO?',
        a: 'We track click-to-call taps, quote request forms in GA4, Google Business Profile call and direction insights, and keyword rankings across your target Staten Island zip codes every month.',
    },
];

const StatenIslandSEO: React.FC<StatenIslandSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in Staten Island',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-staten-island',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-staten-island#service',
                name: 'SEO Services in Staten Island',
                serviceType: 'Local SEO & Search Engine Optimization in Staten Island',
                areaServed: {
                    '@type': 'Place',
                    name: 'Staten Island',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-staten-island',
                description:
                    'Grow local leads with white-hat SEO services in Staten Island. Rank #1 in Google Maps 3-Pack and organic search across St. George, New Dorp, and Tottenville.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: statenIslandFaqs.map((f) => ({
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
                <title>SEO Services in Staten Island | #1 on Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in Staten Island. Rank #1 in Google Maps 3-Pack and organic search across St. George, New Dorp, and Tottenville."
                />
                <meta
                    name="keywords"
                    content="SEO services Staten Island, Staten Island local SEO, Staten Island SEO company, SEO consultant Staten Island, St. George SEO, New Dorp local SEO, Tottenville SEO, Great Kills SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-staten-island" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-staten-island" />
                <meta property="og:title" content="SEO Services in Staten Island | #1 on Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in Staten Island. Rank #1 in Google Maps 3-Pack and organic search across St. George, New Dorp, and Tottenville."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in Staten Island | #1 on Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in Staten Island. Rank #1 in Google Maps 3-Pack and organic search across St. George, New Dorp, and Tottenville."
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
                                    STATEN ISLAND SEARCH &amp; MAP PACK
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
                                SEO Services in Staten Island Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Local Calls &amp; Leads.</span>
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
                                Ranking across Staten Island takes genuine neighborhood precision—not cookie-cutter
                                templates. Our white-hat <strong>SEO services in Staten Island</strong> help local
                                storefronts, clinics, offices, and service crews win the{' '}
                                <strong>Google Maps 3-Pack</strong> and Page-1 organic rankings across St. George, New
                                Dorp, Great Kills, Eltingville, and Tottenville so steady calls and quote requests come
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
                                    Get a Free Staten Island Audit ↗
                                </Link>
                                <a
                                    href="#staten-island-services"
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
                                    Explore Staten Island SEO ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: Staten Island Neighborhood Growth Dashboard */}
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
                                    STATEN ISLAND ORGANIC &amp; MAPS GROWTH
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>ALL ISLAND ZIPS</span>
                            </div>

                            <svg
                                viewBox="0 0 420 175"
                                role="img"
                                aria-label="Staten Island SEO growth chart showing rising organic calls across North Shore, Mid-Island, and South Shore"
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
                                <text x="28" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">ST. GEORGE</text>
                                <text x="172" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">NEW DORP</text>
                                <text x="308" y="160" fill="#10b981" fontSize="10" fontWeight="700">TOTTENVILLE</text>
                            </svg>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                                {[
                                    { val: '#1–3', label: 'Island Map Pack' },
                                    { val: '+275%', label: 'Organic Calls' },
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

                {/* ── 2. WHY STATEN ISLAND BUSINESSES NEED LOCAL SEO + VISUAL #2 ─ */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY STATEN ISLAND SEARCH IS DIFFERENT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why Staten Island Businesses Rely on Local SEO Over Expensive Paid Ads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Search behavior on Staten Island is strongly community-driven. Whether a resident is
                                comparing local options along Hylan Boulevard or searching near St. George, they trust
                                businesses sitting at the top of Google Maps and organic results. Here is why{' '}
                                <strong>Staten Island local SEO</strong> builds stronger margins:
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
                            {whyStatenIslandSeoMatters.map((item) => (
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

                        {/* Visual #2: Staten Island Before vs. After 120 Days */}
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
                                    STATEN ISLAND SEO: BEFORE VS. AFTER 120 DAYS
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>ST. GEORGE, NEW DORP &amp; TOTTENVILLE BENCHMARK</span>
                            </div>
                            <svg
                                viewBox="0 0 820 155"
                                role="img"
                                aria-label="Before and after Staten Island SEO comparison showing Page 4 to Page 1 and #1 Map Pack growth"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="155" rx="6" fill="#1a1a1a" />
                                <rect x="20" y="20" width="375" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="38" y="46" fill="#ef4444" fontSize="11" fontWeight="800">BEFORE STATEN ISLAND SEO (DAY 0)</text>
                                <text x="38" y="72" fill="#ffffff" fontSize="14" fontWeight="700">Page 4 Rankings • Outside Map Pack</text>
                                <text x="38" y="96" fill="rgba(255,255,255,0.65)" fontSize="11">$20–$65/click paid ad burn</text>
                                <text x="38" y="116" fill="rgba(255,255,255,0.65)" fontSize="11">Mismatched Staten Island directory listings</text>

                                <rect x="425" y="20" width="375" height="115" rx="5" fill="#19211d" stroke="#10b981" strokeWidth="1.5" />
                                <text x="443" y="46" fill="#10b981" fontSize="11" fontWeight="800">AFTER STATEN ISLAND SEO (MONTH 4)</text>
                                <text x="443" y="72" fill="#ffffff" fontSize="14" fontWeight="700">#1 Staten Island Maps 3-Pack • Page 1</text>
                                <text x="443" y="96" fill="rgba(255,255,255,0.8)" fontSize="11">+275% Direct Calls &amp; Quote Requests</text>
                                <text x="443" y="116" fill="#ff4212" fontSize="11" fontWeight="700">Clean Citations &amp; 4.9★ Local Reviews</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 3. FULL-SERVICE STATEN ISLAND SEO GROWTH DRIVERS + VISUAL #3 ── */}
                <section
                    id="staten-island-services"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                FULL-STACK STATEN ISLAND STRATEGY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                How Our Staten Island SEO Company Turns Local Searches Into Clients
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                When business owners look for a reliable <strong>Staten Island SEO company</strong> or an
                                experienced <strong>SEO consultant in Staten Island</strong>, they want real phone calls
                                and booked jobs—not generic traffic charts. Our campaigns connect{' '}
                                <strong>St. George SEO services</strong>, <strong>New Dorp local SEO</strong>,{' '}
                                <strong>Tottenville SEO services</strong>, and <strong>Great Kills local SEO</strong>{' '}
                                with fast technical execution so your brand wins across every neighborhood you serve.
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
                            {statenIslandGrowthDrivers.map((item) => (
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

                        {/* Visual #3: Staten Island Search-to-Lead Funnel */}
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
                                    STATEN ISLAND BUYER SEARCH FUNNEL
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>NEIGHBORHOOD QUERY TO BOOKED CALL</span>
                            </div>
                            <svg
                                viewBox="0 0 820 135"
                                role="img"
                                aria-label="Staten Island buyer search funnel from neighborhood queries to Maps 3-Pack and booked calls"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="10" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="97" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Neighborhood Queries</text>
                                <text x="97" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">St. George, New Dorp, South</text>

                                <line x1="185" y1="67" x2="220" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="220" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="#ff4212" />
                                <text x="307" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Island Maps 3-Pack</text>
                                <text x="307" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">GBP + Neighborhood Pages</text>

                                <line x1="395" y1="67" x2="430" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="430" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="517" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Citations &amp; Reviews</text>
                                <text x="517" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Local Homeowner Trust</text>

                                <line x1="605" y1="67" x2="640" y2="67" stroke="#10b981" strokeWidth="2" />

                                <rect x="640" y="22" width="170" height="90" rx="6" fill="#1e1e1e" stroke="#10b981" />
                                <text x="725" y="56" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Direct Island Leads</text>
                                <text x="725" y="76" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">Calls &amp; Estimate Forms</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 4. STATEN ISLAND CORRIDORS & NEIGHBORHOODS + VISUAL #4 ──── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            NORTH SHORE, MID-ISLAND &amp; SOUTH SHORE
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                            Tailored SEO Across Every Staten Island Corridor
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Search habits in St. George differ from residential streets in Great Kills or Willowbrook.
                            We align your{' '}
                            <Link to="/locations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA search plan
                            </Link>{' '}
                            with each Staten Island corridor’s competition and customer expectations:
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
                        {statenIslandCorridors.map((item) => (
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

                    {/* Visual #4: Priority Staten Island Neighborhood Map Pack Grid */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#141414',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                        }}
                    >
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212', display: 'block', marginBottom: '1rem' }}>
                            PRIORITY STATEN ISLAND NEIGHBORHOOD MAP PACK COVERAGE
                        </span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                            {[
                                { name: 'St. George', rank: 'TOP 3 TARGET' },
                                { name: 'New Dorp', rank: 'TOP 3 TARGET' },
                                { name: 'Great Kills', rank: 'TOP 3 TARGET' },
                                { name: 'Tottenville', rank: 'TOP 3 TARGET' },
                                { name: 'Eltingville', rank: 'TOP 3 TARGET' },
                                { name: 'Port Richmond', rank: 'TOP 3 TARGET' },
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
                                WHAT WE EXECUTE FOR STATEN ISLAND BRANDS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Deliverables in Every Staten Island SEO Campaign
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
                                built around how Staten Island customers evaluate local businesses.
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
                            {statenIslandDeliverables.map((item) => (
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

                        {/* Visual #5: Staten Island Trust & Citation Card */}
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
                                    STATEN ISLAND TRUST SIGNALS
                                </span>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                    Neighborhood Citations &amp; Local Ranking Signals
                                </h3>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                                    Accurate Name, Address, and Phone records across Staten Island directories, steady
                                    5-star reviews, and clean GBP categories signal reliability to both Google and
                                    local shoppers.
                                </p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { label: 'Staten Island NAP Sync', status: 'VERIFIED' },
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

                {/* ── 6. 90-120 DAY STATEN ISLAND SEO ROADMAP ─────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEP-BY-STEP STATEN ISLAND EXECUTION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How Your Staten Island Rankings Grow in 90–120 Days
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {statenIslandRoadmap.map((phase) => (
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

                {/* ── 6.5 GOOGLE HELPFUL CONTENT & STATEN ISLAND INTENT ───────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            BUILT FOR STATEN ISLAND BUYER INTENT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            What Separates Top-Ranking Staten Island Websites From Thin Templates
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies pitch Staten Island business owners on automated directory blasts or
                            cookie-cutter neighborhood pages that swap only a zip code. Google’s helpful-content and
                            spam filters regularly demote those shortcuts, leaving companies stuck on Page 3.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Sustainable growth on Staten Island comes from matching how local customers actually
                            evaluate a provider. A homeowner in Great Kills or a clinic in New Dorp checks your service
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

                {/* ── 7. STATEN ISLAND SEO FAQ ────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Staten Island SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {statenIslandFaqs.map((item, idx) => {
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
                                READY TO RANK ON STATEN ISLAND?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Turn Staten Island Searches Into Steady Calls &amp; Leads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free Staten Island SEO audit. You will get a clear breakdown of your Google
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
                            Request Free Staten Island Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default StatenIslandSEO;
