import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReviewItem {
    id: string;
    quote: string;
    name: string;
    role: string;
    company: string;
    service: string;
    initial: string;
    rating: number;
}

const testimonials: ReviewItem[] = [
    {
        id: '01',
        quote:
            "Asikur Rahan Asik took our Google Business Profile from page 3 straight into the Map Pack across our main service areas. Phone calls started picking up by week six, and we now get steady local leads every week.",
        name: 'Marcus Ellis',
        role: 'Owner',
        company: 'Apex Plumbing & Heating',
        service: 'Google Business Profile',
        initial: 'M',
        rating: 5,
    },
    {
        id: '02',
        quote:
            "We had messy citations and duplicate listings hurting our clinic's visibility. Asikur cleaned up every NAP record, rebuilt our service pages with proper On-Page SEO, and our appointment bookings doubled in three months.",
        name: 'Priya Sharma',
        role: 'Operations Director',
        company: 'Metro Dental Care',
        service: 'Local Citations & On-Page',
        initial: 'P',
        rating: 5,
    },
    {
        id: '03',
        quote:
            "What stood out with Asikur Rahan Asik was how clear everything felt. No confusing jargon—just a solid website audit, clean technical fixes, and real Off-Page links that pushed our top 12 keywords onto Page 1.",
        name: 'David Chen',
        role: 'Managing Partner',
        company: 'Crestline Roofing & Solar',
        service: 'Technical & Off-Page SEO',
        initial: 'D',
        rating: 5,
    },
    {
        id: '04',
        quote:
            "Our website barely showed up for local searches before we hired Asikur. After his Local SEO and schema work, we started appearing in both Google Maps and AI search recommendations for our city.",
        name: 'Sarah Jenkins',
        role: 'Founder',
        company: 'Oakridge Family Law',
        service: 'Local SEO & AI Search',
        initial: 'S',
        rating: 5,
    },
    {
        id: '05',
        quote:
            "Honest reporting, fast communication, and zero fluff. Every month we saw exactly which citations were built, what On-Page updates went live, and how many real customer calls came from Google.",
        name: 'Lena Hoffmann',
        role: 'Co-Founder',
        company: 'Nordic Wellness Studio',
        service: 'Monthly Local SEO',
        initial: 'L',
        rating: 5,
    },
    {
        id: '06',
        quote:
            "Our Google Business Profile was suspended after an address update and we lost almost half our calls. Asikur fixed the compliance issues, got the profile reinstated quickly, and restored our top 3 Map Pack spots.",
        name: 'Daniel Brooks',
        role: 'Director',
        company: 'Brooks Garage Door Repair',
        service: 'GBP Recovery & Ranking',
        initial: 'D',
        rating: 5,
    },
    {
        id: '07',
        quote:
            "The Website Audit alone paid for itself. Asikur found 40+ broken internal links and slow Core Web Vitals issues our previous agency missed. Within 60 days of fixing them, organic traffic jumped 165%.",
        name: 'Rachel Alvarez',
        role: 'Marketing Lead',
        company: 'Pillar Home Remodeling',
        service: 'Website Audit & Technical SEO',
        initial: 'R',
        rating: 5,
    },
    {
        id: '08',
        quote:
            "We needed high-intent keywords that actually convert into quote requests, not just blog traffic. Asikur mapped out our service pages properly and our organic form submissions tripled over four months.",
        name: 'Thomas Wright',
        role: 'Managing Director',
        company: 'Wright Electrical Services',
        service: 'Keyword & On-Page SEO',
        initial: 'T',
        rating: 5,
    },
    {
        id: '09',
        quote:
            "Consistent Off-Page SEO made the biggest difference for our competitive niche. Asikur earned clean, relevant local backlinks that moved our main money pages from position #14 to #2 on Google.",
        name: 'Hannah Carter',
        role: 'Owner',
        company: 'Carter Aesthetics Clinic',
        service: 'Off-Page SEO & Authority',
        initial: 'H',
        rating: 5,
    },
    {
        id: '10',
        quote:
            "Working with Asikur Rahan Asik gave us a predictable local lead system. Between our optimized Google Business Profile, clean citations, and faster website, we cut our paid ad spend by 40%.",
        name: 'Omar Farooq',
        role: 'Founder',
        company: 'SwiftMove Logistics',
        service: 'Full Local SEO Package',
        initial: 'O',
        rating: 5,
    },
    {
        id: '11',
        quote:
            "Our website was stuck on page 4 for our main service terms. After Asikur rebuilt our On-Page structure, fixed internal linking, and added clean schema markup, we broke into the top 5 on Google Search.",
        name: 'Kevin Morales',
        role: 'Operations Manager',
        company: 'Morales HVAC & Cooling',
        service: 'Website Ranking & On-Page',
        initial: 'K',
        rating: 5,
    },
    {
        id: '12',
        quote:
            "We hired Asikur Rahan Asik to fix indexation bloat and duplicate pages that were holding back our domain. His Technical SEO cleanup lifted our overall organic impressions by 220% in ten weeks.",
        name: 'Claire Bennett',
        role: 'Co-Founder',
        company: 'Bennett Legal Group',
        service: 'Technical SEO & Indexing',
        initial: 'C',
        rating: 5,
    },
    {
        id: '13',
        quote:
            "His keyword research showed us high-intent service phrases our competitors completely ignored. Within three months, those new landing pages became our top source of inbound quote requests.",
        name: 'Nathaniel Price',
        role: 'Owner',
        company: 'Price Tree & Landscape',
        service: 'Keyword Strategy & SEO',
        initial: 'N',
        rating: 5,
    },
    {
        id: '14',
        quote:
            "Transparent work from day one. Asikur combined a full Website Audit with steady Off-Page authority building, and we now rank on Page 1 across both organic search and Google Maps.",
        name: 'Amira Hassan',
        role: 'Director',
        company: 'ClearView Optometry',
        service: 'Website Audit & Off-Page SEO',
        initial: 'A',
        rating: 5,
    },
];

const Testimonials: React.FC = () => {
    const [visibleCount, setVisibleCount] = useState(3);
    const visibleReviews = testimonials.slice(0, visibleCount);
    const hasMore = visibleCount < testimonials.length;

    const handleToggleMore = () => {
        if (hasMore) {
            setVisibleCount((prev) => Math.min(prev + 3, testimonials.length));
        } else {
            setVisibleCount(3);
        }
    };

    return (
        <section
            id="testimonials"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(4rem, 8vw, 7rem) 0',
            }}
        >
            <div className="container">
                {/* Header Area */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)',
                        flexWrap: 'wrap',
                        gap: '1.5rem',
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
                                    opacity: 0.65,
                                    textTransform: 'uppercase',
                                }}
                            >
                                05 / CLIENT REVIEWS ({testimonials.length})
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08 }}
                            style={{
                                fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
                                fontWeight: 900,
                                lineHeight: 0.9,
                                letterSpacing: '-0.04em',
                                textTransform: 'uppercase',
                                margin: 0,
                            }}
                        >
                            Industrial<br />
                            <span style={{ color: 'var(--accent-color)' }}>Trust.</span>
                        </motion.h2>
                    </div>

                    <p
                        style={{
                            maxWidth: '380px',
                            fontSize: '0.95rem',
                            lineHeight: 1.6,
                            fontWeight: 300,
                            opacity: 0.75,
                            margin: 0,
                        }}
                    >
                        Verified feedback from business owners who improved their Google Business Profile rankings,
                        local citations, and organic website leads.
                    </p>
                </div>

                {/* 3-Column Review Grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                        gap: '1.5rem',
                    }}
                >
                    <AnimatePresence initial={false}>
                        {visibleReviews.map((t) => (
                            <motion.article
                                key={t.id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1.5rem',
                                    padding: 'clamp(1.75rem, 3vw, 2.25rem)',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'rgba(var(--text-color-rgb), 0.025)',
                                    position: 'relative',
                                }}
                            >
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '2px',
                                        backgroundColor: 'var(--accent-color)',
                                        opacity: 0.7,
                                    }}
                                />

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span
                                        style={{
                                            fontSize: '10px',
                                            fontWeight: 800,
                                            letterSpacing: '0.18em',
                                            color: 'var(--accent-color)',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {t.id} // {t.service}
                                    </span>
                                    <span style={{ fontSize: '12px', color: 'var(--accent-color)', letterSpacing: '2px' }} aria-label={`${t.rating} out of 5 stars`}>
                                        ★★★★★
                                    </span>
                                </div>

                                <p
                                    style={{
                                        fontSize: '0.98rem',
                                        fontWeight: 300,
                                        lineHeight: 1.65,
                                        opacity: 0.88,
                                        margin: 0,
                                        flex: 1,
                                    }}
                                >
                                    &ldquo;{t.quote}&rdquo;
                                </p>

                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        paddingTop: '1rem',
                                        borderTop: '1px solid var(--border-color)',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            border: '1px solid var(--border-color)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '13px',
                                            fontWeight: 800,
                                            color: 'var(--accent-color)',
                                            backgroundColor: 'rgba(var(--text-color-rgb), 0.04)',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {t.initial}
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                                        <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                            {t.name}
                                        </span>
                                        <span style={{ fontSize: '11px', opacity: 0.6 }}>
                                            {t.role}, {t.company}
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Dropdown / Progressive Reveal Button */}
                <div
                    style={{
                        marginTop: '2.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        paddingTop: '1.5rem',
                        borderTop: '1px solid var(--border-color)',
                    }}
                >
                    <button
                        type="button"
                        onClick={handleToggleMore}
                        style={{
                            backgroundColor: 'transparent',
                            border: '1px solid var(--accent-color)',
                            color: 'var(--accent-color)',
                            padding: '0.85rem 1.6rem',
                            fontSize: '12px',
                            fontWeight: 800,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                        }}
                    >
                        <span>
                            {hasMore
                                ? `Show More Reviews (${visibleCount} of ${testimonials.length}) ▾`
                                : 'Show Fewer Reviews ▴'}
                        </span>
                    </button>

                    <span style={{ fontSize: '12px', opacity: 0.6 }}>
                        Showing {visibleCount} of {testimonials.length} verified SEO reviews
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
