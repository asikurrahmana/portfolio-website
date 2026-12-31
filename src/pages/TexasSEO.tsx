import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface TexasSEOProps {
    theme: 'light' | 'dark';
}

const texasMetroPlaybook = [
    {
        metro: 'Houston & Gulf Coast',
        cities: 'Houston, Katy, Sugar Land, The Woodlands, Pearland, Pasadena, Galveston',
        industries: 'Energy & industrial B2B, HVAC & roofing, medical specialists, commercial logistics',
        strategy: 'Wide-radius service-area pages, bilingual/community trust signals, and high-authority industry backlinks that outperform national directories.',
    },
    {
        metro: 'Dallas-Fort Worth Metroplex',
        cities: 'Dallas, Fort Worth, Plano, Frisco, Arlington, Irving, McKinney, Denton',
        industries: 'Home services, legal practices, dental groups, commercial real estate, SaaS',
        strategy: 'Suburb-by-suburb Google Maps 3-Pack targeting so your brand ranks across fast-growing Collin, Dallas, and Tarrant County zip codes.',
    },
    {
        metro: 'Austin & Central Texas Corridor',
        cities: 'Austin, Round Rock, Cedar Park, Georgetown, San Marcos, Pflugerville',
        industries: 'Technology & SaaS, boutique retail, healthcare, custom home builders, hospitality',
        strategy: 'Fast Core Web Vitals performance, entity-rich schema markup, and search-intent content tailored to tech-savvy local buyers.',
    },
    {
        metro: 'San Antonio & South/West Texas',
        cities: 'San Antonio, New Braunfels, Boerne, El Paso, Corpus Christi, McAllen, Lubbock',
        industries: 'Residential trades, military-adjacent services, family clinics, auto & towing, tourism',
        strategy: 'Clean NAP directory cleanup, consistent 5-star review velocity, and mobile click-to-call conversion flows built for local homeowners.',
    },
];

const texasFiveStageSystem = [
    {
        stage: 'STAGE 01',
        title: 'Technical Diagnostics & Texas Competitor Benchmarking',
        desc: 'Before touching a headline, we crawl every URL for indexation leaks, broken canonicals, slow mobile scripts, and Core Web Vitals bottlenecks. At the same time, we benchmark the top-ranking Texas competitors in your exact metro to see why Google trusts them today.',
    },
    {
        stage: 'STAGE 02',
        title: 'Google Business Profile Optimization Across Texas Service Areas',
        desc: 'Whether you operate a storefront in Austin or dispatch trucks across Dallas-Fort Worth, we align your primary and secondary categories, configure compliant service areas, clean duplicate listings, and launch a steady post-job review workflow.',
    },
    {
        stage: 'STAGE 03',
        title: 'Metro-Specific Service Pages Without Doorway Spam',
        desc: 'Publishing 30 identical city pages with only the town name swapped hurts rankings. Instead, our Texas local SEO framework builds genuinely distinct pages for your core services and priority metros—covering local building codes, climate demands, and buyer questions.',
    },
    {
        stage: 'STAGE 04',
        title: 'Texas Directory Citations & White-Hat Authority Links',
        desc: 'We synchronize your Name, Address, and Phone records across Apple Maps, Bing Places, Yelp, BBB, Angi, and Texas chambers of commerce, then earn real editorial links from regional business journals and industry partners.',
    },
    {
        stage: 'STAGE 05',
        title: 'Conversion Tracking & Quarterly Revenue Scaling',
        desc: 'Rankings only matter when they book jobs. We wire GA4 call-click and quote-form tracking, monitor Google Business Profile call insights, and expand into adjacent Texas suburbs once your primary metro locks in top-three Map Pack visibility.',
    },
];

const texasAdsVsSeo = [
    {
        dimension: 'Click & Lead Economics',
        seo: 'Fixed monthly investment; cost per lead drops as rankings compound',
        ads: '$20–$65+ per click in Houston, DFW, and Austin auctions',
    },
    {
        dimension: 'When Budget Pauses',
        seo: 'Organic Page-1 pages and Map Pack listings keep driving calls',
        ads: 'Phone calls and form fills drop to zero immediately',
    },
    {
        dimension: 'Buyer Trust & Click Share',
        seo: 'High credibility in Google Maps 3-Pack and organic results',
        ads: 'Many Texas homeowners skip "Sponsored" labels',
    },
    {
        dimension: 'Multi-Suburb Scalability',
        seo: 'Dedicated metro and suburb pages capture surrounding cities',
        ads: 'Expanding radius requires higher daily ad spend',
    },
];

const texasFaqs = [
    {
        id: '01',
        q: 'How long do SEO services in Texas take to generate measurable phone calls?',
        a: 'Most Texas businesses see early Google Maps visibility and call growth within 30 to 60 days after Google Business Profile tuning and citation cleanup. Competitive Page-1 organic rankings across Houston, Dallas-Fort Worth, Austin, or San Antonio typically build steadily over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'Can one Texas business rank in multiple cities across a wide metro like DFW or Houston?',
        a: 'Yes. Your Google Business Profile naturally carries strongest Map Pack proximity near your physical Texas office, but building distinct metro and suburb pages—backed by regional citations and Texas backlinks—lets service-area fleets capture organic leads across neighboring cities.',
    },
    {
        id: '03',
        q: 'How do you avoid Google penalties when targeting 15 or 20 Texas cities?',
        a: 'We never spin or copy-paste thin city pages where only the city name changes. Each Texas city or corridor page includes unique service context, local logistics, relevant FAQs, and genuine customer proof so Google treats it as helpful content.',
    },
    {
        id: '04',
        q: 'Do you work with service-area contractors in Texas who do not have a retail storefront?',
        a: 'Yes. Plumbers, roofers, HVAC technicians, movers, and remodelers operating from a shop or home base follow specific Google service-area rules. We configure your profile properly so you stay compliant and avoid suspensions.',
    },
    {
        id: '05',
        q: 'Why choose organic Texas SEO over running Google Ads alone?',
        a: 'Texas PPC auctions in Houston, Dallas, and Austin climb sharply every peak season, and inbound calls stop immediately once your ad budget runs dry. White-hat search optimization builds permanent digital assets that steadily reduce your cost per booked job.',
    },
    {
        id: '06',
        q: 'How do we track ROI from a Texas SEO campaign?',
        a: 'Every campaign includes GA4 conversion tracking for quote forms and click-to-call taps, monthly Google Business Profile call and direction insights, and clear ranking reports across your priority Texas metros.',
    },
];

const TexasSEO: React.FC<TexasSEOProps> = ({ theme }) => {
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
                        name: 'SEO Services in Texas',
                        item: 'https://www.localseoexpertpro.com/seo-services-in-texas',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-texas#service',
                name: 'SEO Services in Texas',
                serviceType: 'Local SEO & Search Engine Optimization in Texas',
                areaServed: {
                    '@type': 'State',
                    name: 'Texas',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-texas',
                description:
                    'Grow organic leads with white-hat SEO services in Texas. Rank #1 in Google Maps 3-Pack and organic search across Houston, Dallas, Austin, and San Antonio.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: texasFaqs.map((f) => ({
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
                <title>SEO Services in Texas | Rank #1 on Google Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow organic leads with white-hat SEO services in Texas. Rank #1 in Google Maps 3-Pack and organic search across Houston, Dallas, Austin, and San Antonio."
                />
                <meta
                    name="keywords"
                    content="SEO services in Texas, Texas local SEO, Texas SEO company, SEO consultant in Texas, Houston SEO services, Dallas Fort Worth SEO, Austin SEO services, San Antonio local SEO, small business SEO Texas"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-texas" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-texas" />
                <meta property="og:title" content="SEO Services in Texas | Rank #1 on Google Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow organic leads with white-hat SEO services in Texas. Rank #1 in Google Maps 3-Pack and organic search across Houston, Dallas, Austin, and San Antonio."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in Texas | Rank #1 on Google Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow organic leads with white-hat SEO services in Texas. Rank #1 in Google Maps 3-Pack and organic search across Houston, Dallas, Austin, and San Antonio."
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
                                    LONE STAR STATE SEARCH GROWTH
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
                                Texas Search Engine Optimization Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Lone Star Growth.</span>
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
                                Winning visibility across Texas requires more than generic templates—it takes a strategy
                                built for sprawling metroplexes and fast-growing suburbs. Our white-hat{' '}
                                <strong>SEO services in Texas</strong> help local and regional companies capture the{' '}
                                <strong>Google Maps 3-Pack</strong> and Page-1 organic rankings across Houston,
                                Dallas-Fort Worth, Austin, and San Antonio so qualified phone calls come straight to
                                your team.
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
                                    Request Free Texas Audit ↗
                                </Link>
                                <a
                                    href="#texas-metros"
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
                                    Explore Texas Metros ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Visual #1: Texas 4-Metro Organic & Maps Growth Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#0f172a',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.2rem',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#f59e0b' }}>
                                    TEXAS METRO SEO PERFORMANCE
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>4 MAJOR CORRIDORS</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { city: 'Houston', stat: '+315% Calls', note: 'Maps 3-Pack #1' },
                                    { city: 'Dallas-Fort Worth', stat: '+280% Leads', note: '18 Suburbs Ranked' },
                                    { city: 'Austin', stat: 'Page 1 #1–3', note: 'High-Intent Queries' },
                                    { city: 'San Antonio', stat: '+260% Quotes', note: '4.9★ Review Lift' },
                                ].map((m) => (
                                    <div key={m.city} style={{ border: '1px solid rgba(255,255,255,0.12)', padding: '0.85rem', backgroundColor: '#1e293b' }}>
                                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#f59e0b' }}>{m.city}</div>
                                        <div style={{ fontSize: '1.05rem', fontWeight: 900, marginTop: '0.2rem' }}>{m.stat}</div>
                                        <div style={{ fontSize: '10px', color: '#10b981', marginTop: '0.15rem' }}>{m.note}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. EDITORIAL SPLIT: WHY TEXAS SEARCH DEMANDS METRO PRECISION ─ */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                                gap: 'clamp(2rem, 5vw, 4rem)',
                                alignItems: 'start',
                                marginBottom: '2.5rem',
                            }}
                        >
                            <div>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                    THE TEXAS SEARCH LANDSCAPE
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.9rem)', fontWeight: 800, lineHeight: 1.06, margin: '0.6rem 0 1.15rem 0' }}>
                                    Why Winning Google Search in Texas Demands Metro-Specific Execution
                                </h2>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                                    Texas is not a single uniform market. A roofing contractor competing in Plano and
                                    Frisco faces completely different search behavior than an industrial B2B supplier in
                                    Houston or a dental group in South Austin. Customers drive 20 to 40 miles across
                                    sprawling highway corridors, check Google Maps ratings on their phones, and compare
                                    Page-1 providers before requesting an estimate.
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                    Partnering with a dedicated <strong>Texas SEO company</strong> or{' '}
                                    <strong>SEO consultant in Texas</strong> means structuring your website around how
                                    Texans actually search—combining <strong>small business SEO in Texas</strong> with
                                    clean technical foundations so you earn steady leads without burning cash on every
                                    ad click.
                                </p>
                            </div>

                            {/* Visual #2: Texas Before vs After 120 Days */}
                            <div
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: '#0f172a',
                                    color: '#ffffff',
                                    padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                }}
                            >
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#f59e0b', display: 'block', marginBottom: '1rem' }}>
                                    TEXAS SEO BENCHMARK: DAY 0 VS. MONTH 4
                                </span>
                                <svg
                                    viewBox="0 0 420 185"
                                    role="img"
                                    aria-label="Texas SEO before and after benchmark showing Page 4 to Page 1 and 3.2x organic calls"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                >
                                    <rect x="0" y="0" width="420" height="185" rx="6" fill="#1e293b" />
                                    <rect x="16" y="16" width="388" height="68" rx="4" fill="#0f172a" stroke="rgba(239,68,68,0.45)" />
                                    <text x="30" y="38" fill="#ef4444" fontSize="10" fontWeight="800">DAY 0 BASELINE</text>
                                    <text x="30" y="58" fill="#ffffff" fontSize="12" fontWeight="700">Page 4 Rankings • Invisible Beyond 3 Miles</text>
                                    <text x="30" y="74" fill="rgba(255,255,255,0.65)" fontSize="10">$45/click ad spend • Mismatched TX citations</text>

                                    <rect x="16" y="98" width="388" height="72" rx="4" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                                    <text x="30" y="120" fill="#10b981" fontSize="10" fontWeight="800">MONTH 4 RESULTS</text>
                                    <text x="30" y="140" fill="#ffffff" fontSize="12" fontWeight="700">#1 Texas Maps 3-Pack • Page 1 Metro Terms</text>
                                    <text x="30" y="156" fill="#f59e0b" fontSize="10" fontWeight="700">3.2x Organic Calls • Clean NAP &amp; 4.9★ Reviews</text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 3. TEXAS METRO PLAYBOOK (HOUSTON, DFW, AUSTIN, SAN ANTONIO) ─ */}
                <section
                    id="texas-metros"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '840px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                REGIONAL SEARCH INTENT ACROSS TEXAS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                How Search Intent Shifts Across Houston, Dallas-Fort Worth, Austin &amp; San Antonio
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Effective <strong>Texas local SEO</strong> adapts to each metro’s economy and suburb
                                layout. From <strong>Houston SEO services</strong> and{' '}
                                <strong>Dallas-Fort Worth local SEO</strong> to <strong>Austin SEO services</strong> and{' '}
                                <strong>San Antonio local SEO</strong>, we build dedicated regional visibility for the
                                cities your team serves:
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
                            {texasMetroPlaybook.map((item) => (
                                <div
                                    key={item.metro}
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
                                        {item.metro}
                                    </h3>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.55, fontWeight: 600, margin: 0 }}>
                                        {item.cities}
                                    </p>
                                    <p style={{ fontSize: '0.86rem', lineHeight: 1.55, opacity: 0.78, margin: 0 }}>
                                        <strong>Key Sectors:</strong> {item.industries}
                                    </p>
                                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                        {item.strategy}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Visual #3: Multi-City Texas Architecture Image */}
                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                            <img
                                src="/texas-multicity-architecture.jpg"
                                alt="Multi-city Texas SEO site structure connecting Texas Hub to Houston, Dallas-Fort Worth, Austin, San Antonio, and quote bookings"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 4. 5-STAGE TEXAS SEO EXECUTION SYSTEM + VISUAL #4 ─────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            PROVEN EXECUTION PROCESS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            Inside Our 5-Stage Texas SEO &amp; Google Maps Ranking System
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Integrating{' '}
                            <Link to="/technical-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                technical SEO services in Texas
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
                            in a disciplined five-step rollout:
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2.5rem' }}>
                        {texasFiveStageSystem.map((step) => (
                            <div
                                key={step.stage}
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
                                    {step.stage}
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

                    {/* Visual #4: Texas Service-Area GBP & Review Velocity Image */}
                    <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                        <img
                            src="/texas-gbp-service-area.jpg"
                            alt="Texas Google Business Profile optimization mockup showing DFW and Houston coverage, 4.9-star reviews, and rising phone calls"
                            loading="lazy"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                    </div>
                </section>

                {/* ── 5. GOOGLE ADS VS ORGANIC SEO IN TEXAS + VISUAL #5 ────────── */}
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
                                LONG-TERM ROI IN TEXAS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why Texas Companies Shift Budget From Google Ads to Organic Search
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Paid search clicks in Dallas, Houston, and Austin grow more expensive every quarter.
                                Investing in organic Texas SEO builds permanent search real estate that keeps delivering
                                leads long after an ad campaign would have run dry.
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.25rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Factor</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-color)' }}>White-Hat Texas SEO</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Google Ads (PPC)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {texasAdsVsSeo.map((r) => (
                                        <tr key={r.dimension} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 700 }}>{r.dimension}</td>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 600 }}>{r.seo}</td>
                                            <td style={{ padding: '0.95rem 1rem', opacity: 0.75 }}>{r.ads}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Visual #5: Texas Ads CPC vs Organic SEO Cost Per Lead Chart */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#0f172a',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#f59e0b', display: 'block', marginBottom: '0.85rem' }}>
                                12-MONTH COST PER LEAD: TEXAS SEO VS. PAID ADS
                            </span>
                            <svg
                                viewBox="0 0 820 150"
                                role="img"
                                aria-label="12-month cost per lead chart showing Texas paid ads rising while organic SEO cost per lead drops"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="150" rx="6" fill="#1e293b" />
                                <line x1="30" y1="120" x2="790" y2="120" stroke="rgba(255,255,255,0.12)" />
                                <path d="M 36 86 C 220 74, 480 54, 780 34" stroke="#ef4444" strokeWidth="3" fill="none" />
                                <path d="M 36 42 C 220 62, 480 86, 780 106" stroke="#10b981" strokeWidth="3" fill="none" />
                                <text x="540" y="30" fill="#ef4444" fontSize="11" fontWeight="700">Texas Paid Ads CPC (Rising)</text>
                                <text x="520" y="100" fill="#10b981" fontSize="11" fontWeight="700">Organic Texas SEO Cost/Lead (Dropping)</text>
                                <text x="36" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 1</text>
                                <text x="390" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 6</text>
                                <text x="720" y="138" fill="#10b981" fontSize="10" fontWeight="700">MONTH 12</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 5.5 TEXAS INDUSTRIES THAT WIN WITH LOCAL SEO ─────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px', marginBottom: '2.25rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            HIGH-ROI TEXAS SECTORS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            Texas Industries That Turn Organic Rankings Into Booked Revenue
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Whether you dispatch trucks across a 50-mile metro radius or welcome clients into a
                            regional office, organic search rewards Texas businesses that pair clear local proof with
                            fast mobile pages:
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.25rem',
                        }}
                    >
                        {[
                            {
                                sector: 'Home Services, Roofing & HVAC',
                                copy: 'Summer heatwaves and Gulf Coast storms create sudden spikes in emergency search demand. Ranking in the Google Maps 3-Pack for AC repair, roofing replacement, and plumbing captures urgent homeowner calls before paid ad auctions double in price.',
                            },
                            {
                                sector: 'Moving, Logistics & Storage',
                                copy: 'Corporate relocations and fast-growing suburbs across DFW, Austin, and Houston drive year-round moving demand. Dedicated local and long-distance moving pages bring exclusive estimate requests without paying shared lead brokers.',
                            },
                            {
                                sector: 'Medical, Dental & Specialty Clinics',
                                copy: 'Patients compare proximity, insurance acceptance, and verified 5-star reviews before booking an appointment. Clean Google Business Profile tuning and clear doctor credential pages build immediate patient confidence.',
                            },
                            {
                                sector: 'Law Firms, B2B & Industrial Services',
                                copy: 'High-ticket legal, engineering, and commercial B2B buyers research multiple firms on Google before scheduling a consultation. Authoritative service pages and clean regional backlinks position your firm ahead of national directories.',
                            },
                        ].map((card) => (
                            <div
                                key={card.sector}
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
                                    {card.sector}
                                </h3>
                                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                    {card.copy}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── 6. SCALING SAFELY ACROSS TEXAS CITIES ───────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE HELPFUL CONTENT COMPLIANCE
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            Scaling Across 25+ Texas Cities Without Doorway Page Penalties
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Because Texas covers vast metro areas, many agencies try to shortcut growth by generating
                            dozens of near-identical city pages where only the city name changes. Google’s spam and
                            helpful-content systems routinely filter those pages out of search results, wasting months
                            of effort.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Our approach pairs clean <Link to="/seo-services-in-usa" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>USA SEO architecture</Link> with
                            genuine local substance. Every Texas city or corridor page addresses real customer
                            questions, regional service logistics, verified reviews, and fast mobile quote forms—earning
                            durable Page-1 rankings that hold through core updates.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            When you work with an experienced <strong>SEO consultant in Texas</strong>, you also avoid
                            the common traps that hold regional websites back: mismatched suite addresses across
                            directories, slow mobile hero images that fail Core Web Vitals, missing Service and
                            LocalBusiness schema markup, and weak internal linking between city pages and core
                            service offerings. Fixing those fundamentals gives Google clear signals about who you
                            serve and why your business deserves top placement.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Every technical fix, content update, and local link is tracked transparently in Google
                            Search Console and GA4 so you always know which Texas cities drive your highest-margin jobs.
                        </p>
                    </div>
                </section>

                {/* ── 7. TEXAS SEO FAQ ────────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Questions Texas Business Owners Ask <span style={{ color: 'var(--accent-color)' }}>Before Hiring SEO</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {texasFaqs.map((item, idx) => {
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

                {/* ── 8. TEXAS AEO / GEO & KEYWORD STRATEGY + VISUAL #5 ───────── */}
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
                                TEXAS AI SEARCH &amp; COMPETITIVE KEYWORD PLAN
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                Capturing Texas AI Overviews &amp; High-Intent Metro Keywords
                            </h2>
                            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
                                Top-ranking Texas agencies and multi-city service brands win because they pair statewide authority with metro-specific clarity. Rather than stuffing city names into one template, we build distinct regional hubs for Houston, Dallas-Fort Worth, Austin, and San Antonio—backed by fast mobile speed and consistent Texas directory citations.
                            </p>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, marginBottom: '1rem' }}>
                                We combine high-volume Texas head terms (like &ldquo;Texas SEO services&rdquo; and &ldquo;Dallas SEO company&rdquo;) with faster-ranking suburban and trade modifiers across Katy, Frisco, Round Rock, and New Braunfels—while formatting answer-first blocks and Service JSON-LD schema so ChatGPT, Perplexity, and Google AI Overviews cite your business directly.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Every monthly sprint is backed by live Search Console tracking, call-attribution metrics, and 7x7 Map Pack geo-grid monitoring across your priority Texas metros—giving your team clear visibility into organic pipeline growth without long-term lock-in contracts or risky link schemes.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Whether your crews operate across Greater Houston, Dallas-Fort Worth, Austin, or San Antonio, our Texas SEO framework aligns technical speed, regional citations, and persuasive local copy so your brand captures exclusive inbound calls and quote requests every single week.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                Request your free Texas SEO audit today to uncover metro-level keyword gaps, Google Business Profile opportunities, and a practical 90-day roadmap to outrank your statewide and local competitors.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
                                With 100% white-hat execution, transparent Search Console reporting, and zero long-term contracts, your Texas business builds permanent organic visibility that lowers acquisition costs across every major metro.
                            </p>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Start today with a clear technical, GBP, and competitor gap analysis tailored to your Houston, DFW, Austin, or San Antonio service footprint.
                            </p>
                        </div>

                        {/* Visual #5: Texas Keyword & AI Readiness SVG */}
                        <div>
                            <svg viewBox="0 0 400 175" role="img" aria-label="Texas SEO Keyword and AI Readiness Matrix" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}>
                                <rect x="0" y="0" width="400" height="175" rx="6" fill="#0f172a" />
                                <text x="18" y="26" fill="#f59e0b" fontSize="10" fontWeight="800">TEXAS METRO KEYWORD &amp; AI VISIBILITY STACK</text>
                                <rect x="18" y="42" width="364" height="32" rx="4" fill="#1e293b" />
                                <text x="28" y="62" fill="#ffffff" fontSize="10" fontWeight="700">1. High-Volume Metro Hubs (Houston, DFW, Austin, SA)</text>
                                <rect x="18" y="84" width="364" height="32" rx="4" fill="#1e293b" />
                                <text x="28" y="104" fill="#34d399" fontSize="10" fontWeight="700">2. Low-Competition Suburb &amp; Trade Modifiers</text>
                                <rect x="18" y="126" width="364" height="32" rx="4" fill="#1e293b" />
                                <text x="28" y="146" fill="#38bdf8" fontSize="10" fontWeight="700">3. AEO / GEO Schema for AI Overviews &amp; ChatGPT</text>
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
                                READY TO RANK ACROSS TEXAS?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Own Page One Across Every Texas Metro You Serve
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free Texas SEO audit. You will get a clear breakdown of your Google Business
                                Profile gaps, metro competition, and a practical 90-day plan to win more local
                                customers.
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
                            Request Free Texas Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default TexasSEO;
