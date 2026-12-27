import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface LocalSEOProps {
    theme: 'light' | 'dark';
}

const workflowSteps = [
    {
        num: '01',
        title: 'Local SEO Audit & Competitor Gap Review',
        desc: 'Every campaign starts with a full local SEO audit of your website, Google Business Profile, and top three local competitors. We uncover crawl errors, missing service keywords, citation mismatches, and category gaps holding your rankings back.',
    },
    {
        num: '02',
        title: 'Google Business Profile & NAP Citation Cleanup',
        desc: 'We tune your primary and secondary GBP categories, build out complete service descriptions, fix inconsistent Name, Address, and Phone (NAP) listings, suppress duplicate profiles, and submit accurate local citations to trusted directories.',
    },
    {
        num: '03',
        title: 'Website On-Page & Technical Optimization',
        desc: 'We align your service pages with buyer search intent—optimizing title tags, meta descriptions, H1-H3 headings, internal links, Core Web Vitals speed, and LocalBusiness Schema.org markup so Google understands every service you offer.',
    },
    {
        num: '04',
        title: 'White-Hat Local Authority, Reviews & Reporting',
        desc: 'We earn relevant local backlinks and brand mentions, set up a simple guideline-safe review growth workflow for your customers, and track real phone calls, direction clicks, and organic leads every month.',
    },
];

const localSeoFaqs = [
    {
        id: '01',
        q: 'How long does it take to see results from local SEO services?',
        a: 'Most service businesses see early movement in Google Maps and local organic search within 30 to 60 days after Google Business Profile fixes and citation cleanup go live. Strong Page-1 and 3-Pack positions typically stabilize within 90 days depending on competition.',
    },
    {
        id: '02',
        q: 'Why do I need both website SEO and Google Business Profile optimization?',
        a: 'Your Google Business Profile and your website reinforce each other. Google checks the website linked on your profile to verify your services, authority, and topical relevance. Optimizing both together produces faster, longer-lasting rankings.',
    },
    {
        id: '03',
        q: 'Are your local SEO methods safe under Google guidelines?',
        a: 'Yes. Everything is 100% white-hat and compliant with Google Search Essentials and Google Business Profile guidelines—no keyword-stuffed business names, no fake reviews, and no spammy automated links.',
    },
    {
        id: '04',
        q: 'How do local citations help my business rank in Google Maps?',
        a: 'Consistent Name, Address, and Phone (NAP) citations across trusted directories confirm your business legitimacy and location accuracy to search engines. Removing duplicate or outdated listings removes trust friction.',
    },
    {
        id: '05',
        q: 'What is included when I hire you as my local SEO specialist?',
        a: 'You get a complete local SEO audit, Google Business Profile optimization, On-Page and Technical website fixes, local citation cleanup and building, white-hat off-page link outreach, and clear monthly call and lead reporting.',
    },
];

const LocalSEO: React.FC<LocalSEOProps> = ({ theme }) => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const schemaData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                name: 'Local SEO Services',
                serviceType: 'Local SEO & Google Business Profile Optimization',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/local-seo',
                description:
                    'Professional local SEO services for small and service-based businesses: Google Business Profile optimization, On-Page SEO, local citations, website audit, and white-hat local link building.',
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
                <title>Local SEO Services | Rank Your Website &amp; Google Business Profile #1</title>
                <meta
                    name="description"
                    content="Hire a dedicated local SEO specialist to rank your website on Page 1 and your Google Business Profile in the Maps 3-Pack. White-hat local SEO services, citation cleanup, and transparent ROI."
                />
                <meta
                    name="keywords"
                    content="local SEO services, local SEO specialist for service businesses, affordable local SEO services for small business, Google Business Profile optimization service, how to rank in Google Maps 3-pack, local citation cleanup, local SEO audit"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/local-seo" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/local-seo" />
                <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
            </Helmet>

            <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
                {/* ── 1. HERO SECTION ─────────────────────────────────────────── */}
                <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 7vw, 6rem)' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ maxWidth: '880px' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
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
                                fontSize: 'clamp(2.2rem, 5vw, 4.3rem)',
                                fontWeight: 900,
                                lineHeight: 1.02,
                                letterSpacing: '-0.04em',
                                margin: '0 0 1.4rem 0',
                            }}
                        >
                            Local SEO Services That Rank Your Website &amp;{' '}
                            <span style={{ color: 'var(--accent-color)' }}>Google Business Profile.</span>
                        </h1>

                        <p
                            style={{
                                fontSize: 'clamp(1rem, 1.35vw, 1.2rem)',
                                lineHeight: 1.7,
                                fontWeight: 300,
                                opacity: 0.85,
                                margin: '0 0 2rem 0',
                                maxWidth: '740px',
                            }}
                        >
                            When ready-to-buy customers search for a service near them, they choose from the top three
                            results on Google Maps and the first page of Google Search. As a dedicated{' '}
                            <strong>local SEO specialist for service businesses</strong>, I combine{' '}
                            <strong>Google Business Profile optimization</strong>, clean{' '}
                            <strong>local citations</strong>, and search-intent <strong>On-Page &amp; Technical SEO</strong>{' '}
                            to turn local searches into steady phone calls and booked jobs.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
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
                        <div style={{ maxWidth: '780px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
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
                                PROVEN RANKING IMPACT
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
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                                Here is what changes when weak technical signals, missing citations, and unoptimized
                                profiles are replaced with a structured, guideline-compliant local SEO strategy.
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
                                        src="/images/website-seo-audit-ranking-growth.jpg"
                                        alt="Before and after website SEO ranking growth showing Core Web Vitals and organic search clicks"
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

                                    <div
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '1rem',
                                        }}
                                    >
                                        <div
                                            style={{
                                                padding: '1rem',
                                                border: '1px solid var(--border-color)',
                                                opacity: 0.72,
                                            }}
                                        >
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Page 4 (#34 average rank)</li>
                                                <li>180 monthly organic clicks</li>
                                                <li>Slow load &amp; crawl errors</li>
                                                <li>Weak service-page headings</li>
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
                                                <li>98/100 Core Web Vitals</li>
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

                                    <div
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '1rem',
                                        }}
                                    >
                                        <div
                                            style={{
                                                padding: '1rem',
                                                border: '1px solid var(--border-color)',
                                                opacity: 0.72,
                                            }}
                                        >
                                            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                                                BEFORE
                                            </div>
                                            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                                <li>Map Rank #11 (unseen)</li>
                                                <li>19 calls per month</li>
                                                <li>Incomplete categories</li>
                                                <li>Inconsistent NAP citations</li>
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

                {/* ── 3. HOW WEBSITE & GBP RANKING WORK ──────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                            gap: 'clamp(2rem, 4vw, 4rem)',
                        }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WEBSITE RANKING FACTORS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                How We Rank Your Website on Page 1
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                Google ranks websites that answer buyer questions clearly, load fast on mobile, and
                                demonstrate real-world trust. We fix technical crawl bottlenecks first, structure
                                dedicated service pages around low- and medium-competition buyer keywords, add clean{' '}
                                <strong>LocalBusiness Schema.org</strong> markup, and build white-hat off-page links
                                that lift your domain authority safely.
                            </p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                GOOGLE MAPS 3-PACK FACTORS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                How We Rank Your Google Business Profile
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                Google Maps rankings are driven by <strong>Relevance, Distance, and Prominence</strong>.
                                We maximize relevance with exact primary and secondary categories, detailed service
                                menus, and weekly GBP updates. We build prominence through{' '}
                                <strong>local citation cleanup</strong>, consistent NAP data across trusted directories,
                                authentic customer review velocity, and strong website-to-profile authority signals.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── 4. HOW I WORK (4-STEP PROCESS) ──────────────────────────── */}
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
                    </div>
                </section>

                {/* ── 5. LOCAL SEO FAQ ────────────────────────────────────────── */}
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
                                        <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>{item.q}</span>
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

                {/* ── 6. CONVERSION CTA BLOCK ─────────────────────────────────── */}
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
                            <span style={{ fontSize: '13px', opacity: 0.75 }}>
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
