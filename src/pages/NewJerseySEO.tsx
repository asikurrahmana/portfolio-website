import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface NewJerseySEOProps {
    theme: 'light' | 'dark';
}

const whyNjSeoMatters = [
    {
        num: '01',
        title: 'Stand Out Across Suburban Counties & Urban Corridors',
        desc: 'New Jersey search behavior shifts rapidly from dense Hudson County waterfront towns to sprawling suburban townships in Bergen, Middlesex, and Monmouth. Ranking in the top three Google Maps spots ensures local residents call your business before scrolling down to out-of-state competitors.',
    },
    {
        num: '02',
        title: 'Stop Losing Margin to Expensive Tri-State Ad Clicks',
        desc: 'Paid search clicks in New Jersey often carry New York metro pricing—frequently $30 to $75+ per click for contractors, medical clinics, and legal offices. Investing in organic rankings through white-hat SEO services in New Jersey builds steady phone inquiries without paying for every single tap.',
    },
    {
        num: '03',
        title: 'Match How Garden State Residents Search by Town & County',
        desc: 'Customers in New Jersey rarely search by state name alone. They search by town, county, or highway corridor—looking for providers in Paramus, Hoboken, Edison, Morristown, Princeton, or Cherry Hill. Structuring your website around genuine town-level intent captures ready-to-book traffic.',
    },
    {
        num: '04',
        title: 'Win Commuter & Mobile "Near Me" Searches',
        desc: 'Thousands of residents search on their phones while commuting along Route 1, Route 9, the Garden State Parkway, or NJ Transit lines. A well-maintained Google Business Profile with accurate service hours, real team photos, and fast click-to-call buttons turns mobile searches into booked estimates.',
    },
    {
        num: '05',
        title: 'Build Immediate Trust With Discerning NJ Homeowners',
        desc: 'Whether someone is hiring a roofer in Wayne or a dentist in Bridgewater, they check reviews, licensing details, and website speed before making contact. Consistent directory listings and authentic 5-star customer feedback give local buyers confidence to choose you first.',
    },
    {
        num: '06',
        title: 'Appear in Google AI Overviews & Local Recommendations',
        desc: 'More searchers now ask full questions in Google AI Overviews and voice assistants before selecting a local company. Clear service explanations, clean schema markup, and trusted New Jersey citations help search engines surface your business accurately.',
    },
];

const njKeywordResearch = [
    { keyword: 'SEO services New Jersey', intent: 'Commercial / Hire SEO', competition: 'Medium–High', targetPage: 'Main New Jersey SEO Page' },
    { keyword: 'NJ local SEO', intent: 'Commercial / Map Pack', competition: 'Medium', targetPage: 'Google Maps & County SEO' },
    { keyword: 'New Jersey SEO company', intent: 'Vendor Comparison', competition: 'High', targetPage: 'Case Studies & Proof' },
    { keyword: 'SEO consultant New Jersey', intent: 'High-Intent Buyer', competition: 'Low–Medium', targetPage: 'Audit & Consultation Page' },
    { keyword: 'Bergen County SEO services', intent: 'County-Specific', competition: 'Low–Medium', targetPage: 'North Jersey Service Focus' },
    { keyword: 'Jersey City local SEO', intent: 'City-Specific', competition: 'Low–Medium', targetPage: 'Hudson County Growth Strategy' },
    { keyword: 'Newark SEO services', intent: 'City-Specific', competition: 'Low–Medium', targetPage: 'Essex County Search Visibility' },
    { keyword: 'Edison & Middlesex County SEO', intent: 'Regional / Central NJ', competition: 'Low', targetPage: 'Central Jersey Local SEO' },
    { keyword: 'Cherry Hill & South Jersey SEO', intent: 'Regional / South NJ', competition: 'Low', targetPage: 'South Jersey Map Pack' },
    { keyword: 'Google Business Profile optimization NJ', intent: 'Solution / Map Pack', competition: 'Low–Medium', targetPage: 'NJ GBP Management' },
    { keyword: 'small business SEO New Jersey', intent: 'Commercial / SMB', competition: 'Medium', targetPage: 'Garden State SMB SEO' },
    { keyword: 'technical SEO services New Jersey', intent: 'Technical / Speed', competition: 'Low', targetPage: 'Core Web Vitals & Crawl Fixes' },
];

const njRegions = [
    {
        region: 'North Jersey',
        towns: 'Newark, Jersey City, Hoboken, Paramus, Hackensack, Fort Lee, Morristown, Wayne, Paterson',
        focus: 'High-density Hudson, Bergen, Essex, and Morris County Map Pack competition, commuter-oriented mobile search, and B2B authority.',
    },
    {
        region: 'Central Jersey',
        towns: 'Edison, New Brunswick, Woodbridge, Princeton, Red Bank, Freehold, Toms River, Brick',
        focus: 'Middlesex, Mercer, Monmouth, and Ocean County service-area pages, clean NAP citations, and steady 5-star review growth.',
    },
    {
        region: 'South Jersey',
        towns: 'Cherry Hill, Marlton, Mount Laurel, Voorhees, Vineland, Atlantic City, Egg Harbor Township',
        focus: 'Burlington, Camden, Gloucester, and Atlantic County visibility—capturing local homeowners without losing traffic to Philadelphia portals.',
    },
];

const njDeliverables = [
    {
        num: '01',
        title: 'New Jersey Google Business Profile Optimization',
        desc: 'Aligning primary and secondary categories, configuring county and town service areas properly, publishing local updates, adding real truck or office photos, and building a guideline-safe customer review process.',
    },
    {
        num: '02',
        title: 'County & Town Landing Pages Without Spam',
        desc: 'Writing original, helpful pages for priority New Jersey counties and towns—reflecting real local service logistics and customer questions rather than publishing thin copy-pasted templates.',
    },
    {
        num: '03',
        title: 'On-Page SEO for Garden State Search Intent',
        desc: 'Structuring clear H1–H3 headings, concise title tags, persuasive meta descriptions, and internal links that guide New Jersey visitors directly to your quote form or phone number.',
    },
    {
        num: '04',
        title: 'NJ Directory Citations & NAP Cleanup',
        desc: 'Auditing and correcting mismatched suite numbers, old phone lines, and duplicate listings across Apple Maps, Bing Places, Yelp, BBB, Angi, and New Jersey business directories.',
    },
    {
        num: '05',
        title: 'Technical SEO, Mobile Speed & Schema',
        desc: 'Fixing slow mobile scripts, crawl bottlenecks, and canonical issues while adding LocalBusiness, Service, and FAQPage JSON-LD schema so search engines read your New Jersey footprint clearly.',
    },
    {
        num: '06',
        title: 'White-Hat NJ Digital PR & Local Backlinks',
        desc: 'Earning real editorial links from New Jersey chambers of commerce, regional business journals, trade associations, and community partners to build durable domain strength.',
    },
];

const njRoadmap = [
    {
        period: 'MONTH 1 • AUDIT & SYNC',
        title: 'New Jersey Technical Audit, GBP Tune-Up & Citations',
        points: [
            'Full website crawl, Core Web Vitals check, and mobile quote-form review',
            'Google Business Profile category, service-area, and Q&A optimization for NJ',
            'Cleaning inconsistent Name, Address, and Phone citations across directories',
            'Mapping town, county, and service keywords to high-intent pages',
        ],
    },
    {
        period: 'MONTH 2 • CONTENT & ON-PAGE',
        title: 'Service Pages, County Content & Structured Data',
        points: [
            'Rewriting core service pages for natural New Jersey buyer intent',
            'Publishing unique North, Central, and South Jersey landing pages',
            'Implementing LocalBusiness, Service, and FAQPage JSON-LD schema',
            'Launching a simple post-job review request workflow for 5-star velocity',
        ],
    },
    {
        period: 'MONTH 3–4 • AUTHORITY & LEADS',
        title: 'Local NJ Backlinks & Map Pack Expansion',
        points: [
            'Building white-hat links from New Jersey local and industry publications',
            'Tracking organic phone calls, form submissions, and Map Pack rankings',
            'Refining call-to-action placement to increase booked estimates per visit',
            'Expanding coverage into neighboring townships based on capacity',
        ],
    },
];

const njFaqs = [
    {
        id: '01',
        q: 'How long do SEO services in New Jersey take to deliver more calls?',
        a: 'Most New Jersey businesses notice stronger Google Maps visibility and call activity within 30 to 60 days after Google Business Profile tuning and citation cleanup. Competitive Page-1 organic rankings across North, Central, and South Jersey typically build steadily over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'Can a New Jersey business rank in multiple counties without separate offices?',
        a: 'Yes. While your Google Business Profile ties closest to your verified address, well-written county and town service pages—backed by local reviews and relevant regional links—allow service-area companies to rank organically across surrounding New Jersey counties.',
    },
    {
        id: '03',
        q: 'How do you stop Philadelphia or New York competitors from taking NJ clicks?',
        a: 'Google prefers authentic local relevance for town and county searches. By emphasizing New Jersey service areas, local phone signals, Garden State citations, and town-specific customer reviews, your business earns stronger local trust than out-of-state directories.',
    },
    {
        id: '04',
        q: 'Do you follow Google guidelines for service-area businesses in New Jersey?',
        a: 'Yes. If you operate from a warehouse, shop, or home office without walk-in storefront hours, we configure your Google Business Profile service areas properly and avoid risky virtual-office addresses that trigger suspensions.',
    },
    {
        id: '05',
        q: 'Why invest in NJ local SEO instead of relying only on Google Ads?',
        a: 'Tri-state ad clicks keep getting more expensive every season, and leads stop immediately when you pause your ad spend. White-hat SEO builds a permanent organic presence in Google Maps and Page 1 that reduces your cost per booked job over time.',
    },
    {
        id: '06',
        q: 'How will we measure ROI from New Jersey SEO?',
        a: 'We track click-to-call taps, completed quote forms in GA4, Google Business Profile call and direction insights, and organic keyword movement across your target New Jersey towns every month.',
    },
];

const NewJerseySEO: React.FC<NewJerseySEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in New Jersey',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-new-jersey',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-new-jersey#service',
                name: 'SEO Services in New Jersey',
                serviceType: 'Local SEO & Search Engine Optimization in New Jersey',
                areaServed: {
                    '@type': 'State',
                    name: 'New Jersey',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-new-jersey',
                description:
                    'Grow local leads with white-hat SEO services in New Jersey. Rank #1 in Google Maps 3-Pack and organic search across Newark, Jersey City, Edison, and Bergen.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: njFaqs.map((f) => ({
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
                <title>SEO Services in New Jersey | Rank #1 in NJ Maps &amp; Google</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in New Jersey. Rank #1 in Google Maps 3-Pack and organic search across Newark, Jersey City, Edison, and Bergen."
                />
                <meta
                    name="keywords"
                    content="SEO services New Jersey, NJ local SEO, New Jersey SEO company, SEO consultant New Jersey, Bergen County SEO, Jersey City local SEO, Newark SEO, Edison SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-new-jersey" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-new-jersey" />
                <meta property="og:title" content="SEO Services in New Jersey | Rank #1 in NJ Maps &amp; Google" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in New Jersey. Rank #1 in Google Maps 3-Pack and organic search across Newark, Jersey City, Edison, and Bergen."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in New Jersey | Rank #1 in NJ Maps &amp; Google" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in New Jersey. Rank #1 in Google Maps 3-Pack and organic search across Newark, Jersey City, Edison, and Bergen."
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
                                    GARDEN STATE SEARCH GROWTH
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
                                SEO Services in New Jersey Built for{' '}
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
                                Ranking across New Jersey takes more than generic templates—it requires understanding
                                how customers search from Bergen County to Cherry Hill. Our white-hat{' '}
                                <strong>SEO services in New Jersey</strong> position your business in the{' '}
                                <strong>Google Maps 3-Pack</strong> and on Page 1 for high-intent local queries so
                                steady phone calls and quote requests come straight to your team.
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
                                    Get a Free NJ SEO Audit ↗
                                </Link>
                                <a
                                    href="#nj-keywords"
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
                                    See NJ Keywords ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: NJ Statewide & County SEO Growth Dashboard */}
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
                                    NEW JERSEY ORGANIC &amp; MAPS GROWTH
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>21 COUNTIES</span>
                            </div>

                            <svg
                                viewBox="0 0 420 175"
                                role="img"
                                aria-label="New Jersey SEO growth chart showing rising organic calls across North, Central, and South Jersey"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="420" height="175" rx="6" fill="#1a1a1a" />
                                <line x1="24" y1="140" x2="396" y2="140" stroke="rgba(255,255,255,0.12)" />
                                <path
                                    d="M 28 134 C 95 126, 165 98, 230 70 C 295 42, 345 28, 392 20"
                                    fill="none"
                                    stroke="#10b981"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <circle cx="28" cy="134" r="4" fill="#ff4212" />
                                <circle cx="165" cy="98" r="4" fill="#ff4212" />
                                <circle cx="295" cy="42" r="4" fill="#ff4212" />
                                <circle cx="392" cy="20" r="5" fill="#10b981" />
                                <text x="28" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">NORTH NJ</text>
                                <text x="176" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">CENTRAL NJ</text>
                                <text x="325" y="160" fill="#10b981" fontSize="10" fontWeight="700">SOUTH NJ</text>
                            </svg>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                                {[
                                    { val: '#1–3', label: 'NJ Map Pack' },
                                    { val: '+290%', label: 'Organic Calls' },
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

                {/* ── 2. WHY NEW JERSEY BUSINESSES NEED LOCAL SEO + VISUAL #2 ─── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY GARDEN STATE SEARCH MATTERS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why New Jersey Businesses Choose Organic SEO Over Costly Paid Ads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                New Jersey combines dense metro suburbs with busy commercial highways, meaning local
                                customers have dozens of choices within a ten-mile drive. When someone searches on
                                Google, they rarely scroll past the Maps 3-Pack and first few organic links. Here is why{' '}
                                <strong>NJ local SEO</strong> gives Garden State companies a lasting edge:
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
                            {whyNjSeoMatters.map((item) => (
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

                        {/* Visual #2: New Jersey Before vs. After 120 Days */}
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
                                    NEW JERSEY SEO: BEFORE VS. AFTER 120 DAYS
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>BERGEN, HUDSON &amp; MIDDLESEX BENCHMARK</span>
                            </div>
                            <svg
                                viewBox="0 0 820 155"
                                role="img"
                                aria-label="Before and after New Jersey SEO comparison showing Page 4 to Page 1 and #1 Map Pack growth"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="155" rx="6" fill="#1a1a1a" />
                                <rect x="20" y="20" width="375" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="38" y="46" fill="#ef4444" fontSize="11" fontWeight="800">BEFORE NJ SEO (DAY 0)</text>
                                <text x="38" y="72" fill="#ffffff" fontSize="14" fontWeight="700">Page 4 Rankings • Invisible in Maps</text>
                                <text x="38" y="96" fill="rgba(255,255,255,0.65)" fontSize="11">$35–$70/click paid ad burn</text>
                                <text x="38" y="116" fill="rgba(255,255,255,0.65)" fontSize="11">Inconsistent NJ town &amp; suite citations</text>

                                <rect x="425" y="20" width="375" height="115" rx="5" fill="#19211d" stroke="#10b981" strokeWidth="1.5" />
                                <text x="443" y="46" fill="#10b981" fontSize="11" fontWeight="800">AFTER NJ SEO (MONTH 4)</text>
                                <text x="443" y="72" fill="#ffffff" fontSize="14" fontWeight="700">#1 NJ Maps 3-Pack • Page 1 Organic</text>
                                <text x="443" y="96" fill="rgba(255,255,255,0.8)" fontSize="11">+290% Direct Calls &amp; Quote Requests</text>
                                <text x="443" y="116" fill="#ff4212" fontSize="11" fontWeight="700">Clean Citations &amp; 4.9★ Local Reviews</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 3. NEW JERSEY KEYWORD RESEARCH + VISUAL #3 ──────────────── */}
                <section
                    id="nj-keywords"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                NEW JERSEY SEARCH INTENT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                What New Jersey Business Owners Search When Hiring SEO Help
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Rather than repeating one keyword unnaturally, we map real New Jersey search queries—from
                                statewide agency searches to county-level Map Pack terms—to focused landing pages that
                                match buyer intent:
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>New Jersey Keyword</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Search Intent</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Competition</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Page Focus</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {njKeywordResearch.map((row) => (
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

                        {/* Visual #3: New Jersey Search-to-Lead Funnel */}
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
                                    NEW JERSEY BUYER SEARCH FUNNEL
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>TOWN SEARCH TO BOOKED CALL</span>
                            </div>
                            <svg
                                viewBox="0 0 820 135"
                                role="img"
                                aria-label="New Jersey buyer search funnel from town and county queries to Maps 3-Pack and booked calls"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="10" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="97" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Town &amp; County Queries</text>
                                <text x="97" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Bergen, Essex, Middlesex</text>

                                <line x1="185" y1="67" x2="220" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="220" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="#ff4212" />
                                <text x="307" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">NJ Maps 3-Pack</text>
                                <text x="307" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">GBP + Local Service Pages</text>

                                <line x1="395" y1="67" x2="430" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="430" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="517" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">NJ Citations &amp; Reviews</text>
                                <text x="517" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Local Homeowner Trust</text>

                                <line x1="605" y1="67" x2="640" y2="67" stroke="#10b981" strokeWidth="2" />

                                <rect x="640" y="22" width="170" height="90" rx="6" fill="#1e1e1e" stroke="#10b981" />
                                <text x="725" y="56" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Direct NJ Leads</text>
                                <text x="725" y="76" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">Calls &amp; Estimate Forms</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 4. NORTH, CENTRAL & SOUTH JERSEY COVERAGE + VISUAL #4 ──── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            NORTH, CENTRAL &amp; SOUTH JERSEY
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                            Tailored SEO Across Every New Jersey Region
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            From waterfront high-rises in Jersey City to suburban neighborhoods in Cherry Hill, we
                            tailor your{' '}
                            <Link to="/locations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA SEO strategy
                            </Link>{' '}
                            to each New Jersey region’s competition and customer expectations:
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
                        {njRegions.map((item) => (
                            <div
                                key={item.region}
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
                                    {item.region}
                                </h3>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                    {item.towns}
                                </p>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                    {item.focus}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: New Jersey County Map Pack Coverage Grid */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#141414',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                        }}
                    >
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212', display: 'block', marginBottom: '1rem' }}>
                            PRIORITY NEW JERSEY COUNTY MAP PACK COVERAGE
                        </span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                            {[
                                { name: 'Bergen County', rank: 'TOP 3 TARGET' },
                                { name: 'Hudson County', rank: 'TOP 3 TARGET' },
                                { name: 'Essex County', rank: 'TOP 3 TARGET' },
                                { name: 'Middlesex County', rank: 'TOP 3 TARGET' },
                                { name: 'Monmouth County', rank: 'TOP 3 TARGET' },
                                { name: 'Camden County', rank: 'TOP 3 TARGET' },
                            ].map((c) => (
                                <div key={c.name} style={{ border: '1px solid rgba(255,255,255,0.14)', padding: '0.95rem', backgroundColor: '#1a1a1a' }}>
                                    <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>{c.name}</div>
                                    <div style={{ fontSize: '10px', fontWeight: 800, color: '#10b981', marginTop: '0.3rem' }}>{c.rank}</div>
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
                                WHAT WE EXECUTE FOR NJ BUSINESSES
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Deliverables in Every New Jersey SEO Campaign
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
                                built around how New Jersey customers choose local providers.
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
                            {njDeliverables.map((item) => (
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

                        {/* Visual #5: NJ Trust & Citation Checklist Card */}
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
                                    GARDEN STATE TRUST SIGNALS
                                </span>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                    New Jersey Citations &amp; Local Ranking Signals
                                </h3>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                                    Clean Name, Address, and Phone records across New Jersey directories, verified
                                    customer reviews, and accurate GBP categories signal reliability to both Google and
                                    local shoppers.
                                </p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { label: 'NJ Directory NAP Sync', status: 'VERIFIED' },
                                    { label: 'GBP County Coverage', status: 'OPTIMIZED' },
                                    { label: 'Town Review Velocity', status: '4.9★ AVG' },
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

                {/* ── 6. 90-120 DAY NJ SEO ROADMAP ────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEP-BY-STEP NJ EXECUTION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How Your New Jersey Rankings Grow in 90–120 Days
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {njRoadmap.map((phase) => (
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

                {/* ── 6.5 GOOGLE HELPFUL CONTENT & NJ BUYER INTENT ────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            BUILT FOR NEW JERSEY BUYER INTENT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            What Separates High-Ranking NJ Websites From Thin Doorway Pages
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies pitch New Jersey business owners on mass-produced town pages that swap out
                            only a zip code or county name. Google’s helpful-content and spam filters routinely demote
                            those shortcuts, leaving businesses buried on Page 3 when they expected steady calls.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Sustainable rankings in New Jersey come from matching how local customers actually evaluate
                            a company. A homeowner in Edison or Morristown wants to see your service scope, real local
                            reviews, fast mobile quote options, and clear proof that you serve their area. When your
                            pages answer those questions directly and run smoothly on mobile, Google rewards your site
                            with durable Page-1 positions.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical improvement, content update, and local citation is tracked transparently in
                            Google Search Console and GA4—so you see exact town-level call growth and quote requests
                            every month.
                        </p>
                    </div>
                </section>

                {/* ── 7. NJ SEO FAQ ───────────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        New Jersey SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {njFaqs.map((item, idx) => {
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
                                READY TO RANK IN NEW JERSEY?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Turn New Jersey Searches Into Steady Calls &amp; Leads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free New Jersey SEO audit. You will get a clear breakdown of your Google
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
                            Request Free NJ Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default NewJerseySEO;
