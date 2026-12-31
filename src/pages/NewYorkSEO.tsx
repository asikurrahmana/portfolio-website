import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  Globe2,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface NewYorkSEOProps {
  theme: 'light' | 'dark';
}

const NewYorkSEO: React.FC<NewYorkSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in New York | NYC Local SEO & Map Pack Expert';
  const pageDescription =
    'Outrank NYC competitors with white-hat SEO services in New York. Capture Google Maps 3-Pack leads, organic search traffic, and AI citations across all 5 boroughs.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-new-york';

  const boroughSignals = [
    {
      borough: 'Manhattan',
      profile: 'Enterprise, Legal, Medical & Financial Core',
      detail:
        'Searchers in Midtown, FiDi, SoHo, and the Upper East Side compare credentials, reviews, and authoritative content before booking. Tight 10-block proximity rules require immaculate Google Business Profile categories, suite-accurate citations, and high-authority editorial backlinks.',
    },
    {
      borough: 'Brooklyn',
      profile: 'Neighborhood Trades, Studios & Independent Clinics',
      detail:
        'From Williamsburg and DUMBO to Park Slope and Bay Ridge, Brooklyn buyers search with neighborhood modifiers and strong review sensitivity. Winning here combines corridor-level landing pages with steady job-site photo updates and local community mentions.',
    },
    {
      borough: 'Queens',
      profile: 'Multicultural Hubs & High-Growth Commercial Zones',
      detail:
        'Astoria, Long Island City, Flushing, and Forest Hills behave like distinct mini-cities. Structuring hub-and-spoke service pages and cleaning up fragmented transit-corridor NAP records unlocks high-intent calls across every ZIP code.',
    },
    {
      borough: 'The Bronx & Staten Island',
      profile: 'Mobile-First Service Calls & Homeowner Demand',
      detail:
        'Urgent home repair, healthcare, auto, and family legal queries dominate mobile searches. Fast Core Web Vitals, click-to-call clarity, and verified service-area signals convert local traffic without paying inflated NYC ad auctions.',
    },
  ];

  const executionPillars = [
    {
      icon: ShieldCheck,
      title: 'E-E-A-T & NYC Topical Authority',
      copy: 'Google holds New York commercial queries to a higher trust bar than almost any other metro. We build deep, verifiable service hubs, author and practitioner credibility signals, and structured case proof so algorithms recognize your brand as a genuine NYC authority.',
    },
    {
      icon: MapPin,
      title: 'Five-Borough Google Business Profile Engineering',
      copy: 'We audit primary and secondary GBP categories, eliminate keyword-stuffed spam competitors, align UTM call tracking, and publish localized updates and service catalogs tailored to New York City proximity dynamics.',
    },
    {
      icon: Layers,
      title: 'Core Web Vitals & Crawl Architecture',
      copy: 'Slow, JavaScript-heavy templates lose impatient NYC mobile users before the hero even paints. We streamline rendering, resolve canonical and redirect chains, and enforce clean internal linking from hub pages down to neighborhood silos.',
    },
    {
      icon: Globe2,
      title: 'Digital PR & Regional New York Backlinks',
      copy: 'Generic directory blasts do not move the needle in New York. We earn relevant placements from NYC chambers, trade associations, local business journals, and vetted industry publications using natural anchor distribution.',
    },
  ];

  const nycIndustries = [
    {
      sector: 'Law Firms & Legal Practices',
      angle: 'Capture high-value personal injury, employment, real estate, and corporate litigation queries without paying $120+ per Google Ads click.',
    },
    {
      sector: 'Medical, Dental & Specialty Clinics',
      angle: 'Win neighborhood patient bookings across Manhattan and the outer boroughs with practitioner schema, verified reviews, and procedure-level pages.',
    },
    {
      sector: 'Home Services, HVAC & Contractors',
      angle: 'Rank for urgent emergency repair, renovation, and brownstone restoration searches across Brooklyn, Queens, The Bronx, and Staten Island.',
    },
    {
      sector: 'Moving, Storage & Commercial Logistics',
      angle: 'Convert residential apartment moves and commercial office relocations across the five boroughs with clear pricing signals and fleet trust proof.',
    },
    {
      sector: 'B2B SaaS, Finance & Consulting',
      angle: 'Build national and tri-state organic pipeline for competitive commercial keywords where decision-makers vet multiple vendors.',
    },
    {
      sector: 'Multi-Location Retail & Hospitality',
      angle: 'Coordinate store-level Map Pack visibility, menu/service schema, and neighborhood discovery for multi-branch NYC operators.',
    },
  ];

  const milestones = [
    {
      window: 'Month 1: Technical & Map Pack Triage',
      items: [
        'Full crawl audit, indexation cleanup, and Core Web Vitals optimization for NYC mobile traffic.',
        'Google Business Profile category realignment, service-area tuning, and competitor spam reporting.',
        'High-volume and low-competition New York keyword mapping across boroughs and core services.',
      ],
    },
    {
      window: 'Month 2: Authority Content & Citation Sync',
      items: [
        'Launch conversion-focused NYC service pages and distinct borough hubs with zero template duplication.',
        'Synchronize Name, Address, Phone, and suite numbers across 70+ high-trust directories and Apple/Bing Maps.',
        'Deploy LocalBusiness, Service, Organization, and FAQPage JSON-LD structured data.',
      ],
    },
    {
      window: 'Month 3–4: Editorial Links, Geo-Grids & AI Citations',
      items: [
        'Acquire white-hat New York regional backlinks and industry citations to lift competitive head terms.',
        'Monitor 7x7 geo-grid Map Pack rankings across targeted neighborhoods and reinforce weak zones.',
        'Refine answer-first content blocks so ChatGPT, Perplexity, and Google AI Overviews cite your brand.',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Why is ranking for SEO services in New York harder than in smaller US cities?',
      a: 'New York City packs thousands of competing businesses, national agencies, and aggregator directories into dense geographic zones. Google applies strict E-E-A-T evaluation, tight Map Pack proximity radii, and high backlink thresholds. Winning requires clean technical speed, unmistakable local entity proof, and genuinely helpful borough-level content rather than generic city-swapped pages.',
    },
    {
      q: 'How long before my NYC business sees calls from local SEO?',
      a: 'Technical fixes and Google Business Profile optimization typically lift Map Pack impressions and long-tail neighborhood traffic within 30 to 60 days. Competitive five-borough terms and high-volume commercial head keywords usually compound between months three and six as regional backlinks and review velocity take hold.',
    },
    {
      q: 'Should we target all of New York City on one page or build separate borough pages?',
      a: 'Building dedicated, genuinely distinct pages for Manhattan, Brooklyn, Queens, The Bronx, and Staten Island works best when you serve multiple boroughs. Each borough has different search modifiers, landmarks, and buyer expectations—so unique content per borough avoids cannibalization and captures hyper-local intent.',
    },
    {
      q: 'How do you help New York businesses appear in AI search tools like ChatGPT and Google AI Overviews?',
      a: 'AI search engines pull from clear, factual, entity-rich pages backed by consistent third-party citations and structured schema. We format key service answers cleanly, reinforce your brand entity across trusted NYC directories, and publish verifiable expertise so answer engines recommend your business.',
    },
    {
      q: 'What is the difference between low-competition and high-volume NYC keywords?',
      a: 'High-volume terms like "New York SEO company" or "NYC dentist" carry intense competition and take longer to win. Low-competition, high-intent phrases—such as neighborhood-modified or niche service queries—generate qualified calls much faster while building the topical authority needed to win the broader head terms.',
    },
    {
      q: 'What deliverables do I receive each month in a New York SEO engagement?',
      a: 'Every month includes technical crawl monitoring, Google Business Profile optimization and posting, targeted on-page content creation, local citation and backlink acquisition, competitor Map spam monitoring, and a clear Looker Studio and Search Console report tied directly to phone calls and form leads.',
    },
    {
      q: 'Do you lock New York clients into long-term annual contracts?',
      a: 'No. We operate on transparent month-to-month or flexible quarterly sprints. You stay because your Search Console impressions, Google Maps rankings, and inbound NYC leads grow—never because of restrictive contract fine print.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in New York', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in New York',
        serviceType: 'NYC Local SEO & Enterprise Search Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'City', name: 'New York', containedInPlace: { '@type': 'State', name: 'New York' } },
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
        {/* 1. HERO SECTION */}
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
            <MapPin size={14} /> Five-Borough New York City Search &amp; Map Pack Strategy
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
                SEO Services in New York Built for High-Stakes Five-Borough Competition
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                Ranking a business in New York City means competing against venture-backed brands, multi-location chains, and aggregator directories fighting for every pixel of Google’s first page. Paid search clicks in NYC routinely cost $40 to $130+ per click—and vanish the second your daily budget caps out.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                My white-hat New York SEO services turn organic search and Google Maps into a durable acquisition channel. By uniting technical Core Web Vitals, five-borough entity architecture, regional digital PR, and AI search optimization, your company captures qualified local calls across Manhattan, Brooklyn, Queens, The Bronx, and Staten Island.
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
                  Book Your Free NYC SEO Audit <ArrowRight size={15} />
                </Link>
                <Link
                  to="/seo-results"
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
                  View Before &amp; After Proof
                </Link>
              </div>
            </div>

            {/* Visual 1: NY Skyline Dashboard */}
            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#0f172a', overflow: 'hidden' }}>
              <img
                src="/ny-seo-skyline-dashboard.jpg"
                alt="New York City local SEO analytics dashboard showing Google Maps 3-Pack and organic call growth"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div
                style={{
                  padding: '0.9rem 1.15rem',
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '12px',
                  color: '#cbd5e1',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#60a5fa', fontWeight: 700 }}>
                  <BarChart3 size={15} /> NYC Organic &amp; Map Pack Telemetry
                </span>
                <span>5 Boroughs</span>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #1 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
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
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1.1rem 0' }}>
                Competing in the World’s Most Crowded Search Market Without Burning Ad Spend
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
                Most New York companies start with Google Ads because they need immediate pipeline, only to discover that rising cost-per-click rates and click fraud quickly erode margins. In legal, medical, home services, and B2B consulting, NYC auctions routinely punish small and mid-sized advertisers who cannot outbid national aggregators every single day. Meanwhile, top-ranking organic listings and the Google Maps 3-Pack capture the majority of high-trust clicks from New Yorkers who deliberately skip sponsored results.
              </p>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                Effective New York local SEO balances quick-win, low-competition neighborhood terms with long-term authority building for high-volume NYC commercial keywords. Instead of renting visibility month to month, every optimized service page, regional citation, and editorial backlink compounds your domain’s equity. Over six to twelve months, your cost per qualified lead drops steadily while inbound call volume continues even if you pause paid campaigns.
              </p>
            </div>

            {/* Visual 2: Bespoke NYC CPC vs Organic ROI SVG */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#090d16' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#60a5fa', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                NYC Acquisition Cost: Paid Ads vs. Organic SEO
              </div>
              <svg viewBox="0 0 420 200" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="NYC Paid Ads vs Organic SEO Cost Curve">
                <rect x="0" y="0" width="420" height="200" rx="10" fill="#090d16" />
                <text x="18" y="28" fill="#93c5fd" fontSize="11" fontWeight="700">12-MONTH COST PER QUALIFIED NYC LEAD</text>
                <line x1="25" y1="160" x2="395" y2="160" stroke="#1e293b" strokeWidth="1.5" />
                <path d="M 30 95 Q 150 75, 270 55 T 390 42" fill="none" stroke="#ef4444" strokeWidth="3" />
                <path d="M 30 50 Q 140 85, 260 120 T 390 142" fill="none" stroke="#10b981" strokeWidth="3" />
                <text x="275" y="38" fill="#fca5a5" fontSize="10">Paid Ads CPC (Rising)</text>
                <text x="255" y="155" fill="#6ee7b7" fontSize="10">Organic + Map Pack (Compounding)</text>
                <text x="25" y="182" fill="#64748b" fontSize="10">Month 1</text>
                <text x="190" y="182" fill="#64748b" fontSize="10">Month 6</text>
                <text x="350" y="182" fill="#64748b" fontSize="10">Month 12</text>
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #2: Borough Signals */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
              Five-Borough Search Signals: How NYC Intent Splits Across Micro-Markets
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              A searcher in Tribeca types and evaluates results differently from a homeowner in Bayside or a warehouse manager in Hunts Point. Treating New York City as a single uniform keyword bucket leaves massive local intent untapped.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {boroughSignals.map((item) => (
              <div
                key={item.borough}
                style={{
                  border: '1px solid var(--border-color)',
                  padding: '1.75rem',
                  backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.45rem' }}>
                  {item.profile}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.75rem 0' }}>{item.borough}</h3>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #3: Technical, E-E-A-T & Digital PR + Visuals 3 & 4 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '2.5rem',
              alignItems: 'start',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Inside Our NYC Technical, E-E-A-T &amp; Digital PR Execution
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: '0 0 1.75rem 0' }}>
                Top-ranking New York agencies and service brands win because their technical foundation, local Google Business Profile signals, and regional backlinks reinforce one another cleanly.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {executionPillars.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.title}
                      style={{
                        border: '1px solid var(--border-color)',
                        padding: '1.35rem',
                        backgroundColor: 'rgba(var(--text-color-rgb), 0.02)',
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.15rem' }}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, margin: '0 0 0.4rem 0' }}>{p.title}</h3>
                        <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{p.copy}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                <img
                  src="/ny-seo-growth-blueprint.jpg"
                  alt="New York SEO architecture blueprint connecting technical SEO, borough hubs, and digital PR"
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div style={{ padding: '0.9rem 1.15rem', fontSize: '12px', color: '#cbd5e1', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  Hub-and-spoke NYC SEO blueprint uniting technical speed, borough pages, and PR authority.
                </div>
              </div>

              <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#0f172a', overflow: 'hidden' }}>
                <img
                  src="/ny-local-citation-trust.jpg"
                  alt="New York local citation consistency and verified NAP trust metrics across directories"
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div style={{ padding: '0.9rem 1.15rem', fontSize: '12px', color: '#cbd5e1', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  Suite-accurate NAP synchronization across NYC business directories and map aggregators.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #4: Before vs After */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              Before vs. After: Fixing NYC Visibility Bottlenecks
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              How resolving technical crawl traps, thin location copy, and citation mismatches transforms New York organic lead flow.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            <div style={{ border: '1px solid rgba(239, 68, 68, 0.4)', padding: '2rem', backgroundColor: 'rgba(239, 68, 68, 0.04)' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#ef4444', marginBottom: '0.6rem' }}>
                Common NYC Starting Point
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Stuck on Page 3 Beneath Aggregators</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.94rem', opacity: 0.85 }}>
                <li>• One generic “NYC Services” page competing against itself across boroughs</li>
                <li>• Unverified or conflicting suite numbers across Yelp, BBB, and Apple Maps</li>
                <li>• Heavy page scripts hurting mobile Core Web Vitals on subway commutes</li>
                <li>• Zero structured schema or answer-ready sections for AI search engines</li>
              </ul>
            </div>

            <div style={{ border: '1px solid rgba(16, 185, 129, 0.45)', padding: '2rem', backgroundColor: 'rgba(16, 185, 129, 0.05)' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#10b981', marginBottom: '0.6rem' }}>
                Post-Optimization State
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Top-3 Map Pack &amp; High-Intent Organic Calls</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.94rem', opacity: 0.9 }}>
                <li>• Distinct, authoritative landing pages mapped to high-intent NYC buyer queries</li>
                <li>• 98%+ NAP accuracy and steady review velocity reinforcing Map Pack trust</li>
                <li>• Sub-2-second mobile load times with validated Service and FAQPage schema</li>
                <li>• Direct brand mentions in Google AI Overviews and generative answer engines</li>
              </ul>
            </div>
          </div>
        </section>

        {/* H2 #5: Month-by-Month Momentum */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
                Month-by-Month Momentum Across New York City SERPs
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                Every campaign follows a transparent, milestone-driven sequence engineered for steady, penalty-free gains in New York’s toughest search verticals.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem' }}>
              {milestones.map((m) => (
                <div key={m.window} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--accent-color)', margin: '0 0 1rem 0' }}>{m.window}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.92rem', opacity: 0.84 }}>
                    {m.items.map((it) => (
                      <li key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                        <CheckCircle2 size={16} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #6: Industries */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              New York Industries Turning Organic Visibility Into Exclusive Inbound Calls
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              Whether you sell high-ticket B2B engagements in Midtown or emergency residential services in Queens, organic search delivers prospects who are ready to hire now.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem' }}>
            {nycIndustries.map((ind) => (
              <div key={ind.sector} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Building2 size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{ind.sector}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{ind.angle}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #7: AI Search / GEO */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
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
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.75rem' }}>
                <Bot size={15} /> AEO &amp; Generative Engine Optimization (GEO)
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Getting Cited in Google AI Overviews, ChatGPT &amp; Perplexity for NYC Queries
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                New York buyers increasingly ask AI assistants for shortlist recommendations—such as “who is the best local SEO consultant in New York” or “top rated dental clinic near Midtown.” Traditional keyword stuffing fails here; answer engines synthesize structured facts, third-party consensus, and clear entity relationships before surfacing a business name.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 0.9rem 0' }}>
                We structure your service pages with concise answer blocks, verified schema graphs, and authoritative NYC citations so both Google’s traditional index and modern AI search systems surface your business with confidence.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                When your brand entity is reinforced across the New York Chamber, Better Business Bureau, industry directories, and clean on-site Service schema, AI Overviews and chat-based search tools treat your company as a primary local authority rather than an unverified listing.
              </p>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: '#090d16' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', color: '#60a5fa', textTransform: 'uppercase' }}>
                <span>NYC AI &amp; Organic Readiness Signals</span>
                <Search size={15} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                {[
                  { label: 'Entity & Schema Precision (JSON-LD)', score: '98%' },
                  { label: 'Borough-Specific Intent Coverage', score: '95%' },
                  { label: 'NYC Citation & Third-Party Consensus', score: '94%' },
                  { label: 'Answer-First GEO Content Clarity', score: '97%' },
                ].map((row) => (
                  <div
                    key={row.label}
                    style={{
                      padding: '0.85rem 1rem',
                      backgroundColor: '#111827',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      color: '#f1f5f9',
                    }}
                  >
                    <span>{row.label}</span>
                    <span style={{ color: '#34d399', fontWeight: 800 }}>{row.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* H2 #8: Keyword Balance */}
        <section className="container" style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
              How We Balance High-Volume NYC Head Terms With Fast-Win Borough Keywords
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
              Going after "New York SEO company" or "NYC personal injury lawyer" on day one without supporting topical depth is a common reason campaigns stall. Top-ranking NYC domains pair high-volume metro terms with dozens of lower-competition, high-intent neighborhood and specialty phrases—such as "Midtown corporate tax advisor," "Park Slope pediatric dentist," or "Long Island City commercial mover."
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.8, margin: '0 0 1rem 0' }}>
              As those targeted borough and niche pages earn clicks, dwell time, and local backlinks, they pass authority upward to your primary New York service hubs. That two-tier strategy generates qualified calls in the first 60 to 90 days while building the domain strength required to win the most competitive five-borough search terms.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
              Every piece of New York content is written from scratch for human decision-makers—never spun from templates—and verified against Google Search Console impression data, local competitor benchmarks, and AI search citation clarity so your visibility compounds safely year-round.
            </p>
          </div>
        </section>

        {/* H2 #9: FAQ */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            Answers to Common Questions About Hiring a New York SEO Specialist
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
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: 'hidden' }}
                      >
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
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)', textTransform: 'uppercase' }}>
                <Award size={14} /> READY TO OUTRANK NYC COMPETITORS?
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Claim Top-3 NYC Search &amp; Map Pack Visibility
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Request a tailored New York City audit covering your technical health, Google Business Profile gaps, and a clear roadmap to outrank your top borough competitors.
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
                  padding: '1.1rem 2rem',
                  fontSize: '12px',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Get Your Free NYC SEO Audit <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default NewYorkSEO;
