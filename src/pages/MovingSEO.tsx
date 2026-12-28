import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface MovingSEOProps {
    theme: 'light' | 'dark';
}

const whySeoMattersForMovers = [
    {
        num: '01',
        title: 'Escape Expensive Google Ads Bidding Wars',
        desc: 'In competitive metro areas, clicks on "movers near me" or "long distance moving company" often cost $15 to $45+ per click—even when the visitor is just price-shopping. Organic SEO and Google Maps 3-Pack rankings generate high-intent quote requests around the clock without charging you for every single click.',
    },
    {
        num: '02',
        title: 'Stop Competing on Shared Lead Aggregators',
        desc: 'Buying shared leads from third-party brokers forces your dispatch and sales team to race five other moving companies to the lowest quote. When families and office managers discover your own website and Google Business Profile directly, you own the conversation from the first phone call.',
    },
    {
        num: '03',
        title: 'Keep Trucks Booked Before Peak Season Hits',
        desc: 'Homeowners and businesses start researching movers three to six weeks before moving day. Ranking on Page 1 ahead of spring and summer peak months fills your calendar in advance instead of leaving trucks idle or forcing last-minute discounts during slower autumn and winter weeks.',
    },
    {
        num: '04',
        title: 'Capture High-Intent Google Maps 3-Pack Calls',
        desc: 'Most local residential moves begin on a smartphone with a quick Google Maps search. A properly optimized Google Business Profile supported by accurate local citations places your phone number, 5-star customer reviews, and estimate link right at the top of mobile search results.',
    },
    {
        num: '05',
        title: 'Build Instant Credibility & Licensing Trust',
        desc: 'Customers worry about hidden fees, damaged furniture, and unlicensed moving brokers. A fast, transparent website displaying your licensing credentials, cargo insurance details, real crew and truck photos, and verified customer reviews turns cautious visitors into confident booked moves.',
    },
    {
        num: '06',
        title: 'Attract Higher-Margin Commercial & Storage Jobs',
        desc: 'Dedicated service pages for corporate office relocations, specialty item handling, full-service packing, climate-controlled storage, and long-distance moves bring in larger contracts that generic directory listings rarely capture.',
    },
];

const whatSeoAchieves = [
    {
        num: '01',
        title: 'Predictable Inbound Quote Requests',
        desc: 'Instead of guessing where next month’s bookings will come from, ranking for commercial moving keywords builds a steady pipeline of phone calls and online estimate forms directly from people actively planning a move.',
    },
    {
        num: '02',
        title: 'Lower Cost Per Booked Move Over Time',
        desc: 'Paid ads reset to zero the moment you pause your budget. Every optimized service page, review, and authoritative backlink compounds over time—driving your acquisition cost down quarter after quarter.',
    },
    {
        num: '03',
        title: 'Stronger Local Brand Authority',
        desc: 'When a prospect sees your moving company in the Google Maps 3-Pack, again in organic Page-1 results, and backed by dozens of detailed customer reviews, they trust your crew before they even dial your number.',
    },
    {
        num: '04',
        title: 'Higher Close Rates on Sales Calls',
        desc: 'Visitors who find your company through organic search have already reviewed your services, service areas, and customer feedback. They call ready to schedule an estimate rather than demanding the cheapest rate.',
    },
];

const movingKeywords = [
    { keyword: 'moving company SEO services', intent: 'Commercial / Hire SEO', competition: 'Low–Medium', targetPage: 'Main Moving SEO Service Page' },
    { keyword: 'SEO for moving companies', intent: 'Commercial / Hire SEO', competition: 'Medium', targetPage: 'Moving Industry SEO Hub' },
    { keyword: 'local SEO for movers', intent: 'Commercial / Local Maps', competition: 'Low–Medium', targetPage: 'Google Maps & Local SEO Page' },
    { keyword: 'how to rank a moving company on Google', intent: 'Problem / Solution', competition: 'Low', targetPage: 'Moving Ranking Strategy Guide' },
    { keyword: 'Google Business Profile for moving companies', intent: 'Solution / Map Pack', competition: 'Low', targetPage: 'GBP Optimization Service' },
    { keyword: 'moving company lead generation SEO', intent: 'Commercial / Leads', competition: 'Low', targetPage: 'Organic Moving Leads Strategy' },
    { keyword: 'long distance moving company SEO', intent: 'Commercial / Long-Distance', competition: 'Low', targetPage: 'Long-Distance Relocation SEO' },
    { keyword: 'SEO consultant for moving and storage companies', intent: 'High-Intent Buyer', competition: 'Low', targetPage: 'Storage & Relocation SEO' },
    { keyword: 'moving company citation building', intent: 'Service / Local Trust', competition: 'Low', targetPage: 'NAP & Directory Cleanup' },
    { keyword: 'best SEO strategy for moving companies', intent: 'Research / Hire SEO', competition: 'Low–Medium', targetPage: '90-Day Moving SEO Roadmap' },
    { keyword: 'commercial moving company SEO', intent: 'B2B / Office Moves', competition: 'Low', targetPage: 'Office Relocation Service Page' },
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
        desc: 'Setting the right primary category (Moving Company) and relevant secondary categories (Moving and Storage Service, Packing Service, Piano Moving Service), configuring service areas properly, publishing weekly updates, uploading real crew and truck photos, and building a steady review workflow.',
    },
    {
        num: '02',
        title: 'Dedicated Service & Moving Route Pages',
        desc: 'Writing unique, genuinely helpful landing pages for Local Residential Moving, Long-Distance Moving, Commercial Office Relocation, Packing Services, and Climate-Controlled Storage—structured with clear headings, real process details, and friction-free quote forms.',
    },
    {
        num: '03',
        title: 'Service-Area Pages Without Doorway Spam',
        desc: 'Creating authentic local pages for the specific cities, neighborhoods, and corridors your trucks serve—highlighting local parking rules, building elevator requirements, and moving timelines so Google rewards each page rather than filtering thin duplicates.',
    },
    {
        num: '04',
        title: 'Moving Directory Citations & NAP Cleanup',
        desc: 'Auditing and correcting inconsistent phone numbers, old warehouse addresses, and duplicate listings across Google, Apple Maps, Bing Places, Yelp, BBB, Angi, and trusted relocation directories so search engines trust your business data.',
    },
    {
        num: '05',
        title: 'Technical SEO, Speed & Mobile Quote Flow',
        desc: 'Optimizing Core Web Vitals, mobile tap targets, click-to-call buttons, and lightweight estimate forms so mobile searchers can request a quote in under 30 seconds without waiting for heavy scripts to load.',
    },
    {
        num: '06',
        title: 'White-Hat Digital PR & Industry Backlinks',
        desc: 'Earning real editorial links from local chambers of commerce, real estate blogs, home improvement publications, storage partners, and community sponsorships to build lasting domain authority.',
    },
];

const movingRoadmap = [
    {
        period: 'DAYS 1–30',
        title: 'Technical Audit, GBP Tune-Up & Citation Cleanup',
        points: [
            'Full website crawl, Core Web Vitals check, and mobile quote-form conversion audit',
            'Google Business Profile category, service-area, Q&A, and photo optimization',
            'Fixing duplicate listings and inconsistent Name, Address, and Phone citations',
            'Keyword mapping across local moving, long-distance, packing, and storage services',
        ],
    },
    {
        period: 'DAYS 31–60',
        title: 'High-Converting Service Pages & Local Content',
        points: [
            'Publishing dedicated pages for residential, commercial, and specialty moves',
            'Adding Service, LocalBusiness, and FAQPage structured data for rich results',
            'Launching a compliant post-move review request workflow for 5-star velocity',
            'Optimizing internal linking so authority flows to your highest-margin quote pages',
        ],
    },
    {
        period: 'DAYS 61–90+',
        title: 'Authority Link Building & Map Pack Dominance',
        points: [
            'Building white-hat backlinks from real estate, relocation, and local community sites',
            'Expanding local service-area coverage based on ranking data and truck capacity',
            'Tracking organic phone calls, form submissions, and booked estimates in GA4',
            'Refining conversion rates so more organic visitors become scheduled moves',
        ],
    },
];

const movingMistakes = [
    'Publishing dozens of copy-pasted city pages where only the city name changes—Google treats thin templates as doorway spam.',
    'Using a virtual office or mail-drop address on your Google Business Profile, which frequently triggers profile suspension.',
    'Hiding licensing numbers, insurance coverage, and real crew photos, making legitimate movers look like anonymous brokers.',
    'Sending search traffic to a slow, cluttered homepage instead of dedicated Local, Long-Distance, or Commercial quote pages.',
    'Ignoring negative reviews instead of replying professionally with clear context and customer-care follow-up.',
    'Relying solely on paid ads or shared lead brokers instead of building an organic search asset your company owns.',
];

const movingFaqs = [
    {
        id: '01',
        q: 'How long does SEO take to generate moving leads?',
        a: 'Most moving companies begin seeing stronger Google Maps visibility and call volume within 30 to 60 days after Google Business Profile optimization and citation cleanup. Competitive Page-1 organic rankings for high-value moving keywords typically build steadily over 90 to 120 days.',
    },
    {
        id: '02',
        q: 'Why is SEO better than buying shared leads for a moving company?',
        a: 'Shared lead brokers sell the same customer inquiry to five or six moving companies at once, forcing a race to the bottom on price. SEO brings homeowners and office managers directly to your website and Google Business Profile, giving you 100% exclusive quote requests and higher profit margins.',
    },
    {
        id: '03',
        q: 'Can SEO help us book long-distance and commercial moves, not just local jobs?',
        a: 'Yes. By building dedicated pages for long-distance relocations, corporate office moves, packing, and storage—supported by authoritative backlinks—your website attracts larger, higher-margin contracts alongside everyday local residential moves.',
    },
    {
        id: '04',
        q: 'Do you follow Google guidelines for service-area moving businesses?',
        a: 'Yes. If your moving company dispatches trucks from a warehouse or operations base without a walk-in customer storefront, we configure your Google Business Profile service areas properly and build compliant local pages without risking suspensions.',
    },
    {
        id: '05',
        q: 'How can an independent moving company outrank big national aggregators?',
        a: 'Google prioritizes genuine local relevance, verified customer reviews, consistent business citations, and helpful service pages for "movers near me" and city-level searches. Focused local SEO lets independent movers beat generic national directories.',
    },
    {
        id: '06',
        q: 'What keywords should a moving company target first?',
        a: 'Start with high-intent commercial keywords tied to your most profitable services—such as local residential moving, office relocation, packing and storage, and your core service areas—before expanding into broader informational moving guides.',
    },
    {
        id: '07',
        q: 'How do we measure if moving company SEO is actually working?',
        a: 'We track real business outcomes: phone calls from Google Business Profile, click-to-call taps on mobile, completed quote request forms in GA4, and keyword movement across your target service areas.',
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
                                    MOVING INDUSTRY SEO SPECIALIST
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
                                Moving Company SEO Services That{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Book More Trucks.</span>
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
                                People searching for movers on Google are ready to hire—not just browse. Instead of
                                burning budget on expensive ad clicks or competing over shared broker leads, our{' '}
                                <strong>moving company SEO services</strong> position your business in the{' '}
                                <strong>Google Maps 3-Pack</strong> and on Page 1 for residential, commercial, and
                                long-distance moving searches so exclusive quote requests come straight to your team.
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
                                src="/moving-seo-hero-dashboard.jpg"
                                alt="Moving Company SEO and Google Maps 3-Pack growth dashboard showing rising organic quote requests"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHY SEO IS IMPORTANT FOR THE MOVING INDUSTRY ─────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY SEO MATTERS IN THE MOVING INDUSTRY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why Search Engine Optimization Is Essential for Moving Companies
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                The moving industry is one of the most competitive service sectors online. Almost every
                                move starts with a search on Google or Google Maps—whether a family is relocating across
                                town, a company is moving offices, or a homeowner needs packing and storage. Without
                                strong organic visibility, even the most reliable moving crew stays invisible while
                                competitors and national lead brokers capture the calls.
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

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#111111', overflow: 'hidden' }}>
                            <img
                                src="/moving-seo-before-after.jpg"
                                alt="Before and after moving company SEO comparison showing Map Pack #1 rankings and exclusive direct calls"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 3. WHAT HAPPENS WHEN YOU DO SEO FOR A MOVING COMPANY ─────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                REAL BUSINESS OUTCOMES
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                What Happens When Your Moving Company Invests in SEO
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                Ranking higher is only valuable when it fills your dispatch calendar with profitable jobs.
                                Here is what consistent, white-hat <strong>SEO for moving companies</strong> delivers for
                                your operations and bottom line:
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {whatSeoAchieves.map((item) => (
                                <div
                                    key={item.num}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.6rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.7rem',
                                    }}
                                >
                                    <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)' }}>
                                        {item.num}
                                    </span>
                                    <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: 0 }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 4. WHY SEO BEATS GOOGLE ADS FOR MOVING COMPANIES ────────── */}
                <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                PURE SEO ADVANTAGE • NO AD WASTE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Why SEO Delivers Better Long-Term ROI Than Paid Ads for Movers
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: '0 0 1rem 0' }}>
                                Many moving businesses spend heavily on Google Ads because they want immediate calls—only
                                to watch cost-per-click surge during summer peak season and vanish the moment the ad
                                budget pauses. Because I specialize exclusively in{' '}
                                <strong>SEO services for moving companies</strong>, every effort builds a lasting
                                organic search asset that your business owns outright.
                            </p>
                            <p style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                                When people search for a mover, the vast majority of clicks go to the{' '}
                                <strong>Google Maps 3-Pack</strong> and organic Page-1 listings rather than "Sponsored"
                                ads. Winning those organic positions earns higher customer trust and reduces your cost
                                per booked move every quarter.
                            </p>
                        </div>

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

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#111111', overflow: 'hidden' }}>
                            <img
                                src="/moving-seo-vs-ads-roi.jpg"
                                alt="12-month ROI comparison chart showing moving company SEO cost per lead dropping while paid ad costs rise"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 5. MOVING COMPANY KEYWORD RESEARCH ──────────────────────── */}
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
                                HIGH-INTENT KEYWORD STRATEGY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Targeted Moving Industry Keywords That Drive Quote Requests
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Instead of wasting months chasing vague terms, we map low- and medium-competition
                                commercial keywords directly to your service pages—capturing decision-makers who are
                                actively comparing moving companies and ready to request an estimate.
                            </p>
                        </div>

                        <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', marginBottom: '2.5rem' }}>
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

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', overflow: 'hidden' }}>
                            <img
                                src="/moving-website-architecture.jpg"
                                alt="High-converting moving company website architecture connecting local, long-distance, commercial, and storage pages to quote forms"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 6. 6 CORE DELIVERABLES + GBP VISUAL ─────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WHAT WE BUILD FOR MOVING COMPANIES
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            6 Core Pillars of Our Moving Company SEO Strategy
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Every campaign combines{' '}
                            <Link to="/local-seo" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
                                Local SEO
                            </Link>
                            ,{' '}
                            <Link to="/google-business-profile" style={{ color: 'var(--accent-color)', textDecoration: 'underline' }}>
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
                            tailored specifically to how customers evaluate and book moving crews.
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

                    <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#141414', overflow: 'hidden' }}>
                        <img
                            src="/moving-gbp-optimization.jpg"
                            alt="Google Business Profile optimization dashboard for a moving company with categories, truck photos, 4.9-star reviews, and call growth"
                            loading="lazy"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                    </div>
                </section>

                {/* ── 7. 90-DAY MOVING SEO ROADMAP ────────────────────────────── */}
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
                    </div>
                </section>

                {/* ── 8. 6 MOVING SEO MISTAKES TO AVOID ───────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            AVOID COSTLY PENALTIES
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 SEO Mistakes That Hold Moving Company Websites Back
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

                {/* ── 9. MOVING SEO FAQ ───────────────────────────────────────── */}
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

                {/* ── 10. CTA BANNER ──────────────────────────────────────────── */}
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
                                READY TO GROW YOUR MOVING FLEET?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                                Turn Local Searches Into Booked Moves Every Week
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Request a free moving company SEO audit. You will get a clear breakdown of your Google
                                Business Profile gaps, competitor rankings, and a practical 90-day roadmap to win more
                                direct moving quotes.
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
                            Request Free Moving Audit ↗
                        </Link>
                    </div>
                </section>
            </main>

            <Footer theme={theme} />
        </div>
    );
};

export default MovingSEO;
