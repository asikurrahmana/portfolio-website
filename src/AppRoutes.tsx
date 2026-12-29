import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { getLenisInstance } from './utils/lenis';
import Home from './pages/Home';

// ── Lazy-load secondary pages ────────────────────────────────────────────────
const Works = lazy(() => import('./pages/Works'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const Skills = lazy(() => import('./pages/Skills'));
const Locations = lazy(() => import('./pages/Locations'));
const LocalSEO = lazy(() => import('./pages/LocalSEO'));
const GoogleBusinessProfile = lazy(() => import('./pages/GoogleBusinessProfile'));
const OnPageSEO = lazy(() => import('./pages/OnPageSEO'));
const OffPageSEO = lazy(() => import('./pages/OffPageSEO'));
const LocalCitations = lazy(() => import('./pages/LocalCitations'));
const WebsiteAudit = lazy(() => import('./pages/WebsiteAudit'));
const TechnicalSEO = lazy(() => import('./pages/TechnicalSEO'));
const MovingSEO = lazy(() => import('./pages/MovingSEO'));
const SEOResults = lazy(() => import('./pages/SEOResults'));
const NewYorkSEO = lazy(() => import('./pages/NewYorkSEO'));
const NewJerseySEO = lazy(() => import('./pages/NewJerseySEO'));
const ManhattanSEO = lazy(() => import('./pages/ManhattanSEO'));
const BrooklynSEO = lazy(() => import('./pages/BrooklynSEO'));
const QueensSEO = lazy(() => import('./pages/QueensSEO'));
const BronxSEO = lazy(() => import('./pages/BronxSEO'));
const StatenIslandSEO = lazy(() => import('./pages/StatenIslandSEO'));
const TexasSEO = lazy(() => import('./pages/TexasSEO'));
const JacksonvilleSEO = lazy(() => import('./pages/JacksonvilleSEO'));
const SanDiegoSEO = lazy(() => import('./pages/SanDiegoSEO'));
const PhiladelphiaSEO = lazy(() => import('./pages/PhiladelphiaSEO'));
const PhoenixSEO = lazy(() => import('./pages/PhoenixSEO'));

const SectionFallback = () => (
    <div style={{ minHeight: '100vh', width: '100%', backgroundColor: 'var(--bg-color)' }} aria-hidden="true" />
);

const AppRoutes: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
    const location = useLocation();

    // Ensure we always start at the top when navigating to a new page
    useEffect(() => {
        const lenis = getLenisInstance();
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
    }, [location.pathname]);

    return (
        <AnimatePresence mode="wait">
            <Suspense fallback={<SectionFallback />}>
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<Home theme={theme} />} />
                    <Route path="/works" element={<Works theme={theme} />} />
                    <Route path="/contact" element={<ContactPage theme={theme} />} />
                    <Route path="/about" element={<AboutPage theme={theme} />} />
                    <Route path="/skills" element={<Skills theme={theme} />} />
                    <Route path="/locations" element={<Locations theme={theme} />} />
                    <Route path="/seo-services-in-usa" element={<Locations theme={theme} />} />
                    <Route path="/local-seo" element={<LocalSEO theme={theme} />} />
                    <Route path="/google-business-profile-optimization" element={<GoogleBusinessProfile theme={theme} />} />
                    <Route path="/on-page-seo" element={<OnPageSEO theme={theme} />} />
                    <Route path="/off-page-seo" element={<OffPageSEO theme={theme} />} />
                    <Route path="/local-citations" element={<LocalCitations theme={theme} />} />
                    <Route path="/website-audit" element={<WebsiteAudit theme={theme} />} />
                    <Route path="/technical-seo" element={<TechnicalSEO theme={theme} />} />
                    <Route path="/moving-company-seo" element={<MovingSEO theme={theme} />} />
                    <Route path="/seo-results" element={<SEOResults theme={theme} />} />
                    <Route path="/seo-services-in-new-york" element={<NewYorkSEO theme={theme} />} />
                    <Route path="/seo-services-in-new-jersey" element={<NewJerseySEO theme={theme} />} />
                    <Route path="/seo-services-in-manhattan" element={<ManhattanSEO theme={theme} />} />
                    <Route path="/seo-services-in-brooklyn" element={<BrooklynSEO theme={theme} />} />
                    <Route path="/seo-services-in-queens" element={<QueensSEO theme={theme} />} />
                    <Route path="/seo-services-in-the-bronx" element={<BronxSEO theme={theme} />} />
                    <Route path="/seo-services-in-staten-island" element={<StatenIslandSEO theme={theme} />} />
                    <Route path="/seo-services-in-texas" element={<TexasSEO theme={theme} />} />
                    <Route path="/seo-services-in-jacksonville-fl" element={<JacksonvilleSEO theme={theme} />} />
                    <Route path="/seo-services-in-san-diego-ca" element={<SanDiegoSEO theme={theme} />} />
                    <Route path="/seo-services-in-philadelphia-pa" element={<PhiladelphiaSEO theme={theme} />} />
                    <Route path="/seo-services-in-phoenix-az" element={<PhoenixSEO theme={theme} />} />
                </Routes>
            </Suspense>
        </AnimatePresence>
    );
};

export default AppRoutes;
