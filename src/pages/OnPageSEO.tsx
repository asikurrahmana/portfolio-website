import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface OnPageSEOProps {
    theme: 'light' | 'dark';
}

const onPageProblems = [
    {
        tag: 'ISSUE 01',
        title: 'Great Service, Unclear Page Focus',
        desc: 'Your page tries to talk about five different services at once, so Google cannot tell which primary keyword the page deserves to rank for.',
    },
    {
        tag: 'ISSUE 02',
        title: 'Low Click-Through Rate in Search',
        desc: 'Generic or truncated title tags and meta descriptions fail to stand out on Page 1, causing searchers to scroll past your link and click a competitor.',
    },
    {
        tag: 'ISSUE 03',
        title: 'Keyword Cannibalization',
        desc: 'Multiple pages on your own website target the exact same phrase, forcing them to compete against each other and keeping all of them stuck on page 2 or 3.',
    },
    {
        tag: 'ISSUE 04',
        title: 'Orphaned & Disconnected Pages',
        desc: 'Important service pages lack contextual internal links from your homepage and supporting articles, leaving them weak in Google crawl priority.',
    },
];

const onPageElements = [
    {
        num: '01',
        title: 'Title Tags & Meta Descriptions That Earn Clicks',
        desc: 'We write natural, 50–60 character title tags and 150–160 character meta descriptions that place your target keyword up front and speak directly to what the searcher wants to solve.',
    },
    {
        num: '02',
        title: 'Clean H1–H3 Heading Architecture',
        desc: 'Search engines and human readers scan headings first. We structure every page with one clear H1 and logical H2 and H3 subheadings that answer buyer questions in order.',
    },
    {
        num: '03',
        title: 'Search-Intent Content Optimization',
        desc: 'Instead of stuffing keywords, we cover the real questions, comparisons, proof points, and clear calls to action that satisfy user intent and Google Helpful Content standards.',
    },
    {
        num: '04',
        title: 'Strategic Internal Linking & URL Hygiene',
        desc: 'We connect your core service pages using descriptive anchor text and clean, readable URLs so authority flows naturally to the pages that generate revenue.',
    },
    {
        num: '05',
        title: 'Image Alt Attributes & Media Optimization',
        desc: 'Every visual is compressed for fast Core Web Vitals loading and paired with descriptive alt text and filenames that reinforce page relevance without spamming.',
    },
    {
        num: '06',
        title: 'Schema.org Structured Data Markup',
        desc: 'We add clean JSON-LD Service, FAQPage, and BreadcrumbList schema so search engines and AI search assistants understand your exact offerings and display rich snippets.',
    },
];

const onPageWorkflow = [
    {
        num: '01',
        title: 'Page-Level Audit & Intent Mapping',
        desc: 'I audit your existing URLs, title tags, headings, internal links, and Search Console queries to see which pages are close to Page 1 and which ones are cannibalizing each other.',
    },
    {
        num: '02',
        title: 'Keyword & Content Blueprint',
        desc: 'Each page is assigned one clear primary topic and supporting low- and medium-competition terms—ensuring every URL serves a distinct buyer intent without overlap.',
    },
    {
        num: '03',
        title: 'On-Page Rewrites, Links & Schema',
        desc: 'I update your titles, meta descriptions, H1–H3 structure, body copy, image alt tags, internal links, and JSON-LD schema so every page is clear for both readers and crawlers.',
    },
    {
        num: '04',
        title: 'CTR, Impressions & Ranking Tracking',
        desc: 'After deployment, we monitor Google Search Console clicks, average position, and click-through rate—refining headings and snippets to lock in steady Page-1 growth.',
    },
];

const onPageMistakes = [
    'Repeating the exact same target keyword unnaturally in every sentence instead of writing for real readers.',
    'Using multiple H1 tags on one page or skipping heading levels purely for visual font sizing.',
    'Publishing thin 150-word service pages that fail to answer basic buyer questions or build trust.',
    'Leaving duplicate title tags and missing meta descriptions across key commercial pages.',
    'Linking internal pages with vague anchor text like "click here" or "read more" instead of descriptive phrases.',
    'Uploading oversized unoptimized images with blank alt attributes that slow down mobile loading.',
];

const onPageFaqs = [
    {
        id: '01',
        q: 'What is On-Page SEO and why does it matter for website ranking?',
        a: 'On-Page SEO is the practice of optimizing the content, HTML structure, headings, internal links, and metadata on individual web pages. Even with strong backlinks, a website will struggle to rank on Page 1 if Google cannot clearly understand what each page is about or if visitors leave quickly.',
    },
    {
        id: '02',
        q: 'How long does it take to see results after On-Page SEO updates?',
        a: 'Google typically re-crawls and re-evaluates updated pages within 2 to 4 weeks. Pages that were sitting on page 2 or 3 often move upward within 30 to 60 days once heading hierarchy, search-intent copy, and internal linking are fixed.',
    },
    {
        id: '03',
        q: 'Do you rewrite my entire website or optimize existing pages?',
        a: 'In most cases, we keep your existing design and URLs intact while upgrading the title tags, meta descriptions, headings, internal links, and service copy. If a key service lacks a dedicated page, we create a focused new page for it.',
    },
    {
        id: '04',
        q: 'How do you choose keywords for On-Page SEO?',
        a: 'I look at actual buyer search intent—focusing on realistic low- and medium-competition keywords that customers type when they are comparing providers or ready to request a quote, rather than chasing high-volume terms that never convert.',
    },
    {
        id: '05',
        q: 'Is On-Page SEO enough on its own, or do I also need Technical and Off-Page SEO?',
        a: 'On-Page SEO is the foundation that makes every other SEO effort work. In low-competition niches, strong On-Page SEO alone can win Page-1 rankings; in tougher markets, pairing it with Technical SEO and Off-Page authority accelerates results.',
    },
    {
        id: '06',
        q: 'Will On-Page SEO changes hurt my current rankings?',
        a: 'No. We preserve high-performing URLs, maintain proper redirects if any URL ever changes, and strengthen existing relevance signals rather than deleting content that already ranks.',
    },
    {
        id: '07',
        q: 'Does On-Page SEO help with AI Search like Google AI Overviews and ChatGPT?',
        a: 'Yes. Clear H2/H3 questions, direct factual answers, and clean Schema.org structured data make it much easier for Google AI Overviews and AI assistants to extract and cite your pages accurately.',
    },
];

const OnPageSEO: React.FC<OnPageSEOProps> = ({ theme }) => {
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
                        name: 'On-Page SEO Services',
                        item: 'https://www.localseoexpertpro.com/on-page-seo',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/on-page-seo#service',
                name: 'On-Page SEO Services',
                serviceType: 'On-Page Search Engine Optimization',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/on-page-seo',
                image: 'https://www.localseoexpertpro.com/images/website-seo-audit-ranking-growth.jpg',
                description:
                    'White-hat on-page SEO services: search-intent copywriting, title and meta tag optimization, H1-H3 heading structure, internal linking, image optimization, and Schema.org markup.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: onPageFaqs.map((f) => ({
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
                <title>On-Page SEO Services to Rank Higher on Google Search</title>
                <meta
                    name="description"
                    content="Boost your website rankings with white-hat on-page SEO services. Search-intent copy, title tags, heading structure, internal linking, and schema optimization."
                />
                <meta
                    name="keywords"
                    content="on-page SEO services, on-page SEO specialist, website content optimization, title tag and meta description optimization, internal linking strategy, search intent SEO"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/on-page-seo" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/on-page-seo" />
                <meta property="og:title" content="On-Page SEO Services to Rank Higher on Google Search" />
                <meta
                    property="og:description"
                    content="Boost your website rankings with white-hat on-page SEO services. Search-intent copy, title tags, heading structure, internal linking, and schema optimization."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/website-seo-audit-ranking-growth.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="On-Page SEO Services to Rank Higher on Google Search" />
                <meta
                    name="twitter:description"
                    content="Boost your website rankings with white-hat on-page SEO services. Search-intent copy, title tags, heading structure, internal linking, and schema optimization."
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
                                    ON-PAGE SEO SERVICES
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
                                On-Page SEO That Helps Your Website{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Rank &amp; Convert.</span>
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
                                A great-looking website will not bring leads if Google cannot tell what each page is
                                offering—or if visitors bounce because the copy does not answer their question. Our{' '}
                                <strong>on-page SEO services</strong> align your title tags, headings, internal links,
                                schema markup, and service content with real search intent so your pages earn higher
                                rankings and convert more visitors.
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
                                    Get a Free On-Page Audit ↗
                                </Link>
                                <a
                                    href="#onpage-before-after"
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
                                    { title: 'Search-Intent Copy', sub: 'Written for real buyers' },
                                    { title: 'Clean HTML Structure', sub: 'H1-H3 & internal links' },
                                    { title: 'Schema.org Ready', sub: 'Rich search snippets' },
                                    { title: '100% White-Hat', sub: 'Google-compliant SEO' },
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
                                alt="On-page SEO optimization and organic website ranking growth curve"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. COMMON ON-PAGE PROBLEMS ──────────────────────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY PAGES STALL
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 On-Page Issues Silently Holding Your Website Back
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {onPageProblems.map((p) => (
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
                    </div>
                </section>

                {/* ── 3. BEFORE & AFTER ON-PAGE IMPACT ────────────────────────── */}
                <section
                    id="onpage-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', color: 'var(--accent-color)' }}>
                                MEASURABLE PAGE IMPROVEMENTS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                On-Page SEO: Before &amp; After Optimization
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                When messy headings, duplicate titles, and unfocused paragraphs are replaced with
                                intent-driven structure and clear internal linking, both rankings and click-through
                                rates rise together.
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
                                    alt="Before and after on-page SEO ranking improvement from Page 4 to Page 1"
                                    width="800"
                                    height="500"
                                    loading="lazy"
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', opacity: 0.75 }}>
                                    <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.18em', marginBottom: '0.75rem' }}>
                                        BEFORE ON-PAGE SEO
                                    </div>
                                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>Page 4 (#34 average rank)</li>
                                        <li>1.4% organic search CTR</li>
                                        <li>Duplicate or cut-off titles</li>
                                        <li>Weak H1–H3 hierarchy</li>
                                        <li>Thin 200-word service copy</li>
                                        <li>No Schema.org markup</li>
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
                                        AFTER (90 DAYS)
                                    </div>
                                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.92rem', lineHeight: 1.7 }}>
                                        <li>Page 1 (Top 3 service terms)</li>
                                        <li>5.8% organic search CTR</li>
                                        <li>Clean 50–60 char titles</li>
                                        <li>Logical H1–H3 flow</li>
                                        <li>Intent-rich conversion copy</li>
                                        <li>Full JSON-LD rich schema</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. 6 CORE ON-PAGE ELEMENTS ──────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ maxWidth: '760px', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            WHAT WE OPTIMIZE
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                            6 Core Elements of Our On-Page SEO Service
                        </h2>
                        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                            Every detail on a page sends a signal to Google and to your visitor. We tune all six
                            together so your pages rank higher and convert better.
                        </p>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {onPageElements.map((item) => (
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

                {/* ── 5. 4-STEP ON-PAGE WORKFLOW ──────────────────────────────── */}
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
                                How We Optimize Your Website Pages
                            </h2>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {onPageWorkflow.map((step) => (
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

                {/* ── 6. 6 ON-PAGE MISTAKES TO AVOID ──────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5rem) 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ maxWidth: '820px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            GOOGLE QUALITY GUIDELINES
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                            6 On-Page SEO Mistakes That Hurt Website Rankings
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
                            {onPageMistakes.map((mistake) => (
                                <li key={mistake}>{mistake}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ── 7. ON-PAGE SEO FAQ ──────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        On-Page SEO <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {onPageFaqs.map((item, idx) => {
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
                                Ready to Fix Your Pages &amp; Rank Higher?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Send your website URL for a free On-Page SEO review—see exactly which titles,
                                headings, and internal links are holding your pages back from Page 1.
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
                                Request Free On-Page Audit ↗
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

export default OnPageSEO;
