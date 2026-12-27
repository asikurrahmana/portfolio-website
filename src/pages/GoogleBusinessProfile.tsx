import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface GoogleBusinessProfileProps {
    theme: 'light' | 'dark';
}

const gbpScenarios = [
    {
        tag: 'SCENARIO 01',
        title: 'Stuck Outside the Top 3 Map Pack',
        desc: 'Your business is verified and open, yet competitors with fewer years in business show up above you on Google Maps and get the first phone calls.',
    },
    {
        tag: 'SCENARIO 02',
        title: 'Incomplete or Half-Setup Profile',
        desc: 'You claimed your listing once, added a phone number and hours, and never touched the categories, services, Q&A, or weekly posts again.',
    },
    {
        tag: 'SCENARIO 03',
        title: 'Suspended or Flagged Listing',
        desc: 'An address change, category edit, or verification glitch caused Google to disable your profile—cutting off your steady stream of local leads.',
    },
    {
        tag: 'SCENARIO 04',
        title: 'Too Busy to Manage Weekly Updates',
        desc: 'You want consistent Google Posts, fresh job photos, spam competitor monitoring, and steady review growth handled cleanly without doing it yourself.',
    },
];

const gbpPillars = [
    {
        num: '01',
        title: 'Primary & Secondary Category Selection',
        desc: 'Your primary category tells Google what your business actually does. Picking a vague category hides you from buyers, while choosing the exact primary and supporting secondary categories opens up dozens of high-intent Map searches.',
    },
    {
        num: '02',
        title: 'Complete Service & Product Menu',
        desc: 'Most profiles leave the Services tab empty. Filling out every individual service with plain-English descriptions helps Google match your listing to specific customer searches instead of just broad terms.',
    },
    {
        num: '03',
        title: 'Real Photos, Videos & Geo-Relevance',
        desc: 'Stock photos get ignored. Uploading clear photos of your team, work vehicles, completed jobs, and storefront shows both customers and Google that your business is active, real, and trustworthy.',
    },
    {
        num: '04',
        title: 'Weekly Google Posts & Offer Updates',
        desc: 'Sharing short weekly updates, seasonal offers, or recent project highlights keeps your profile fresh. Active listings consistently earn more profile taps, direction requests, and direct phone calls.',
    },
    {
        num: '05',
        title: 'Q&A Management & Honest Review Velocity',
        desc: 'Customers read reviews and Q&As before picking up the phone. We seed helpful pre-call questions, set up a simple review request habit for happy clients, and write thoughtful owner replies to every review.',
    },
    {
        num: '06',
        title: 'Suspension Prevention & Spam Defense',
        desc: 'One wrong edit can trigger a profile suspension overnight. We keep your profile 100% compliant with Google guidelines and report fake, keyword-stuffed competitor listings stealing Map Pack spots.',
    },
];

const gbpRoadmap = [
    {
        period: 'DAYS 1 – 30',
        title: 'Audit, Cleanup & Full Profile Rebuild',
        points: [
            'Audit your profile fields, categories, hours, service areas, and edit history',
            'Tune primary and secondary categories to match top buyer search terms',
            'Write clear descriptions for every service and seed helpful customer Q&As',
            'Upload real team and project photos and launch your first weekly GBP posts',
        ],
    },
    {
        period: 'DAYS 31 – 60',
        title: 'Trust Signals, Reviews & Spam Monitoring',
        points: [
            'Roll out an easy review link and SMS/email follow-up habit for happy clients',
            'Reply thoughtfully to all incoming reviews with natural service context',
            'Spot and report competitor listings violating Google naming or address rules',
            'Track early lifts in Map Pack impressions, calls, and direction clicks',
        ],
    },
    {
        period: 'DAYS 61 – 90',
        title: '3-Pack Stability & Conversion Growth',
        points: [
            'Refine weekly offers and seasonal GBP posts around your highest-margin services',
            'Expand photo and Q&A coverage as new customer questions come in',
            'Review 90-day call, direction, and website-tap growth inside GBP Insights',
            'Plan ongoing monthly upkeep or hand over a clean, self-sustaining profile',
        ],
    },
];

const gbpSteps = [
    {
        num: '01',
        title: 'Full Profile Health & Policy Check',
        desc: 'First, I inspect every field in your Google Business Profile—business name, address or service-area setup, hours, categories, attributes, and edit history—to spot anything limiting visibility or risking suspension.',
    },
    {
        num: '02',
        title: 'Category, Service & Description Rebuild',
        desc: 'Next, I restructure your primary and secondary categories, write clear service-by-service descriptions, and update your business summary so customers immediately understand what you do and why they should call.',
    },
    {
        num: '03',
        title: 'Visuals, Q&A & Review System Setup',
        desc: 'I organize your profile photos, publish weekly Google Posts, add helpful customer Q&As, and give your team an easy link and message template so real clients leave steady, detailed reviews.',
    },
    {
        num: '04',
        title: 'Map Pack Tracking & Monthly Insights',
        desc: 'Every month, you see exact Google Business Profile performance numbers: how many people called directly from Maps, tapped for directions, or clicked through from your listing.',
    },
];

const gbpOnlyMistakes = [
    'Adding city names or extra keywords to your business title when they are not on your legal signage.',
    'Creating a second profile at the same address, which causes Google to filter or suspend both listings.',
    'Setting a home or virtual office address as a storefront without visible permanent signage.',
    'Leaving holiday hours, service areas, or phone numbers outdated after moving or changing staff.',
    'Never replying to 4-star or 5-star reviews—or arguing emotionally with an unhappy customer.',
    'Uploading blurry stock images instead of genuine photos of your crew, office, and completed work.',
];

const gbpFaqs = [
    {
        id: '01',
        q: 'How soon do calls increase after Google Business Profile optimization?',
        a: 'Once your categories, services, hours, and photos are properly set up and weekly updates start going out, most businesses see a noticeable lift in Map views and phone calls within 3 to 6 weeks, with stronger 3-Pack stability around 60 to 90 days.',
    },
    {
        id: '02',
        q: 'What is the difference between Local SEO and Google Business Profile optimization?',
        a: 'Google Business Profile optimization focuses specifically on your Google Maps listing—categories, services, posts, photos, Q&As, reviews, and Map Pack compliance. It is the fastest lever for generating direct phone calls and direction requests from Google Maps.',
    },
    {
        id: '03',
        q: 'Can you fix a suspended Google Business Profile?',
        a: 'Yes. If your profile was disabled or suspended for quality or verification issues, I review what triggered the flag, help you organize the right proof documents, clean up the profile details, and handle the reinstatement request.',
    },
    {
        id: '04',
        q: 'Should I show my street address or hide it as a service-area business?',
        a: 'If customers visit your office or shop during business hours and you have permanent signage, showing your address helps. If you travel to customers from a home address or shared space, hiding the street address and setting clean service areas keeps your profile safe from suspension.',
    },
    {
        id: '05',
        q: 'How many reviews do I need to rank in the Google Maps 3-Pack?',
        a: 'There is no fixed number—it depends on the businesses already in your top 3. Steady, genuine reviews every month with detailed customer comments matter far more than a sudden spike of one-word ratings.',
    },
    {
        id: '06',
        q: 'Do weekly Google Business Profile posts actually help?',
        a: 'Yes. Posts show Google and potential customers that your business is open and active today. They also give searchers a clear reason to tap Call Now or Request a Quote right from the Map listing.',
    },
    {
        id: '07',
        q: 'Do I have to share my personal Google password?',
        a: 'Never. You simply add me as a Manager inside your Google Business Profile dashboard—you keep 100% ownership and full control of your listing at all times.',
    },
];

const GoogleBusinessProfile: React.FC<GoogleBusinessProfileProps> = ({ theme }) => {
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
                        name: 'Google Business Profile Optimization',
                        item: 'https://www.localseoexpertpro.com/google-business-profile-optimization',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/google-business-profile-optimization#service',
                name: 'Google Business Profile Optimization & Ranking',
                serviceType: 'Google Business Profile Management & Optimization',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/google-business-profile-optimization',
                image: 'https://www.localseoexpertpro.com/images/google-business-profile-optimization-insights.jpg',
                description:
                    'Guideline-safe Google Business Profile optimization service: category tuning, service menu setup, weekly GBP posts, Q&A seeding, review growth, and suspension recovery.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: gbpFaqs.map((f) => ({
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
                <title>Google Business Profile Optimization &amp; Ranking Service</title>
                <meta
                    name="description"
                    content="Get more phone calls from Google Maps with guideline-safe Google Business Profile optimization. Category tuning, review growth, and suspension recovery."
                />
                <meta
                    name="keywords"
                    content="Google Business Profile optimization service, Google Business Profile ranking expert, GBP management service, Google Business Profile suspension recovery, Google Maps 3-pack optimization, GBP audit"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/google-business-profile-optimization" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.localseoexpertpro.com/google-business-profile-optimization"
                />
                <meta property="og:title" content="Google Business Profile Optimization & Ranking Service" />
                <meta
                    property="og:description"
                    content="Get more phone calls from Google Maps with guideline-safe Google Business Profile optimization. Category tuning, review growth, and suspension recovery."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/google-business-profile-optimization-insights.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Google Business Profile Optimization & Ranking Service" />
                <meta
                    name="twitter:description"
                    content="Get more phone calls from Google Maps with guideline-safe Google Business Profile optimization. Category tuning, review growth, and suspension recovery."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/google-business-profile-optimization-insights.jpg"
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
                                    GOOGLE BUSINESS PROFILE • ASIKUR RAHMAN ASIK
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
                                Turn Your Google Business Profile Into a{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Daily Call Machine.</span>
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
                                Most customers decide who to call right inside Google Maps—looking at your star rating,
                                business categories, recent photos, and reviews before clicking anything else. I help
                                business owners clean up, protect, and rank their{' '}
                                <strong>Google Business Profile</strong> in the top 3 Map Pack so ready-to-book buyers
                                call you first.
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
                                    Get a Free GBP Audit ↗
                                </Link>
                                <a
                                    href="#gbp-before-after"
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
                                    See Before &amp; After ↓
                                </a>
                            </div>

                            {/* Quick Trust Strip */}
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                                    gap: '0.9rem',
                                    paddingTop: '1.25rem',
                                    borderTop: '1px solid var(--border-color)',
                                }}
                            >
                                {[
                                    { title: '100% Compliant', sub: 'Follows Google GBP rules' },
                                    { title: 'Zero Passwords', sub: 'Safe Manager access' },
                                    { title: 'Real Call Tracking', sub: 'Maps calls & directions' },
                                    { title: 'No Lock-In', sub: 'Month-to-month clarity' },
                                ].map((t) => (
                                    <div key={t.title}>
                                        <div style={{ fontSize: '12px', fontWeight: 800 }}>{t.title}</div>
                                        <div style={{ fontSize: '11px', opacity: 0.6 }}>{t.sub}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#121212',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src="/images/google-business-profile-optimization-insights.jpg"
                                alt="Google Business Profile performance insights showing calls, direction requests, and 5-star review velocity"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHO THIS SERVICE IS FOR ──────────────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3rem, 6vw, 5rem) 0',
                        borderTop: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                IS THIS FOR YOUR BUSINESS?
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                Common Situations Where GBP Optimization Pays Off Fast
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {gbpScenarios.map((s) => (
                                <div
                                    key={s.tag}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.5rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {s.tag}
                                    </span>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0.5rem 0 0.6rem 0' }}>{s.title}</h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {s.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 3. GBP BEFORE & AFTER (100% GBP FOCUSED) ────────────────── */}
                <section
                    id="gbp-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.3em',
                                    color: 'var(--accent-color)',
                                    textTransform: 'uppercase',
                                    display: 'block',
                                    marginBottom: '0.75rem',
                                }}
                            >
                                REAL PROFILE TRANSFORMATION
                            </span>
                            <h2
                                style={{
                                    fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
                                    fontWeight: 800,
                                    lineHeight: 1.05,
                                    letterSpacing: '-0.03em',
                                    margin: '0 0 1rem 0',
                                }}
                            >
                                Google Business Profile: Before &amp; After Optimization
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                When a profile is half-filled and neglected, it sits below position #10 where almost
                                nobody taps it. Once categories, services, weekly posts, photos, and review habits are
                                dialed in, profile interactions and phone calls climb steadily.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                                gap: '2rem',
                            }}
                        >
                            {/* Card A: GBP Ranking & Calls Before/After */}
                            <article
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#121212' }}>
                                    <img
                                        src="/images/google-business-profile-before-after-ranking.jpg"
                                        alt="Before and after Google Business Profile rank moving from #11 to Google Maps 3-Pack #1"
                                        width="800"
                                        height="500"
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                    />
                                </div>
                                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
                                        Map Pack Position &amp; Monthly Calls
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        Moving into the top 3 Map Pack spots puts your phone number directly in front of
                                        customers ready to book today.
                                    </p>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div style={{ padding: '1rem', border: '1px solid var(--border-color)', opacity: 0.72 }}>
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Map Rank #11</li>
                                                <li>19 calls per month</li>
                                                <li>Only 1 broad category</li>
                                                <li>No services or Q&amp;A</li>
                                            </ul>
                                        </div>

                                        <div
                                            style={{
                                                padding: '1rem',
                                                border: '1px solid var(--accent-color)',
                                                backgroundColor: 'rgba(255, 66, 18, 0.06)',
                                            }}
                                        >
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                                                AFTER (90 DAYS)
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Google Maps 3-Pack #1</li>
                                                <li>94+ calls per month</li>
                                                <li>Primary + 4 sub-categories</li>
                                                <li>Full service menu &amp; Q&amp;A</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>

                            {/* Card B: GBP Engagement & Trust Signals Before/After */}
                            <article
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#121212' }}>
                                    <img
                                        src="/images/google-maps-3-pack-ranking-effect.jpg"
                                        alt="Google Maps 3-Pack call volume and map pin ranking improvement"
                                        width="800"
                                        height="500"
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                    />
                                </div>
                                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
                                        Customer Trust &amp; Profile Activity
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        Active weekly updates, genuine photos, and thoughtful review replies give buyers
                                        confidence to choose you over nearby competitors.
                                    </p>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div style={{ padding: '1rem', border: '1px solid var(--border-color)', opacity: 0.72 }}>
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>14 old, unanswered reviews</li>
                                                <li>Zero Google Posts in 1 year</li>
                                                <li>3 blurry photos</li>
                                                <li>Outdated holiday hours</li>
                                            </ul>
                                        </div>

                                        <div
                                            style={{
                                                padding: '1rem',
                                                border: '1px solid var(--accent-color)',
                                                backgroundColor: 'rgba(255, 66, 18, 0.06)',
                                            }}
                                        >
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                                                AFTER (90 DAYS)
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>68+ verified 4.9★ reviews</li>
                                                <li>Weekly GBP updates &amp; offers</li>
                                                <li>25+ real job &amp; team photos</li>
                                                <li>100% owner review replies</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* ── 4. WHY GBP RANKINGS WORK THIS WAY ───────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                            gap: 'clamp(2rem, 4vw, 4rem)',
                            alignItems: 'center',
                        }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                INSIDE GOOGLE MAPS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                What Actually Moves a Google Business Profile Into the Top 3
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                Google decides which three businesses show up in the Map Pack by looking at three things:
                                how clearly your profile matches what the customer searched (<strong>Relevance</strong>),
                                how close you are to the searcher (<strong>Distance</strong>), and how active and
                                trusted your business looks to real customers (<strong>Prominence</strong>).
                            </p>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                You cannot move your physical building every week, so we focus on the signals you control:
                                exact categories, complete service menus, real project photos, weekly updates, honest
                                reviews, and clean compliance so your listing never gets flagged.
                            </p>
                        </div>

                        <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#121212', overflow: 'hidden' }}>
                            <img
                                src="/images/google-business-profile-optimization-checklist.jpg"
                                alt="Google Business Profile optimization checklist showing categories, service catalog, weekly posts, Q&A, and review velocity"
                                width="800"
                                height="500"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>
                </section>

                {/* ── 5. 6 GBP PILLARS ────────────────────────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHAT WE OPTIMIZE
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Parts of Our GBP Optimization Service
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Every detail inside your Google Business Profile plays a role in turning Map views into
                                real customer calls.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {gbpPillars.map((item) => (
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
                    </div>
                </section>

                {/* ── 6. 30 / 60 / 90-DAY GBP ROADMAP ─────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            TRANSPARENT TIMELINE
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            What Happens in Your First 90 Days
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {gbpRoadmap.map((phase) => (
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
                </section>

                {/* ── 7. 4-STEP GBP WORKFLOW ──────────────────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                OUR PROCESS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                                How We Optimize &amp; Manage Your Profile
                            </h2>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {gbpSteps.map((step) => (
                                <div
                                    key={step.num}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.75rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.85rem',
                                    }}
                                >
                                    <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--accent-color)' }}>
                                        STEP {step.num}
                                    </span>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: 1.3, margin: 0 }}>
                                        {step.title}
                                    </h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {step.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 8. 6 GBP MISTAKES TO AVOID ──────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            PROFILE SAFETY
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 Google Business Profile Mistakes That Cause Suspensions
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
                            {gbpOnlyMistakes.map((mistake) => (
                                <li key={mistake}>{mistake}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── 9. GBP FAQ ──────────────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Google Business Profile <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {gbpFaqs.map((item, idx) => {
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

                {/* ── 10. CONVERSION CTA BLOCK ────────────────────────────────── */}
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
                                Want More Calls From Your Google Business Profile?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Send me your business name or Maps link for a free, plain-English profile review—no
                                long-term contracts, just practical steps to earn more calls.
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
                                Request Free GBP Audit ↗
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

export default GoogleBusinessProfile;
