import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const ContactSection = lazy(() => import('../sections/Contact'));
const Footer = lazy(() => import('../sections/Footer'));

const SectionFallback = () => (
    <div style={{ minHeight: '30vh', width: '100%' }} aria-hidden="true" />
);

interface PageProps {
    theme: 'light' | 'dark';
}

const ContactPage: React.FC<PageProps> = ({ theme }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%', backgroundColor: 'var(--bg-color)' }}
        >
            <main style={{ padding: 'var(--header-height) 0 0', backgroundColor: 'var(--bg-color)' }}>
                <Helmet>
                    <title>Contact | Asikur Rahman — Digital Marketing & SEO Consultation</title>
                    <meta name="description" content="Reach out to Asikur Rahman for Digital Marketing campaigns, Website SEO audits, or Local SEO & Google Business Profile growth. Let's scale your rankings and leads." />
                    <link rel="canonical" href="https://www.sohanux.com/contact" />
                    <meta property="og:title" content="Contact Asikur Rahman" />
                    <meta property="og:description" content="Reach out for Digital Marketing, Website SEO, and Local SEO growth strategies." />
                    <meta property="og:url" content="https://www.sohanux.com/contact" />
                    <meta name="twitter:title" content="Contact Asikur Rahman" />
                    <meta name="twitter:description" content="Reach out for Digital Marketing, Website SEO, and Local SEO growth strategies." />
                </Helmet>
                <Suspense fallback={<SectionFallback />}>
                    <ContactSection theme={theme} variant="classic" />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <Footer theme={theme} />
                </Suspense>
            </main>
        </motion.div>
    );
};

export default ContactPage;
