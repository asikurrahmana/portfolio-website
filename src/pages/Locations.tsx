import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface LocationsProps {
    theme: 'light' | 'dark';
}

const whyUsaSeoMatters = [
    {
        num: '01',
        title: 'Capture High-Intent Buyers Searching Across the United States',
        desc: 'American consumers and B2B decision-makers rarely scroll past Page 1 on Google. Whether someone searches for a local contractor in Dallas or a nationwide supplier from New York, ranking at the top of United States search results puts your business in front of ready-to-buy prospects before they ever call a competitor.',
    },
    {
        num: '02',
        title: 'Dominate the Google Maps 3-Pack in Competitive US Metros',
        desc: 'For service-area and storefront businesses across the USA, the Google Maps 3-Pack captures the highest share of mobile phone calls and direction clicks. Proper Google Business Profile optimization, local citations, and verified customer reviews move your listing ahead of larger franchises.',
    },
    {
        num: '03',
        title: 'Reduce Dependence on Expensive US Paid Ads',
        desc: 'Cost-per-click in United States Google Ads auctions regularly climbs past $20 to $60+ in legal, home services, healthcare, and B2B niches. Investing in white-hat SEO services in USA builds an organic asset that keeps generating qualified leads without paying for every click.',
    },
    {
        num: '04',
        title: 'Win Trust Through E-E-A-T & Transparent Authority',
        desc: 'US searchers compare multiple providers before filling out a form. A fast, mobile-first website backed by clear credentials, helpful service guides, structured schema markup, and authoritative American backlinks turns skeptical visitors into booked consultations.',
    },
    {
        num: '05',
        title: 'Scale From One City to Multi-State Coverage Safely',
        desc: 'Many businesses lose rankings by publishing duplicate city pages with only the city name swapped. Our United States SEO framework builds unique, locally relevant city and state landing pages that follow Google Helpful Content rules and rank cleanly.',
    },
    {
        num: '06',
        title: 'Stay Visible in AI Search & Featured Snippets',
        desc: 'Modern buyers across the United States increasingly discover companies through Google AI Overviews and conversational search. Clean entity schema, direct question-and-answer formatting, and consistent brand citations help your business get cited in AI answers as well as classic links.',
    },
];

const usaKeywordResearch = [
    { keyword: 'SEO services in USA', intent: 'Commercial / Hire SEO', competition: 'Medium–High', targetPage: 'Main USA SEO Landing Page' },
    { keyword: 'local SEO services USA', intent: 'Commercial / Map Pack', competition: 'Medium', targetPage: 'Local SEO & Maps Strategy' },
    { keyword: 'SEO services in United States', intent: 'Commercial / National', competition: 'Medium', targetPage: 'United States SEO Overview' },
    { keyword: 'affordable SEO services USA', intent: 'High-Intent SMB Buyer', competition: 'Low–Medium', targetPage: 'Small Business SEO Packages' },
    { keyword: 'best SEO company in USA', intent: 'Comparison / Research', competition: 'High', targetPage: 'Case Studies & Proof Page' },
    { keyword: 'small business SEO services USA', intent: 'Commercial / SMB', competition: 'Medium', targetPage: 'SMB Growth Roadmap' },
    { keyword: 'Google Business Profile optimization USA', intent: 'Solution / Local Maps', competition: 'Low–Medium', targetPage: 'GBP Optimization Service' },
    { keyword: 'technical SEO services United States', intent: 'Commercial / Audit', competition: 'Low', targetPage: 'Technical SEO & Core Web Vitals' },
    { keyword: 'on-page SEO services USA', intent: 'Commercial / Content', competition: 'Low', targetPage: 'On-Page Optimization Service' },
    { keyword: 'white-hat link building services USA', intent: 'Authority / Off-Page', competition: 'Low–Medium', targetPage: 'Off-Page SEO & Digital PR' },
    { keyword: 'local citation building USA', intent: 'Local Trust / NAP', competition: 'Low', targetPage: 'US Directory & Citation Cleanup' },
    { keyword: 'SEO consultant in United States', intent: 'High-Intent Buyer', competition: 'Low–Medium', targetPage: 'Consultation & Free Audit' },
];

const usaCoreServices = [
    {
        num: '01',
        title: 'Local SEO & Google Maps 3-Pack USA',
        link: '/local-seo',
        desc: 'Geo-targeted local optimization, Map Pack ranking signals, hyper-local service-area content, and review velocity workflows built for competitive United States cities and suburbs.',
    },
    {
        num: '02',
        title: 'Google Business Profile Management',
        link: '/google-business-profile-optimization',
        desc: 'Category alignment, service-area tuning, real photo updates, Q&A optimization, and guideline-safe suspension prevention so your US business wins more Map calls.',
    },
    {
        num: '03',
        title: 'On-Page SEO & Search Intent Copywriting',
        link: '/on-page-seo',
        desc: 'Structuring H1–H3 headings, persuasive title tags, meta descriptions, internal links, and conversion-ready service copy tailored to how American buyers search and compare.',
    },
    {
        num: '04',
        title: 'Off-Page SEO & US Authority Backlinks',
        link: '/off-page-seo',
        desc: 'White-hat digital PR, niche-relevant guest placements, and local American community links that strengthen domain authority without risky link schemes.',
    },
    {
        num: '05',
        title: 'United States Local Citations & NAP Cleanup',
        link: '/local-citations',
        desc: 'Auditing and fixing Name, Address, and Phone consistency across Apple Maps, Bing Places, Yelp, BBB, Angi, and primary US data aggregators.',
    },
    {
        num: '06',
        title: 'Technical SEO, Speed & Schema Markup',
        link: '/technical-seo',
        desc: 'Improving Core Web Vitals, mobile usability, crawl budget, canonicals, and JSON-LD structured data so search engines index and rank your site effortlessly.',
    },
];

const usaRegionalHubs = [
    {
        region: 'Northeast & Mid-Atlantic',
        metros: 'New York City, Brooklyn, Queens, Manhattan, The Bronx, Staten Island, Long Island, Nassau County, Newark, Jersey City, Boston, Philadelphia, Washington D.C.',
        focus: 'High-density borough and metro Map Pack competition, multi-location service-area pages, and commercial B2B authority.',
    },
    {
        region: 'Southeast & Florida',
        metros: 'Miami, Orlando, Tampa, Jacksonville, Atlanta, Charlotte, Raleigh, Nashville, Charleston.',
        focus: 'Fast-growing residential home services, healthcare, legal, and seasonal tourism search demand.',
    },
    {
        region: 'Midwest',
        metros: 'Chicago, Columbus, Indianapolis, Detroit, Minneapolis, Milwaukee, Kansas City, St. Louis.',
        focus: 'Cost-effective local citation dominance, manufacturing B2B SEO, and neighborhood-level service targeting.',
    },
    {
        region: 'Southwest & Texas',
        metros: 'Dallas, Houston, Austin, San Antonio, Fort Worth, Phoenix, Scottsdale, Denver, Las Vegas.',
        focus: 'Rapidly expanding metro suburbs, HVAC/roofing/moving Map Pack visibility, and high-converting estimate funnels.',
    },
    {
        region: 'West Coast & Pacific',
        metros: 'Los Angeles, San Diego, San Francisco, San Jose, Sacramento, Seattle, Portland.',
        focus: 'Technical SEO excellence, Core Web Vitals speed optimization, and high-trust content for discerning buyers.',
    },
];

const usaSeoRoadmap = [
    {
        period: 'MONTH 1 • FOUNDATION',
        title: 'Full USA Site Audit, Keyword Mapping & GBP Setup',
        points: [
            'Comprehensive technical crawl, indexability audit, and Core Web Vitals diagnostics',
            'United States competitor gap analysis across your top metro and national keywords',
            'Google Business Profile optimization and US directory citation cleanup',
            'Fixing broken links, duplicate titles, and missing schema markup',
        ],
    },
    {
        period: 'MONTH 2 • OPTIMIZATION',
        title: 'Service Pages, City Landing Pages & On-Page Tuning',
        points: [
            'Rewriting core service pages around high-intent USA commercial keywords',
            'Publishing unique, non-spammy city and service-area pages for priority US markets',
            'Implementing Service, LocalBusiness, and FAQPage JSON-LD structured data',
            'Strengthening internal link architecture toward revenue-generating pages',
        ],
    },
    {
        period: 'MONTH 3–4 • AUTHORITY',
        title: 'White-Hat US Link Building & Conversion Scaling',
        points: [
            'Earning relevant editorial backlinks from trusted United States industry and local sites',
            'Building consistent 5-star review velocity to lock in Google Maps 3-Pack positions',
            'Tracking organic calls, quote forms, and keyword gains in GA4 & Search Console',
            'Refining CTAs and page layouts to maximize leads per organic visitor',
        ],
    },
];

const usaFaqs = [
    {
        id: '01',
        q: 'How long do SEO services in the USA take to show measurable results?',
        a: 'Most United States businesses see early Google Maps 3-Pack movement and call growth within 30 to 60 days after Google Business Profile optimization and citation cleanup. Competitive Page-1 organic rankings across major US cities typically build steadily over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'What is the difference between local SEO services in USA and national USA SEO?',
        a: 'Local SEO services in the USA focus on Google Maps 3-Pack visibility, "near me" searches, and city-specific service pages to drive phone calls and local bookings. National USA SEO targets broader non-geo keywords across all 50 states using deeper content clusters, technical architecture, and high-authority backlinks.',
    },
    {
        id: '03',
        q: 'Do you follow Google guidelines when building city pages for United States markets?',
        a: 'Yes. We never publish thin, copy-pasted doorway pages with swapped city names. Every US city or metro page includes unique local context, service details, neighborhood relevance, and genuine user value so Google rewards your site long-term.',
    },
    {
        id: '04',
        q: 'Can you manage SEO for a US business remotely?',
        a: 'Yes. All keyword research, technical audits, on-page updates, Google Business Profile optimization, US citation building, and monthly reporting are executed seamlessly online with transparent access to your GA4 and Google Search Console data.',
    },
    {
        id: '05',
        q: 'Why invest in SEO services in the United States instead of relying only on Google Ads?',
        a: 'Google Ads stop delivering leads the moment you pause your daily budget, and US click costs keep rising every year. White-hat SEO builds a compounding organic asset that earns higher customer trust and lowers your cost per lead quarter after quarter.',
    },
    {
        id: '06',
        q: 'Which industries in the USA benefit most from your SEO services?',
        a: 'Moving companies, plumbing and HVAC contractors, roofing and solar teams, dental and medical clinics, law firms, home remodelers, real estate groups, and B2B service providers across the United States see strong ROI from combined Local and Technical SEO.',
    },
];

const Locations: React.FC<LocationsProps> = ({ theme }) => {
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
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/seo-services-in-usa#service',
                name: 'SEO Services in USA',
                serviceType: 'Search Engine Optimization & Local SEO Services in United States',
                areaServed: {
                    '@type': 'Country',
                    name: 'United States',
                },
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/seo-services-in-usa',
                description:
                    'Grow organic leads with proven SEO services in USA. Rank #1 in Google Maps 3-Pack and organic search across United States cities with white-hat SEO today.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: usaFaqs.map((f) => ({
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
                <title>SEO Services in USA | Rank #1 on Google Maps &amp; Search</title>
                <meta
                    name="description"
                    content="Grow organic leads with proven SEO services in USA. Rank #1 in Google Maps 3-Pack and organic search across United States cities with white-hat SEO today."
                />
                <meta
                    name="keywords"
                    content="SEO services in USA, local SEO services USA, SEO services in United States, best SEO company in USA, small business SEO USA, Google Business Profile optimization USA, technical SEO United States"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/seo-services-in-usa" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/seo-services-in-usa" />
                <meta property="og:title" content="SEO Services in USA | Rank #1 on Google Maps &amp; Search" />
                <meta
                    property="og:description"
                    content="Grow organic leads with proven SEO services in USA. Rank #1 in Google Maps 3-Pack and organic search across United States cities with white-hat SEO today."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="SEO Services in USA | Rank #1 on Google Maps &amp; Search" />
                <meta
                    name="twitter:description"
                    content="Grow organic leads with proven SEO services in USA. Rank #1 in Google Maps 3-Pack and organic search across United States cities with white-hat SEO today."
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
                                    UNITED STATES SEARCH GROWTH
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
                                SEO Services in USA Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Page-1 Rankings &amp; Leads.</span>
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
                                Winning visibility across the United States requires more than generic checklists. Our
                                white-hat <strong>SEO services in USA</strong> combine technical precision,
                                search-intent copywriting, clean American citations, and{' '}
                                <strong>Google Business Profile optimization</strong> so your company ranks #1 in the
                                Google Maps 3-Pack and organic results across every target city.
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
                                    Get a Free USA SEO Audit ↗
                                </Link>
                                <a
                                    href="#usa-keywords"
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
                                    Explore USA Keywords ↓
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
                                src="/usa-seo-dashboard.jpg"
                                alt="SEO Services in USA dashboard showing +340% organic traffic and Google Maps 3-Pack rankings across major US metros"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHY SEO SERVICES IN USA MATTER ───────────────────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY UNITED STATES BUSINESSES INVEST IN SEO
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why Strategic SEO in the United States Outperforms Rented Traffic
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                The United States digital marketplace is fiercely competitive. Whether you run a local
                                service company or a nationwide B2B brand, prospects check Google reviews, compare top
                                organic listings, and call the businesses that appear most credible. Here is why
                                structured <strong>SEO services in United States</strong> deliver lasting growth:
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
                            {whyUsaSeoMatters.map((item) => (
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

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#111111', overflow: 'hidden' }}>
                            <img
                                src="/usa-seo-before-after.jpg"
                                alt="Before and after SEO Services in United States comparison showing Map Pack #1 and Page 1 US city rankings"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 3. USA KEYWORD RESEARCH & SEARCH INTENT ─────────────────── */}
                <section
                    id="usa-keywords"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                UNITED STATES KEYWORD RESEARCH
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                High-Intent Keywords People Search in the USA for SEO Services
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Effective <strong>local SEO services USA</strong> campaigns start with search intent.
                                American business owners search differently when they need a local Maps specialist
                                versus a national technical consultant. Below are the core commercial and regional
                                keywords we target so your website captures qualified buyers at every stage:
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Target USA Keyword</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Search Intent</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Competition</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Target Landing Page</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {usaKeywordResearch.map((row) => (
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
                                src="/usa-seo-roadmap-blueprint.jpg"
                                alt="United States SEO growth framework connecting technical SEO, Google Business Profile, city pages, and US citations"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 4. CORE SEO SERVICES IN USA ─────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            COMPLETE USA SEO STACK
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            What Is Included in Our SEO Services in the United States
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Every engagement is tailored to your industry, competition level, and target United States
                            service areas—connecting technical health with persuasive local content.
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {usaCoreServices.map((item) => (
                            <div
                                key={item.num}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.75rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    gap: '1rem',
                                }}
                            >
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                                <Link
                                    to={item.link}
                                    style={{
                                        fontSize: '11px',
                                        fontWeight: 800,
                                        letterSpacing: '0.14em',
                                        textTransform: 'uppercase',
                                        color: 'var(--accent-color)',
                                        textDecoration: 'none',
                                    }}
                                >
                                    Explore Service ↗
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── 5. MAJOR UNITED STATES REGIONAL MARKETS ─────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                REGIONAL &amp; METRO COVERAGE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Major United States Metro Markets We Target
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Search competition in New York or Los Angeles looks very different from mid-sized growth
                                markets like Raleigh, Austin, or Columbus. We adapt our USA SEO strategy to match your
                                exact regional landscape:
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {usaRegionalHubs.map((hub) => (
                                <div
                                    key={hub.region}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.5rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.65rem',
                                    }}
                                >
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-color)', margin: 0 }}>
                                        {hub.region}
                                    </h3>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 600, margin: 0 }}>
                                        {hub.metros}
                                    </p>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {hub.focus}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 6. 90-120 DAY USA SEO EXECUTION ROADMAP ─────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            TRANSPARENT EXECUTION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            90–120 Day USA SEO Growth Roadmap
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {usaSeoRoadmap.map((phase) => (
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

                {/* ── 6.5 GOOGLE HELPFUL CONTENT & US SEARCH INTENT ────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 5.5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px', marginBottom: '2rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE-COMPLIANT STRATEGY
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                            How Our SEO Services in USA Meet Google Helpful Content &amp; User Intent Standards
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Many agencies offering cheap SEO services in the USA still rely on outdated shortcuts:
                            spun city-page templates, automated directory blasts, and thin keyword-stuffed paragraphs.
                            Google’s core ranking systems actively demote those tactics because they fail to answer
                            what real American customers actually want to know before requesting a quote.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                            Instead, our United States SEO methodology aligns every page with genuine buyer intent.
                            When a prospect searches for local SEO services in USA or a specialized contractor in
                            their metro area, they want clear proof of expertise, transparent service deliverables,
                            realistic timelines, and frictionless ways to call or book an estimate. By structuring
                            every landing page around real customer questions, clean Core Web Vitals, verified
                            citations, and authentic local signals, your site earns durable rankings that survive
                            algorithm updates.
                        </p>
                        <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                            Whether you are launching a new regional campaign or recovering lost organic traffic across
                            competitive United States markets, every technical fix, content update, and backlink is
                            documented clearly in Google Search Console and GA4—so you always know which keywords,
                            cities, and pages are driving real phone calls and revenue.
                        </p>
                    </div>
                </section>

                {/* ── 7. USA SEO FAQ ──────────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        SEO Services in USA <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {usaFaqs.map((item, idx) => {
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

                {/* ── 8. AEO / GEO & NATIONWIDE COMPETITOR STRATEGY + VISUAL #4 ─ */}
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
                                AI SEARCH &amp; COMPETITIVE AUTHORITY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                Winning Google AI Overviews, ChatGPT &amp; Perplexity Recommendations Nationwide
                            </h2>
                            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
                                Modern US buyers no longer rely exclusively on ten blue links. Decision-makers ask Google AI Overviews, ChatGPT, and Perplexity to compare local agencies, contractors, clinics, and B2B vendors before ever opening a website.
                            </p>
                            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                We structure every United States city and service page with concise answer-first summaries, validated LocalBusiness and Service JSON-LD schema, and consistent third-party directory citations—ensuring both traditional search algorithms and AI answer engines recommend your brand with confidence.
                            </p>
                        </div>

                        {/* Visual #4 & #5: Nationwide AI & Keyword Tier Matrix */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                            <svg viewBox="0 0 400 140" role="img" aria-label="USA AI Search and Organic Readiness" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '6px' }}>
                                <rect x="0" y="0" width="400" height="140" rx="6" fill="#0f172a" />
                                <text x="18" y="26" fill="#38bdf8" fontSize="10" fontWeight="800">USA AEO / GEO &amp; KEYWORD TIER ARCHITECTURE</text>
                                <rect x="18" y="42" width="364" height="22" rx="4" fill="#1e293b" />
                                <rect x="18" y="42" width="330" height="22" rx="4" fill="#0284c7" />
                                <text x="26" y="57" fill="#ffffff" fontSize="10" fontWeight="700">National &amp; Metro Head Terms + Entity Schema</text>
                                <rect x="18" y="74" width="364" height="22" rx="4" fill="#1e293b" />
                                <rect x="18" y="74" width="348" height="22" rx="4" fill="#10b981" />
                                <text x="26" y="89" fill="#ffffff" fontSize="10" fontWeight="700">Low-Competition City &amp; Suburb Conversion Hubs</text>
                                <text x="18" y="122" fill="#94a3b8" fontSize="10">Result: Fast local pipeline + compounding national authority</text>
                            </svg>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.82rem' }}>
                                <div style={{ padding: '0.85rem', border: '1px solid var(--border-color)' }}>
                                    <strong style={{ color: 'var(--accent-color)', display: 'block', marginBottom: '0.25rem' }}>High-Volume US Terms</strong>
                                    SEO services in USA, national local SEO company, multi-location SEO
                                </div>
                                <div style={{ padding: '0.85rem', border: '1px solid var(--border-color)' }}>
                                    <strong style={{ color: 'var(--accent-color)', display: 'block', marginBottom: '0.25rem' }}>Fast-Win Metro Queries</strong>
                                    City + service modifiers across NY, NJ, TX, FL, CA, PA &amp; AZ
                                </div>
                            </div>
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
                                READY TO RANK IN THE UNITED STATES?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Scale Your Organic Pipeline Across the United States
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free SEO audit for your United States website and Google Business Profile. You
                                will receive a clear gap analysis and a practical 90-day plan to outrank local and
                                national competitors.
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
                            Request Free USA SEO Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default Locations;
