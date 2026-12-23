import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        id: '01',
        question: 'How long does Local SEO take to rank in the Google Maps 3-Pack?',
        answer:
            'Most local businesses begin seeing measurable movement in Google Maps and local search within 30 to 90 days. The exact timeline depends on your city competition, current Google Business Profile health, citation accuracy, and steady review growth.',
    },
    {
        id: '02',
        question: 'What is included in Google Business Profile optimization?',
        answer:
            'It covers verifying and securing your profile, selecting the right primary and secondary categories, writing keyword-clear service descriptions, fixing NAP consistency, publishing weekly updates, seeding helpful Q&A, optimizing photos, and setting up a simple review request workflow.',
    },
    {
        id: '03',
        question: 'Why do Local Citations matter alongside On-Page SEO?',
        answer:
            'Consistent Name, Address, and Phone (NAP) citations across trusted directories confirm to Google that your business is real and located where you say it is. On-Page SEO then ensures your website pages match buyer search intent so those local signals turn into Page-1 rankings and calls.',
    },
    {
        id: '04',
        question: 'How do you optimize websites for AI Search (ChatGPT, Perplexity, Google AI Overviews)?',
        answer:
            'AI search engines pull answers from clear, well-structured, trustworthy sources. I combine clean Schema.org structured data, direct question-and-answer sections, consistent off-page brand mentions, and plain-English service pages so AI assistants can cite and recommend your business accurately.',
    },
    {
        id: '05',
        question: 'Do you require long-term contracts?',
        answer:
            'No. Every engagement starts with a clear audit and 90-day roadmap, with transparent monthly reporting on rankings, map calls, and organic leads. You stay because the work delivers real ROI, not because of a lock-in contract.',
    },
    {
        id: '06',
        question: 'How long does it take to rank a website on Page 1 of Google?',
        answer:
            'Most websites see early ranking movement within 60 to 90 days after Technical SEO fixes and On-Page optimization go live, while competitive commercial keywords typically reach Page 1 within 3 to 6 months through steady Off-Page authority and content optimization.',
    },
    {
        id: '07',
        question: 'What actually improves website ranking on Google Search?',
        answer:
            'Sustainable website ranking comes from four pillars working together: a clean Technical SEO foundation (fast Core Web Vitals, proper indexing), search-intent On-Page SEO, consistent Local Citations, and trustworthy Off-Page backlinks from relevant sites.',
    },
    {
        id: '08',
        question: 'Why start with a Website Audit before building backlinks?',
        answer:
            'Sending backlinks to a slow website with crawl errors, duplicate pages, or weak heading structure wastes budget. A 50-point Website Audit fixes technical and on-page leaks first so every new link and citation delivers maximum ranking lift.',
    },
];

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section
            id="faq"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(4rem, 8vw, 8rem) 0',
            }}
        >
            <div className="container">
                <div style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}
                    >
                        <div style={{ width: '28px', height: '1px', backgroundColor: 'var(--accent-color)' }} />
                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.3em', opacity: 0.7, textTransform: 'uppercase' }}>
                            AI SEARCH &amp; CLIENT FAQ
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
                        Common<br />
                        <span style={{ color: 'var(--accent-color)' }}>Questions.</span>
                    </motion.h2>
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)' }}>
                    {faqs.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.id}
                                style={{
                                    borderBottom: '1px solid var(--border-color)',
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    aria-expanded={isOpen}
                                    style={{
                                        width: '100%',
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'inherit',
                                        padding: 'clamp(1.25rem, 2.5vw, 2rem) 0',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '1.5rem',
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem' }}>
                                        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)' }}>
                                            {item.id}
                                        </span>
                                        <span style={{ fontSize: 'clamp(1rem, 1.8vw, 1.35rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
                                            {item.question}
                                        </span>
                                    </div>
                                    <span
                                        style={{
                                            fontSize: '1.25rem',
                                            fontWeight: 400,
                                            color: 'var(--accent-color)',
                                            flexShrink: 0,
                                            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                                            transition: 'transform 0.25s ease',
                                        }}
                                        aria-hidden="true"
                                    >
                                        +
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                            style={{ overflow: 'hidden' }}
                                        >
                                            <p
                                                style={{
                                                    margin: '0 0 1.75rem 0',
                                                    paddingLeft: 'clamp(0rem, 2.5vw, 2.4rem)',
                                                    maxWidth: '780px',
                                                    fontSize: '1rem',
                                                    lineHeight: 1.7,
                                                    opacity: 0.78,
                                                    fontWeight: 300,
                                                }}
                                            >
                                                {item.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
