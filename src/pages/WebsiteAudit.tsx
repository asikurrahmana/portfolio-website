import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface WebsiteAuditProps {
    theme: 'light' | 'dark';
}

const auditScenarios = [
    {
        tag: 'SCENARIO 01',
        title: 'Traffic Dropped After a Site Redesign',
        desc: 'You launched a new theme, changed URLs, or switched platforms and suddenly lost Page-1 rankings because redirects and canonical tags were missed.',
    },
    {
        tag: 'SCENARIO 02',
        title: 'Publishing Content With Zero Growth',
        desc: 'You keep adding service pages and blog posts, yet Google Search Console shows "Crawled - currently not indexed" or pages stuck beyond position #20.',
    },
    {
        tag: 'SCENARIO 03',
        title: 'Slow Mobile Pages & High Bounce Rate',
        desc: 'Visitors tap your link on a phone, wait four seconds for heavy scripts or images to load, and hit the back button before reading your offer.',
    },
    {
        tag: 'SCENARIO 04',
        title: 'Before Investing in Links or Ads',
        desc: 'You want to be certain your technical foundation, internal linking, and page structure are clean before spending monthly budget on Off-Page SEO or paid traffic.',
    },
];

const auditRoadmap = [
    {
        period: 'DAYS 1 – 14',
        title: 'Critical Technical & Index Fixes',
        points: [
            'Resolve 404 dead ends, redirect chains, and accidental noindex or robots.txt blocks',
            'Clean up XML sitemaps and fix HTTP/HTTPS or trailing-slash canonical duplicates',
            'Remove thin parameter URLs and indexation bloat wasting crawl budget',
        ],
    },
    {
        period: 'DAYS 15 – 45',
        title: 'Core Web Vitals & On-Page Alignment',
        points: [
            'Compress heavy hero images and defer render-blocking scripts for faster mobile LCP',
            'Fix duplicate title tags, missing meta descriptions, and broken H1-H3 hierarchies',
            'Consolidate or differentiate cannibalized pages competing for the same query',
        ],
    },
    {
        period: 'DAYS 46 – 90',
        title: 'Internal Links, Schema & Growth Tracking',
        points: [
            'Connect orphan service pages with descriptive internal anchor links from key hubs',
            'Validate LocalBusiness, Service, FAQPage, and BreadcrumbList JSON-LD schema',
            'Monitor Google Search Console impressions, clicks, and Core Web Vitals recovery',
        ],
    },
];

const hiddenIssues = [
    {
        tag: 'DIAGNOSTIC 01',
        title: 'Crawl Budget & Indexation Bloat',
        desc: 'Hundreds of thin tag pages, parameter URLs, or old staging pages waste Google crawl time—leaving your highest-value service pages unindexed or slow to update.',
    },
    {
        tag: 'DIAGNOSTIC 02',
        title: 'Broken Links & Redirect Chains',
        desc: 'Multi-hop 301 redirects and 404 dead ends bleed link equity and frustrate visitors, quietly pulling down rankings across your entire domain.',
    },
    {
        tag: 'DIAGNOSTIC 03',
        title: 'Slow Core Web Vitals on Mobile',
        desc: 'Oversized hero images, render-blocking scripts, and layout shifts cause mobile visitors to bounce before your page finishes loading.',
    },
    {
        tag: 'DIAGNOSTIC 04',
        title: 'Silent Keyword Cannibalization',
        desc: 'Two or three pages accidentally target the exact same search query, splitting ranking signals so none of them break into the top 3.',
    },
];

const auditPillars = [
    {
        num: '01',
        title: 'Crawlability & Indexation Review',
        desc: 'We inspect your XML sitemaps, robots.txt, canonical tags, noindex directives, and Google Search Console coverage reports to make sure every money page is indexed cleanly.',
    },
    {
        num: '02',
        title: 'Core Web Vitals & Mobile Speed',
        desc: 'We measure Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) on real mobile viewports and pinpoint the exact assets slowing pages down.',
    },
    {
        num: '03',
        title: 'Site Architecture & Internal Linking',
        desc: 'We map click depth from your homepage, uncover orphan pages with zero internal links, and identify where descriptive anchor links can pass authority to priority pages.',
    },
    {
        num: '04',
        title: 'Content & Search-Intent Gap Check',
        desc: 'We flag thin pages, duplicate titles, missing meta descriptions, and weak heading hierarchies—showing which pages need rewriting versus simple consolidation.',
    },
    {
        num: '05',
        title: 'Structured Data & AI Search Readiness',
        desc: 'We validate your existing JSON-LD Schema.org markup (LocalBusiness, Service, FAQPage, BreadcrumbList) so both Google rich results and AI search engines read your site accurately.',
    },
    {
        num: '06',
        title: 'Prioritized 90-Day Action Roadmap',
        desc: 'Instead of dumping a 90-page automated PDF full of minor warnings, you get a plain-English spreadsheet ranked by High, Medium, and Low impact so fixes happen in the right order.',
    },
];

const auditWorkflow = [
    {
        num: '01',
        title: 'Full Crawl & Analytics Pull',
        desc: 'I run a full site crawl alongside Google Search Console and GA4 data to connect technical errors directly to lost impressions, clicks, and conversions.',
    },
    {
        num: '02',
        title: 'Manual 50-Point Inspection',
        desc: 'Every critical template, service page, redirect rule, mobile layout, and schema block is reviewed manually—filtering out false alarms that automated tools exaggerate.',
    },
    {
        num: '03',
        title: 'Plain-English Report & Fix List',
        desc: 'You receive a clear breakdown of what is broken, why it matters for rankings, and exact step-by-step instructions for your developer or for us to implement.',
    },
    {
        num: '04',
        title: 'Walkthrough Call & 90-Day Plan',
        desc: 'We walk through the findings together, prioritize the quickest wins first, and set up clean tracking so you can measure every lift after fixes go live.',
    },
];

const auditMistakes = [
    'Relying solely on a 5-minute automated tool score that treats minor HTML warnings as emergencies.',
    'Building expensive backlinks to a website that still has broken canonicals, noindex tags, or 404s.',
    'Redesigning a website without a URL redirect map, causing organic traffic to drop overnight.',
    'Leaving duplicate HTTP/HTTPS or www/non-www versions accessible without clean 301 redirects.',
    'Ignoring Google Search Console "Crawled - currently not indexed" warnings on key service pages.',
    'Fixing low-impact cosmetic tweaks while ignoring slow mobile LCP and missing internal links.',
];

const auditFaqs = [
    {
        id: '01',
        q: 'How is your manual Website SEO Audit different from free automated tools?',
        a: 'Free automated tools spit out generic checklists without understanding your business goals or search intent. I manually inspect your crawl data, Google Search Console, page templates, and competitor rankings to give you a prioritized plan focused on what actually moves traffic and leads.',
    },
    {
        id: '02',
        q: 'What do I receive at the end of a 50-point Website Audit?',
        a: 'You receive a plain-English summary report, a detailed spreadsheet of every technical, on-page, speed, and schema issue found, and a prioritized 90-day roadmap ranked by fastest ranking impact.',
    },
    {
        id: '03',
        q: 'Do you also fix the issues found in the audit, or just hand over a report?',
        a: 'Both options are available. You can hand the roadmap to your internal developer, or I can implement the technical fixes, On-Page updates, redirects, and Schema markup directly for you.',
    },
    {
        id: '04',
        q: 'How long does a full Website SEO Audit take?',
        a: 'Most small and mid-sized business websites are audited, reviewed, and delivered within 5 to 7 business days.',
    },
    {
        id: '05',
        q: 'Will I need to change my website design to fix audit issues?',
        a: 'Almost never. Most ranking leaks come from indexing settings, oversized images, heading structure, broken links, and missing schema—all of which can be fixed cleanly without redesigning your site.',
    },
    {
        id: '06',
        q: 'Why should I get a Website Audit before starting monthly SEO?',
        a: 'A Website Audit prevents wasted budget. Fixing crawl errors, duplicate pages, and slow speed first ensures every future article, citation, and backlink delivers maximum ranking lift.',
    },
    {
        id: '07',
        q: 'What access do you need to run a thorough audit?',
        a: 'Read-only access to Google Search Console and Google Analytics (GA4) lets me see real crawl and traffic data. Your site URL alone is enough to begin an initial diagnostic.',
    },
];

const WebsiteAudit: React.FC<WebsiteAuditProps> = ({ theme }) => {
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
                        name: 'Website Audit',
                        item: 'https://www.localseoexpertpro.com/website-audit',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/website-audit#service',
                name: 'Website SEO Audit Services',
                serviceType: '50-Point Website SEO Audit & Technical Diagnostics',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/website-audit',
                image: 'https://www.localseoexpertpro.com/images/website-audit-50-point-dashboard.jpg',
                description:
                    'Comprehensive 50-point website SEO audit uncovering crawl errors, indexation bloat, Core Web Vitals bottlenecks, broken links, and keyword cannibalization.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: auditFaqs.map((f) => ({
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
                <title>Website SEO Audit Services &amp; 50-Point Site Diagnostics</title>
                <meta
                    name="description"
                    content="Uncover hidden crawl errors, slow speed, and ranking leaks with a 50-point website SEO audit. Get a plain-English report and prioritized 90-day action plan."
                />
                <meta
                    name="keywords"
                    content="website SEO audit service, technical SEO audit, 50-point site audit, crawl and indexation audit, Core Web Vitals audit, SEO site diagnostics"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/website-audit" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/website-audit" />
                <meta property="og:title" content="Website SEO Audit Services & 50-Point Site Diagnostics" />
                <meta
                    property="og:description"
                    content="Uncover hidden crawl errors, slow speed, and ranking leaks with a 50-point website SEO audit. Get a plain-English report and prioritized 90-day action plan."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/website-audit-50-point-dashboard.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Website SEO Audit Services & 50-Point Site Diagnostics" />
                <meta
                    name="twitter:description"
                    content="Uncover hidden crawl errors, slow speed, and ranking leaks with a 50-point website SEO audit. Get a plain-English report and prioritized 90-day action plan."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/website-audit-50-point-dashboard.jpg"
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
                                    50-POINT WEBSITE SEO AUDIT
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
                                Find &amp; Fix What Is Holding Your{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Website Back.</span>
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
                                Before spending money on ads or backlinks, you need to know why Google is not ranking
                                your pages today. Our manual <strong>website SEO audit</strong> uncovers crawl errors,
                                indexation bloat, slow Core Web Vitals, broken links, and content gaps—delivered with a
                                plain-English <strong>90-day priority roadmap</strong>.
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
                                    Request Your Website Audit ↗
                                </Link>
                                <a
                                    href="#audit-before-after"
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
                                    { title: 'Manual Review', sub: 'No generic PDF dumps' },
                                    { title: '50-Point Check', sub: 'Tech, speed & content' },
                                    { title: '90-Day Roadmap', sub: 'Ranked by ROI impact' },
                                    { title: 'Plain English', sub: 'Easy for your team' },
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
                                src="/images/website-audit-50-point-dashboard.jpg"
                                alt="50-point website SEO audit dashboard showing crawl health 99%, indexation check, Core Web Vitals, and 90-day roadmap"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHO NEEDS AN AUDIT (4 SCENARIOS) ─────────────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHEN TO RUN A SITE DIAGNOSTIC
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 Signs Your Website Needs a Manual SEO Audit
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {auditScenarios.map((s) => (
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

                {/* ── 3. 4 HIDDEN ISSUES ──────────────────────────────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                SILENT RANKING LEAKS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 Hidden Website Problems Automated Tools Miss
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {hiddenIssues.map((issue) => (
                                <div
                                    key={issue.tag}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.5rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {issue.tag}
                                    </span>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0.5rem 0 0.6rem 0' }}>{issue.title}</h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {issue.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 3. BEFORE & AFTER AUDIT IMPACT ──────────────────────────── */}
                <section
                    id="audit-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', color: 'var(--accent-color)' }}>
                                DIAGNOSTIC IMPACT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Website Audit: Before &amp; After Fixing Issues
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Clearing technical bottlenecks, fixing duplicate metadata, and optimizing mobile loading
                                speed unlocks immediate organic visibility across pages you already published.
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
                                    src="/images/website-audit-before-after.jpg"
                                    alt="Website SEO audit before and after comparison showing 47 crawl errors resolved to 0 critical errors and +148% organic clicks"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', opacity: 0.78 }}>
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', display: 'block', marginBottom: '0.75rem' }}>
                                        BEFORE AUDIT
                                    </span>
                                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>47 crawl &amp; 404 errors</li>
                                        <li>52 mobile speed score</li>
                                        <li>Duplicate meta tags</li>
                                        <li>Orphaned service pages</li>
                                        <li>Missing Schema markup</li>
                                    </ul>
                                </div>

                                <div
                                    style={{
                                        padding: '1.5rem',
                                        border: '1px solid var(--accent-color)',
                                        backgroundColor: 'rgba(255, 66, 18, 0.06)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', color: '#ff4212', display: 'block', marginBottom: '0.75rem' }}>
                                        AFTER FIXES
                                    </span>
                                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>0 critical crawl errors</li>
                                        <li>98 mobile speed score</li>
                                        <li>Clean indexing &amp; tags</li>
                                        <li>Connected internal links</li>
                                        <li>+148% organic clicks</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. 6 CORE AREAS OF THE AUDIT ────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WHAT WE INSPECT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            6 Core Areas Covered in Our 50-Point Audit
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Every check is tied directly to search visibility, user experience, and lead conversion.
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {auditPillars.map((item) => (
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

                {/* ── 6. 90-DAY POST-AUDIT FIX ROADMAP ────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            ACTIONABLE PRIORITY PLAN
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            Your 90-Day Post-Audit Fix Roadmap
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {auditRoadmap.map((phase) => (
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

                {/* ── 7. 4-STEP AUDIT WORKFLOW ────────────────────────────────── */}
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
                                How Your Website Audit Is Delivered
                            </h2>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {auditWorkflow.map((step) => (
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

                {/* ── 6. 6 AUDIT MISTAKES TO AVOID ────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            SMART PRIORITIZATION
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 Website Audit Mistakes That Waste Time &amp; Budget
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
                            {auditMistakes.map((mistake) => (
                                <li key={mistake}>{mistake}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── 7. WEBSITE AUDIT FAQ ────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Website Audit <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {auditFaqs.map((item, idx) => {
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
                                Ready to Uncover Every Hidden Ranking Leak?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Send your website URL for a 50-point diagnostic audit—get a clear, prioritized 90-day
                                roadmap to fix errors and grow organic traffic.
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
                                Request 50-Point Audit ↗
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

export default WebsiteAudit;
