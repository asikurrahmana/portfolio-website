import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface NewYorkSEOProps {
    theme: 'light' | 'dark';
}

const whyNycSeoMatters = [
    {
        num: '01',
        title: 'Stand Out on Crowded Five-Borough Search Results',
        desc: 'In New York City, dozens of businesses often compete within a single zip code. Whether a prospect is standing in Midtown Manhattan or browsing from a brownstone in Park Slope, ranking in the top three Google Maps spots determines who gets the phone call first.',
    },
    {
        num: '02',
        title: 'Stop Overpaying for Sky-High NYC Paid Clicks',
        desc: 'Google Ads auctions in New York are among the steepest anywhere. Service businesses, clinics, and law practices regularly pay $35 to $95+ for a single click. Building organic rankings through white-hat SEO services in New York brings steady inbound inquiries without paying for every tap.',
    },
    {
        num: '03',
        title: 'Match How New Yorkers Actually Search by Neighborhood',
        desc: 'Locals rarely type broad citywide queries when they need help fast. They search by neighborhood and transit corridor—terms like Williamsburg, Astoria, SoHo, Upper East Side, or Financial District. Structuring pages around real neighborhood intent puts your brand where buyers look.',
    },
    {
        num: '04',
        title: 'Turn Mobile "Near Me" Searches Into Walk-Ins & Calls',
        desc: 'Commuters and residents rely on their phones while riding the subway or walking between meetings. A tuned Google Business Profile with accurate hours, real storefront or team photos, and fast click-to-call buttons turns quick mobile searches into booked appointments.',
    },
    {
        num: '05',
        title: 'Earn Credibility With Selective New York Buyers',
        desc: 'New Yorkers check reviews, credentials, and website speed before trusting a new provider. A clean, fast-loading site paired with consistent directory listings and authentic 5-star feedback builds immediate confidence over generic national directories.',
    },
    {
        num: '06',
        title: 'Capture Voice & AI Search Recommendations',
        desc: 'More local customers ask conversational questions on Google AI Overviews and mobile assistants before choosing a vendor. Clear service descriptions, structured schema markup, and verified NYC citations help search engines recommend your business accurately.',
    },
];

const nycKeywordResearch = [
    { keyword: 'SEO services New York', intent: 'Commercial / Hire SEO', competition: 'High', targetPage: 'Main New York SEO Page' },
    { keyword: 'NYC local SEO', intent: 'Commercial / Map Pack', competition: 'Medium', targetPage: 'Google Maps & Borough SEO' },
    { keyword: 'New York SEO company', intent: 'Vendor Comparison', competition: 'High', targetPage: 'Case Studies & Proof' },
    { keyword: 'SEO consultant New York', intent: 'High-Intent Buyer', competition: 'Medium', targetPage: 'Audit & Consultation Page' },
    { keyword: 'Manhattan SEO services', intent: 'Borough-Specific', competition: 'Medium', targetPage: 'Manhattan Service Focus' },
    { keyword: 'Brooklyn local SEO', intent: 'Borough-Specific', competition: 'Low–Medium', targetPage: 'Brooklyn Growth Strategy' },
    { keyword: 'Queens SEO services', intent: 'Borough-Specific', competition: 'Low–Medium', targetPage: 'Queens Local Search Page' },
    { keyword: 'Google Business Profile optimization NYC', intent: 'Solution / Map Pack', competition: 'Low–Medium', targetPage: 'NYC GBP Management' },
    { keyword: 'small business SEO New York', intent: 'Commercial / SMB', competition: 'Medium', targetPage: 'NYC Small Business SEO' },
    { keyword: 'technical SEO New York', intent: 'Technical / Speed', competition: 'Low', targetPage: 'Core Web Vitals & Crawl Fixes' },
    { keyword: 'affordable SEO services NYC', intent: 'Budget-Conscious Buyer', competition: 'Medium', targetPage: 'Transparent SEO Plans' },
    { keyword: 'white-hat link building NYC', intent: 'Authority / Off-Page', competition: 'Low', targetPage: 'Digital PR & Local Links' },
];

const nycBoroughs = [
    {
        borough: 'Manhattan',
        neighborhoods: 'Midtown, Financial District, SoHo, Tribeca, Chelsea, Upper East Side, Upper West Side, Harlem',
        angle: 'Tight block-by-block Map Pack radius competition, B2B and professional services authority, and high-converting mobile landing pages.',
    },
    {
        borough: 'Brooklyn',
        neighborhoods: 'Williamsburg, DUMBO, Downtown Brooklyn, Park Slope, Bushwick, Bay Ridge, Greenpoint',
        angle: 'Neighborhood-focused local SEO, Google Business Profile review velocity, and service-area pages for home contractors, clinics, and studios.',
    },
    {
        borough: 'Queens',
        neighborhoods: 'Astoria, Long Island City, Flushing, Forest Hills, Jamaica, Bayside',
        angle: 'Hyper-local citation accuracy, multilingual and community-driven search intent, and Map Pack visibility along major commercial corridors.',
    },
    {
        borough: 'The Bronx',
        neighborhoods: 'Riverdale, Fordham, Pelham Bay, Mott Haven, Throgs Neck',
        angle: 'Clean NAP directory listings, mobile speed optimization, and direct click-to-call conversion flows for local trades and healthcare.',
    },
    {
        borough: 'Staten Island',
        neighborhoods: 'St. George, New Dorp, Tottenville, Great Kills',
        angle: 'Residential service-area dominance, local homeowner trust signals, and cross-bridge visibility into nearby New Jersey and Brooklyn.',
    },
];

const nycDeliverables = [
    {
        num: '01',
        title: 'NYC Google Business Profile & Map Pack Tuning',
        desc: 'Choosing accurate primary and secondary categories, configuring borough and neighborhood service areas safely, adding real team and storefront photos, and building a steady review workflow without risking profile suspensions.',
    },
    {
        num: '02',
        title: 'Borough & Neighborhood Landing Pages',
        desc: 'Writing distinct, genuinely useful pages for Manhattan, Brooklyn, Queens, The Bronx, and Staten Island—mentioning real local logistics, transit access, and customer expectations instead of publishing thin copy-pasted templates.',
    },
    {
        num: '03',
        title: 'On-Page SEO for High-Intent NYC Queries',
        desc: 'Crafting clear H1–H3 headings, concise title tags, persuasive meta descriptions, and internal link paths that guide New York visitors straight to your quote form or phone line.',
    },
    {
        num: '04',
        title: 'New York Directory Citations & NAP Cleanup',
        desc: 'Fixing mismatched suite numbers, old phone lines, and duplicate listings across Apple Maps, Bing Places, Yelp, BBB, NYC business directories, and primary data aggregators.',
    },
    {
        num: '05',
        title: 'Technical SEO, Mobile Speed & Schema',
        desc: 'Resolving crawl errors, slow mobile scripts, and duplicate canonicals while adding LocalBusiness, Service, and FAQPage JSON-LD schema so Google reads your NYC business profile cleanly.',
    },
    {
        num: '06',
        title: 'White-Hat NYC Digital PR & Local Backlinks',
        desc: 'Earning real editorial links from New York chambers of commerce, neighborhood blogs, trade associations, and local partners to build lasting authority.',
    },
];

const nycRoadmap = [
    {
        period: 'MONTH 1 • AUDIT & CLEANUP',
        title: 'NYC Technical Audit, GBP Fixes & Citation Sync',
        points: [
            'Complete website crawl, mobile Core Web Vitals review, and indexability check',
            'Google Business Profile category, service-area, and Q&A optimization for NYC',
            'Cleaning duplicate listings and mismatched suite/phone citations across directories',
            'Mapping borough and neighborhood keywords to revenue-focused pages',
        ],
    },
    {
        period: 'MONTH 2 • CONTENT & ON-PAGE',
        title: 'Borough Pages, Service Copy & Schema Rollout',
        points: [
            'Rewriting core service pages for natural New York buyer intent',
            'Publishing unique neighborhood and borough pages without doorway spam',
            'Adding LocalBusiness, Service, and FAQPage structured data',
            'Launching a compliant post-service review request process',
        ],
    },
    {
        period: 'MONTH 3–4 • AUTHORITY & SCALE',
        title: 'Local NYC Backlinks & Map Pack Expansion',
        points: [
            'Building white-hat links from New York community and industry publications',
            'Tracking organic phone calls, form submissions, and Map Pack grid movement',
            'Refining call-to-action placement to lift leads per organic visitor',
            'Expanding keyword coverage into adjacent Long Island and tri-state suburbs',
        ],
    },
];

const nycFaqs = [
    {
        id: '01',
        q: 'How long does it take to rank a business in New York City with SEO?',
        a: 'Because New York is a dense market, Google Business Profile improvements and citation cleanup often start lifting Maps visibility and calls within 30 to 60 days. Competitive Page-1 organic rankings for Manhattan, Brooklyn, or citywide NYC keywords typically build steadily over 90 to 150 days.',
    },
    {
        id: '02',
        q: 'Can a small business in Brooklyn or Queens outrank big Manhattan companies?',
        a: 'Yes. Google Maps heavily weights local proximity, category relevance, review quality, and clean neighborhood signals. A well-optimized local business in Brooklyn or Queens regularly outranks much larger firms for local searches within its borough.',
    },
    {
        id: '03',
        q: 'Do you build separate pages for each NYC borough?',
        a: 'Only when your business genuinely serves those boroughs and each page offers unique, helpful local details. We never publish cookie-cutter pages with just the borough name swapped, because Google filters thin doorway pages.',
    },
    {
        id: '04',
        q: 'How do you handle service-area businesses in New York without a public storefront?',
        a: 'If you dispatch crews or work out of a commercial office without walk-in customers, we configure your Google Business Profile as a service-area business following Google guidelines so your listing stays compliant and avoids suspension.',
    },
    {
        id: '05',
        q: 'Why choose organic SEO over Google Ads in New York?',
        a: 'NYC ad clicks can cost $40 to $90+ in competitive trades and professional services, and calls stop the moment you pause your budget. Organic SEO builds permanent visibility in Google Maps and Page 1 that lowers your cost per lead over time.',
    },
    {
        id: '06',
        q: 'How do we track leads from New York SEO?',
        a: 'We track click-to-call taps, quote request forms in GA4, Google Business Profile call and direction insights, and keyword rankings across your target NYC neighborhoods every month.',
    },
];

const NewYorkSEO: React.FC<NewYorkSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in New York',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-new-york',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-new-york#service',
                name: 'SEO Services in New York',
                serviceType: 'Local SEO & Search Engine Optimization in New York City',
                areaServed: {
                    '@type': 'City',
                    name: 'New York',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-new-york',
                description:
                    'Grow local leads with white-hat SEO services in New York. Rank #1 in NYC Google Maps 3-Pack and organic search across Manhattan, Brooklyn, and Queens.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: nycFaqs.map((f) => ({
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
                <title>SEO Services in New York | Rank #1 in NYC Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow local leads with white-hat SEO services in New York. Rank #1 in NYC Google Maps 3-Pack and organic search across Manhattan, Brooklyn, and Queens."
                />
                <meta
                    name="keywords"
                    content="SEO services New York, NYC local SEO, New York SEO company, SEO consultant New York, Manhattan SEO services, Brooklyn local SEO, Queens SEO, Google Business Profile NYC"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-new-york" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-new-york" />
                <meta property="og:title" content="SEO Services in New York | Rank #1 in NYC Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow local leads with white-hat SEO services in New York. Rank #1 in NYC Google Maps 3-Pack and organic search across Manhattan, Brooklyn, and Queens."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in New York | Rank #1 in NYC Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow local leads with white-hat SEO services in New York. Rank #1 in NYC Google Maps 3-Pack and organic search across Manhattan, Brooklyn, and Queens."
                />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                {/* ── 1. HERO SECTION ─────────────────────────────────────────── */}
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
                                    FIVE-BOROUGH SEARCH GROWTH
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
                                SEO Services in New York Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Real NYC Leads.</span>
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
                                Ranking in New York City takes sharp local execution—not cookie-cutter templates. Our
                                white-hat <strong>SEO services in New York</strong> help local businesses win the{' '}
                                <strong>Google Maps 3-Pack</strong> and Page-1 organic rankings across Manhattan,
                                Brooklyn, Queens, The Bronx, and Staten Island so steady phone calls and quote requests
                                come straight to your team.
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
                                    Get a Free NYC SEO Audit ↗
                                </Link>
                                <a
                                    href="#nyc-keywords"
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
                                    See NYC Keywords ↓
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#111111',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src="/ny-seo-skyline-dashboard.jpg"
                                alt="New York SEO and borough Map Pack performance dashboard showing +310% NYC organic calls"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHY NYC BUSINESSES NEED FOCUSED LOCAL SEO ────────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY NEW YORK SEARCH IS DIFFERENT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why New York Businesses Rely on Local SEO Over Expensive Paid Ads
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Competition in New York moves fast. Customers compare ratings on their phones while
                                walking down the avenue, check neighborhood proximity on Google Maps, and skip past
                                generic ads when a trusted local business sits right at the top. Here is why investing in{' '}
                                <strong>NYC local SEO</strong> pays off block after block:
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
                            {whyNycSeoMatters.map((item) => (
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

                        {/* Visual #2: NYC Before vs After Benchmark Card */}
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
                                    NEW YORK SEO: BEFORE VS. AFTER 120 DAYS
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>MANHATTAN &amp; BROOKLYN BENCHMARK</span>
                            </div>
                            <svg
                                viewBox="0 0 820 155"
                                role="img"
                                aria-label="Before and after New York SEO comparison showing Page 4 to Page 1 and #1 Map Pack growth"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="155" rx="6" fill="#1a1a1a" />
                                <rect x="20" y="20" width="375" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="38" y="46" fill="#ef4444" fontSize="11" fontWeight="800">BEFORE NYC SEO (DAY 0)</text>
                                <text x="38" y="72" fill="#ffffff" fontSize="14" fontWeight="700">Page 4 Rankings • Outside Map Pack</text>
                                <text x="38" y="96" fill="rgba(255,255,255,0.65)" fontSize="11">$45–$85/click Google Ads burn</text>
                                <text x="38" y="116" fill="rgba(255,255,255,0.65)" fontSize="11">Inconsistent NY suite &amp; phone citations</text>

                                <rect x="425" y="20" width="375" height="115" rx="5" fill="#19211d" stroke="#10b981" strokeWidth="1.5" />
                                <text x="443" y="46" fill="#10b981" fontSize="11" fontWeight="800">AFTER NYC SEO (MONTH 4)</text>
                                <text x="443" y="72" fill="#ffffff" fontSize="14" fontWeight="700">#1 NYC Maps 3-Pack • Page 1 Organic</text>
                                <text x="443" y="96" fill="rgba(255,255,255,0.8)" fontSize="11">+310% Organic Calls Across 5 Boroughs</text>
                                <text x="443" y="116" fill="#ff4212" fontSize="11" fontWeight="700">Clean Citations &amp; 4.9★ Review Velocity</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 3. NEW YORK KEYWORD RESEARCH ────────────────────────────── */}
                <section
                    id="nyc-keywords"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                NEW YORK SEARCH INTENT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                What New York Business Owners Search When Hiring SEO Help
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Instead of stuffing the same phrase into every sentence, we map natural New York search
                                terms—covering borough modifiers, service deliverables, and local Maps queries—to
                                dedicated landing pages so Google understands your exact expertise:
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>New York Keyword</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Search Intent</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Competition</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Page Focus</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {nycKeywordResearch.map((row) => (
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

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', overflow: 'hidden' }}>
                            <img
                                src="/ny-seo-growth-blueprint.jpg"
                                alt="New York neighborhood and borough SEO website architecture connecting NYC Service Hub to Manhattan, Brooklyn, Queens, Bronx, and Staten Island"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 4. FIVE-BOROUGH COVERAGE ────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            FIVE BOROUGHS &amp; NEIGHBORHOODS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                            Tailored SEO Across Every New York City Borough
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Search behavior in Midtown Manhattan is completely different from residential neighborhoods
                            in Brooklyn or Queens. We tailor your{' '}
                            <Link to="/locations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                USA SEO strategy
                            </Link>{' '}
                            to each borough’s density, competition, and local customer habits:
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                            gap: '1.25rem',
                            marginBottom: '2.5rem',
                        }}
                    >
                        {nycBoroughs.map((item) => (
                            <div
                                key={item.borough}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.5rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.65rem',
                                }}
                            >
                                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent-color)', margin: 0 }}>
                                    {item.borough}
                                </h3>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                    {item.neighborhoods}
                                </p>
                                <p style={{ fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                    {item.angle}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Visual #4: 5-Borough Map Pack Grid */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: '#141414',
                            color: '#ffffff',
                            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                        }}
                    >
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212', display: 'block', marginBottom: '1rem' }}>
                            NYC 5-BOROUGH GOOGLE MAPS 3-PACK COVERAGE
                        </span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
                            {[
                                { name: 'Manhattan', rank: 'TOP 3 MAP PACK' },
                                { name: 'Brooklyn', rank: 'TOP 3 MAP PACK' },
                                { name: 'Queens', rank: 'TOP 3 MAP PACK' },
                                { name: 'The Bronx', rank: 'TOP 3 MAP PACK' },
                                { name: 'Staten Island', rank: 'TOP 3 MAP PACK' },
                            ].map((b) => (
                                <div key={b.name} style={{ border: '1px solid rgba(255,255,255,0.14)', padding: '0.95rem', backgroundColor: '#1a1a1a' }}>
                                    <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>{b.name}</div>
                                    <div style={{ fontSize: '10px', fontWeight: 800, color: '#10b981', marginTop: '0.3rem' }}>{b.rank}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. CORE DELIVERABLES + NYC CITATIONS VISUAL ─────────────── */}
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
                                WHAT WE EXECUTE FOR NYC BRANDS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Deliverables in Every New York SEO Campaign
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Combining{' '}
                                <Link to="/local-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Local SEO
                                </Link>
                                ,{' '}
                                <Link to="/google-business-profile-optimization" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Google Business Profile tuning
                                </Link>
                                ,{' '}
                                <Link to="/local-citations" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Local Citations
                                </Link>
                                , and{' '}
                                <Link to="/technical-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                    Technical SEO
                                </Link>{' '}
                                built specifically for New York City’s competitive search landscape.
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
                            {nycDeliverables.map((item) => (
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

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', overflow: 'hidden' }}>
                            <img
                                src="/ny-local-citation-trust.jpg"
                                alt="New York local citations and neighborhood trust signals checklist showing verified NYC directories and exact street NAP"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 6. 90-120 DAY NYC SEO ROADMAP ───────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEP-BY-STEP NYC EXECUTION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How Your New York Rankings Grow in 90–120 Days
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {nycRoadmap.map((phase) => (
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

                {/* ── 6.5 NYC GOOGLE HELPFUL CONTENT & USER INTENT ────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            BUILT FOR NEW YORK BUYER INTENT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            What Separates Top-Ranking NYC Websites From Forgotten Listings
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies pitch New York business owners on automated directory blasts or mass-produced
                            neighborhood pages that swap out only a zip code. Google’s spam and helpful-content
                            systems quickly filter out those shortcuts, leaving businesses stuck on Page 3 or
                            wondering why their traffic dropped after an update.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Real growth in New York comes from matching how locals evaluate a business before picking
                            up the phone. A shopper in Midtown or Williamsburg checks your response time, service
                            coverage, transparent pricing expectations, and recent customer reviews within seconds.
                            When your service pages load fast on mobile, answer real customer questions clearly, and
                            back up every claim with verified NYC citations, both searchers and Google reward you
                            with lasting Page-1 visibility.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical fix, content update, and local link we build is tracked directly inside
                            Google Search Console and GA4—so you see exact neighborhood call growth, quote requests,
                            and organic keyword gains month after month.
                        </p>
                    </div>
                </section>

                {/* ── 7. NYC SEO FAQ ──────────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        New York SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {nycFaqs.map((item, idx) => {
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
                                READY TO RANK IN NEW YORK CITY?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Turn NYC Searches Into Steady Calls &amp; Bookings
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free New York SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, borough competition, and a practical 90-day plan to win more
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
                            Request Free NYC Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default NewYorkSEO;
