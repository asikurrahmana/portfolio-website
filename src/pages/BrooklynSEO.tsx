import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  Compass,
  MapPin,
  Search,
  Star,
  Store,
  Wrench,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface BrooklynSEOProps {
  theme: 'light' | 'dark';
}

const BrooklynSEO: React.FC<BrooklynSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in Brooklyn | Rank #1 on Brooklyn Maps & Search';
  const pageDescription =
    'Grow local calls with white-hat SEO services in Brooklyn NY. Rank #1 in Google Maps 3-Pack and organic search across Williamsburg, Park Slope, DUMBO, and Bay Ridge.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-brooklyn';

  const corridors = [
    {
      zone: 'North Brooklyn (Williamsburg, Greenpoint, Bushwick)',
      detail:
        'Design-savvy consumers, creative agencies, hospitality, and boutique wellness clinics dominate search volume. Strong visual GBP galleries, neighborhood modifiers, and fast mobile UX win clicks.',
    },
    {
      zone: 'DUMBO, Downtown Brooklyn & Brooklyn Heights',
      detail:
        'Tech startups, legal offices, and B2B firms compete for high-intent commercial keywords. Authoritative editorial backlinks and clean entity schema separate leaders from template sites.',
    },
    {
      zone: 'Brownstone Belt (Park Slope, Carroll Gardens, Cobble Hill, Fort Greene)',
      detail:
        'Homeowners actively search for brownstone restoration, HVAC, plumbing, pediatricians, and family dentists. Detailed service pages backed by verified neighborhood reviews convert at high rates.',
    },
    {
      zone: 'South Brooklyn (Bay Ridge, Bensonhurst, Sheepshead Bay, Midwood)',
      detail:
        'Tight-knit residential communities rely heavily on Google Maps 3-Pack trust, clear phone accessibility, and consistent NAP citations across local directories.',
    },
  ];

  const playbookSteps = [
    {
      icon: Wrench,
      title: 'Technical & Mobile Speed Remediation',
      desc: 'Brooklyn searchers browse on phones while commuting on the L, G, F, or R trains. We optimize Core Web Vitals, clean up crawl errors, and ensure instant tap-to-call conversion.',
    },
    {
      icon: Star,
      title: 'Review Velocity & Geo-Tagged Job Proof',
      desc: 'We implement ethical review workflows that encourage customers to mention their Brooklyn neighborhood and service type naturally, reinforcing Map Pack relevance.',
    },
    {
      icon: Search,
      title: 'High-Intent & Low-Competition Keyword Mapping',
      desc: 'We pair competitive head terms like "Brooklyn SEO company" and "Brooklyn contractor" with faster-ranking neighborhood phrases across Williamsburg, Park Slope, and Bay Ridge.',
    },
    {
      icon: Store,
      title: 'Local Citations & Community Authority Links',
      desc: 'We sync directory records across Apple Maps, Yelp, BBB, and Brooklyn Chamber listings while earning regional editorial mentions that lift domain prominence.',
    },
  ];

  const brooklynIndustries = [
    { name: 'Brownstone Contractors, HVAC & Plumbing', note: 'Capture high-margin renovation and emergency home repair calls without paying shared lead brokers.' },
    { name: 'Dental, Pediatric & Wellness Clinics', note: 'Fill appointment calendars across Park Slope, Williamsburg, and Bay Ridge with neighborhood patient trust.' },
    { name: 'Independent Law & Accounting Practices', note: 'Rank for family law, real estate closings, and small-business tax queries across Downtown Brooklyn.' },
    { name: 'Creative Studios, Boutiques & Hospitality', note: 'Turn local "near me" discovery and AI recommendations into steady foot traffic and inquiries.' },
  ];

  const faqs = [
    {
      q: 'Why do neighborhood names matter so much for SEO services in Brooklyn?',
      a: 'Brooklyn has over 2.5 million residents spread across deeply distinct neighborhoods. Someone in Greenpoint rarely wants to travel to Sheepshead Bay for a dentist or local contractor. Incorporating natural neighborhood context helps Google match your business to nearby high-intent searchers.',
    },
    {
      q: 'How can an independent Brooklyn business outrank national chains on Google?',
      a: 'National chains often rely on generic corporate pages with weak local signals. By pairing a hyper-optimized Google Business Profile, genuine Brooklyn customer reviews, neighborhood-specific service pages, and fast mobile performance, local brands routinely beat big chains in the Maps 3-Pack.',
    },
    {
      q: 'How long does it take to see results from Brooklyn local SEO?',
      a: 'Most Brooklyn businesses see noticeable Google Business Profile call and direction increases within 45 to 60 days, while competitive organic keyword rankings across multiple corridors compound steadily over months three to six.',
    },
    {
      q: 'Do you optimize Brooklyn websites for AI search engines like ChatGPT and Perplexity?',
      a: 'Yes. We format service explanations cleanly, deploy validated LocalBusiness and FAQPage schema, and strengthen third-party Brooklyn citations so AI search tools recommend your business accurately.',
    },
    {
      q: 'What kind of Brooklyn businesses get the highest ROI from local SEO?',
      a: 'Home improvement and brownstone contractors, HVAC and plumbing teams, dental and medical clinics, family and injury law firms, and B2B studios in DUMBO and Downtown Brooklyn see exceptional ROI because a single booked client covers months of optimization.',
    },
    {
      q: 'Can you help if my Google Business Profile in Brooklyn was suspended or lost rankings?',
      a: 'Yes. We audit NAP inconsistencies, category conflicts, and guideline compliance issues to restore clean Map Pack eligibility and rebuild lost visibility safely.',
    },
    {
      q: 'How do you track whether Brooklyn SEO is actually bringing in phone calls?',
      a: 'We configure UTM-tagged Google Business Profile links, Google Search Console tracking, and form/call attribution so you see exact call counts, direction requests, and non-branded keyword growth every month.',
    },
  ];

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.localseoexpertpro.com/' },
          { '@type': 'ListItem', position: 2, name: 'SEO Services in USA', item: 'https://www.localseoexpertpro.com/seo-services-in-usa' },
          { '@type': 'ListItem', position: 3, name: 'SEO Services in Brooklyn', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Brooklyn',
        serviceType: 'Brooklyn Local SEO & Neighborhood Map Pack Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'Place', name: 'Brooklyn, New York, NY' },
        provider: { '@type': 'ProfessionalService', name: 'Asikur Rahman Asik', url: 'https://www.localseoexpertpro.com/' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)', minHeight: '100vh' }}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <main style={{ paddingTop: 'calc(var(--header-height) + 2rem)' }}>
        {/* HERO */}
        <section className="container" style={{ paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 0.9rem',
              borderRadius: '999px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'rgba(var(--text-color-rgb), 0.03)',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--accent-color)',
              marginBottom: '1.5rem',
            }}
          >
            <Compass size={14} /> Williamsburg • DUMBO • Park Slope • Bay Ridge Local Search
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center',
            }}
          >
            <div>
              <h1 style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)', fontWeight: 800, lineHeight: 1.08, margin: '0 0 1.25rem 0' }}>
                Brooklyn SEO Services That Turn Neighborhood Searches Into Loyal Clients
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                If Brooklyn were its own city, it would be the fourth largest in America—and every neighborhood searches differently. From DUMBO tech buyers and Williamsburg residents to Park Slope homeowners and Bay Ridge families, customers check Google Maps and local reviews before ever calling.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                My white-hat Brooklyn SEO campaigns combine neighborhood-level content architecture, Google Business Profile optimization, and clean technical speed so independent businesses outrank national chains and stop overpaying for clicks.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link
                  to="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'var(--accent-color)',
                    color: '#ffffff',
                    padding: '1rem 1.8rem',
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                  }}
                >
                  Request Free Brooklyn SEO Audit <ArrowRight size={15} />
                </Link>
                <Link
                  to="/google-business-profile-optimization"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-color)',
                    padding: '1rem 1.8rem',
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                  }}
                >
                  Google Maps Optimization
                </Link>
              </div>
            </div>

            {/* Visual 1: Brooklyn Corridor Demand Telemetry SVG */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0d0b11' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#a78bfa', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Brooklyn Corridor Map Pack Velocity
              </div>
              <svg viewBox="0 0 400 210" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Brooklyn SEO Growth Metrics">
                <rect x="0" y="0" width="400" height="210" rx="12" fill="#0d0b11" />
                <text x="18" y="28" fill="#c4b5fd" fontSize="11" fontWeight="700">NEIGHBORHOOD VISIBILITY &amp; CALLS</text>
                {[
                  { name: 'Williamsburg / Greenpoint', w: 320, pct: '+265%' },
                  { name: 'DUMBO / Downtown BK', w: 295, pct: '+230%' },
                  { name: 'Park Slope / Carroll Gardens', w: 340, pct: '+310%' },
                  { name: 'Bay Ridge / South BK', w: 280, pct: '+215%' },
                ].map((bar, i) => (
                  <g key={bar.name}>
                    <text x="18" y={58 + i * 38} fill="#e7e5e4" fontSize="10">{bar.name}</text>
                    <rect x="18" y={65 + i * 38} width="320" height="10" rx="5" fill="#272233" />
                    <rect x="18" y={65 + i * 38} width={bar.w * 0.85} height="10" rx="5" fill="#8b5cf6" />
                    <text x="348" y={74 + i * 38} fill="#34d399" fontSize="10" fontWeight="700">{bar.pct}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #1 & #2 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
                How Brooklyn’s Distinct Neighborhoods Shape Local Google Searches
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                Brooklyn searchers rarely think in borough-wide generalities—they look for trusted providers right in their neighborhood or along their subway line. Generic city-level copy misses those hyper-local modifiers.
              </p>
            </div>

            <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 800, color: 'var(--accent-color)', margin: '0 0 1.5rem 0' }}>
              Four Commercial Corridors Powering Brooklyn Search Volume
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
              {corridors.map((c) => (
                <div key={c.zone} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                    <MapPin size={14} /> Brooklyn Corridor
                  </div>
                  <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{c.zone}</h3>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{c.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #3 & #4 + Visuals 2 & 3 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
                Turning Hyper-Local Reviews and Real Job-Site Proof Into Map Pack Trust
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1.5rem 0' }}>
                In Brooklyn, social proof carries huge weight. When a homeowner sees 60+ verified reviews mentioning Park Slope, Carroll Gardens, or Williamsburg alongside real project photos, click-through rates and phone calls jump immediately. Even a strong website struggles in the Maps 3-Pack if its Google Business Profile sits stagnant without fresh photos, Q&amp;A updates, or neighborhood-specific customer feedback.
              </p>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                Why Brooklyn Independent Brands Beat Big Chains in Organic Results
              </h2>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 0.9rem 0' }}>
                Large franchises publish thin, cookie-cutter location pages that read like generic corporate brochures. Local Brooklyn businesses win by combining authentic neighborhood expertise, clean LocalBusiness schema, and consistent local citations across Apple Maps, Yelp, BBB, and Brooklyn Chamber portals.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                We pair high-volume commercial terms with faster-ranking, low-competition neighborhood modifiers—so your business starts winning local calls quickly while steadily climbing for competitive borough-wide keywords.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0d0b11' }}>
                <svg viewBox="0 0 420 170" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Brooklyn Review and Map Pack Flywheel">
                  <rect x="0" y="0" width="420" height="170" rx="12" fill="#0d0b11" />
                  <text x="20" y="26" fill="#c4b5fd" fontSize="11" fontWeight="700">BROOKLYN MAP PACK TRUST FLYWHEEL</text>
                  <rect x="20" y="45" width="115" height="50" rx="8" fill="#1e1b2e" stroke="#8b5cf6" />
                  <text x="77" y="68" textAnchor="middle" fill="#f5f3ff" fontSize="10" fontWeight="700">Geo-Tagged Photos</text>
                  <text x="77" y="83" textAnchor="middle" fill="#a78bfa" fontSize="9">Real Local Jobs</text>
                  <rect x="152" y="45" width="115" height="50" rx="8" fill="#1e1b2e" stroke="#8b5cf6" />
                  <text x="209" y="68" textAnchor="middle" fill="#f5f3ff" fontSize="10" fontWeight="700">4.8★+ Reviews</text>
                  <text x="209" y="83" textAnchor="middle" fill="#a78bfa" fontSize="9">Neighborhood Terms</text>
                  <rect x="284" y="45" width="115" height="50" rx="8" fill="#1e1b2e" stroke="#10b981" />
                  <text x="341" y="68" textAnchor="middle" fill="#ecfdf5" fontSize="10" fontWeight="700">#1–#3 Map Pack</text>
                  <text x="341" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="9">Higher Call Volume</text>
                  <text x="20" y="132" fill="#d6d3d1" fontSize="10">Result: Independent Brooklyn businesses capture 60%+ of local clicks without ad spend.</text>
                </svg>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.88rem' }}>
                <div style={{ padding: '1rem', border: '1px solid rgba(239, 68, 68, 0.4)', backgroundColor: 'rgba(239, 68, 68, 0.04)' }}>
                  <div style={{ color: '#ef4444', fontWeight: 800, fontSize: '11px', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Before Brooklyn SEO</div>
                  <div style={{ opacity: 0.84 }}>Rank #16 in Maps • Zero neighborhood hubs • Slow mobile UX</div>
                </div>
                <div style={{ padding: '1rem', border: '1px solid rgba(16, 185, 129, 0.4)', backgroundColor: 'rgba(16, 185, 129, 0.05)' }}>
                  <div style={{ color: '#10b981', fontWeight: 800, fontSize: '11px', textTransform: 'uppercase', marginBottom: '0.35rem' }}>After 90–120 Days</div>
                  <div style={{ opacity: 0.9 }}>Top-3 Map Pack • Steady calls across 4 corridors • 99% NAP sync</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #5: Playbook + Visual 4 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
                From Crawl Fixes to Community Backlinks: Our Brooklyn Execution Playbook
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                Every technical, content, and authority action is built around how Brooklyn customers search and convert on mobile.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {playbookSteps.map((st) => {
                const Icon = st.icon;
                return (
                  <div key={st.title} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                    <Icon size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                    <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{st.title}</h3>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{st.desc}</p>
                  </div>
                );
              })}
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '1rem' }}>
                Brooklyn Mobile “Near Me” Conversion Funnel
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '0.85rem', textAlign: 'center', fontSize: '0.88rem' }}>
                {[
                  { stage: '1. Local Query', detail: '“Plumber Park Slope”' },
                  { stage: '2. Map Pack 3', detail: '4.9★ + Clear Hours' },
                  { stage: '3. Fast Landing Page', detail: '1.5s Mobile Load' },
                  { stage: '4. Booked Job', detail: 'Direct Call / Form' },
                ].map((s) => (
                  <div key={s.stage} style={{ padding: '1rem', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontWeight: 800, color: 'var(--accent-color)' }}>{s.stage}</div>
                    <div style={{ opacity: 0.78, marginTop: '0.25rem' }}>{s.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* H2 #6 & #7 + Visual 5 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center', marginBottom: '3.5rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.65rem' }}>
                <Bot size={15} /> AI Search &amp; Voice Readiness
              </div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                Optimizing Brooklyn Service Pages for AI Search &amp; Voice Queries
              </h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                Whether a resident asks Siri for an emergency service or asks ChatGPT to compare top Brooklyn providers, structured FAQ answers, verified schema, and consistent local citations put your brand in the recommendation set.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                Traditional SEO focused solely on blue links, whereas modern AEO and GEO (Generative Engine Optimization) ensure your business facts—service areas, specialties, pricing clarity, and customer ratings—are easy for AI Overviews and chat engines to verify and quote.
              </p>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)' }}>
                Brooklyn AEO / GEO Checklist
              </div>
              {['Clear Neighborhood Service Summaries', 'Validated LocalBusiness + FAQPage Schema', 'Consistent Apple Maps, Bing & Yelp Records'].map((x) => (
                <div key={x} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <CheckCircle2 size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                  <span>{x}</span>
                </div>
              ))}
            </div>
          </div>

          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1.75rem 0' }}>
            Brooklyn Trades, Clinics &amp; Boutiques Growing Without Ad Burn
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {brooklynIndustries.map((ind) => (
              <div key={ind.name} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Award size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{ind.name}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{ind.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #8: Brooklyn Keyword & Competitor Playbook */}
        <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
              Neighborhood Keyword &amp; Competitor Playbook Across Brooklyn’s ZIP Codes
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
              Studying the top-ranking businesses across Williamsburg, DUMBO, Park Slope, Bushwick, and Bay Ridge reveals a clear pattern: winners speak the language of the neighborhood. National directories and out-of-borough advertisers often rank by default only when local Brooklyn providers publish thin two-paragraph pages with no neighborhood context, no local project proof, and inconsistent directory citations.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.8, margin: '0 0 1rem 0' }}>
              To take those spots back, we organize keyword research into two complementary tracks. First, we target high-volume commercial terms like "Brooklyn SEO services," "Brooklyn HVAC contractor," or "Brooklyn dental clinic" on authoritative core hubs. Second, we capture lower-competition, high-converting neighborhood searches—such as "brownstone contractor Park Slope," "pediatric dentist Carroll Gardens," or "creative agency DUMBO"—where buyers are ready to book immediately.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Our monthly Brooklyn workflow covers every ranking lever without fluff: resolving mobile speed bottlenecks for subway commuters, cleaning up mismatched suite or street citations across Apple Maps, Yelp, and BBB, publishing neighborhood-relevant service copy, and earning genuine Brooklyn community backlinks.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              When we start a Brooklyn engagement, we benchmark your website and Google Business Profile directly against the top three local competitors in your target corridors—giving you a transparent 90-day plan tied to real phone calls, direction requests, and booked estimates with zero long-term contracts.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Our Brooklyn strategy also accounts for how modern consumers verify credibility across multiple touchpoints before dialing. A resident in Park Slope or Williamsburg might discover your listing in Google Maps, read your neighborhood reviews, click through to check project photos on your website, and even ask ChatGPT or Google AI Overviews for a second opinion. By keeping your brand narrative, service coverage, NAP records, and structured schema completely consistent across every channel, you convert far more local searchers into paying clients.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Every Brooklyn business we partner with receives a clear, milestone-driven roadmap rather than vague agency promises. From fixing slow mobile templates and cleaning up duplicate directory listings to publishing original neighborhood landing pages and building local authority backlinks, each deliverable is documented in plain English and tied directly to Search Console growth, Google Business Profile calls, and booked estimates.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
              Whether you are scaling an established trade business in Bay Ridge or launching a new clinic in Williamsburg or DUMBO, white-hat Brooklyn local SEO gives you an owned, compounding lead engine that keeps working long after paid ad clicks stop.
            </p>
          </div>
        </section>

        {/* H2 #9: FAQ */}
        <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            What Brooklyn Owners Ask Before Launching Local SEO
          </h2>
          <div style={{ borderTop: '1px solid var(--border-color)' }}>
            {faqs.map((f, idx) => {
              const open = openFaq === idx;
              return (
                <div key={f.q} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.35rem 0',
                      background: 'none',
                      border: 'none',
                      color: 'inherit',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '1.08rem', fontWeight: 700 }}>{f.q}</span>
                    <span style={{ fontSize: '1.3rem', color: 'var(--accent-color)' }}>{open ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                        <p style={{ margin: '0 0 1.4rem 0', maxWidth: '780px', lineHeight: 1.75, opacity: 0.82 }}>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* H2 #10: CTA */}
        <section className="container" style={{ paddingBottom: 'clamp(4rem, 8vw, 7rem)' }}>
          <div
            style={{
              border: '1px solid var(--border-color)',
              padding: 'clamp(2rem, 5vw, 4rem)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '2rem',
              backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)', textTransform: 'uppercase' }}>
                READY TO WIN BROOKLYN SEARCH?
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Own Page One Across Your Brooklyn Neighborhoods
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Get a free Brooklyn SEO &amp; Google Maps audit showing exact ranking opportunities across Williamsburg, DUMBO, Park Slope, and South Brooklyn.
              </p>
            </div>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'var(--accent-color)',
                color: '#ffffff',
                padding: '1.1rem 2rem',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              Claim Free Brooklyn Audit <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default BrooklynSEO;
