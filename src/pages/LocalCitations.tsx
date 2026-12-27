import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';

interface LocalCitationsProps {
    theme: 'light' | 'dark';
}

const citationProblems = [
    {
        tag: 'PROBLEM 01',
        title: 'Old Phone Numbers & Past Addresses',
        desc: 'If your business ever changed phone numbers, moved suites, or updated its name, dozens of old directory profiles still display outdated details—confusing both customers and Google.',
    },
    {
        tag: 'PROBLEM 02',
        title: 'Duplicate Listings Splitting Trust',
        desc: 'Two or three duplicate listings for the same business on major directories dilute your prominence signals and make search engines uncertain which record is accurate.',
    },
    {
        tag: 'PROBLEM 03',
        title: 'Missing Industry-Specific Directories',
        desc: 'General directories are only half the picture. Without clean listings on respected trade and niche directories, competitors with stronger industry citations hold the top spots.',
    },
    {
        tag: 'PROBLEM 04',
        title: 'Automated Data Aggregator Drift',
        desc: 'Low-quality automated feeds often overwrite corrected listings with old data. Without proper suppression and manual verification, bad NAP records keep reappearing.',
    },
];

const citationDeliverables = [
    {
        num: '01',
        title: 'Complete NAP Consistency Audit',
        desc: 'We scan major search engines, maps, social profiles, and top directories to document every mismatch in your Business Name, Address, Phone number, and website URL.',
    },
    {
        num: '02',
        title: 'Duplicate Listing Cleanup & Suppression',
        desc: 'We claim, merge, or suppress duplicate and outdated directory profiles so search engines see one clean, unified record for your business everywhere online.',
    },
    {
        num: '03',
        title: 'Core Maps & Major Directory Sync',
        desc: 'Manual verification and cleanup across primary map platforms and high-trust general business directories so customers get accurate hours, directions, and phone numbers.',
    },
    {
        num: '04',
        title: 'Niche & Industry-Specific Citations',
        desc: 'Targeted submissions to respected directories built specifically for your trade or profession—adding relevant topical trust that generic blasts miss.',
    },
    {
        num: '05',
        title: 'Rich Profile Completion (Not Just NAP)',
        desc: 'Instead of bare name-and-number entries, we fill out business descriptions, categories, hours, payment methods, and photos on every supported directory.',
    },
    {
        num: '06',
        title: 'Full Credential & Live URL Handover',
        desc: 'You own 100% of every listing created. We deliver a clean spreadsheet containing every live citation URL, login email, and verification status.',
    },
];

const citationWorkflow = [
    {
        num: '01',
        title: 'Baseline NAP & Duplicate Audit',
        desc: 'First, we establish your exact canonical Name, Address, Phone, and URL format, then audit all existing directory listings to flag every error and duplicate.',
    },
    {
        num: '02',
        title: 'Existing Listing Corrections & Removal',
        desc: 'Before building anything new, we fix inaccurate details on high-authority directories you already appear on and remove or merge duplicate records.',
    },
    {
        num: '03',
        title: 'Manual General & Niche Submissions',
        desc: 'We manually build and verify consistent citations across trusted general directories, data aggregators, and industry-specific platforms—zero automated spam bots.',
    },
    {
        num: '04',
        title: 'Indexing Check & Live Report',
        desc: 'We verify that new citations are live, accurate, and crawlable by Google, handing over full account ownership and a clear completion report.',
    },
];

const citationMistakes = [
    'Using tracking phone numbers across directories without keeping your primary local number consistent.',
    'Writing "St." on one directory, "Street" on another, and adding suite numbers inconsistently.',
    'Creating brand-new listings before checking whether an old or unclaimed duplicate already exists.',
    'Paying for cheap 1,000-directory automated blasts on dead, spammy websites.',
    'Leaving old business names or closed-branch addresses live after a rebrand or office move.',
    'Ignoring niche industry directories where real local buyers actually compare providers.',
];

const citationFaqs = [
    {
        id: '01',
        q: 'What are local citations and why do they matter for SEO?',
        a: 'A local citation is any online mention of your business Name, Address, and Phone number (NAP) on directories, maps, social platforms, or industry sites. Consistent citations confirm to Google that your business is legitimate, active, and located where you claim—supporting stronger Google Maps and local organic rankings.',
    },
    {
        id: '02',
        q: 'Why is NAP consistency so important before building new citations?',
        a: 'If half the web shows your old phone number or a slightly different business name, adding 50 new listings does not erase the confusion. Cleaning up existing errors and duplicates first ensures every new citation reinforces one trustworthy business entity.',
    },
    {
        id: '03',
        q: 'Do you build local citations manually or use automated software?',
        a: 'Every citation is audited, claimed, and submitted manually. Automated software frequently creates duplicate listings, misses niche directories, and loses account ownership when you stop paying a monthly tool fee.',
    },
    {
        id: '04',
        q: 'How long does it take for local citation cleanup to impact rankings?',
        a: 'Directory updates and duplicate suppressions typically take 2 to 6 weeks to be re-crawled and reflected across search engines. Combined with an optimized Google Business Profile, most businesses see steadier Map Pack visibility within 30 to 60 days.',
    },
    {
        id: '05',
        q: 'Will I keep ownership of all the directory accounts created?',
        a: 'Yes, 100%. All listings are registered under a dedicated business email you control, and you receive a full spreadsheet with every live URL and login detail.',
    },
    {
        id: '06',
        q: 'Can service-area businesses without a storefront still benefit from local citations?',
        a: 'Yes. Many trusted directories allow hiding your street address or listing your service area cleanly while keeping your business name, phone number, and website URL consistent.',
    },
    {
        id: '07',
        q: 'How many local citations does a small business actually need?',
        a: 'Quality and accuracy matter far more than hitting an arbitrary number. Having 50 to 80+ clean, indexed citations across major maps, trusted general directories, and your specific industry sites is far stronger than 500 unindexed spam listings.',
    },
];

const LocalCitations: React.FC<LocalCitationsProps> = ({ theme }) => {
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
                        name: 'Local Citations',
                        item: 'https://www.localseoexpertpro.com/local-citations',
                    },
                ],
            },
            {
                '@type': 'Service',
                '@id': 'https://www.localseoexpertpro.com/local-citations#service',
                name: 'Local Citation Building & NAP Cleanup Services',
                serviceType: 'Local Citations & NAP Consistency Management',
                provider: {
                    '@type': 'Person',
                    name: 'Asikur Rahman Asik',
                    url: 'https://www.localseoexpertpro.com/',
                },
                url: 'https://www.localseoexpertpro.com/local-citations',
                image: 'https://www.localseoexpertpro.com/images/local-citations-nap-audit.jpg',
                description:
                    'Manual local citation building, NAP consistency audit, duplicate listing suppression, and industry-specific directory submissions for stronger Google Maps trust.',
            },
            {
                '@type': 'FAQPage',
                mainEntity: citationFaqs.map((f) => ({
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
                <title>Local Citation Building, Audit &amp; NAP Cleanup Services</title>
                <meta
                    name="description"
                    content="Fix messy business listings with manual local citation building and NAP cleanup services. Remove duplicates, boost Google Maps trust, and get more local calls."
                />
                <meta
                    name="keywords"
                    content="local citation building service, NAP consistency audit, local citations SEO, duplicate listing cleanup, business directory submission service, local citation cleanup"
                />
                <link rel="canonical" href="https://www.localseoexpertpro.com/local-citations" />
                <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                <meta name="googlebot" content="index, follow" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.localseoexpertpro.com/local-citations" />
                <meta property="og:title" content="Local Citation Building, Audit & NAP Cleanup Services" />
                <meta
                    property="og:description"
                    content="Fix messy business listings with manual local citation building and NAP cleanup services. Remove duplicates, boost Google Maps trust, and get more local calls."
                />
                <meta
                    property="og:image"
                    content="https://www.localseoexpertpro.com/images/local-citations-nap-audit.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Local Citation Building, Audit & NAP Cleanup Services" />
                <meta
                    name="twitter:description"
                    content="Fix messy business listings with manual local citation building and NAP cleanup services. Remove duplicates, boost Google Maps trust, and get more local calls."
                />
                <meta
                    name="twitter:image"
                    content="https://www.localseoexpertpro.com/images/local-citations-nap-audit.jpg"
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
                                    LOCAL CITATIONS &amp; NAP CLEANUP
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
                                Clean Local Citations That Build{' '}
                                <span style={{ color: 'var(--accent-color)' }}>Google Maps Trust.</span>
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
                                When your business name, address, or phone number appears differently across online
                                directories, search engines lose confidence in your location data—and customers end up
                                calling disconnected numbers. Our manual <strong>local citation building</strong> and{' '}
                                <strong>NAP cleanup services</strong> fix outdated listings, suppress duplicates, and
                                build consistent citations across trusted general and industry directories.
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
                                    Get a Free Citation Audit ↗
                                </Link>
                                <a
                                    href="#citations-before-after"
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
                                    { title: '100% Manual', sub: 'Zero automated bots' },
                                    { title: 'Duplicate Cleanup', sub: 'Merge & suppress errors' },
                                    { title: 'Niche Directories', sub: 'Industry-relevant trust' },
                                    { title: 'Full Ownership', sub: 'Every login handed over' },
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
                                src="/images/local-citations-nap-audit.jpg"
                                alt="Local citations NAP consistency audit showing 100% Name Address Phone match and duplicate suppression"
                                width="800"
                                height="560"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* ── 2. WHY INCONSISTENT CITATIONS HURT RANKINGS ─────────────── */}
                <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', borderTop: '1px solid var(--border-color)' }}>
                    <div className="container">
                        <div style={{ maxWidth: '760px', marginBottom: '2.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                WHY NAP CONSISTENCY MATTERS
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
                                4 Citation Problems That Undermine Local Rankings
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                                gap: '1.25rem',
                            }}
                        >
                            {citationProblems.map((p) => (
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

                {/* ── 3. BEFORE & AFTER CITATION CLEANUP ──────────────────────── */}
                <section
                    id="citations-before-after"
                    style={{
                        padding: 'clamp(3.5rem, 7vw, 6rem) 0',
                        borderTop: '1px solid var(--border-color)',
                        borderBottom: '1px solid var(--border-color)',
                    }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', color: 'var(--accent-color)' }}>
                                CLEAN DATA IMPACT
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 1rem 0' }}>
                                Local Citations: Before &amp; After NAP Cleanup
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Removing conflicting phone numbers, merging duplicates, and expanding into trusted niche
                                directories gives Google Maps clear, unmistakable proof of where you operate.
                            </p>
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
                                    BEFORE NAP CLEANUP
                                </span>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.6rem 0 1rem 0' }}>
                                    42% NAP Accuracy &amp; 14 Duplicates
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.95rem', lineHeight: 1.8 }}>
                                    <li>Old office address still listed on 20+ sites</li>
                                    <li>14 duplicate directory profiles splitting trust</li>
                                    <li>Zero industry-specific trade citations</li>
                                    <li>Map visibility stuck around position #9</li>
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
                                    AFTER 60 DAYS OF MANUAL CLEANUP
                                </span>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.6rem 0 1rem 0' }}>
                                    100% NAP Match &amp; 80+ Live Citations
                                </h3>
                                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.95rem', lineHeight: 1.8 }}>
                                    <li>100% uniform Name, Address, Phone &amp; URL</li>
                                    <li>All 14 duplicate records merged or suppressed</li>
                                    <li>80+ indexed general &amp; niche citations</li>
                                    <li>Stronger Map Pack 3-Pack stability</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. STRUCTURED VS UNSTRUCTURED CITATIONS + ECOSYSTEM IMAGE ── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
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
                                src="/images/local-citation-ecosystem.jpg"
                                alt="Local citation ecosystem showing data aggregators, major maps, industry directories, and unstructured citations"
                                width="800"
                                height="500"
                                loading="lazy"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                                THE CITATION ECOSYSTEM
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
                                Structured Directories &amp; Unstructured Brand Citations
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                <strong>Structured citations</strong> are your business profiles inside dedicated
                                directories, map apps, and data aggregators—where Name, Address, Phone, hours, and
                                categories sit in clean database fields.
                            </p>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, margin: 0 }}>
                                <strong>Unstructured citations</strong> happen when local blogs, news stories, event
                                pages, or partner websites mention your business name and contact details in normal
                                text. Building both together gives Google Search, Google Maps, and AI Search assistants
                                complete confidence in your local entity.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── 5. 6 DELIVERABLES ───────────────────────────────────────── */}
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
                                WHAT IS INCLUDED
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0.9rem 0' }}>
                                6 Core Parts of Our Local Citation Service
                            </h2>
                            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Everything is done manually with strict NAP accuracy and full account handover.
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
                                gap: '1.5rem',
                            }}
                        >
                            {citationDeliverables.map((item) => (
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

                {/* ── 6. 4-STEP WORKFLOW ──────────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <div style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.25em', color: 'var(--accent-color)' }}>
                            OUR PROCESS
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.05, margin: '0.6rem 0 0 0' }}>
                            How We Clean Up &amp; Build Your Local Citations
                        </h2>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {citationWorkflow.map((step) => (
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

                {/* ── 7. 6 CITATION MISTAKES TO AVOID ─────────────────────────── */}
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
                                DATA ACCURACY RULES
                            </span>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 1.25rem 0' }}>
                                6 Citation Mistakes That Confuse Search Engines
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
                                {citationMistakes.map((mistake) => (
                                    <li key={mistake}>{mistake}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* ── 8. LOCAL CITATIONS FAQ ──────────────────────────────────── */}
                <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, margin: '0 0 2rem 0' }}>
                        Local Citations <span style={{ color: 'var(--accent-color)' }}>FAQ</span>
                    </h2>
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                        {citationFaqs.map((item, idx) => {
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

                {/* ── 9. CONVERSION CTA BLOCK ─────────────────────────────────── */}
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
                                Ready to Clean Up Your Business Listings?
                            </h2>
                            <p style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                                Send your business name, address, and phone number for a free NAP consistency check—see
                                where duplicates or old details are hurting your Map rankings.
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
                                Request Free Citation Audit ↗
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

export default LocalCitations;
