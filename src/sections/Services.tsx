import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ServicesProps {
    theme: 'light' | 'dark';
}

interface ServiceItem {
    num: string;
    title: string;
    tag: string;
    description: string;
    deliverables: string[];
    dropdownDetails: string[];
    /** Internal link placeholder — populate when dedicated service pages are ready */
    internalLinkPath?: string;
}

const services: ServiceItem[] = [
    {
        num: '01',
        title: 'Local SEO',
        tag: 'Maps & Local Search',
        description:
            'When nearby customers search for services "near me" or in your city, your business needs to appear first. I build hyper-local relevance through geo-targeted service pages, local keyword mapping, and Google Maps 3-Pack optimization so local buyers call you instead of your competitors.',
        deliverables: ['Google Maps 3-Pack', 'Service-Area Pages', 'Local Keyword Research', 'Geo-Grid Rank Tracking'],
        dropdownDetails: [
            'City and neighborhood landing page architecture tailored to local buyer intent',
            'Local competitor Map Pack benchmarking and keyword gap analysis',
            'Geo-grid visibility tracking across your primary service radius',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '02',
        title: 'Google Business Profile Optimization & Ranking',
        tag: 'GBP Specialist',
        description:
            'Your Google Business Profile is often the first thing a customer sees before visiting your website. I optimize your primary and secondary categories, service listings, business description, weekly posts, Q&A, photo signals, and review strategy—strictly following Google guidelines to rank higher and earn more calls.',
        deliverables: ['Category & Attribute Tuning', 'Service & Product Setup', 'Weekly GBP Posts & Q&A', 'Review Growth Workflow'],
        dropdownDetails: [
            'Full audit and optimization of primary/secondary GBP categories and business attributes',
            'Complete service catalog, Q&A seeding, and weekly Google Posts for active engagement',
            'Guideline-safe review generation workflow and spam listing reporting',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '03',
        title: 'On-Page SEO',
        tag: 'Website Ranking',
        description:
            'A strong website backs up your Google Business Profile and captures organic traffic across every service you offer. I optimize title tags, meta descriptions, H1-H3 heading structure, internal linking, image alt attributes, and conversion-focused copy tailored to real user search intent.',
        deliverables: ['Search-Intent Copywriting', 'Title & Meta Optimization', 'H1-H3 & Internal Links', 'Schema.org Markup'],
        dropdownDetails: [
            'Search-intent keyword placement across headings, body copy, and image alt text',
            'High-CTR title tags and meta descriptions written for real human readers',
            'Contextual internal linking to pass authority to your highest-converting service pages',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '04',
        title: 'Off-Page SEO',
        tag: 'Authority & Trust',
        description:
            'Google rewards businesses that other trusted websites talk about and link to. Through white-hat outreach, local digital PR, niche guest placements, and competitor backlink gap analysis, I build genuine off-page authority that helps your website and Map Pack rankings climb safely.',
        deliverables: ['White-Hat Backlinks', 'Local Digital PR', 'Brand Mentions', 'Competitor Link Gap'],
        dropdownDetails: [
            'Manual, white-hat outreach for relevant industry and local authority backlinks',
            'Unlinked brand mention reclamation and competitor backlink gap closing',
            'Toxic link review and clean anchor-text distribution for long-term safety',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '05',
        title: 'Local Citations',
        tag: 'NAP Consistency',
        description:
            'Conflicting business names, old phone numbers, or duplicate listings confuse both Google and customers. I run a full NAP (Name, Address, Phone) audit, clean up inaccurate or duplicate listings, and build consistent local citations across trusted general and industry-specific directories.',
        deliverables: ['NAP Consistency Audit', 'Duplicate Listing Cleanup', 'Top Local Directories', 'Niche Citations'],
        dropdownDetails: [
            'Complete Name, Address, and Phone (NAP) audit across major maps and directories',
            'Suppression and cleanup of duplicate or outdated business listings',
            'Manual submissions to high-trust general and industry-specific directories',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '06',
        title: 'Website Audit',
        tag: 'Diagnostics & Roadmap',
        description:
            'Before scaling rankings, we fix what is silently holding your site back. My comprehensive website audit uncovers crawl errors, indexing issues, broken links, slow Core Web Vitals, mobile usability problems, and on-page gaps—delivered with a clear, prioritized action plan.',
        deliverables: ['50-Point Site Audit', 'Crawl & Index Check', 'Content Gap Review', '90-Day SEO Roadmap'],
        dropdownDetails: [
            'Plain-English 50-point audit covering your website and Google Business Profile',
            'Identification of thin content, cannibalization, and missed buyer keywords',
            'Prioritized 90-day implementation roadmap ranked by fastest ranking impact',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '07',
        title: 'Technical SEO',
        tag: 'Speed & Crawlability',
        description:
            'Search engines cannot rank pages they struggle to crawl, render, or index. I resolve Core Web Vitals bottlenecks, XML sitemap and robots.txt issues, canonical tags, redirect chains, and mobile-first layout problems so Google indexes your site cleanly and fast.',
        deliverables: ['Core Web Vitals', 'Index & Crawl Fixes', 'Canonical & Redirects', 'Structured Data'],
        dropdownDetails: [
            'LCP, CLS, and INP performance optimization for faster mobile and desktop loading',
            'XML sitemap, robots.txt, canonicalization, and 404/redirect chain cleanup',
            'JSON-LD LocalBusiness, Service, and FAQPage schema implementation',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '08',
        title: 'Keyword Research & Search Intent Strategy',
        tag: 'Buyer-Intent Mapping',
        description:
            'Ranking for the wrong keywords brings traffic that never converts. I research the exact phrases local buyers type when they are ready to hire—mapping commercial, local, and informational keywords to the right pages so every visit has clear conversion potential.',
        deliverables: ['Commercial Keywords', 'Competitor Gap Map', 'Topic Clustering', 'Page-Level Mapping'],
        dropdownDetails: [
            'Deep research into high-intent service keywords with real buyer demand',
            'One-to-one keyword-to-URL mapping to prevent internal keyword cannibalization',
            'Supporting FAQ and topical cluster planning to build long-term topical authority',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
    {
        num: '09',
        title: 'AI Search & GEO Optimization',
        tag: 'AI Overviews & LLMs',
        description:
            'More customers now ask Google AI Overviews, ChatGPT, and Perplexity to recommend trusted local providers. I structure your website entities, Q&A content, schema markup, and brand citations so AI search engines accurately understand, trust, and cite your business.',
        deliverables: ['Google AI Overviews', 'Entity Optimization', 'FAQ & Q&A Structure', 'Citation Signals'],
        dropdownDetails: [
            'Clear, direct Q&A formatting designed for AI Overviews and voice search answers',
            'Consistent entity signals linking your brand, services, and verified profiles',
            'Schema.org structured data that makes your expertise machine-readable',
        ],
        internalLinkPath: '', // Internal link will be added later
    },
];

const Services: React.FC<ServicesProps> = () => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const toggleDropdown = (idx: number) => {
        setExpandedIndex((prev) => (prev === idx ? null : idx));
    };

    return (
        <section
            id="services"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(4rem, 8vw, 7rem) 0',
            }}
        >
            <div className="container">
                {/* Section Header */}
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: '1.5rem',
                        marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
                    }}
                >
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}
                        >
                            <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                            <span
                                style={{
                                    fontSize: '10px',
                                    fontWeight: 800,
                                    letterSpacing: '0.3em',
                                    opacity: 0.7,
                                    textTransform: 'uppercase',
                                }}
                            >
                                01 / SEO SERVICES
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                fontSize: 'clamp(2rem, 5vw, 4.2rem)',
                                fontWeight: 800,
                                lineHeight: 0.95,
                                letterSpacing: '-0.04em',
                                textTransform: 'uppercase',
                                margin: 0,
                            }}
                        >
                            9 Core SEO Services to<br />
                            <span style={{ color: 'var(--accent-color)' }}>Rank &amp; Convert.</span>
                        </motion.h2>
                    </div>

                    <p
                        style={{
                            maxWidth: '430px',
                            fontSize: '0.98rem',
                            lineHeight: 1.65,
                            fontWeight: 300,
                            opacity: 0.8,
                            margin: 0,
                        }}
                    >
                        Every service is built around real buyer search intent—combining Google Business Profile
                        ranking with clean, Google-compliant website SEO.
                    </p>
                </div>

                {/* 9-Card Grid with Interactive Scope Dropdown */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
                        gap: '1.5rem',
                    }}
                >
                    {services.map((service, idx) => {
                        const isOpen = expandedIndex === idx;
                        return (
                            <motion.article
                                key={service.num}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                                style={{
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                                    padding: 'clamp(1.75rem, 3vw, 2.25rem)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1.1rem',
                                    position: 'relative',
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span
                                        style={{
                                            fontSize: '10px',
                                            fontWeight: 800,
                                            letterSpacing: '0.22em',
                                            color: 'var(--accent-color)',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {service.tag}
                                    </span>
                                    <span style={{ fontSize: '12px', fontWeight: 800, opacity: 0.35 }}>
                                        {service.num}
                                    </span>
                                </div>

                                <h3
                                    style={{
                                        fontSize: 'clamp(1.2rem, 1.9vw, 1.45rem)',
                                        fontWeight: 800,
                                        lineHeight: 1.2,
                                        letterSpacing: '-0.02em',
                                        margin: 0,
                                    }}
                                >
                                    {service.title}
                                </h3>

                                <p
                                    style={{
                                        fontSize: '0.94rem',
                                        lineHeight: 1.65,
                                        fontWeight: 300,
                                        opacity: 0.8,
                                        margin: 0,
                                        flex: 1,
                                    }}
                                >
                                    {service.description}
                                </p>

                                <div
                                    style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: '0.45rem',
                                        paddingTop: '0.75rem',
                                        borderTop: '1px solid var(--border-color)',
                                    }}
                                >
                                    {service.deliverables.map((item) => (
                                        <span
                                            key={item}
                                            style={{
                                                fontSize: '10px',
                                                fontWeight: 700,
                                                letterSpacing: '0.08em',
                                                padding: '4px 9px',
                                                border: '1px solid var(--border-color)',
                                                opacity: 0.78,
                                                textTransform: 'uppercase',
                                            }}
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                {/* Interactive Dropdown Toggle (Ready for future internal service page link) */}
                                <div style={{ paddingTop: '0.4rem' }}>
                                    <button
                                        type="button"
                                        onClick={() => toggleDropdown(idx)}
                                        aria-expanded={isOpen}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            padding: 0,
                                            color: 'var(--accent-color)',
                                            fontSize: '11px',
                                            fontWeight: 800,
                                            letterSpacing: '0.12em',
                                            textTransform: 'uppercase',
                                            cursor: 'pointer',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.4rem',
                                        }}
                                    >
                                        <span>{isOpen ? 'Hide Service Scope' : 'View Service Scope'}</span>
                                        <span aria-hidden="true">{isOpen ? '▴' : '▾'}</span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <ul
                                                    style={{
                                                        margin: '0.85rem 0 0 0',
                                                        paddingLeft: '1.1rem',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '0.45rem',
                                                        fontSize: '0.88rem',
                                                        lineHeight: 1.55,
                                                        opacity: 0.8,
                                                    }}
                                                >
                                                    {service.dropdownDetails.map((detail) => (
                                                        <li key={detail}>{detail}</li>
                                                    ))}
                                                </ul>
                                                {service.internalLinkPath && (
                                                    <div style={{ marginTop: '0.75rem' }}>
                                                        <Link
                                                            to={service.internalLinkPath}
                                                            style={{
                                                                fontSize: '11px',
                                                                fontWeight: 800,
                                                                letterSpacing: '0.1em',
                                                                textTransform: 'uppercase',
                                                                color: 'var(--text-color)',
                                                                textDecoration: 'underline',
                                                            }}
                                                        >
                                                            Explore {service.title} ↗
                                                        </Link>
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                    <Link
                        to="/contact"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            padding: '0.95rem 1.75rem',
                            backgroundColor: 'var(--accent-color)',
                            color: '#ffffff',
                            fontSize: '12px',
                            fontWeight: 800,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            textDecoration: 'none',
                        }}
                    >
                        Get Your Free Website &amp; GBP Audit ↗
                    </Link>
                    <span style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', opacity: 0.92, lineHeight: 1.5 }}>
                        Or email directly:{' '}
                        <a
                            href="mailto:asikurrahmana608@gmail.com"
                            style={{
                                color: 'var(--accent-color)',
                                fontWeight: 700,
                                textDecoration: 'underline',
                            }}
                        >
                            asikurrahmana608@gmail.com
                        </a>
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Services;
