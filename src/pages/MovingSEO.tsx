import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface MovingSEOProps {
    theme: 'light' | 'dark';
}

const usStatesAndCities = [
    { state: 'Alabama', cities: 'Birmingham, Montgomery, Huntsville, Mobile' },
    { state: 'Alaska', cities: 'Anchorage, Fairbanks, Juneau' },
    { state: 'Arizona', cities: 'Phoenix, Tucson, Mesa, Chandler, Scottsdale' },
    { state: 'Arkansas', cities: 'Little Rock, Fayetteville, Fort Smith' },
    { state: 'California', cities: 'Los Angeles, San Diego, San Jose, San Francisco, Fresno, Sacramento' },
    { state: 'Colorado', cities: 'Denver, Colorado Springs, Aurora, Fort Collins' },
    { state: 'Connecticut', cities: 'Bridgeport, New Haven, Hartford, Stamford' },
    { state: 'Delaware', cities: 'Wilmington, Dover, Newark' },
    { state: 'Florida', cities: 'Jacksonville, Miami, Tampa, Orlando, St. Petersburg, Fort Lauderdale' },
    { state: 'Georgia', cities: 'Atlanta, Augusta, Columbus, Savannah' },
    { state: 'Hawaii', cities: 'Honolulu, Hilo, Kailua' },
    { state: 'Idaho', cities: 'Boise, Meridian, Nampa, Idaho Falls' },
    { state: 'Illinois', cities: 'Chicago, Aurora, Naperville, Rockford, Peoria' },
    { state: 'Indiana', cities: 'Indianapolis, Fort Wayne, Evansville, South Bend' },
    { state: 'Iowa', cities: 'Des Moines, Cedar Rapids, Davenport' },
    { state: 'Kansas', cities: 'Wichita, Overland Park, Kansas City, Topeka' },
    { state: 'Kentucky', cities: 'Louisville, Lexington, Bowling Green' },
    { state: 'Louisiana', cities: 'New Orleans, Baton Rouge, Shreveport, Lafayette' },
    { state: 'Maine', cities: 'Portland, Lewiston, Bangor' },
    { state: 'Maryland', cities: 'Baltimore, Columbia, Germantown, Annapolis' },
    { state: 'Massachusetts', cities: 'Boston, Worcester, Springfield, Cambridge' },
    { state: 'Michigan', cities: 'Detroit, Grand Rapids, Ann Arbor, Lansing' },
    { state: 'Minnesota', cities: 'Minneapolis, Saint Paul, Rochester, Duluth' },
    { state: 'Mississippi', cities: 'Jackson, Gulfport, Southaven, Biloxi' },
    { state: 'Missouri', cities: 'Kansas City, St. Louis, Springfield, Columbia' },
    { state: 'Montana', cities: 'Billings, Missoula, Bozeman, Great Falls' },
    { state: 'Nebraska', cities: 'Omaha, Lincoln, Bellevue' },
    { state: 'Nevada', cities: 'Las Vegas, Henderson, Reno, North Las Vegas' },
    { state: 'New Hampshire', cities: 'Manchester, Nashua, Concord' },
    { state: 'New Jersey', cities: 'Newark, Jersey City, Paterson, Elizabeth, Edison' },
    { state: 'New Mexico', cities: 'Albuquerque, Las Cruces, Santa Fe' },
    { state: 'New York', cities: 'New York City, Manhattan, Brooklyn, Queens, The Bronx, Staten Island, Long Island, Nassau County, Buffalo, Rochester, Yonkers, Syracuse, Albany' },
    { state: 'North Carolina', cities: 'Charlotte, Raleigh, Greensboro, Durham, Winston-Salem' },
    { state: 'North Dakota', cities: 'Fargo, Bismarck, Grand Forks' },
    { state: 'Ohio', cities: 'Columbus, Cleveland, Cincinnati, Toledo, Akron' },
    { state: 'Oklahoma', cities: 'Oklahoma City, Tulsa, Norman' },
    { state: 'Oregon', cities: 'Portland, Salem, Eugene, Bend' },
    { state: 'Pennsylvania', cities: 'Philadelphia, Pittsburgh, Allentown, Harrisburg' },
    { state: 'Rhode Island', cities: 'Providence, Warwick, Cranston' },
    { state: 'South Carolina', cities: 'Charleston, Columbia, Greenville, Myrtle Beach' },
    { state: 'South Dakota', cities: 'Sioux Falls, Rapid City, Aberdeen' },
    { state: 'Tennessee', cities: 'Nashville, Memphis, Knoxville, Chattanooga' },
    { state: 'Texas', cities: 'Houston, San Antonio, Dallas, Austin, Fort Worth, El Paso' },
    { state: 'Utah', cities: 'Salt Lake City, West Valley City, Provo, Ogden' },
    { state: 'Vermont', cities: 'Burlington, South Burlington, Rutland' },
    { state: 'Virginia', cities: 'Virginia Beach, Norfolk, Richmond, Arlington, Alexandria' },
    { state: 'Washington', cities: 'Seattle, Spokane, Tacoma, Bellevue, Vancouver' },
    { state: 'West Virginia', cities: 'Charleston, Huntington, Morgantown' },
    { state: 'Wisconsin', cities: 'Milwaukee, Madison, Green Bay, Kenosha' },
    { state: 'Wyoming', cities: 'Cheyenne, Casper, Laramie' },
];

const whySeoMattersForMovers = [
    {
        num: '01',
        title: 'Escape Expensive Google Ads Bidding Wars',
        desc: 'In major United States metro markets, clicks on "movers near me" or "long distance movers" regularly cost $15 to $45+ per click. Organic SEO and Google Maps 3-Pack rankings generate high-intent quote requests without paying for every single click.',
    },
    {
        num: '02',
        title: 'Stop Competing on Shared Lead Aggregators',
        desc: 'Buying shared leads from third-party brokers forces your sales team to race five other moving companies to the lowest price. When homeowners find your own website and Google Business Profile directly, you own the relationship from the first call.',
    },
    {
        num: '03',
        title: 'Capture Peak Moving Season Demand Early',
        desc: 'Families and businesses start researching movers weeks before moving day. Ranking on Page 1 before spring and summer peak months keeps your trucks booked weeks in advance instead of scrambling for last-minute jobs.',
    },
    {
        num: '04',
        title: 'Win Google Maps 3-Pack for Local Moves',
        desc: 'Most local residential moves begin with a quick Google Maps search. An optimized Google Business Profile backed by clean local citations puts your phone number, 5-star reviews, and quote link at the very top of mobile screens.',
    },
    {
        num: '05',
        title: 'Build Instant Trust & USDOT Credibility',
        desc: 'Customers worry about rogue brokers and surprise moving fees. A fast, well-structured website displaying your USDOT/MC credentials, insurance details, real crew photos, and verified reviews converts skeptical visitors into booked estimates.',
    },
    {
        num: '06',
        title: 'Attract High-Margin Commercial & Interstate Jobs',
        desc: 'Dedicated service pages for office relocations, piano or specialty moving, packing services, climate-controlled storage, and state-to-state moves bring in higher-ticket contracts that generic profiles miss.',
    },
];

const movingKeywords = [
    { keyword: 'moving company SEO services', intent: 'Commercial / Hire SEO', competition: 'Low–Medium', targetPage: 'Main Moving SEO Service Page' },
    { keyword: 'SEO for moving companies', intent: 'Commercial / Hire SEO', competition: 'Medium', targetPage: 'Moving Industry SEO Hub' },
    { keyword: 'hire SEO expert for moving company', intent: 'High-Intent Buyer', competition: 'Low', targetPage: 'Consultation & Audit Page' },
    { keyword: 'how to rank a moving company on Google', intent: 'Problem / Solution', competition: 'Low', targetPage: 'Moving Ranking Guide & FAQ' },
    { keyword: 'local SEO for movers', intent: 'Commercial / Local', competition: 'Low–Medium', targetPage: 'Google Maps & Local SEO Page' },
    { keyword: 'Google Business Profile for moving companies', intent: 'Solution / Map Pack', competition: 'Low', targetPage: 'GBP Optimization Service' },
    { keyword: 'moving company lead generation SEO', intent: 'Commercial / Leads', competition: 'Low', targetPage: 'Organic Moving Leads Strategy' },
    { keyword: 'SEO consultant for moving and storage companies', intent: 'High-Intent Buyer', competition: 'Low', targetPage: 'Storage & Relocation SEO' },
    { keyword: 'long distance moving company SEO', intent: 'Commercial / Interstate', competition: 'Low', targetPage: 'Interstate Corridor SEO' },
    { keyword: 'moving company citation building', intent: 'Service / Local Trust', competition: 'Low', targetPage: 'NAP & Directory Cleanup' },
    { keyword: 'best SEO strategy for moving companies', intent: 'Research / Hire SEO', competition: 'Low–Medium', targetPage: '90-Day Moving SEO Roadmap' },
    { keyword: 'white-hat link building for movers', intent: 'Authority / Off-Page', competition: 'Low', targetPage: 'Digital PR & Backlinks' },
];

const seoVsAdsRows = [
    { factor: 'Monthly Cost Structure', seo: 'Fixed SEO investment—no per-click fees', ads: '$15–$45+ every time someone clicks' },
    { factor: 'When You Pause Spending', seo: 'Rankings and organic calls keep coming in', ads: 'Traffic and calls drop to zero immediately' },
    { factor: 'Customer Trust Factor', seo: 'High trust in Google Maps 3-Pack & Page 1', ads: 'Many homeowners skip "Sponsored" labels' },
    { factor: 'Lead Exclusivity', seo: '100% exclusive calls & quote forms', ads: 'Often compared alongside 3–4 other ads' },
    { factor: '12-Month Cost Per Move', seo: 'Drops every quarter as rankings compound', ads: 'Rises every summer during peak competition' },
];

const movingDeliverables = [
    {
        num: '01',
        title: 'Google Business Profile & Map Pack Optimization',
        desc: 'Tuning your primary category (Moving Company) and secondary categories (Moving and Storage Service, Piano Moving Service, Packaging Supply Store), adding service-area coverage, weekly moving tips posts, real truck/crew photos, and a guideline-safe review workflow.',
    },
    {
        num: '02',
        title: 'City, Suburb & Route Landing Pages',
        desc: 'Building unique, helpful pages for the specific United States cities, counties, and interstate corridors your trucks serve—so you rank for local residential moves, apartment moves, and state-to-state relocations without duplicate doorway content.',
    },
    {
        num: '03',
        title: 'Service-Specific On-Page SEO',
        desc: 'Creating focused pages for Local Moving, Long-Distance Moving, Commercial Office Relocation, Packing Services, and Storage—structured with clear H1–H3 headings, persuasive meta tags, and fast quote request forms.',
    },
    {
        num: '04',
        title: 'Moving Directory Citations & NAP Cleanup',
        desc: 'Cleaning up inconsistent phone numbers, old warehouse addresses, and duplicate listings across Apple Maps, Bing Places, Yelp, BBB, Angi, Moving.com, and United States local chambers.',
    },
    {
        num: '05',
        title: 'Technical Speed, Mobile UX & Schema',
        desc: 'Optimizing mobile Core Web Vitals for homeowners searching on the go, fixing index bloat, and implementing MovingCompany / LocalBusiness, Service, and FAQPage JSON-LD schema.',
    },
    {
        num: '06',
        title: 'White-Hat Local Links & Digital PR',
        desc: 'Earning real backlinks from local real estate blogs, apartment guides, university relocation resources, neighborhood associations, and chamber of commerce directories.',
    },
];

const movingRoadmap = [
    {
        period: 'MONTH 1',
        title: 'Audit, GBP Tune-Up & Quote Tracking',
        points: [
            'Run a 50-point website & Google Business Profile audit against top United States metro competitors',
            'Fix call tracking, GA4 quote-form attribution, and Google Search Console indexing',
            'Optimize GBP categories, service lists, USDOT trust signals, and NAP citations',
        ],
    },
    {
        period: 'MONTH 2',
        title: 'Service & Service-Area Page Rollout',
        points: [
            'Launch or rewrite dedicated pages for Local, Long-Distance, Commercial, and Packing',
            'Build unique city/suburb landing pages with real neighborhood and route details',
            'Implement MovingCompany Schema.org markup and tighten internal linking',
        ],
    },
    {
        period: 'MONTH 3–4',
        title: 'Local Links, Reviews & Peak Season Scale',
        points: [
            'Earn white-hat backlinks from real estate, storage, and community partner sites',
            'Scale verified 5-star customer reviews after every completed move',
            'Track geo-grid Map Pack rankings and cost-per-booked-move improvements',
        ],
    },
];

const movingMistakes = [
    'Creating 50 thin, copy-pasted city pages where only the city name changes—Google treats these as doorway spam.',
    'Putting a virtual office or UPS Store mailbox on your Google Business Profile, which causes immediate suspension.',
    'Hiding your USDOT/MC numbers and insurance info, making legitimate movers look like unlicensed brokers.',
    'Sending paid and organic traffic to a slow homepage instead of dedicated Local vs. Long-Distance quote pages.',
    'Ignoring negative moving reviews instead of responding calmly with clear customer-service context.',
    'Relying 100% on shared lead brokers instead of building an organic asset you own.',
];

const movingFaqs = [
    {
        id: '01',
        q: 'How long does SEO take to bring moving leads for a United States moving company?',
        a: 'Most moving companies see early Google Maps call growth within 30 to 60 days after Google Business Profile optimization and citation cleanup. Competitive Page-1 organic rankings for local and long-distance moving terms typically build over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'Can SEO help us get long-distance and interstate moves, not just local jobs?',
        a: 'Yes. By creating dedicated interstate corridor pages, long-distance service guides, and authority backlinks from relocation and real estate resources, your website can capture high-ticket state-to-state moves alongside local residential jobs.',
    },
    {
        id: '03',
        q: 'Why is Google Business Profile so important for moving companies?',
        a: 'When someone searches "movers near me" on a phone, the Google Maps 3-Pack sits above organic website links. A well-optimized profile with steady 5-star reviews and real crew photos generates direct calls before prospects ever compare five other websites.',
    },
    {
        id: '04',
        q: 'Do you follow Google rules for service-area moving companies?',
        a: 'Yes. If your moving company dispatches trucks from a warehouse or home base without a customer-facing office, we configure service areas properly and build compliant local landing pages without risking GBP suspensions.',
    },
    {
        id: '05',
        q: 'How do you compete against giant national moving aggregators?',
        a: 'National lead brokers have broad authority, but Google strongly prefers genuine local movers for city-specific and Map Pack searches. Hyper-local pages, authentic customer reviews, clean NAP citations, and local partnerships help independent movers win top spots.',
    },
    {
        id: '06',
        q: 'What keywords should a moving company target first?',
        a: 'Start with high-intent commercial keywords tied to your highest-margin services—such as local residential moving, office relocation, packing and storage, and specific suburb or route pages—rather than overly broad national terms.',
    },
    {
        id: '07',
        q: 'How do we track whether SEO is actually booking moves?',
        a: 'We set up GA4 conversion tracking on your quote forms, click-to-call buttons, and Google Business Profile call and direction insights so you see exactly how many estimate requests come from organic search and Maps each month.',
    },
];

const MovingSEO: React.FC<MovingSEOProps> = ({ theme }) => {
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
                        name: 'Moving Company SEO',
                        item: 'https://www.localseoexpertpro.com/moving-company-seo',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/moving-company-seo#service',
                name: 'Moving Company SEO Services',
                serviceType: 'SEO Services for Moving Companies',
                areaServed: [
                    { '@type': 'Country', name: 'United States' },
                    { '@type': 'State', name: 'New York' },
                    { '@type': 'State', name: 'New Jersey' },
                    { '@type': 'City', name: 'Brooklyn' },
                    { '@type': 'City', name: 'Manhattan' },
                    { '@type': 'City', name: 'Queens' },
                    { '@type': 'City', name: 'The Bronx' },
                    { '@type': 'City', name: 'Staten Island' },
                    { '@type': 'Place', name: 'Nassau County' },
                    { '@type': 'Place', name: 'Long Island' },
                ],
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/moving-company-seo',
                description:
                    'Grow your moving business with proven moving company SEO strategies. Attract local customers, improve Google visibility, and get more quote requests.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: movingFaqs.map((f) => ({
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
                <title>Moving Company SEO Services | Rank Movers #1 on Google</title>
                <meta
                    name="description"
                    content="Grow your moving business with proven moving company SEO strategies. Attract local customers, improve Google visibility, and get more quote requests."
                />
                <meta
                    name="keywords"
                    content="moving company SEO services, SEO for moving companies, local SEO for movers, Google Business Profile for movers, moving company lead generation SEO, long distance moving SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/moving-company-seo" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/moving-company-seo" />
                <meta property="og:title" content="Moving Company SEO Services | Rank Movers #1 on Google" />
                <meta
                    property="og:description"
                    content="Grow your moving business with proven moving company SEO strategies. Attract local customers, improve Google visibility, and get more quote requests."
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Moving Company SEO Services | Rank Movers #1 on Google" />
                <meta
                    name="twitter:description"
                    content="Grow your moving business with proven moving company SEO strategies. Attract local customers, improve Google visibility, and get more quote requests."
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
                                    MOVING INDUSTRY SEO • UNITED STATES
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
                                SEO for United States Moving Companies That{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Books More Trucks.</span>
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
                                Homeowners and businesses searching for movers on Google are ready to book—not browse.
                                Instead of overpaying for $30+ ad clicks or fighting over shared broker leads, our{' '}
                                <strong>moving company SEO services</strong> put your brand in the{' '}
                                <strong>Google Maps 3-Pack</strong> and on Page 1 for local, commercial, and
                                long-distance moving searches across your United States service areas.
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
                                    Get a Free Moving SEO Audit ↗
                                </Link>
                                <a
                                    href="#moving-keywords"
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
                                    See Keyword Research ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Custom Moving SEO Lead & Map Pack Lift Visual */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.35rem',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    UNITED STATES MOVING SEO IMPACT
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>ORGANIC + MAPS 3-PACK</span>
                            </div>

                            <svg
                                viewBox="0 0 420 175"
                                role="img"
                                aria-label="Moving company SEO lead growth chart showing Google Maps calls and organic quote requests increasing over 90 days"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="420" height="175" rx="6" fill="#1a1a1a" />
                                <line x1="24" y1="140" x2="396" y2="140" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                                <path
                                    d="M 28 132 C 100 124, 165 102, 225 76 C 285 50, 340 32, 392 22"
                                    fill="none"
                                    stroke="#ff4212"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <circle cx="28" cy="132" r="4" fill="#ff4212" />
                                <circle cx="165" cy="102" r="4" fill="#ff4212" />
                                <circle cx="285" cy="50" r="4" fill="#ff4212" />
                                <circle cx="392" cy="22" r="5" fill="#10b981" />
                                <text x="28" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 1</text>
                                <text x="192" y="160" fill="rgba(255,255,255,0.55)" fontSize="10">MONTH 2</text>
                                <text x="340" y="160" fill="#10b981" fontSize="10" fontWeight="700">MONTH 3–4</text>
                            </svg>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                                {[
                                    { val: '#1–3', label: 'Maps 3-Pack' },
                                    { val: '-44%', label: 'Lower Lead Cost' },
                                    { val: '100%', label: 'Exclusive Leads' },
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

                {/* ── 2. WHY SEO IS IMPORTANT FOR MOVING COMPANIES (LISTED) ───── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY MOVERS NEED SEO
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                6 Reasons SEO Is Critical for United States Moving Companies
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                The United States moving industry is one of the most competitive local markets online.
                                Here is why investing in organic search and Google Maps visibility outperforms renting
                                clicks every month.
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
                            {whySeoMattersForMovers.map((item) => (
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

                        {/* Visual #2: Google Ads vs. Shared Brokers vs. Moving SEO Comparison */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    LEAD CHANNEL COMPARISON (UNITED STATES MOVERS)
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>WHY OWNED SEO WINS</span>
                            </div>
                            <svg
                                viewBox="0 0 820 155"
                                role="img"
                                aria-label="Comparison chart showing Shared Lead Brokers, Google Paid Ads, and Moving SEO & Maps 3-Pack"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="155" rx="6" fill="#1a1a1a" />
                                <rect x="18" y="20" width="245" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="34" y="46" fill="rgba(255,255,255,0.65)" fontSize="11" fontWeight="700">SHARED LEAD BROKERS</text>
                                <text x="34" y="72" fill="#ffffff" fontSize="15" fontWeight="800">5–6 Competitors</text>
                                <text x="34" y="94" fill="rgba(255,255,255,0.6)" fontSize="11">Price wars &amp; low close rate</text>
                                <text x="34" y="116" fill="#ef4444" fontSize="11" fontWeight="700">Low Margin</text>

                                <rect x="287" y="20" width="245" height="115" rx="5" fill="#222" stroke="rgba(255,255,255,0.12)" />
                                <text x="303" y="46" fill="rgba(255,255,255,0.65)" fontSize="11" fontWeight="700">GOOGLE ADS (PPC)</text>
                                <text x="303" y="72" fill="#ffffff" fontSize="15" fontWeight="800">$15 – $45 / Click</text>
                                <text x="303" y="94" fill="rgba(255,255,255,0.6)" fontSize="11">Stops the moment you pause</text>
                                <text x="303" y="116" fill="#f59e0b" fontSize="11" fontWeight="700">Rented Traffic</text>

                                <rect x="556" y="20" width="246" height="115" rx="5" fill="#1f1614" stroke="#ff4212" strokeWidth="1.5" />
                                <text x="572" y="46" fill="#ff4212" fontSize="11" fontWeight="800">MOVING SEO + MAPS 3-PACK</text>
                                <text x="572" y="72" fill="#ffffff" fontSize="15" fontWeight="800">100% Exclusive Calls</text>
                                <text x="572" y="94" fill="rgba(255,255,255,0.75)" fontSize="11">Compounding asset you own</text>
                                <text x="572" y="116" fill="#10b981" fontSize="11" fontWeight="700">Highest Long-Term ROI</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 2.5 WHY SEO BEATS GOOGLE ADS FOR MOVING COMPANIES ────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                PURE SEO ADVANTAGE • NO AD WASTE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why SEO Delivers More Profit Than Google Ads for Moving Companies
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                                Many moving companies burn thousands of dollars every month on Google Ads because they
                                want phone calls fast—only to watch their cost-per-click skyrocket during peak moving
                                season and disappear the day they pause their ad budget. Because I focus 100% on{' '}
                                <strong>SEO services for moving companies</strong> (not paid ad management), every
                                dollar goes into building a permanent search asset your company owns.
                            </p>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                When homeowners in the United States search for a mover, more than 80% of clicks go to
                                the <strong>Google Maps 3-Pack</strong> and organic Page-1 results rather than paid
                                "Sponsored" listings. Ranking organically means you earn higher trust, lower your
                                cost-per-booked-move every quarter, and keep leads flowing all year long.
                            </p>
                        </div>

                        {/* Comparison Table */}
                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Comparison Factor</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-color)' }}>Pure Moving SEO</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Google Ads (PPC)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {seoVsAdsRows.map((r) => (
                                        <tr key={r.factor} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 700 }}>{r.factor}</td>
                                            <td style={{ padding: '0.95rem 1rem', fontWeight: 600 }}>{r.seo}</td>
                                            <td style={{ padding: '0.95rem 1rem', opacity: 0.75 }}>{r.ads}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Visual #6 & #7: 12-Month ROI Curve + Click Share */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', color: '#ffffff', padding: '1.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: '#ff4212', display: 'block', marginBottom: '0.75rem' }}>
                                    12-MONTH COMPOUNDING ROI
                                </span>
                                <svg viewBox="0 0 400 150" role="img" aria-label="12-month ROI curve comparing compounding Moving SEO against flat Google Ads" style={{ width: '100%', height: 'auto', display: 'block' }}>
                                    <rect x="0" y="0" width="400" height="150" rx="5" fill="#1a1a1a" />
                                    <line x1="20" y1="120" x2="380" y2="120" stroke="rgba(255,255,255,0.12)" />
                                    <path d="M 24 88 L 376 88" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeDasharray="5 5" fill="none" />
                                    <path d="M 24 114 C 120 106, 220 72, 376 20" stroke="#10b981" strokeWidth="3" fill="none" />
                                    <text x="24" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">Q1</text>
                                    <text x="195" y="138" fill="rgba(255,255,255,0.55)" fontSize="10">Q2–Q3</text>
                                    <text x="335" y="138" fill="#10b981" fontSize="10" fontWeight="700">Q4 ROI</text>
                                    <text x="240" y="80" fill="rgba(255,255,255,0.6)" fontSize="10">Google Ads (Flat)</text>
                                    <text x="235" y="34" fill="#10b981" fontSize="10" fontWeight="700">Moving SEO (Compounds)</text>
                                </svg>
                            </div>

                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', color: '#ffffff', padding: '1.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: '#ff4212', display: 'block', marginBottom: '0.75rem' }}>
                                    WHERE MOVING CLICKS GO ON GOOGLE
                                </span>
                                <svg viewBox="0 0 400 150" role="img" aria-label="Click distribution chart showing 82% of moving clicks go to Google Maps 3-Pack and Organic Page 1" style={{ width: '100%', height: 'auto', display: 'block' }}>
                                    <rect x="0" y="0" width="400" height="150" rx="5" fill="#1a1a1a" />
                                    <text x="20" y="34" fill="#ffffff" fontSize="11" fontWeight="700">Google Maps 3-Pack (44%)</text>
                                    <rect x="20" y="42" width="220" height="14" rx="3" fill="#ff4212" />
                                    <text x="20" y="78" fill="#ffffff" fontSize="11" fontWeight="700">Organic Page 1 Results (38%)</text>
                                    <rect x="20" y="86" width="190" height="14" rx="3" fill="#10b981" />
                                    <text x="20" y="122" fill="rgba(255,255,255,0.65)" fontSize="11">Paid Sponsored Ads (18%)</text>
                                    <rect x="20" y="130" width="90" height="10" rx="3" fill="rgba(255,255,255,0.28)" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 3. MOVING COMPANY KEYWORD RESEARCH (USA) ────────────────── */}
                <section
                    id="moving-keywords"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                UNITED STATES KEYWORD RESEARCH
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Targeted Low &amp; Medium-Competition Moving Keywords
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Instead of fighting national portals on broad keywords alone, we target high-intent
                                commercial and local phrases that United States moving decision-makers actually search
                                when ready to hire.
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.94rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.04)' }}>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Target Keyword</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Search Intent</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Competition</th>
                                        <th style={{ padding: '1rem', fontWeight: 800, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Recommended Page</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {movingKeywords.map((row) => (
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

                        {/* Visual #3: US Moving Buyer Search Funnel */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                marginTop: '2rem',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    UNITED STATES MOVING BUYER INTENT FUNNEL
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>SEARCH TO BOOKED ESTIMATE</span>
                            </div>
                            <svg
                                viewBox="0 0 820 135"
                                role="img"
                                aria-label="Moving buyer search intent funnel from local and interstate searches to Google Maps 3-Pack and booked moving estimates"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="10" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="97" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Local &amp; Interstate</text>
                                <text x="97" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Buyer Keyword Searches</text>

                                <line x1="185" y1="67" x2="220" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="220" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="#ff4212" />
                                <text x="307" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Maps 3-Pack &amp; Page 1</text>
                                <text x="307" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">GBP + City Service Pages</text>

                                <line x1="395" y1="67" x2="430" y2="67" stroke="#ff4212" strokeWidth="2" />

                                <rect x="430" y="22" width="175" height="90" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.18)" />
                                <text x="517" y="56" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">USDOT &amp; 5★ Reviews</text>
                                <text x="517" y="76" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Instant Homeowner Trust</text>

                                <line x1="605" y1="67" x2="640" y2="67" stroke="#10b981" strokeWidth="2" />

                                <rect x="640" y="22" width="170" height="90" rx="6" fill="#1e1e1e" stroke="#10b981" />
                                <text x="725" y="56" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Booked Estimates</text>
                                <text x="725" y="76" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">Direct Calls &amp; Forms</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 4. 6 MOVING SEO DELIVERABLES ────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WHAT WE BUILD FOR MOVERS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            6 Core Parts of Our Moving Company SEO Strategy
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Built around how United States homeowners, apartment renters, and office managers actually
                            search and compare moving companies.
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
                        {movingDeliverables.map((item) => (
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

                    {/* Visual #4: Moving Company SEO Before & After Benchmark */}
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
                                MOVING COMPANY SEO: BEFORE VS. AFTER (90–120 DAYS)
                            </span>
                            <span style={{ fontSize: '11px', opacity: 0.65 }}>UNITED STATES SERVICE AREA GROWTH</span>
                        </div>
                        <svg
                            viewBox="0 0 820 150"
                            role="img"
                            aria-label="Before and after moving company SEO chart showing monthly calls rising from 14 to 85+ and Map Pack rank from #12 to #1"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        >
                            <rect x="0" y="0" width="820" height="150" rx="6" fill="#1a1a1a" />
                            <text x="24" y="34" fill="rgba(255,255,255,0.65)" fontSize="11" fontWeight="700">EXCLUSIVE MONTHLY MOVING CALLS</text>
                            <rect x="24" y="46" width="85" height="16" rx="3" fill="rgba(255,255,255,0.22)" />
                            <text x="118" y="58" fill="rgba(255,255,255,0.75)" fontSize="11">Before: 14 calls/mo</text>
                            <rect x="24" y="70" width="320" height="16" rx="3" fill="#10b981" />
                            <text x="354" y="82" fill="#10b981" fontSize="11" fontWeight="700">After: 85+ calls/mo</text>

                            <text x="480" y="34" fill="rgba(255,255,255,0.65)" fontSize="11" fontWeight="700">GOOGLE MAPS POSITION</text>
                            <rect x="480" y="46" width="160" height="16" rx="3" fill="rgba(255,255,255,0.22)" />
                            <text x="650" y="58" fill="rgba(255,255,255,0.75)" fontSize="11">Before: #12</text>
                            <rect x="480" y="70" width="270" height="16" rx="3" fill="#ff4212" />
                            <text x="760" y="82" fill="#ff4212" fontSize="11" fontWeight="700">#1</text>

                            <text x="24" y="124" fill="rgba(255,255,255,0.55)" fontSize="11">Cost Per Lead: -44%  |  NAP Citations: 100% Clean  |  USDOT Trust &amp; Verified Reviews: 4.9★</text>
                        </svg>
                        {/* Visual #8 & #9: Interstate Corridor Architecture + Owner Search Intent */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', color: '#ffffff', padding: '1.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: '#ff4212', display: 'block', marginBottom: '0.75rem' }}>
                                    INTERSTATE &amp; LOCAL SITE ARCHITECTURE
                                </span>
                                <svg viewBox="0 0 400 140" role="img" aria-label="Moving company website architecture connecting main hub to local city pages and interstate routes" style={{ width: '100%', height: 'auto', display: 'block' }}>
                                    <rect x="125" y="10" width="150" height="32" rx="4" fill="#ff4212" />
                                    <text x="200" y="30" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">Moving Website Hub</text>
                                    <line x1="200" y1="42" x2="70" y2="84" stroke="rgba(255,255,255,0.35)" />
                                    <line x1="200" y1="42" x2="200" y2="84" stroke="rgba(255,255,255,0.35)" />
                                    <line x1="200" y1="42" x2="330" y2="84" stroke="rgba(255,255,255,0.35)" />
                                    <rect x="10" y="84" width="120" height="40" rx="4" fill="#1e1e1e" stroke="#10b981" />
                                    <text x="70" y="108" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">Local City Pages</text>
                                    <rect x="140" y="84" width="120" height="40" rx="4" fill="#1e1e1e" stroke="#10b981" />
                                    <text x="200" y="108" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">Long-Distance Routes</text>
                                    <rect x="270" y="84" width="120" height="40" rx="4" fill="#1e1e1e" stroke="#10b981" />
                                    <text x="330" y="108" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">Commercial &amp; Storage</text>
                                </svg>
                            </div>

                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', color: '#ffffff', padding: '1.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: '#ff4212', display: 'block', marginBottom: '0.75rem' }}>
                                    WHAT MOVING OWNERS SEARCH TO HIRE SEO
                                </span>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', fontSize: '12px' }}>
                                    {[
                                        'SEO for moving companies',
                                        'Moving company SEO services',
                                        'Local SEO for movers',
                                        'Rank moving company on Google',
                                        'GBP optimization for movers',
                                        'Moving lead generation SEO',
                                    ].map((kw) => (
                                        <div key={kw} style={{ border: '1px solid rgba(255,255,255,0.12)', padding: '0.65rem 0.75rem', backgroundColor: '#1a1a1a', fontWeight: 600 }}>
                                            {kw}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 6. 90-DAY MOVING SEO ROADMAP ────────────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                STEP-BY-STEP EXECUTION
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                                How Your Moving Company Scales in 90–120 Days
                            </h2>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {movingRoadmap.map((phase) => (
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
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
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

                        {/* Visual #5: USDOT Trust & Moving GBP Checklist Card */}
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
                                    TRUST &amp; CONVERSION CHECKLIST
                                </span>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                    What Turns Moving Searchers Into Booked Estimates
                                </h3>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                                    Rankings bring the click, but trust closes the estimate. Every United States moving
                                    campaign highlights your licensing, real crew photos, transparent quote options, and
                                    verified post-move reviews.
                                </p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { label: 'USDOT / MC Visible', status: 'VERIFIED' },
                                    { label: 'GBP Moving Categories', status: 'OPTIMIZED' },
                                    { label: 'Real Crew & Truck Photos', status: 'ACTIVE' },
                                    { label: 'Post-Move Review Flow', status: '4.9★ AVG' },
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

                {/* ── 6.5 ALL 50 UNITED STATES & CITIES A–Z COVERAGE ──────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '840px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            A TO Z COVERAGE • UNITED STATES
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                            United States States &amp; Cities We Target for Moving Companies (A–Z)
                        </h2>
                        <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Whether your trucks handle local residential moves in one metro area or interstate
                            relocations across state lines, we build unique, non-spammy service-area pages tailored to
                            every United States market below:
                        </p>
                    </div>

                    {/* Priority New York & New Jersey Metro Locations */}
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
                            padding: '1.5rem',
                            marginBottom: '2rem',
                        }}
                    >
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)', display: 'block', marginBottom: '0.75rem' }}>
                            PRIORITY METRO &amp; BOROUGH COVERAGE
                        </span>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
                                gap: '0.75rem',
                            }}
                        >
                            {[
                                'New York',
                                'Brooklyn',
                                'Staten Island',
                                'New Jersey',
                                'Queens',
                                'Manhattan',
                                'Nassau County',
                                'Long Island',
                                'The Bronx',
                            ].map((loc) => (
                                <div
                                    key={loc}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '0.75rem 1rem',
                                        fontSize: '0.92rem',
                                        fontWeight: 700,
                                        backgroundColor: 'var(--bg-color)',
                                    }}
                                >
                                    {loc}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                            gap: '1rem',
                        }}
                    >
                        {usStatesAndCities.map((item) => (
                            <div
                                key={item.state}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    padding: '1.1rem 1.25rem',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                }}
                            >
                                <div style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--accent-color)', marginBottom: '0.35rem' }}>
                                    {item.state}
                                </div>
                                <div style={{ fontSize: '0.86rem', lineHeight: 1.55, opacity: 0.8 }}>
                                    {item.cities}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── 7. 6 MOVING SEO MISTAKES TO AVOID ───────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            AVOID COSTLY PENALTIES
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 SEO Mistakes That Hurt Moving Company Rankings
                        </h2>
                        <ul
                            style={{
                                margin: 0,
                                paddingLeft: '1.25rem',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                                gap: '0.9rem 2rem',
                                fontSize: '0.96rem',
                                lineHeight: 1.65,
                                opacity: 0.84,
                            }}
                        >
                            {movingMistakes.map((mistake) => (
                                <li key={mistake}>{mistake}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── 7. MOVING SEO FAQ ───────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Moving Company SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {movingFaqs.map((item, idx) => {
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

                {/* ── 8. CONVERSION CTA BLOCK ─────────────────────────────────── */}
                <section className="container" style={{ paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
                    <div
                        style={{
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
                            padding: 'clamp(2rem, 4vw, 3.5rem)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '2rem',
                        }}
                    >
                        <div style={{ maxWidth: '600px' }}>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)', fontWeight: 800, margin: '0 0 0.75rem 0' }}>
                                Ready to Book More Exclusive Moving Jobs?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Share your moving company website and target United States cities for a free SEO
                                audit—get a clear plan to win Maps 3-Pack calls and Page-1 leads.
                            </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                                    textAlign: 'center',
                                }}
                            >
                                Request Free Moving SEO Audit ↗
                            </Link>
                            <span style={{ fontSize: '13px', opacity: 0.8 }}>
                                Phone: <strong>01604567736</strong> • Email: <strong>asikurrahmana608@gmail.com</strong>
                            </span>
                        </div>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default MovingSEO;
