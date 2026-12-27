import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface OffPageSEOProps {
    theme: 'light' | 'dark';
}

const offPageChallenges = [
    {
        tag: 'SIGNAL 01',
        title: 'Strong Website, Low Domain Trust',
        desc: 'Your pages are well-written and fast, yet older competitors with weaker content still outrank you because dozens of respected websites link to them.',
    },
    {
        tag: 'SIGNAL 02',
        title: 'Cheap Backlinks That Hurt Rankings',
        desc: 'Buying bulk Fiverr links or automated directory blasts leaves footprints that trigger Google link spam filters and stall organic growth.',
    },
    {
        tag: 'SIGNAL 03',
        title: 'Unlinked Brand Mentions',
        desc: 'Local blogs, podcasts, or partner sites already mention your business name without linking back to your website—leaving easy authority on the table.',
    },
    {
        tag: 'SIGNAL 04',
        title: 'Competitor Backlink Gap',
        desc: 'Top-ranking competitors earn links from trade associations, local sponsorships, and industry publications that your business has never reached out to.',
    },
];

const offPageDeliverables = [
    {
        num: '01',
        title: 'Competitor Backlink Gap Analysis',
        desc: 'We study the exact referring domains helping your top three competitors rank—finding realistic, repeatable link opportunities in your niche instead of guessing.',
    },
    {
        num: '02',
        title: 'Manual White-Hat Link Outreach',
        desc: 'Every link is earned through real human outreach to relevant industry blogs, trade resources, and local publications—never automated link farms or PBNs.',
    },
    {
        num: '03',
        title: 'Local Digital PR & Community Mentions',
        desc: 'We help you earn genuine coverage through local events, business spotlights, chamber memberships, and community sponsorships that Google trusts deeply.',
    },
    {
        num: '04',
        title: 'Unlinked Brand Mention Reclamation',
        desc: 'When websites already talk about your company or founder without a clickable link, we reach out politely to turn those mentions into clean backlinks.',
    },
    {
        num: '05',
        title: 'Natural Anchor-Text & Link Velocity',
        desc: 'Over-optimized exact-match anchors look manipulative. We maintain a healthy mix of branded, URL, and natural descriptive anchors that keep your profile safe.',
    },
    {
        num: '06',
        title: 'Toxic Link Review & Profile Hygiene',
        desc: 'We audit your existing backlink profile for spammy scrapers or harmful legacy links and document clean, transparent monthly link reports you can verify.',
    },
];

const offPageWorkflow = [
    {
        num: '01',
        title: 'Backlink Audit & Competitor Benchmark',
        desc: 'First, I review your current referring domains, anchor-text ratios, and spam score alongside your top three competitors to map out the exact authority gap.',
    },
    {
        num: '02',
        title: 'Prospect Vetting & Quality Filtering',
        desc: 'Every target website is checked manually for real organic traffic, clean editorial standards, and topical relevance—rejecting link farms and paid-guest-post networks.',
    },
    {
        num: '03',
        title: 'Outreach, PR & Authority Placements',
        desc: 'I run personalized outreach campaigns, pitch helpful expert contributions, reclaim unlinked brand mentions, and secure high-trust niche and local backlinks.',
    },
    {
        num: '04',
        title: 'Live Link Verification & Ranking Impact',
        desc: 'Every month, you receive a transparent report listing each live referring URL, target page, anchor text, and the organic ranking lift across your key money pages.',
    },
];

const offPageMistakes = [
    'Buying 500 backlinks for $20—automated spam links are ignored or penalized by Google SpamBrain.',
    'Using exact-match commercial keywords as anchor text on every single backlink.',
    'Publishing guest articles on unrelated, zero-traffic sites built solely to sell links.',
    'Ignoring local chambers, trade associations, and supplier partner pages that offer high-trust links.',
    'Pointing every backlink only to the homepage instead of supporting key service pages.',
    'Skipping toxic link monitoring after a past agency ran aggressive link schemes.',
];

const offPageFaqs = [
    {
        id: '01',
        q: 'What is Off-Page SEO and why does Google care about it?',
        a: 'Off-Page SEO covers everything that happens outside your own website—primarily backlinks, brand mentions, and third-party trust signals. Google treats genuine links from respected websites as votes of confidence that help your pages outrank competitors in tough niches.',
    },
    {
        id: '02',
        q: 'How are your off-page SEO services safe under Google spam policies?',
        a: 'We never buy bulk link packages, PBNs, or automated blog comments. Every placement is vetted manually for real readership and editorial relevance, with natural branded and descriptive anchor text that complies with Google Search Essentials.',
    },
    {
        id: '03',
        q: 'How long does it take for new backlinks to improve website rankings?',
        a: 'Once Google crawls and indexes a new referring page—usually within 1 to 3 weeks—its authority begins passing to your target URL. Meaningful Page-1 movement typically builds over 60 to 120 days as authority compounds.',
    },
    {
        id: '04',
        q: 'Do I need On-Page SEO before starting Off-Page SEO?',
        a: 'Yes, ideally. Pointing strong backlinks to a slow page with weak headings or unclear search intent wastes part of their value. Fixing On-Page SEO first ensures every new backlink delivers maximum ranking lift.',
    },
    {
        id: '05',
        q: 'How many backlinks does my website need to reach Page 1?',
        a: 'Quality beats quantity every time. Five editorial links from real, relevant websites in your industry often outperform fifty weak directory or spam links. We benchmark your exact top-3 competitors to set realistic monthly targets.',
    },
    {
        id: '06',
        q: 'Do off-page brand mentions also help with AI Search recommendations?',
        a: 'Yes. AI assistants and Google AI Overviews look at which trusted third-party websites mention and cite your brand. Consistent off-page mentions strengthen both traditional search rankings and AI visibility.',
    },
    {
        id: '07',
        q: 'Will I see every backlink you build each month?',
        a: 'Always. You receive a clear monthly sheet showing the exact referring URL, domain metrics, anchor text, and destination page—100% transparency with zero hidden tactics.',
    },
];

const OffPageSEO: React.FC<OffPageSEOProps> = ({ theme }) => {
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
                        name: 'Off-Page SEO Services',
                        item: 'https://www.localseoexpertpro.com/off-page-seo',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/off-page-seo#service',
                name: 'Off-Page SEO Services',
                serviceType: 'Off-Page SEO & White-Hat Link Building',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/off-page-seo',
                image: 'https://www.localseoexpertpro.com/images/website-seo-audit-ranking-growth.jpg',
                description:
                    'White-hat off-page SEO services: manual backlink outreach, digital PR, unlinked brand mention reclamation, competitor link gap analysis, and toxic link hygiene.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: offPageFaqs.map((f) => ({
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
                <title>Off-Page SEO Services for Authority &amp; Link Building</title>
                <meta
                    name="description"
                    content="Grow your website authority with white-hat off-page SEO services. Manual backlink outreach, digital PR, brand mentions, and competitor link gap analysis."
                />
                <meta
                    name="keywords"
                    content="off-page SEO services, white-hat link building service, manual backlink outreach, digital PR for SEO, competitor backlink gap analysis, brand mention SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/off-page-seo" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/off-page-seo" />
                <meta property="og:title" content="Off-Page SEO Services for Authority & Link Building" />
                <meta
                    property="og:description"
                    content="Grow your website authority with white-hat off-page SEO services. Manual backlink outreach, digital PR, brand mentions, and competitor link gap analysis."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/website-seo-audit-ranking-growth.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Off-Page SEO Services for Authority & Link Building" />
                <meta
                    name="twitter:description"
                    content="Grow your website authority with white-hat off-page SEO services. Manual backlink outreach, digital PR, brand mentions, and competitor link gap analysis."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/website-seo-audit-ranking-growth.jpg"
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
                                    OFF-PAGE SEO SERVICES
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
                                Off-Page SEO That Builds Real{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Authority &amp; Trust.</span>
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
                                In competitive search results, clean pages alone are often not enough—Google wants
                                proof that other respected websites trust your business. Our{' '}
                                <strong>off-page SEO services</strong> earn safe, editorial backlinks, genuine brand
                                mentions, and local authority signals through manual outreach so your website outranks
                                entrenched competitors without risking spam penalties.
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
                                    Get a Free Backlink Gap Audit ↗
                                </Link>
                                <a
                                    href="#offpage-before-after"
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
                                    { title: '100% Manual Outreach', sub: 'Zero automated bots' },
                                    { title: 'Real Traffic Sites', sub: 'Vetted editorial links' },
                                    { title: 'Natural Anchors', sub: 'Google SpamBrain safe' },
                                    { title: 'Full Link Reports', sub: 'Every live URL shared' },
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
                                src="/images/website-seo-audit-ranking-growth.jpg"
                                alt="Off-page SEO domain authority and organic search impression growth"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. COMMON OFF-PAGE CHALLENGES ───────────────────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                AUTHORITY SIGNALS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 Off-Page Gaps That Keep Good Websites Off Page 1
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {offPageChallenges.map((c) => (
                                <div
                                    key={c.tag}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.5rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {c.tag}
                                    </span>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0.5rem 0 0.6rem 0' }}>{c.title}</h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {c.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 3. BEFORE & AFTER OFF-PAGE IMPACT ───────────────────────── */}
                <section
                    id="offpage-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', color: 'var(--accent-color)' }}>
                                MEASURABLE AUTHORITY LIFT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Off-Page SEO: Before &amp; After Link Building
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Replacing weak, random links with steady, relevant editorial backlinks and brand
                                mentions raises domain trust—helping competitive commercial pages break onto Page 1.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                                gap: '2rem',
                                alignItems: 'center',
                            }}
                        >
                            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#121212', overflow: 'hidden' }}>
                                <img
                                    src="/images/website-seo-before-after-ranking.jpg"
                                    alt="Before and after off-page SEO authority and ranking growth"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', opacity: 0.75 }}>
                                    <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', marginBottom: '0.75rem' }}>
                                        BEFORE OFF-PAGE SEO
                                    </div>
                                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>8 referring domains</li>
                                        <li>Low domain authority</li>
                                        <li>Unlinked brand mentions</li>
                                        <li>Outranked by older rivals</li>
                                        <li>No niche PR placements</li>
                                        <li>Page 3–4 commercial ranks</li>
                                    </ul>
                                </div>

                                <div
                                    style={{
                                        padding: '1.5rem',
                                        border: '1px solid var(--accent-color)',
                                        backgroundColor: 'rgba(255, 66, 18, 0.06)',
                                    }}
                                >
                                    <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', color: 'var(--accent-color)', marginBottom: '0.75rem' }}>
                                        AFTER (90–120 DAYS)
                                    </div>
                                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>35+ vetted referring domains</li>
                                        <li>Steady authority growth</li>
                                        <li>Reclaimed brand backlinks</li>
                                        <li>Closed competitor link gap</li>
                                        <li>Clean, natural anchor ratio</li>
                                        <li>Page 1 Top 3 visibility</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. 6 OFF-PAGE DELIVERABLES ──────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WHAT IS INCLUDED
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            6 Core Parts of Our Off-Page SEO Service
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Every link and brand mention is earned through transparent, white-hat outreach built to
                            survive every Google core and spam update.
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {offPageDeliverables.map((item) => (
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
                </section>

                {/* ── 5. 4-STEP OFF-PAGE WORKFLOW ─────────────────────────────── */}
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
                                How We Earn Safe, High-Impact Backlinks
                            </h2>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {offPageWorkflow.map((step) => (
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

                {/* ── 6. 6 OFF-PAGE MISTAKES TO AVOID ─────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE SPAM POLICY COMPLIANCE
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 Off-Page SEO Mistakes That Risk Penalties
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
                            {offPageMistakes.map((mistake) => (
                                <li key={mistake}>{mistake}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── 7. OFF-PAGE SEO FAQ ─────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Off-Page SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {offPageFaqs.map((item, idx) => {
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
                                Ready to Build Authority That Outranks Competitors?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Request a free backlink gap review—see where your top competitors earn their links and
                                how we can build safer, stronger authority for your site.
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
                                Request Backlink Gap Audit ↗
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

export default OffPageSEO;
