import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface TechnicalSEOProps {
    theme: 'light' | 'dark';
}

const technicalScenarios = [
    {
        tag: 'SCENARIO 01',
        title: 'Pages Stuck in "Crawled - Currently Not Indexed"',
        desc: 'You publish helpful service pages, yet Google Search Console refuses to index them because of crawl budget waste, weak internal paths, or duplicate canonicals.',
    },
    {
        tag: 'SCENARIO 02',
        title: 'JavaScript Site Invisible to Crawlers',
        desc: 'Your website looks sharp in a browser, but crawlers struggle to see headings, links, or metadata cleanly because heavy client-side scripts block rendering.',
    },
    {
        tag: 'SCENARIO 03',
        title: 'Failing Mobile Core Web Vitals',
        desc: 'Uncompressed hero assets, layout jumps, and third-party tracking scripts push mobile Largest Contentful Paint past 3 seconds and hurt user engagement.',
    },
    {
        tag: 'SCENARIO 04',
        title: 'Traffic Drop After Migration or Redesign',
        desc: 'You moved domains or changed URL slugs without a single-hop 301 redirect map, leaving Google with 404 dead ends and broken historical link equity.',
    },
];

const technicalPillars = [
    {
        tag: 'FOUNDATION 01',
        title: 'Crawl Budget & Bot Efficiency',
        desc: 'Search engines allocate limited crawl capacity to every website. We block useless filter URLs, clean up parameter bloat, and keep XML sitemaps focused strictly on indexable revenue pages.',
    },
    {
        tag: 'FOUNDATION 02',
        title: 'Core Web Vitals Engineering',
        desc: 'Slow Largest Contentful Paint (LCP), sluggish Interaction to Next Paint (INP), and layout shifts (CLS) hurt both mobile rankings and conversions. We trim render-blocking scripts and optimize asset delivery.',
    },
    {
        tag: 'FOUNDATION 03',
        title: 'Canonical & Redirect Architecture',
        desc: 'Duplicate HTTP/HTTPS, trailing-slash, or www/non-www versions split page authority. We enforce single-hop 301 redirects and self-referencing canonical tags across every template.',
    },
    {
        tag: 'FOUNDATION 04',
        title: 'JavaScript & Mobile-First Rendering',
        desc: 'If Googlebot cannot render client-side JavaScript content cleanly on mobile viewports, your pages stay invisible. We verify server-rendered HTML, meta injection, and mobile viewport parity.',
    },
];

const technicalDeliverables = [
    {
        num: '01',
        title: 'XML Sitemaps & Robots.txt Precision',
        desc: 'Configuring clean, auto-updating XML sitemaps alongside accurate robots.txt directives so crawlers discover important URLs fast without wasting time on admin or duplicate paths.',
    },
    {
        num: '02',
        title: 'Core Web Vitals & Asset Optimization',
        desc: 'Compressing next-gen WebP/AVIF imagery, preloading critical hero assets, deferring non-essential scripts, and eliminating layout shifts for sub-2-second mobile loads.',
    },
    {
        num: '03',
        title: 'Canonicalization & Duplicate URL Cleanup',
        desc: 'Resolving trailing-slash conflicts, pagination canonicals, parameter URLs, and faceted navigation so Google indexes one authoritative URL per topic.',
    },
    {
        num: '04',
        title: '301 Redirect Mapping & 404 Recovery',
        desc: 'Eliminating multi-hop redirect chains, fixing internal 404 dead ends, and preserving link equity during domain migrations or URL restructures.',
    },
    {
        num: '05',
        title: 'HTTPS Security & Clean HTTP Headers',
        desc: 'Enforcing strict HTTPS across all resources, fixing mixed-content warnings, and verifying clean 200/301/404/410 HTTP status codes.',
    },
    {
        num: '06',
        title: 'Structured Data (JSON-LD) Engineering',
        desc: 'Implementing and validating Organization, LocalBusiness, Service, BreadcrumbList, and FAQPage schema so search engines and AI systems parse your site reliably.',
    },
];

const technicalRoadmap = [
    {
        phase: 'PHASE 01',
        title: 'Crawl, Status Codes & Index Hygiene',
        items: [
            'Inspect server status codes (200, 301, 404, 410) and eliminate redirect loops',
            'Fix robots.txt, meta robots, and XML sitemap mismatches',
            'Resolve Google Search Console "Crawled - currently not indexed" gaps',
        ],
    },
    {
        phase: 'PHASE 02',
        title: 'Speed, Rendering & Mobile Parity',
        items: [
            'Optimize LCP, INP, and CLS across mobile and desktop templates',
            'Verify clean JavaScript rendering and critical above-the-fold HTML',
            'Preload key fonts and hero images while deferring heavy third-party tags',
        ],
    },
    {
        phase: 'PHASE 03',
        title: 'Schema, Canonicals & Monitoring',
        items: [
            'Deploy validated JSON-LD structured data across core service templates',
            'Lock in self-referencing canonicals and flat internal click depth',
            'Set up ongoing crawl monitoring so new deployments never break SEO',
        ],
    },
];

const technicalMistakes = [
    'Blocking CSS or JavaScript files in robots.txt, preventing Googlebot from rendering mobile pages properly.',
    'Leaving staging subdomains or test directories indexed on Google alongside your live site.',
    'Chaining three or four 301 redirects together instead of pointing old URLs straight to the final destination.',
    'Setting canonical tags on paginated or distinct service pages to point back to the homepage.',
    'Loading huge uncompressed PNG images and heavy chat/analytics scripts before first paint.',
    'Assuming a fast desktop score means your site passes mobile Core Web Vitals.',
];

const technicalFaqs = [
    {
        id: '01',
        q: 'What is Technical SEO and why does it matter for rankings?',
        a: 'Technical SEO makes sure search engines can crawl, render, index, and understand your website without friction. Even the best written content struggles to rank if Googlebot hits redirect loops, slow mobile loading, duplicate URLs, or rendering errors.',
    },
    {
        id: '02',
        q: 'How is Technical SEO different from a Website Audit?',
        a: 'A Website Audit diagnoses what is broken and hands you a prioritized plan. Technical SEO is the hands-on engineering and implementation—fixing Core Web Vitals, redirects, canonicals, sitemaps, rendering, and Schema markup directly on your site.',
    },
    {
        id: '03',
        q: 'Do Core Web Vitals really affect Google rankings?',
        a: 'Yes. Core Web Vitals (LCP, INP, and CLS) are part of Google page experience signals, and faster mobile pages directly reduce bounce rates—helping visitors stay and convert instead of returning to search results.',
    },
    {
        id: '04',
        q: 'Can you fix Technical SEO on React, Vite, WordPress, or custom sites?',
        a: 'Yes. Whether your site runs on WordPress, Webflow, Shopify, or modern JavaScript frameworks like React and Vite, we handle metadata injection, canonicals, sitemaps, image compression, and structured data cleanly.',
    },
    {
        id: '05',
        q: 'How soon do rankings recover after Technical SEO fixes?',
        a: 'Once critical crawl blocks, broken canonicals, or slow speed issues are fixed and Google re-crawls your sitemap, indexing improvements often appear in Search Console within 1 to 3 weeks, with ranking lift building over 30 to 90 days.',
    },
    {
        id: '06',
        q: 'Why does Google Search Console say "Crawled - currently not indexed"?',
        a: 'This usually happens when Google crawls thin, duplicate, or slow pages and decides they do not add enough distinct value or suffer from weak internal linking. Technical cleanup and proper canonicalization resolve this.',
    },
    {
        id: '07',
        q: 'Will Technical SEO changes alter how my website looks to visitors?',
        a: 'No. Technical SEO works under the hood—improving speed, clean URLs, indexing, and structured data while keeping your visual design intact.',
    },
];

const TechnicalSEO: React.FC<TechnicalSEOProps> = ({ theme }) => {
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
                        name: 'Technical SEO Services',
                        item: 'https://www.localseoexpertpro.com/technical-seo',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/technical-seo#service',
                name: 'Technical SEO Services',
                serviceType: 'Technical Search Engine Optimization',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/technical-seo',
                image: 'https://www.localseoexpertpro.com/images/technical-seo-core-web-vitals.jpg',
                description:
                    'White-hat technical SEO services: Core Web Vitals optimization, crawl budget management, canonicalization, redirect cleanup, XML sitemaps, and JSON-LD schema engineering.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: technicalFaqs.map((f) => ({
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
                <title>Technical SEO Services for Speed, Crawl &amp; Indexing Fix</title>
                <meta
                    name="description"
                    content="Improve Google crawling, indexing, and Core Web Vitals with white-hat technical SEO services. Fix canonicals, redirects, site speed, and schema architecture."
                />
                <meta
                    name="keywords"
                    content="technical SEO services, Core Web Vitals optimization, crawl and indexation fix, canonical tag optimization, XML sitemap and robots.txt setup, JSON-LD schema implementation"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/technical-seo" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/technical-seo" />
                <meta property="og:title" content="Technical SEO Services for Speed, Crawl & Indexing Fix" />
                <meta
                    property="og:description"
                    content="Improve Google crawling, indexing, and Core Web Vitals with white-hat technical SEO services. Fix canonicals, redirects, site speed, and schema architecture."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/technical-seo-core-web-vitals.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Technical SEO Services for Speed, Crawl & Indexing Fix" />
                <meta
                    name="twitter:description"
                    content="Improve Google crawling, indexing, and Core Web Vitals with white-hat technical SEO services. Fix canonicals, redirects, site speed, and schema architecture."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/technical-seo-core-web-vitals.jpg"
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
                                    TECHNICAL SEO ENGINEERING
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
                                Technical SEO Built for{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Speed, Crawling &amp; Indexing.</span>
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
                                Great service pages cannot rank if search engine bots struggle to crawl, render, or
                                index them. Our <strong>technical SEO services</strong> strengthen the engine under your
                                website—fixing Core Web Vitals, canonical tags, redirect chains, XML sitemaps, and
                                JSON-LD schema so Google indexes and rewards every important page.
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
                                    Get a Technical SEO Review ↗
                                </Link>
                                <a
                                    href="#tech-before-after"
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
                                    { title: 'Core Web Vitals', sub: 'Fast mobile LCP & INP' },
                                    { title: 'Clean Indexing', sub: 'Zero crawl waste' },
                                    { title: 'Safe Redirects', sub: 'No broken equity' },
                                    { title: 'JSON-LD Schema', sub: 'Search & AI ready' },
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
                                src="/images/technical-seo-core-web-vitals.jpg"
                                alt="Technical SEO and Core Web Vitals engineering dashboard showing LCP 1.1s, INP 65ms, CLS 0.01, and XML sitemap sync"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHO NEEDS TECHNICAL SEO (4 SCENARIOS) ────────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHEN TECHNICAL SEO IS CRITICAL
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 Signs Technical Bottlenecks Are Blocking Your Growth
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {technicalScenarios.map((s) => (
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

                {/* ── 3. 4 TECHNICAL PILLARS + CRAWL ARCHITECTURE VISUAL ──────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                INFRASTRUCTURE FOR RANKINGS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 Technical Foundations Google Checks First
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                                marginBottom: '2.5rem',
                            }}
                        >
                            {technicalPillars.map((p) => (
                                <div
                                    key={p.tag}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.5rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {p.tag}
                                    </span>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0.5rem 0 0.6rem 0' }}>{p.title}</h3>
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                        {p.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Visual #2: Crawl Budget & Indexation Flow Diagram */}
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
                                    CRAWL &amp; INDEXATION ARCHITECTURE
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>GOOGLEBOT EFFICIENCY FLOW</span>
                            </div>
                            <svg
                                viewBox="0 0 820 150"
                                role="img"
                                aria-label="Technical SEO crawl architecture diagram showing Googlebot filtering through robots.txt and XML sitemaps into clean indexed pages"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="10" y="30" width="160" height="86" rx="6" fill="#1e1e1e" stroke="#ff4212" strokeWidth="1.5" />
                                <text x="90" y="66" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Googlebot Crawl</text>
                                <text x="90" y="88" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Mobile-First Agent</text>

                                <line x1="170" y1="73" x2="220" y2="73" stroke="#ff4212" strokeWidth="2" />

                                <rect x="220" y="30" width="170" height="86" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                                <text x="305" y="66" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Robots &amp; Sitemap</text>
                                <text x="305" y="88" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Blocks Bloat &amp; Params</text>

                                <line x1="390" y1="73" x2="440" y2="73" stroke="#ff4212" strokeWidth="2" />

                                <rect x="440" y="30" width="170" height="86" rx="6" fill="#1e1e1e" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                                <text x="525" y="66" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Canonical &amp; Render</text>
                                <text x="525" y="88" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Single Authoritative URL</text>

                                <line x1="610" y1="73" x2="660" y2="73" stroke="#10b981" strokeWidth="2" />

                                <rect x="660" y="30" width="150" height="86" rx="6" fill="#1e1e1e" stroke="#10b981" strokeWidth="1.5" />
                                <text x="735" y="66" textAnchor="middle" fill="#10b981" fontSize="13" fontWeight="700">Clean Index</text>
                                <text x="735" y="88" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">Fast Page-1 Eligibility</text>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* ── 3. TECHNICAL SEO BEFORE & AFTER ─────────────────────────── */}
                <section
                    id="tech-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', color: 'var(--accent-color)' }}>
                                PERFORMANCE &amp; CRAWL IMPACT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Technical SEO: Before &amp; After Engineering Fixes
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Cleaning up index bloat, redirect chains, and slow mobile rendering lets Googlebot spend
                                its crawl budget on your highest-converting pages.
                            </p>
                        </div>

                        {/* Visual #3: Technical SEO Before vs After Performance Visual */}
                        <div
                            style={{
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#141414',
                                color: '#ffffff',
                                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                                marginBottom: '2rem',
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.22em', color: '#ff4212' }}>
                                    CORE WEB VITALS &amp; INDEX BENCHMARK
                                </span>
                                <span style={{ fontSize: '11px', opacity: 0.65 }}>MOBILE PERFORMANCE LIFT</span>
                            </div>
                            <svg
                                viewBox="0 0 820 150"
                                role="img"
                                aria-label="Technical SEO Before vs After benchmark chart showing mobile LCP improving from 3.9s to 1.1s and CLS from 0.28 to 0.01"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            >
                                <rect x="0" y="0" width="820" height="150" rx="6" fill="#1a1a1a" />
                                <text x="24" y="34" fill="rgba(255,255,255,0.65)" fontSize="11" fontWeight="700">MOBILE LCP (LOWER IS FASTER)</text>
                                <rect x="24" y="44" width="340" height="16" rx="3" fill="rgba(255,255,255,0.22)" />
                                <text x="374" y="56" fill="rgba(255,255,255,0.75)" fontSize="11">Before: 3.9s</text>
                                <rect x="24" y="68" width="96" height="16" rx="3" fill="#10b981" />
                                <text x="130" y="80" fill="#10b981" fontSize="11" fontWeight="700">After: 1.1s</text>

                                <text x="440" y="34" fill="rgba(255,255,255,0.65)" fontSize="11" fontWeight="700">INDEXED CLEAN PAGES</text>
                                <rect x="440" y="44" width="140" height="16" rx="3" fill="rgba(255,255,255,0.22)" />
                                <text x="590" y="56" fill="rgba(255,255,255,0.75)" fontSize="11">Before: 48%</text>
                                <rect x="440" y="68" width="290" height="16" rx="3" fill="#ff4212" />
                                <text x="740" y="80" fill="#ff4212" fontSize="11" fontWeight="700">99%</text>

                                <text x="24" y="124" fill="rgba(255,255,255,0.55)" fontSize="11">CLS Stability: 0.28 → 0.01  |  Redirect Chains: 34 → 0  |  Schema Validation: 100% Pass</text>
                            </svg>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            <div style={{ padding: '2rem', border: '1px solid var(--border-color)', opacity: 0.78 }}>
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em' }}>
                                    BEFORE TECHNICAL FIXES
                                </span>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.6rem 0 1rem 0' }}>
                                    3.9s Mobile LCP &amp; Index Bloat
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.95rem', lineHeight: 1.8 }}>
                                    <li>3.9s Largest Contentful Paint on mobile</li>
                                    <li>120+ parameter and tag URLs indexed</li>
                                    <li>Multi-hop 301 redirect chains</li>
                                    <li>JavaScript content missing in raw crawl</li>
                                </ul>
                            </div>

                            <div
                                style={{
                                    padding: '2rem',
                                    border: '1px solid var(--accent-color)',
                                    backgroundColor: 'rgba(255, 66, 18, 0.06)',
                                }}
                            >
                                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: '#ff4212' }}>
                                    AFTER TECHNICAL IMPLEMENTATION
                                </span>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.6rem 0 1rem 0' }}>
                                    1.1s Mobile LCP &amp; Clean Indexing
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.95rem', lineHeight: 1.8 }}>
                                    <li>1.1s mobile LCP and 0.01 CLS stability</li>
                                    <li>Clean self-referencing canonical URLs</li>
                                    <li>Zero redirect chains or broken internal links</li>
                                    <li>100% clean mobile rendering &amp; JSON-LD schema</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. 6 TECHNICAL DELIVERABLES ─────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WHAT WE IMPLEMENT
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            6 Core Parts of Our Technical SEO Service
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Hands-on technical execution built to satisfy Google Search Essentials without changing
                            your site&apos;s look and feel.
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {technicalDeliverables.map((item) => (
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

                {/* ── 5. 3-PHASE TECHNICAL ROADMAP ────────────────────────────── */}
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
                                EXECUTION ORDER
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                                How We Execute Technical SEO Safely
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
                            {technicalRoadmap.map((step) => (
                                <div
                                    key={step.phase}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        padding: '1.75rem',
                                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    }}
                                >
                                    <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                        {step.phase}
                                    </span>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0.5rem 0 1rem 0' }}>
                                        {step.title}
                                    </h3>
                                    <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.92rem', lineHeight: 1.6, opacity: 0.82 }}>
                                        {step.items.map((pt) => (
                                            <li key={pt}>{pt}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Visual #4: Schema & AI Rendering Architecture Card */}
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
                                    STRUCTURED DATA &amp; RENDERING LAYER
                                </span>
                                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.5rem 0 0.75rem 0' }}>
                                    How Schema &amp; Clean HTML Help Both Google and AI Search
                                </h3>
                                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                                    Pairing server-rendered semantic HTML with validated JSON-LD schema gives search
                                    crawlers and AI assistants exact entity relationships—who provides the service,
                                    which questions the page answers, and how every URL connects.
                                </p>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                {[
                                    { label: 'Service Schema', status: 'VALIDATED' },
                                    { label: 'FAQPage Schema', status: 'VALIDATED' },
                                    { label: 'BreadcrumbList', status: 'VALIDATED' },
                                    { label: 'Mobile Rendering', status: '100% PASS' },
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

                {/* ── 6. 6 TECHNICAL MISTAKES TO AVOID ────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            CRAWL &amp; INDEX SAFETY
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 Technical Mistakes That Block Google Rankings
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
                            {technicalMistakes.map((mistake) => (
                                <li key={mistake}>{mistake}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── 7. TECHNICAL SEO FAQ ────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Technical SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {technicalFaqs.map((item, idx) => {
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
                                Ready to Fix Your Speed, Crawl &amp; Indexing?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Send your website URL for a technical SEO review—get clean Core Web Vitals, accurate
                                canonicals, and validated Schema markup without redesigning your site.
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
                                Request Technical SEO Review ↗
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

export default TechnicalSEO;
