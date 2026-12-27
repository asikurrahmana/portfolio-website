import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface LocalSEOProps {
    theme: 'light' | 'dark';
}

const deliverables = [
    {
        num: '01',
        title: 'Google Business Profile Optimization Service',
        desc: 'Complete audit and tuning of your primary and secondary categories, business description, service catalog, weekly Google Posts, Q&A seeding, and photo optimization—strictly aligned with Google guidelines.',
    },
    {
        num: '02',
        title: 'Local Citation Cleanup & NAP Consistency',
        desc: 'We audit every online mention of your business Name, Address, and Phone number (NAP), suppress duplicate or outdated listings, and build accurate local citations across trusted general and industry directories.',
    },
    {
        num: '03',
        title: 'On-Page Local SEO & Service Pages',
        desc: 'Each core service receives a dedicated, search-intent-focused page with persuasive title tags, clean H1-H3 heading structure, internal links, and conversion-ready calls to action.',
    },
    {
        num: '04',
        title: 'Technical Website Audit & Schema Markup',
        desc: 'We resolve crawl errors, slow mobile Core Web Vitals, broken links, and indexing bloat while implementing clean LocalBusiness and Service JSON-LD structured data.',
    },
    {
        num: '05',
        title: 'White-Hat Local Link Building',
        desc: 'Safe, manual outreach to earn relevant local and industry backlinks, community mentions, and authority placements that strengthen both your organic website rankings and Map Pack prominence.',
    },
    {
        num: '06',
        title: 'Review Growth System & Monthly Reporting',
        desc: 'A simple, guideline-compliant workflow to earn steady authentic customer reviews, paired with clear monthly reporting on Google Maps calls, direction requests, and website leads.',
    },
];

const workflowSteps = [
    {
        num: '01',
        title: 'Local SEO Audit & Competitor Gap Review',
        desc: 'Every engagement begins with a 50-point local SEO audit of your website, Google Business Profile, and top three local competitors. We identify technical bottlenecks, missing service keywords, citation mismatches, and category gaps that keep ready buyers from finding you.',
    },
    {
        num: '02',
        title: 'Google Business Profile & NAP Citation Cleanup',
        desc: 'Next, we fix your foundational trust signals. We optimize your GBP categories and services, remove duplicate listings that split your authority, and standardize your NAP data across major maps, aggregators, and niche directories.',
    },
    {
        num: '03',
        title: 'Website On-Page & Technical Optimization',
        desc: 'We optimize your service pages around low- and medium-competition buyer keywords—improving page speed, mobile layout, internal linking, meta descriptions, and Schema.org markup so Google confidently connects your website to your Google Business Profile.',
    },
    {
        num: '04',
        title: 'Local Authority, Review Velocity & ROI Tracking',
        desc: 'Finally, we build white-hat local backlinks, help you generate consistent verified customer reviews, track geo-grid rankings across your service radius, and report on real phone calls and form submissions every month.',
    },
];

const commonMistakes = [
    'Stuffing extra keywords into your Google Business Profile name, which risks sudden profile suspension.',
    'Sending paid or organic traffic to a slow, unoptimized homepage instead of dedicated service pages.',
    'Leaving old phone numbers, wrong suite numbers, or duplicate business listings live on directories.',
    'Choosing broad or inaccurate primary GBP categories that match the wrong search intent.',
    'Ignoring negative or unanswered customer reviews and leaving the GBP Q&A section empty.',
    'Building cheap, automated backlinks that trigger Google spam filters instead of real local authority.',
];

const localSeoFaqs = [
    {
        id: '01',
        q: 'How long does it take to see results from local SEO services?',
        a: 'Most service businesses begin seeing measurable movement in Google Maps and local organic search within 30 to 60 days after Google Business Profile fixes and local citation cleanup go live. Strong Page-1 and Maps 3-Pack positions typically stabilize within 90 days depending on competition.',
    },
    {
        id: '02',
        q: 'Why do I need both website SEO and Google Business Profile optimization?',
        a: 'Your Google Business Profile and your website work as a single system. Google reviews the website linked on your profile to confirm your services, authority, and topical relevance. Optimizing both together produces faster, more durable rankings than fixing either one alone.',
    },
    {
        id: '03',
        q: 'Are your local SEO strategies safe under Google guidelines?',
        a: 'Yes. Every tactic follows Google Search Essentials and Google Business Profile guidelines—no keyword-stuffed business names, no fake reviews, and no automated link schemes. Everything is built for long-term stability.',
    },
    {
        id: '04',
        q: 'How do local citations help my business rank in the Google Maps 3-Pack?',
        a: 'Consistent Name, Address, and Phone (NAP) citations across trusted directories confirm to Google that your business is legitimate and located where you claim. Cleaning up conflicting or duplicate listings removes trust friction.',
    },
    {
        id: '05',
        q: 'What makes affordable local SEO services for small business actually effective?',
        a: 'Small businesses do not need bloated vanity retainers. Focusing first on high-impact fundamentals—a clean local SEO audit, accurate GBP categories, search-intent service pages, and NAP consistency—delivers the fastest return on investment.',
    },
    {
        id: '06',
        q: 'Can you help if my Google Business Profile was suspended or stuck on page 2?',
        a: 'Yes. We audit the exact compliance or relevance issue holding your profile back, clean up conflicting data, align your website signals, and rebuild your prominence so your listing recovers and competes in the 3-Pack.',
    },
    {
        id: '07',
        q: 'Do you require long-term lock-in contracts?',
        a: 'No. Every campaign starts with a clear audit and 90-day roadmap with transparent monthly call, click, and ranking reporting. You continue because the leads and ROI are measurable.',
    },
];

const LocalSEO: React.FC<LocalSEOProps> = ({ theme }) => {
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
                        name: 'Local SEO Services',
                        item: 'https://www.localseoexpertpro.com/local-seo',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/local-seo#service',
                name: 'Local SEO Services',
                serviceType: 'Local SEO & Website Ranking Optimization',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/local-seo',
                image: 'https://www.localseoexpertpro.com/images/google-maps-3-pack-ranking-effect.jpg',
                description:
                    'White-hat local SEO services for service businesses: 50-point audit, On-Page SEO, local citation cleanup, Technical Schema, and Google Maps 3-Pack ranking.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: localSeoFaqs.map((f) => ({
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
                <title>Local SEO Services for Small Business &amp; Maps Ranking</title>
                <meta
                    name="description"
                    content="Rank higher on Google Search and Maps with white-hat local SEO services. Get a 50-point audit, citation cleanup, and steady local calls with zero lock-in."
                />
                <meta
                    name="keywords"
                    content="local SEO services, affordable local SEO services for small business, local SEO specialist for service businesses, Google Maps 3-pack ranking, local citation cleanup, local SEO audit"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/local-seo" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/local-seo" />
                <meta property="og:title" content="Local SEO Services for Small Business & Maps Ranking" />
                <meta
                    property="og:description"
                    content="Rank higher on Google Search and Maps with white-hat local SEO services. Get a 50-point audit, citation cleanup, and steady local calls with zero lock-in."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/google-maps-3-pack-ranking-effect.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Local SEO Services for Small Business & Maps Ranking" />
                <meta
                    name="twitter:description"
                    content="Rank higher on Google Search and Maps with white-hat local SEO services. Get a 50-point audit, citation cleanup, and steady local calls with zero lock-in."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/google-maps-3-pack-ranking-effect.jpg"
                />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                {/* ── 1. HERO SECTION WITH VISUAL ─────────────────────────────── */}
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
                                    LOCAL SEO SERVICES • ASIKUR RAHMAN ASIK
                                </span>
                            </div>

                            <h1
                                style={{
                                    fontSize: 'clamp(2.1rem, 4.6vw, 3.9rem)',
                                    fontWeight: 900,
                                    lineHeight: 1.03,
                                    letterSpacing: '-0.04em',
                                    margin: 0,
                                }}
                            >
                                Local SEO Services That Rank Your Website &amp;{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Google Business Profile.</span>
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
                                When ready-to-buy customers search for a service near them, most never scroll past the top
                                three results on Google Maps or the first page of Google Search. As a dedicated{' '}
                                <strong>local SEO specialist for service businesses</strong>, I combine{' '}
                                <strong>Google Business Profile optimization</strong>, accurate{' '}
                                <strong>local citations</strong>, and search-intent <strong>On-Page &amp; Technical SEO</strong>{' '}
                                to turn local searches into steady phone calls and booked jobs.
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
                                    Get Your Free Local SEO Audit ↗
                                </Link>
                                <a
                                    href="#before-after"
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
                                    View Before &amp; After Results ↓
                                </a>
                            </div>
                        </motion.div>

                        {/* Hero Right Image: Map Pack 3-Pack Lift */}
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
                                src="/images/google-maps-3-pack-ranking-effect.jpg"
                                alt="Google Maps 3-Pack ranking effect showing higher map pin positions and +185% local calls"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. BEFORE & AFTER RANKING RESULTS ───────────────────────── */}
                <section
                    id="before-after"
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
                                Before &amp; After: Website SEO &amp; Google Business Profile
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Before starting local SEO, most businesses suffer from the same silent issues: unindexed
                                service pages, slow mobile load times, incomplete Google Business Profile categories,
                                and conflicting directory citations. Here is what a structured 90-day campaign changes.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                                gap: '2rem',
                            }}
                        >
                            {/* Card A: Website SEO Before & After */}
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
                                        alt="Before and after website SEO ranking comparison showing Page 4 to Page 1 growth in 90 days"
                                        width="800"
                                        height="500"
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                    />
                                </div>
                                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0 }}>
                                        Website Ranking: Before vs. After (90 Days)
                                    </h3>
                                    <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        Fixing crawl errors, optimizing Core Web Vitals, and rewriting service pages around
                                        commercial search intent moves buried pages onto Page 1 where buyers actually click.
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
                                                <li>Crawl &amp; indexing errors</li>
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

                            {/* Card B: Google Business Profile Before & After */}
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
                                        Aligning primary and secondary categories, cleaning duplicate NAP citations, and
                                        building steady customer review velocity lifts your profile into the Map Pack.
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div style={{ padding: '1rem', border: '1px solid var(--border-color)', opacity: 0.72 }}>
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE WORK
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Map Rank #11 (unseen)</li>
                                                <li>19 phone calls per month</li>
                                                <li>Incomplete categories</li>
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
                                                <li>Tuned categories &amp; Q&amp;A</li>
                                                <li>68+ verified reviews</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* ── 3. HOW WEBSITE & GBP RANKING WORK (WITH 2 MORE VISUALS) ─── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3.5rem, 6vw, 5rem)' }}>
                        {/* Block 1: Website Ranking */}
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
                                    WEBSITE RANKING FACTORS
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                    How We Rank Your Website on Page 1 of Google
                                </h2>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    Ranking a local service website requires more than adding a few keywords to a page.
                                    Google evaluates technical crawl health, mobile loading speed, helpfulness of your
                                    service content, and external domain trust. We start with a complete{' '}
                                    <strong>local SEO audit</strong> to fix broken links, canonical conflicts, and slow
                                    Core Web Vitals.
                                </p>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    Next, we build clear On-Page SEO around low- and medium-competition commercial
                                    keywords that real buyers type when they are ready to hire—supported by{' '}
                                    <strong>LocalBusiness Schema.org</strong> markup, strong internal linking, and
                                    white-hat local backlinks that build lasting authority.
                                </p>
                            </div>

                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#121212', overflow: 'hidden' }}>
                                <img
                                    src="/images/website-seo-audit-ranking-growth.jpg"
                                    alt="Website SEO audit and organic ranking growth showing Core Web Vitals 99/100 and Search Console clicks"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                        </div>

                        {/* Block 2: Google Business Profile Ranking */}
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
                                    src="/images/google-business-profile-optimization-insights.jpg"
                                    alt="Google Business Profile optimization insights showing direction requests, website clicks, and review growth"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                    GOOGLE MAPS 3-PACK FACTORS
                                </span>
                                <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                    How We Rank Your Google Business Profile
                                </h2>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    Google ranks Maps profiles using three core local search ranking factors:{' '}
                                    <strong>Relevance</strong>, <strong>Distance</strong>, and <strong>Prominence</strong>.
                                    Our <strong>Google Business Profile optimization service</strong> maximizes relevance
                                    by selecting the exact primary and secondary categories, filling out every service
                                    item with clear descriptions, publishing weekly GBP posts, and answering common
                                    customer questions in Q&amp;A.
                                </p>
                                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                    To build prominence safely, we perform thorough <strong>local citation cleanup</strong>{' '}
                                    so your Name, Address, and Phone match across every major directory, implement a
                                    guideline-compliant review request process, and strengthen the website URL linked to
                                    your profile.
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
                                What Is Included in Our Local SEO Services
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Practical, transparent deliverables designed for small and service-based businesses that
                                want real phone calls instead of vanity traffic.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {deliverables.map((item) => (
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
                            How I Work on Your Local SEO Campaign
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {workflowSteps.map((step) => (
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

                {/* ── 6. COMMON MISTAKES TO AVOID ─────────────────────────────── */}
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
                                GOOGLE GUIDELINES &amp; BEST PRACTICES
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                                6 Mistakes That Keep Local Businesses Off Page 1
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
                                {commonMistakes.map((mistake) => (
                                    <li key={mistake}>{mistake}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* ── 7. LOCAL SEO FAQ ────────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Local SEO <span style={{ color: 'var(--accent-color)' }}>Questions &amp; Answers</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {localSeoFaqs.map((item, idx) => {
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
                                Ready to Rank Higher on Google &amp; Maps?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Request a free local SEO audit of your website and Google Business Profile—no long-term
                                contracts, just clear steps to bring in more local calls.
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
                                Request Free Local SEO Audit ↗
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

export default LocalSEO;
