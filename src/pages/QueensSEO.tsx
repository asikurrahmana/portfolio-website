import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe,
  Layers,
  MapPin,
  PhoneCall,
  ShieldCheck,
  TrendingUp,
} from '../components/LocationIcons';

interface QueensSEOProps {
  theme: 'light' | 'dark';
}

const QueensSEO: React.FC<QueensSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in Queens | Queens NY Local SEO & Maps Expert';
  const pageDescription =
    'Drive qualified local calls with white-hat SEO services in Queens NY. Rank #1 in Google Maps and organic search across Astoria, LIC, Flushing, and Forest Hills.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-queens';

  const queensHubs = [
    {
      hub: 'Long Island City (LIC) & Astoria',
      profile: 'High-Growth Commercial, Creative, Medical & Legal Demand',
      copy: 'Rapid residential tower development and proximity to Midtown have turned LIC and Astoria into fierce local search zones. Businesses here need fast mobile UX, sharp GBP service catalogs, and strong neighborhood review proof to beat Manhattan spillover.',
    },
    {
      hub: 'Flushing, Bayside & Northeast Queens',
      profile: 'Multilingual Commerce, Healthcare, Accounting & Retail',
      copy: 'Flushing acts as a major economic anchor with intense local competition. Structuring clean entity signals, multilingual-friendly service descriptions, and accurate directory records unlocks steady foot traffic and phone bookings.',
    },
    {
      hub: 'Forest Hills, Rego Park & Kew Gardens',
      profile: 'Professional Practices, Dental Clinics & Home Services',
      copy: 'Affluent residential neighborhoods along Queens Boulevard rely heavily on Google Maps 3-Pack ratings and detailed service pages when selecting dentists, attorneys, and home improvement contractors.',
    },
    {
      hub: 'Jackson Heights, Elmhurst & Jamaica',
      profile: 'Transit-Corridor Trades, Auto, Immigration & Logistics',
      copy: 'High-volume commuter corridors generate constant mobile "near me" searches. Clear click-to-call buttons, verified business hours, and consistent address formatting turn transit-hub searches into booked jobs.',
    },
  ];

  const addressFixes = [
    'Resolve hyphenated Queens street formats (e.g., 31-10 Thomson Ave vs. 3110 Thomson Ave) across 60+ directories',
    'Standardize neighborhood naming (Astoria vs. Long Island City vs. Queens, NY) so citations reinforce one entity',
    'Eliminate duplicate legacy listings created by old suite numbers or former business names',
    'Align Google Business Profile service areas with major Queens ZIP codes (11101, 11354, 11375, 11372, 11432)',
  ];

  const rolloutPhases = [
    {
      stage: 'Days 1–30: Hub Audit & Technical Cleanup',
      items: [
        'Complete crawl diagnostics, mobile Core Web Vitals optimization, and index bloat removal.',
        'Google Business Profile category tuning, photo geo-optimization, and competitor Map spam cleanup.',
        'High-volume and low-competition Queens keyword blueprint mapped to commercial intent.',
      ],
    },
    {
      stage: 'Days 31–60: Corridor Pages & Citation Sync',
      items: [
        'Publish unique, persuasive landing pages for priority Queens neighborhoods without template duplication.',
        'Standardize hyphenated Queens street addresses across Apple Maps, Bing Places, Yelp, and BBB.',
        'Deploy LocalBusiness, Service, and FAQPage JSON-LD structured data for rich results.',
      ],
    },
    {
      stage: 'Days 61–90+: Authority Links & Geo-Grid Scaling',
      items: [
        'Earn white-hat backlinks from Queens business associations, local chambers, and NY trade directories.',
        'Monitor 7x7 geo-grid Map Pack positions across Western, Central, and Eastern Queens.',
        'Optimize answer-first sections for Google AI Overviews, ChatGPT, and Perplexity citations.',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Why do hyphenated Queens addresses hurt local SEO if left unstandardized?',
      a: 'Queens uses hyphenated building numbers (like 42-15 Queens Blvd), and many directories strip the hyphen or rewrite the city field as Astoria or Flushing instead of Queens. When citations conflict, Google’s entity confidence drops. Standardizing one canonical address format across every directory strengthens Map Pack stability.',
    },
    {
      q: 'Should my Queens business list "Queens, NY" or my specific neighborhood on my website?',
      a: 'Both matter, but they must stay consistent with your USPS-verified address on your Google Business Profile. We keep your footer and schema aligned with your official GBP record while naturally weaving neighborhood context like Long Island City, Astoria, or Forest Hills into page headings and body copy.',
    },
    {
      q: 'How long does it take to rank in Google Maps across multiple Queens neighborhoods?',
      a: 'Most Queens service businesses see stronger Map Pack calls and local impressions within 45 to 60 days. Expanding top-three visibility beyond your immediate neighborhood into adjacent corridors typically compounds across months three to six.',
    },
    {
      q: 'Can SEO services in Queens help my business show up in AI search results?',
      a: 'Yes. Modern AI search engines rely on structured entity data, clear factual service explanations, and third-party directory consensus. Our Queens campaigns build all three so your brand is cited in AI Overviews and chat recommendations.',
    },
    {
      q: 'What types of Queens businesses see the fastest return from local SEO?',
      a: 'Home-service contractors, HVAC and plumbing teams, medical and dental clinics in Flushing and Forest Hills, immigration and personal injury law firms, and B2B logistics providers near LIC and JFK corridors typically see the strongest ROI because high customer lifetime value quickly covers monthly optimization.',
    },
    {
      q: 'How do you balance high-volume Queens keywords with low-competition local terms?',
      a: 'We target competitive borough-wide phrases like "Queens SEO services" or "Queens dental clinic" on core hub pages while capturing faster-ranking neighborhood modifiers—such as Astoria, Bayside, Rego Park, and Sunnyside—so calls start growing early while broader authority builds.',
    },
    {
      q: 'Do I have to sign a 12-month contract to work together?',
      a: 'No. Every Queens SEO engagement runs transparently with monthly deliverables, Search Console tracking, and call attribution—never long-term lock-in contracts.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in Queens', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Queens',
        serviceType: 'Queens NY Local SEO & Multi-Hub Search Strategy',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'Place', name: 'Queens, New York, NY' },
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
    <div style={{ width: '100%', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <main style={{ paddingTop: 'calc(var(--header-height, 80px) + clamp(3rem, 6vw, 5rem))' }}>
        {/* ── 1. HERO SECTION + VISUAL #1 ─────────────────────────────── */}
        <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 7vw, 6rem)' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(2rem, 5vw, 4.5rem)',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-color)', fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                <Globe className="w-4 h-4" />
                Astoria • Long Island City • Flushing • Forest Hills Local SEO
              </div>

              <h1 style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)', fontWeight: 900, lineHeight: 1.05, margin: 0 }}>
                Queens, NY SEO Services Built for New York’s Largest Commercial Borough
              </h1>

              <p style={{ fontSize: '1.02rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.88, margin: 0 }}>
                Covering 109 square miles of distinct commercial districts, Queens does not respond to one-size-fits-all SEO templates. A contractor targeting Forest Hills homeowners, a clinic serving Flushing families, and a B2B studio in Long Island City each face unique local search patterns, hyphenated address quirks, and neighborhood competition.
              </p>

              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                My white-hat Queens SEO services organize your website and Google Business Profile around real neighborhood hubs, standardized Queens citations, and fast mobile performance—turning local searches into steady phone calls and booked appointments.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.5rem' }}>
                <Link
                  to="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'var(--accent-color)',
                    color: '#ffffff',
                    padding: '0.95rem 1.75rem',
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                  }}
                >
                  Get Your Free Queens SEO Audit <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/local-citations"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-color)',
                    padding: '0.95rem 1.75rem',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                  }}
                >
                  Citation Cleanup Process
                </Link>
              </div>
            </div>

            {/* Visual #1: Queens Multi-Hub Visibility Map SVG */}
            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#090e12', padding: '1.5rem' }}>
              <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: '#22d3ee', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Queens Multi-Hub Visibility Map
              </div>
              <svg viewBox="0 0 400 220" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Queens NY Commercial Hub Architecture">
                <rect x="0" y="0" width="400" height="220" rx="8" fill="#0d151b" />
                <text x="18" y="28" fill="#67e8f9" fontSize="11" fontWeight="700">QUEENS COMMERCIAL CORRIDOR COVERAGE</text>
                <line x1="65" y1="85" x2="335" y2="85" stroke="#0891b2" strokeWidth="2.5" />
                <line x1="200" y1="85" x2="200" y2="165" stroke="#0891b2" strokeWidth="2.5" />
                {[
                  { x: 65, y: 85, label: 'LIC / Astoria' },
                  { x: 200, y: 85, label: 'Jackson Hts' },
                  { x: 335, y: 85, label: 'Flushing' },
                  { x: 200, y: 165, label: 'Forest Hills / Jamaica' },
                ].map((pt) => (
                  <g key={pt.label}>
                    <circle cx={pt.x} cy={pt.y} r="10" fill="#22d3ee" />
                    <text x={pt.x} y={pt.y + 26} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">{pt.label}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </section>

        {/* ── 2. HUB-LEVEL STRATEGY + VISUAL #2 ───────────────────────── */}
        <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)' }}>
                BOROUGH GEOGRAPHY &amp; INTENT
              </span>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.7rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
                Navigating New York’s Largest Borough: Why Queens Requires Hub-Level SEO
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
                Unlike compact Manhattan districts, Queens stretches from the East River waterfront all the way to the Nassau County border. Customers searching for an HVAC tech, immigration attorney, or dental clinic along Queens Boulevard rarely want to cross the entire borough—they choose businesses with clear local relevance in their specific hub.
              </p>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, marginBottom: '1rem' }}>
                Structuring hub-level service pages around major commercial centers—while keeping your technical crawl paths clean—captures both high-volume Queens-wide searches and faster-ranking neighborhood queries.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.78, margin: 0 }}>
                Whether your customers commute through Jamaica Station, shop along Austin Street in Forest Hills, or run warehouses near Maspeth and Long Island City, aligning your on-page headings, schema, and local citations with real Queens geography turns scattered traffic into predictable inbound calls.
              </p>
            </div>

            {/* Visual #2: Queens Keyword Intent Matrix */}
            <div style={{ border: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', padding: '1.75rem' }}>
              <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--accent-color)', marginBottom: '1rem', textTransform: 'uppercase' }}>
                Queens Keyword Intent Matrix
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { tier: 'High-Volume Head', kw: 'Queens SEO services / NYC local SEO' },
                  { tier: 'Hub Commercial', kw: 'Astoria dental clinic / LIC contractor' },
                  { tier: 'Low-Competition Fast Win', kw: 'Forest Hills emergency HVAC repair' },
                  { tier: 'AI / GEO Query', kw: 'Best rated SEO consultant in Queens NY' },
                ].map((row) => (
                  <div key={row.tier} style={{ border: '1px solid var(--border-color)', padding: '0.9rem 1rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                    <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)', textTransform: 'uppercase' }}>{row.tier}</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, marginTop: '0.25rem' }}>{row.kw}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. QUEENS SUB-MARKETS ───────────────────────────────────── */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
          <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)' }}>
              NEIGHBORHOOD CORRIDORS
            </span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.7rem)', fontWeight: 800, lineHeight: 1.08, margin: '0.6rem 0 1rem 0' }}>
              Search Patterns Across Long Island City, Astoria, Flushing &amp; Forest Hills
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.82, margin: 0 }}>
              Each Queens sub-market has its own buyer expectations, competitive density, and search modifiers.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))', gap: '1.5rem' }}>
            {queensHubs.map((h) => (
              <div key={h.hub} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)', textTransform: 'uppercase' }}>
                  <MapPin className="w-4 h-4" /> {h.profile}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0 }}>{h.hub}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>{h.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 4. MULTILINGUAL & TECHNICAL ARCHITECTURE + VISUAL #3 ────── */}
        <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.85rem 0' }}>
                  Capturing Multilingual &amp; Community-Specific Queries in Queens
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, margin: 0 }}>
                  Queens is one of the most linguistically diverse counties in the United States. Structuring clear service descriptions, accurate hreflang or localized content where appropriate, and natural neighborhood terminology helps search engines connect your brand to diverse local households.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.85rem 0' }}>
                  Technical Architecture for Queens Contractors, Clinics &amp; Local Retailers
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                  We eliminate slow scripts, broken redirects, and orphan URLs—ensuring every service and neighborhood hub loads rapidly on mobile data along the 7, E, F, M, and R train corridors.
                </p>
              </div>
            </div>

            {/* Visual #3: Technical & Entity Signal Stack SVG */}
            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#090e12', padding: '1.5rem' }}>
              <svg viewBox="0 0 420 185" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Queens Entity and Technical Signals">
                <rect x="0" y="0" width="420" height="185" rx="8" fill="#0d151b" />
                <text x="20" y="28" fill="#67e8f9" fontSize="11" fontWeight="700">QUEENS TECHNICAL &amp; ENTITY SIGNAL STACK</text>
                <rect x="20" y="48" width="180" height="48" rx="6" fill="#151e24" stroke="#06b6d4" />
                <text x="110" y="70" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700">Clean Hyphenated NAP</text>
                <text x="110" y="85" textAnchor="middle" fill="#94a3b8" fontSize="9">USPS + GBP Synced</text>

                <rect x="220" y="48" width="180" height="48" rx="6" fill="#151e24" stroke="#06b6d4" />
                <text x="310" y="70" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700">Fast Mobile Core Vitals</text>
                <text x="310" y="85" textAnchor="middle" fill="#94a3b8" fontSize="9">Sub-1.8s LCP Target</text>

                <rect x="65" y="118" width="290" height="44" rx="6" fill="#083344" stroke="#22d3ee" />
                <text x="210" y="144" textAnchor="middle" fill="#ecfeff" fontSize="11" fontWeight="700">Higher Map Pack Stability Across Queens</text>
              </svg>
            </div>
          </div>
        </section>

        {/* ── 5. HYPHENATED CITATIONS + VISUAL #4 ─────────────────────── */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Cleaning Up Duplicate Citations and Inconsistent Queens Street Formats
              </h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.84, marginBottom: '1.25rem' }}>
                Hyphenated Queens addresses frequently fracture across automated data aggregators—causing your business to look like two separate companies. Fixing those records unlocks immediate Map Pack trust.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {addressFixes.map((fix) => (
                  <div key={fix} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    <span style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '2px' }}>
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <span style={{ opacity: 0.88 }}>{fix}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual #4: Queens GBP & Citation Health Snapshot */}
            <div style={{ border: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', padding: '1.75rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                <Layers className="w-4 h-4" /> Queens GBP &amp; Citation Health Snapshot
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'center' }}>
                {[
                  { label: 'Hyphenated Address Match', val: '100%' },
                  { label: 'GBP Call Actions', val: '+240%' },
                  { label: 'Duplicate Suppression', val: 'Zero Clashes' },
                  { label: 'Rich Schema Coverage', val: '100% Valid' },
                ].map((m) => (
                  <div key={m.label} style={{ border: '1px solid var(--border-color)', padding: '1.15rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                    <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--accent-color)' }}>{m.val}</div>
                    <div style={{ fontSize: '0.78rem', opacity: 0.78, marginTop: '0.25rem' }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. AI SEARCH & 90-DAY ROLLOUT + VISUAL #5 ───────────────── */}
        <section style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div style={{ maxWidth: '820px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                <Bot className="w-4 h-4" /> Generative AI &amp; Answer Engine Optimization
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.08, margin: '0 0 1rem 0' }}>
                Preparing Queens Business Pages for Generative AI Search Results
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '0.85rem' }}>
                When Queens customers ask AI tools for trusted local providers, models pull from clear, structured service answers supported by strong third-party citations. We format your pages so both traditional Google search and AI Overviews cite your business.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, margin: 0 }}>
                By pairing concise question-and-answer sections with verified LocalBusiness JSON-LD, standardized hyphenated Queens addresses, and consistent reviews across Google, Yelp, and Apple Maps, your company earns prominent placement in both Map Pack results and AI-generated shortlists across Astoria, Flushing, Long Island City, and Forest Hills.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.3rem)', fontWeight: 800, margin: '0 0 1.5rem 0' }}>
                Phased Queens Rollout: First 30, 60, and 90 Days
              </h2>
              {/* Visual #5: 3-Phase Queens Rollout */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem' }}>
                {rolloutPhases.map((p) => (
                  <div key={p.stage} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                      <TrendingUp className="w-4 h-4" /> {p.stage}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {p.items.map((it) => (
                        <div key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
                          <span style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '2px' }}>
                            <ShieldCheck className="w-4 h-4" />
                          </span>
                          <span style={{ opacity: 0.85 }}>{it}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. QUEENS COMPETITOR & KEYWORD PLAYBOOK ─────────────────── */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 7vw, 6rem) 0' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, margin: '0 0 1.25rem 0' }}>
              How Queens Service Brands Outrank National Aggregators in Organic Search
            </h2>
            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.85, marginBottom: '1rem' }}>
              Across Astoria, Long Island City, Flushing, Forest Hills, and Jamaica, national lead-generation directories often sit at the top of organic results simply because local Queens businesses neglect foundational on-page SEO and hyphenated citation hygiene. Those aggregator sites offer zero neighborhood expertise, slow mobile templates, and shared leads that force you to compete on price alone.
            </p>
            <p style={{ fontSize: '0.96rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.82, marginBottom: '1rem' }}>
              Our Queens SEO playbook displaces generic directories by pairing clean technical architecture with two-tier keyword targeting. We anchor high-volume borough terms—such as &ldquo;Queens SEO services,&rdquo; &ldquo;Queens NY dental clinic,&rdquo; and &ldquo;general contractor Queens&rdquo;—on authoritative hub pages, while capturing faster-ranking, low-competition neighborhood modifiers like &ldquo;Astoria HVAC repair,&rdquo; &ldquo;Flushing tax accountant,&rdquo; and &ldquo;Forest Hills personal injury lawyer.&rdquo;
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
              Each page speaks naturally to how Queens residents and commercial buyers evaluate providers—highlighting transit accessibility, clear pricing or consultation steps, verified customer reviews, and structured Service + FAQPage schema so both Google and AI search engines recommend your company directly.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
              Beyond on-page copy, our monthly Queens SEO execution addresses the technical and off-page signals that separate page-one leaders from stagnant listings. We audit Core Web Vitals on mobile connections, remove duplicate URL parameters, standardize hyphenated building numbers across more than sixty directories, and build clean internal links from Queens-wide service pillars down to Astoria, Long Island City, Flushing, and Forest Hills neighborhood hubs.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1rem' }}>
              We also track 7x7 Map Pack geo-grid rankings across targeted Queens ZIP codes every month, pairing Search Console non-branded click data with UTM-tagged Google Business Profile call tracking. That way you always see exactly which keywords, neighborhoods, and pages are driving real phone calls and consultation requests—with zero lock-in contracts and 100% white-hat execution built to survive every Google core update.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, fontWeight: 300, opacity: 0.8, marginBottom: '1.5rem' }}>
              Before writing a single line of copy, we audit the top-ranking Queens competitors in your exact niche—analyzing why they hold page-one positions in Astoria, Long Island City, Flushing, or Forest Hills. Instead of relying on expensive pay-per-click ads that stop the second your daily budget runs out, Queens local SEO builds permanent digital assets on your own domain. Request your free Queens SEO audit today to review your current Google Business Profile health, hyphenated citation consistency, and top-priority keyword opportunities.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1rem' }}>
              {[
                { title: 'Western Queens', text: 'Astoria, LIC & Sunnyside: fast mobile UX, modern B2B, medical & home-service demand' },
                { title: 'Central & North Queens', text: 'Flushing, Bayside & Forest Hills: multilingual entity clarity, legal, dental & CPA growth' },
                { title: 'South & JFK Corridor', text: 'Jamaica, Ozone Park & Kew Gardens: logistics, trades & verified Map Pack calls' },
              ].map((box) => (
                <div key={box.title} style={{ border: '1px solid var(--border-color)', padding: '1rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>{box.title}</div>
                  <div style={{ fontSize: '0.86rem', lineHeight: 1.55, opacity: 0.82 }}>{box.text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 8. FAQ SECTION ──────────────────────────────────────────── */}
        <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 7vw, 6rem)' }}>
          <div style={{ maxWidth: '820px', marginBottom: '2rem' }}>
            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)' }}>
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0 0' }}>
              Frequently Asked Questions on Queens, NY Local SEO
            </h2>
          </div>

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
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      background: 'transparent',
                      border: 'none',
                      color: 'inherit',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '1.05rem', fontWeight: 700 }}>{f.q}</span>
                    <span style={{ color: 'var(--accent-color)', flexShrink: 0 }}>
                      {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>
                  {open && (
                    <p style={{ margin: '0 0 1.35rem 0', maxWidth: '780px', lineHeight: 1.75, opacity: 0.82, fontWeight: 300 }}>
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ── 9. CTA BANNER ───────────────────────────────────────────── */}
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
            <div style={{ maxWidth: '620px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <PhoneCall className="w-4 h-4" /> READY TO RANK IN QUEENS, NY?
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 800, margin: '0.25rem 0 0.75rem 0' }}>
                Capture More Calls Across Every Queens ZIP Code
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.65, fontWeight: 300, opacity: 0.82, margin: 0 }}>
                Get a custom Queens SEO &amp; citation audit showing how to win top-three Map Pack spots in Astoria, LIC, Flushing, and Forest Hills.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link
                to="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: 'var(--accent-color)',
                  color: '#ffffff',
                  padding: '1.05rem 2rem',
                  fontSize: '12px',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Request Free Queens Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/seo-services-in-new-york"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-color)',
                  padding: '1.05rem 1.75rem',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Explore NYC SEO Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default QueensSEO;
