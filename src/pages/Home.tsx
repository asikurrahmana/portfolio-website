import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../sections/Hero';

const About = lazy(() => import('../sections/About'));
const Services = lazy(() => import('../sections/Services'));
const TechStack = lazy(() => import('../sections/TechStack'));
const SelectedWorks = lazy(() => import('../sections/SelectedWorks'));
const Testimonials = lazy(() => import('../sections/Testimonials'));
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
                <title>Asikur Rahman | Digital Marketing, Website SEO & Local SEO Specialist</title>
                <meta name="description" content="Asikur Rahman is a Digital Marketing, Website SEO, and Local SEO specialist helping businesses rank #1 on Google Search, dominate Google Maps 3-Pack, and scale qualified leads." />
                <link rel="canonical" href="https://www.sohanux.com/" />
                <meta property="og:url" content="https://www.sohanux.com/" />
                <meta name="twitter:card" content="summary_large_image" />
            </Helmet>
            <main id="main-content">
                <Hero theme={theme} />
                <Suspense fallback={<SectionFallback />}>
                    <About theme={theme} />
                </Suspense>
                <Suspense fallback={<SectionFallback />}>
                    <Services theme={theme} />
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
