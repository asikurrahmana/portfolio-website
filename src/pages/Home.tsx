import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../sections/Hero';

const About = lazy(() => import('../sections/About'));
const Services = lazy(() => import('../sections/Services'));
const GBPAndRankingGuide = lazy(() => import('../sections/GBPAndRankingGuide'));
const TechStack = lazy(() => import('../sections/TechStack'));
const SelectedWorks = lazy(() => import('../sections/SelectedWorks'));
const Testimonials = lazy(() => import('../sections/Testimonials'));
const FAQ = lazy(() => import('../sections/FAQ'));
const ExperienceEducation = lazy(() => import('../sections/ExperienceEducation'));
const Contact = lazy(() => import('../sections/Contact'));
const Footer = lazy(() => import('../sections/Footer'));

const SectionFallback = () => (
    <div style={{ height: '300px', width: '100%', backgroundColor: 'var(--bg-color)', opacity: 0.1 }} aria-hidden="true" />
);

interface HomeProps {
    theme: 'light' | 'dark';
}

const Home: React.FC<HomeProps> = ({ theme }) => {
    return (
        <div style={{ width: '100%', backgroundColor: 'var(--bg-color)' }}>
            <Helmet>
                <title>Asikur Rahan Asik | Local SEO Expert, Google Business Profile & Website SEO</title>
                <meta name="description" content="Asikur Rahan Asik is a Local SEO Expert helping businesses rank in the Google Maps 3-Pack and Page 1 with Local SEO, Google Business Profile optimization, On-Page, Off-Page, and Local Citations." />
                <meta name="keywords" content="Asikur Rahan Asik, Local SEO Expert, Local SEO, Google Business Profile Optimization, On-Page SEO, Off-Page SEO, Local Citations, Technical SEO, AI Search Optimization, localseoexpertpro" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://www.localseoexpertpro.com/" />
                <meta property="og:title" content="Asikur Rahan Asik | Local SEO Expert & Website SEO Specialist" />
                <meta property="og:description" content="Turn Google searches into real phone calls and leads with Local SEO, Google Business Profile optimization, On-Page & Off-Page SEO, Local Citations, and AI Search readiness." />
                <meta property="og:url" content="https://www.localseoexpertpro.com/" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Asikur Rahan Asik | Local SEO Expert & Website SEO Specialist" />
                <meta name="twitter:description" content="Turn Google searches into real phone calls and leads with Local SEO, Google Business Profile optimization, On-Page & Off-Page SEO, and Local Citations." />
            </Helmet>
            <main id="main-content">
                <Hero theme={theme} />
                <Suspense fallback={<SectionFallback />}>
                    <Services theme={theme} />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <GBPAndRankingGuide />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <About theme={theme} />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <TechStack />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <SelectedWorks />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <Testimonials />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <FAQ />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <ExperienceEducation />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <Contact theme={theme} hideExtras={true} />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <Footer theme={theme} />
                </Suspense>
            </main>
        </div>
    );
};

export default Home;
