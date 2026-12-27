import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface GoogleBusinessProfileProps {
    theme: 'light' | 'dark';
}

const gbpDeliverables = [
    {
        num: '01',
        title: 'Primary & Secondary Category Tuning',
        desc: 'Choosing the exact primary category and supporting secondary categories is one of the strongest Google Business Profile ranking factors. We analyze top-ranking Map Pack competitors and align your categories with high-intent buyer searches.',
    },
    {
        num: '02',
        title: 'Complete Service & Product Catalog Setup',
        desc: 'We build out every service your business offers with keyword-clear, natural descriptions and structured service categories so Google understands all the queries your profile should rank for.',
    },
    {
        num: '03',
        title: 'Weekly Google Posts, Photos & Q&A Seeding',
        desc: 'Active profiles earn stronger engagement and trust. We publish weekly GBP updates, add real project and team photos with clean metadata, and seed helpful Q&As that answer common customer questions before they call.',
    },
    {
        num: '04',
        title: 'NAP Consistency & Local Citation Alignment',
        desc: 'Conflicting business names, old phone numbers, or duplicate listings weaken Google Business Profile prominence. We clean up duplicate profiles and align your Name, Address, and Phone across trusted directories.',
    },
    {
        num: '05',
        title: 'Guideline-Safe Review Velocity & Replies',
        desc: 'Steady, authentic customer reviews build both ranking prominence and buyer trust. We set up a simple review request workflow and craft keyword-natural, helpful owner replies to every review.',
    },
    {
        num: '06',
        title: 'Suspension Recovery & Spam Fighting',
        desc: 'If your listing is suspended or competitors are using fake keyword-stuffed business names to steal Map Pack spots, we handle guideline-compliant reinstatement and competitor spam reporting.',
    },
];

const gbpWorkflow = [
    {
        num: '01',
        title: 'GBP Audit & Competitor Map Pack Analysis',
        desc: 'We audit your Google Business Profile health, categories, service descriptions, review velocity, and linked website page against the top three Map Pack listings in your niche.',
    },
    {
        num: '02',
        title: 'Full Profile Optimization & Compliance Check',
        desc: 'We update your business attributes, primary/secondary categories, service catalog, business description, Q&A, and photo signals while ensuring 100% compliance with Google Business Profile guidelines.',
    },
    {
        num: '03',
        title: 'Website & Citation Authority Alignment',
        desc: 'Your GBP ranking depends heavily on the website URL and citations connected to it. We align On-Page SEO, LocalBusiness Schema, and directory NAP citations so Google trusts your entity completely.',
    },
    {
        num: '04',
        title: 'Weekly Engagement, Tracking & Call Growth',
        desc: 'We maintain weekly GBP posts, track geo-grid rankings across your service radius, monitor review growth, and report on real phone calls, direction requests, and website clicks every month.',
    },
];

const gbpMistakes = [
    'Adding extra city or service keywords to your official business name, which triggers sudden GBP suspensions.',
    'Selecting a broad or wrong primary category instead of the exact category buyers search for.',
    'Leaving the Services, Products, Attributes, and Q&A sections blank or incomplete.',
    'Linking your Google Business Profile to a slow, unoptimized homepage with weak On-Page SEO.',
    'Allowing duplicate listings or old phone numbers to remain active across online directories.',
    'Buying fake reviews or ignoring customer reviews instead of replying consistently and naturally.',
];

const gbpFaqs = [
    {
        id: '01',
        q: 'How long does Google Business Profile optimization take to improve rankings?',
        a: 'Most businesses notice stronger Google Maps visibility and call activity within 30 to 60 days after category tuning, service setup, and citation cleanup go live. Competitive Google Maps 3-Pack positions typically stabilize within 60 to 90 days.',
    },
    {
        id: '02',
        q: 'What is included in a Google Business Profile optimization service?',
        a: 'It includes a full GBP audit, primary and secondary category optimization, complete service and product setup, business description writing, Q&A seeding, weekly GBP posts, photo optimization, NAP citation cleanup, and a guideline-safe review growth workflow.',
    },
    {
        id: '03',
        q: 'Can you rank a Google Business Profile without a website?',
        a: 'While a well-optimized GBP can generate some calls on its own, linking it to a fast, properly structured website with clear On-Page SEO and Schema markup dramatically improves your ability to rank in competitive Google Maps 3-Pack results.',
    },
    {
        id: '04',
        q: 'How do you handle Google Business Profile suspension recovery?',
        a: 'We identify the exact policy trigger—such as address formatting, category mismatch, or profile edits—gather proper verification documentation, fix underlying website and citation inconsistencies, and submit a clean reinstatement appeal.',
    },
    {
        id: '05',
        q: 'Why do reviews and Q&A matter so much for Google Business Profile ranking?',
        a: 'Reviews directly influence both Prominence in Google Maps and conversion rate when customers compare you to nearby competitors. Consistent, authentic reviews and clear Q&A answers help customers trust your business before they even click.',
    },
    {
        id: '06',
        q: 'Are your GBP management methods safe under Google guidelines?',
        a: 'Yes. Everything is 100% compliant with Google Business Profile guidelines—no fake addresses, no keyword-stuffed names, and no synthetic reviews. Your profile stays safe through algorithm updates.',
    },
    {
        id: '07',
        q: 'Do you offer ongoing GBP management or one-time optimization?',
        a: 'Both. You can start with a one-time Google Business Profile audit and full optimization, or continue with monthly GBP management, weekly posts, citation building, and geo-grid rank tracking without any long-term contract.',
    },
];

const GoogleBusinessProfile: React.FC<GoogleBusinessProfileProps> = ({ theme }) => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const schemaData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: 'Google Business Profile Optimization & Ranking',
                serviceType: 'Google Business Profile Optimization Service',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/google-business-profile-optimization',
                description:
                    'Professional Google Business Profile optimization and ranking service: category tuning, service catalog setup, weekly GBP posts, NAP citation alignment, review growth, and suspension recovery.',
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
                <title>Google Business Profile Optimization &amp; Ranking Service | Asikur Rahman Asik</title>
                <meta
                    name="description"
                    content="Hire a Google Business Profile optimization specialist to rank in the Google Maps 3-Pack and get more phone calls. Guideline-safe GBP optimization, citation cleanup, and review growth."
                />
                <meta
                    name="keywords"
                    content="Google Business Profile optimization service, Google Business Profile ranking expert, GBP management service for small business, how to rank Google Business Profile in Maps 3-pack, Google Business Profile suspension recovery, Google Business Profile audit"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/google-business-profile-optimization" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/google-business-profile-optimization" />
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
                                    GBP OPTIMIZATION &amp; RANKING • ASIKUR RAHMAN ASIK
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
                                Google Business Profile Optimization That{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Wins Map Pack Calls.</span>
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
                                Your Google Business Profile is often your highest-converting asset—customers see your
                                star rating, photos, services, and phone number before they ever click a website. As a
                                dedicated <strong>Google Business Profile ranking expert</strong>, I optimize every
                                ranking signal in your profile and linked website so your business earns top 3 Map Pack
                                visibility and steady inbound calls.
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
                                    See Before &amp; After Results ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Hero Right Image: GBP Insights */}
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
                                alt="Google Business Profile optimization insights showing direction requests, website clicks, and review growth"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. BEFORE & AFTER RESULTS ───────────────────────────────── */}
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
                                PROVEN BEFORE &amp; AFTER IMPACT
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
                                Before &amp; After: Google Business Profile &amp; Website Signals
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Unoptimized profiles sit unseen below position #10 while competitors in the top 3 collect
                                almost all the calls. Here is what changes when your GBP categories, citations, review
                                velocity, and linked website pages are properly aligned.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                                gap: '2rem',
                            }}
                        >
                            {/* Card A: GBP Before & After */}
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
                                        alt="Before and after Google Business Profile ranking showing progression from #11 to Google Maps 3-Pack #1"
                                        width="800"
                                        height="500"
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                    />
                                </div>
                                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
                                        Google Business Profile: Before vs. After (90 Days)
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        Tuning primary and secondary categories, cleaning duplicate NAP listings, and
                                        publishing weekly updates drives a sharp lift in Map Pack calls and direction clicks.
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div style={{ padding: '1rem', border: '1px solid var(--border-color)', opacity: 0.72 }}>
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE WORK
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Map Rank #11 (low visibility)</li>
                                                <li>19 phone calls per month</li>
                                                <li>Incomplete categories &amp; Q&amp;A</li>
                                                <li>14 outdated reviews</li>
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
                                                <li>94+ phone calls per month</li>
                                                <li>Full services, posts &amp; Q&amp;A</li>
                                                <li>68+ verified reviews</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>

                            {/* Card B: Linked Website Before & After */}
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
                                        src="/images/website-seo-before-after-ranking.jpg"
                                        alt="Before and after linked website SEO ranking showing Page 4 to Page 1 growth supporting Google Business Profile"
                                        width="800"
                                        height="500"
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                    />
                                </div>
                                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
                                        Linked Website Signals: Before vs. After (90 Days)
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        Because Google evaluates the website connected to your GBP, fixing technical speed,
                                        On-Page SEO, and LocalBusiness Schema pushes both your profile and website up.
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div style={{ padding: '1rem', border: '1px solid var(--border-color)', opacity: 0.72 }}>
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE WORK
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Page 4 (#34 average rank)</li>
                                                <li>180 monthly organic clicks</li>
                                                <li>Core Web Vitals score 52</li>
                                                <li>No LocalBusiness Schema</li>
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
                                                <li>Page 1 (Top 3 service terms)</li>
                                                <li>1,420+ monthly organic clicks</li>
                                                <li>Core Web Vitals score 98</li>
                                                <li>Clean indexing &amp; Schema</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* ── 3. HOW GBP RANKING & CHECKLIST WORK (2 MORE VISUALS) ───── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3.5rem, 6vw, 5rem)' }}>
                        {/* Block 1: GBP Checklist Visual */}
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
                                    GOOGLE MAPS 3-PACK ALGORITHM
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                    How Google Business Profile Ranking Actually Works
                                </h2>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    Google ranks local profiles using three pillars: <strong>Relevance</strong> (how closely
                                    your categories, services, and description match what a customer typed),{' '}
                                    <strong>Distance</strong> (how close your business is to the searcher), and{' '}
                                    <strong>Prominence</strong> (how trusted your business appears across reviews, local
                                    citations, and your linked website).
                                </p>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    Our <strong>Google Business Profile optimization service</strong> systematically
                                    strengthens both Relevance and Prominence—turning incomplete profiles into
                                    high-trust listings that rank across a wider service radius without risking policy
                                    suspensions.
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

                        {/* Block 2: Map Pack Call Volume */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                                gap: 'clamp(2rem, 4vw, 4rem)',
                                alignItems: 'center',
                            }}
                        >
                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#121212', overflow: 'hidden' }}>
                                <img
                                    src="/images/google-maps-3-pack-ranking-effect.jpg"
                                    alt="Google Maps 3-Pack ranking effect showing increased map pin visibility and +185% phone calls"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                    WEBSITE + GBP SYNERGY
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                    Why Website Ranking Reinforces Your Google Business Profile
                                </h2>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    A Google Business Profile rarely holds #1 in competitive niches if the linked website
                                    is slow, poorly structured, or missing dedicated service pages. When we align your
                                    GBP landing page with clean On-Page SEO, fast Core Web Vitals, matching NAP footer
                                    details, and <strong>LocalBusiness Schema</strong>, Google gains higher confidence
                                    in your business.
                                </p>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    Combined with consistent local citations and authentic customer reviews, your profile
                                    climbs into the Google Maps 3-Pack and stays there.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. WHAT IS INCLUDED (6 DELIVERABLES) ────────────────────── */}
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
                                SERVICE DELIVERABLES
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                What Is Included in Our GBP Optimization Service
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Every action is designed to increase your Map Pack rankings, protect your listing from
                                suspensions, and convert profile views into phone calls.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {gbpDeliverables.map((item) => (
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

                {/* ── 5. HOW I WORK (4-STEP WORKFLOW) ─────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            STEP-BY-STEP WORKFLOW
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How I Work on Your Google Business Profile
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {gbpWorkflow.map((step) => (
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
                </section>

                {/* ── 6. COMMON GBP MISTAKES TO AVOID ─────────────────────────── */}
                <section
                    style={{
                        padding: 'clamp(3.5rem, 6vw, 5rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '820px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                GOOGLE GUIDELINES &amp; SAFETY
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                                6 GBP Mistakes That Hurt Rankings or Cause Suspensions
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
                                {gbpMistakes.map((mistake) => (
                                    <li key={mistake}>{mistake}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* ── 7. GBP FAQ ──────────────────────────────────────────────── */}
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
                                Ready to Rank Your Google Business Profile #1?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Request a free Google Business Profile audit today—get a clear checklist of what is
                                holding your Map Pack calls back and how to fix it safely.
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
