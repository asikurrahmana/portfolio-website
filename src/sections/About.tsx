import React, { useRef, useEffect, useState, type MouseEvent } from 'react';
import { motion, useTransform, useMotionValue, animate, useInView } from 'framer-motion';

const IconDiscovery = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.circle
            cx="11" cy="11" r="7"
            stroke="currentColor" strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.path
            d="M20 20L16 16"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
        />
    </svg>
);

const IconArchitecture = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.rect
            x="3" y="3" width="18" height="18" rx="2"
            stroke="currentColor" strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.path
            d="M3 9H21M9 21V3"
            stroke="currentColor" strokeWidth="1.2" strokeDasharray="1 3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
        />
    </svg>
);

const IconEngineering = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M16 18L22 12L16 6"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut" }}
        />
        <motion.path
            d="M8 6L2 12L8 18"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut" }}
        />
        <motion.path
            d="M13 4L11 20"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
        />
    </svg>
);

const IconOptimization = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0, fill: "rgba(255, 66, 18, 0)" }}
            whileInView={{ pathLength: 1, fill: "rgba(255, 66, 18, 0)" }}
            viewport={{ once: true }}
            whileHover={{ fill: "rgba(255, 66, 18, 0.2)" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
    </svg>
);

const IconConversion = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M12 2L4 5.5V11.5C4 16.8 7.4 21.5 12 22.8C16.6 21.5 20 16.8 20 11.5V5.5L12 2Z"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.path
            d="M9 12L11 14L15.5 9.5"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4 }}
        />
    </svg>
);

const IconScale = () => (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M3 17L9 11L13 15L21 7"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <motion.path
            d="M15 7H21V13"
            stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
        />
    </svg>
);

const StatCounter = ({ value, label, index }: { value: string, label: string, index: number }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    const suffix = value.replace(/[0-9.]/g, '');

    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => {
        if (suffix === 'M') {
            return latest.toFixed(1) + suffix;
        }
        return Math.floor(latest).toString().padStart(2, '0') + suffix;
    });

    useEffect(() => {
        if (isInView) {
            animate(count, numericValue, {
                duration: 2,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
            });
        }
    }, [isInView, numericValue, count, index]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            style={{ textAlign: 'center' }}
        >
            <motion.div
                style={{
                    fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                    fontWeight: 800,
                    color: '#ff4212',
                    lineHeight: 1,
                    marginBottom: '1rem'
                }}
            >
                {rounded}
            </motion.div>
            <div style={{
                fontSize: '10px',
                letterSpacing: '0.2rem',
                textTransform: 'uppercase',
                opacity: 0.5,
                fontWeight: 600
            }}>
                {label}
            </div>
        </motion.div>
    );
};

interface ProcessCardProps {
    step: {
        id: string;
        title: string;
        desc: string;
        icon: React.ReactNode;
    };
}

const ProcessCard: React.FC<ProcessCardProps> = ({ step }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setHoverPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        setIsHovered(true);
    };

    const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setHoverPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
        setIsHovered(false);
    };

    const textContent = (color: string) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: 'auto' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: color }}>{step.title}</h3>
            <p style={{ fontSize: '14px', lineHeight: 1.7, opacity: 0.6, fontWeight: 300, color: color }}>{step.desc}</p>
        </div>
    );

    return (
        <motion.div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
                backgroundColor: 'var(--bg-color)',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 1,
                overflow: 'hidden',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                padding: 'clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 2.5rem)',
                boxSizing: 'border-box',
                borderRight: '1px solid var(--border-color)',
                borderBottom: '1px solid var(--border-color)',
            }}
        >
            {/* Identity Layer */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem', position: 'relative', zIndex: 4 }}>
                <motion.span
                    animate={{ color: isHovered ? 'var(--bg-color)' : '#ff4212' }}
                    transition={{ duration: 0.4 }}
                    style={{ fontSize: '12px', fontWeight: 800, opacity: 0.8 }}
                >
                    {step.id}
                </motion.span>
                <motion.div
                    animate={{ color: isHovered ? 'var(--bg-color)' : 'var(--text-color)' }}
                    transition={{ duration: 0.4 }}
                    style={{ opacity: 0.8 }}
                >
                    {step.icon}
                </motion.div>
            </div>

            {/* Standard Text Layer */}
            {textContent('var(--text-color)')}

            {/* Refill Text Layer */}
            <motion.div
                initial={false}
                animate={{
                    clipPath: isHovered
                        ? `circle(150% at var(--x) var(--y))`
                        : `circle(0% at var(--x) var(--y))`
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'var(--text-color)',
                    padding: 'clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 2.5rem)',
                    zIndex: 2,
                    pointerEvents: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    '--x': `${hoverPos.x}px`,
                    '--y': `${hoverPos.y}px`
                } as React.CSSProperties}
            >
                <div style={{ height: 'calc(12px + 1.5rem + 42px)', marginBottom: '2.5rem' }} />
                {textContent('var(--bg-color)')}
            </motion.div>
        </motion.div>
    );
};

const AnimatedHeading = ({ text }: { text: string }) => {
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 25,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 50,
            transition: {
                type: "spring" as const,
                damping: 25,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.h2
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            style={{
                fontSize: 'clamp(2.2rem, 8vw, 5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.15em',
                wordBreak: 'break-word',
                overflowWrap: 'break-word'
            }}
        >
            {words.map((word, index) => {
                const lowerWord = word.toLowerCase();
                const isHighlighted = lowerWord.includes("data") || lowerWord.includes("growth") || lowerWord.includes("search") || lowerWord.includes("visibility");
                return (
                    <span key={index} style={{ overflow: 'hidden', display: 'inline-block', maxWidth: '100%', wordBreak: 'break-word' }}>
                        <motion.span
                            variants={child}
                            style={{
                                display: 'inline-block',
                                maxWidth: '100%',
                                color: isHighlighted ? '#ff4212' : 'inherit'
                            }}
                        >
                            {word}
                        </motion.span>
                    </span>
                );
            })}
        </motion.h2>
    );
};

interface AboutProps {
    theme?: 'light' | 'dark';
    showMethodology?: boolean;
    showStats?: boolean;
}

const About: React.FC<AboutProps> = ({ showMethodology = true, showStats = true }) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1] as const
            }
        }
    };

    const processSteps = [
        { id: '01', title: 'AUDIT & DISCOVERY', desc: 'Reviewing your website crawl health, Google Business Profile signals, NAP citations, and local competitors to see why customers are finding them first.', icon: <IconDiscovery /> },
        { id: '02', title: 'ON-PAGE & GBP FIXES', desc: 'Optimizing service pages for real buyer intent, fixing heading and meta structure, and tuning your Google Business Profile categories and services.', icon: <IconArchitecture /> },
        { id: '03', title: 'CITATIONS & AUTHORITY', desc: 'Building consistent local citations across trusted directories, cleaning duplicate listings, and earning relevant off-page links that raise domain trust.', icon: <IconEngineering /> },
        { id: '04', title: 'AI SEARCH & REPORTING', desc: 'Structuring schema and FAQ content for Google AI Overviews and ChatGPT while tracking real calls, map views, and leads every month.', icon: <IconOptimization /> },
        { id: '05', title: 'CONVERSION & TRUST DEFENSE', desc: 'Turning higher website and GBP rankings into booked calls through authentic review velocity, clear landing-page CTAs, and ongoing competitor spam protection.', icon: <IconConversion /> },
        { id: '06', title: 'CONTINUOUS RANKING SCALE', desc: 'Expanding into new service keywords, refreshing seasonal GBP & page content, and benchmarking competitors every quarter so your rankings keep compounding.', icon: <IconScale /> }
    ];

    return (
        <section
            id="about"
            style={{
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
                position: 'relative',
                zIndex: 2,
                width: '100%',
                boxSizing: 'border-box'
            }}
        >
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                {/* Intro Narrative Section */}
                <div className="about-grid">
                    {/* Left Side: Bold Label & Sticky Statement */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={containerVariants}
                        className="about-sticky-side"
                    >
                        <motion.span
                            variants={itemVariants}
                            style={{
                                fontSize: '10px',
                                letterSpacing: '0.4em',
                                textTransform: 'uppercase',
                                fontWeight: 600,
                                display: 'block',
                                marginBottom: '1.2rem',
                                opacity: 0.6
                            }}
                        >
                            03 / WHY WORK WITH ASIKUR RAHAN ASIK
                        </motion.span>

                        <AnimatedHeading text="Built for Google Rankings, AI Search & Real Leads." />
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={containerVariants}
                        className="about-content-side"
                    >
                        {/* Intro Narrative */}
                        <motion.p
                            variants={itemVariants}
                            style={{
                                fontSize: 'clamp(1rem, 1.8vw, 1.4rem)',
                                fontWeight: 300,
                                lineHeight: 1.6,
                                marginBottom: '2rem',
                                color: 'var(--text-color)',
                                opacity: 0.9
                            }}
                        >
                            Most businesses don&apos;t have a service problem—they have a visibility problem. I&apos;m <span style={{ color: 'var(--accent-color)', fontWeight: 700 }}>Asikur Rahan Asik</span>, a <span style={{ color: 'var(--accent-color)', fontWeight: 600 }}>Local SEO &amp; Website SEO Specialist</span> helping local companies earn Page-1 rankings and steady phone calls.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            style={{
                                fontSize: 'clamp(1rem, 1.8vw, 1.4rem)',
                                fontWeight: 300,
                                lineHeight: 1.6,
                                marginBottom: '2rem',
                                opacity: 0.9
                            }}
                        >
                            Instead of chasing vanity traffic, I focus on what brings paying customers: <span style={{ fontWeight: 600 }}>Google Business Profile optimization</span>, clean local citations, search-intent On-Page SEO, and trustworthy Off-Page authority.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            style={{
                                fontSize: 'clamp(0.9rem, 1.2vw, 1.1rem)',
                                fontWeight: 300,
                                lineHeight: 1.8,
                                marginBottom: '3rem',
                                opacity: 0.7
                            }}
                        >
                            Every site I work on is structured for both traditional <span style={{ color: 'var(--accent-color)' }}>Google Search</span> and modern <span style={{ color: 'var(--accent-color)' }}>AI Search</span> (Google AI Overviews, ChatGPT, and Perplexity), so your business stays visible however people search.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                                gap: '2rem',
                                width: '100%'
                            }}
                        >
                            <div>
                                <h4 style={{ fontSize: '11px', fontWeight: 600, marginBottom: '1rem', opacity: 0.9, letterSpacing: '0.1em' }}>CORE SERVICES</h4>
                                <ul style={{ listStyle: 'none', padding: 0, fontSize: '13px', opacity: 0.7, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    <li>LOCAL SEO &amp; MAP PACK</li>
                                    <li>GOOGLE BUSINESS PROFILE</li>
                                    <li>ON-PAGE &amp; OFF-PAGE SEO</li>
                                    <li>LOCAL CITATIONS &amp; WEBSITE AUDIT</li>
                                </ul>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '11px', fontWeight: 600, marginBottom: '1rem', opacity: 0.9, letterSpacing: '0.1em' }}>CLIENT PROMISE</h4>
                                <ul style={{ listStyle: 'none', padding: 0, fontSize: '13px', opacity: 0.7, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    <li>100% WHITE-HAT METHODS</li>
                                    <li>REAL CALLS &amp; LEAD TRACKING</li>
                                    <li>CLEAR MONTHLY REPORTING</li>
                                    <li>NO LONG-TERM LOCK-IN</li>
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Key Stats Section */}
                {showStats && (
                    <div className="about-stats-container" style={{ marginTop: '8rem', marginBottom: '6rem', width: '100%' }}>
                        <div className="about-stats-grid">
                            {[
                                { label: 'Years in SEO & Growth', value: '03+' },
                                { label: 'Avg Organic Growth', value: '250%' },
                                { label: 'Keywords Ranked #1', value: '500+' },
                                { label: 'Local 3-Pack Wins', value: '80+' }
                            ].map((stat, index) => (
                                <StatCounter key={stat.label} value={stat.value} label={stat.label} index={index} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Working Methodology Section */}
                {showMethodology && (
                    <div style={{ marginTop: '5rem', width: '100%' }}>
                        <motion.h3
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{
                                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                                letterSpacing: '-0.03em',
                                textTransform: 'uppercase',
                                fontWeight: 800,
                                display: 'block',
                                margin: '0 0 3rem 0',
                                textAlign: 'center',
                                lineHeight: 1.05,
                            }}
                        >
                            Working <span style={{ color: 'var(--accent-color)' }}>Methodology</span>
                        </motion.h3>

                        <div className="about-process-grid" style={{ borderTop: '1px solid var(--border-color)', borderLeft: '1px solid var(--border-color)' }}>
                            {processSteps.map((step) => (
                                <ProcessCard key={step.id} step={step} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section >
    );
};

export default About;
