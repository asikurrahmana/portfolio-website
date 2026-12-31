import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  PhoneCall,
  Route,
  TrendingUp,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface NewJerseySEOProps {
  theme: 'light' | 'dark';
}

const NewJerseySEO: React.FC<NewJerseySEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in New Jersey | NJ Local SEO & Map Pack Expert';
  const pageDescription =
    'Grow qualified leads with white-hat SEO services in New Jersey. Rank #1 across Bergen, Essex, Middlesex, and Monmouth Counties in Google Maps and organic search.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-new-jersey';

  const njRegions = [
    {
      region: 'North Jersey & Gateway Corridor',
      counties: 'Bergen, Essex, Hudson, Passaic, Morris',
      cities: 'Jersey City, Hoboken, Newark, Hackensack, Paramus, Morristown, Montclair',
      notes:
        'Dense commuter hubs and affluent suburbs where proximity overlaps with NYC spillover. Success requires sharp Google Business Profile category tuning and strong county-level entity authority.',
    },
    {
      region: 'Central Jersey Commercial Belt',
      counties: 'Middlesex, Somerset, Mercer, Union',
      cities: 'Edison, New Brunswick, Woodbridge, Princeton, Elizabeth, Bridgewater',
      notes:
        'High-volume Route 1, I-287, and NJ Turnpike corridors packed with B2B suppliers, healthcare networks, and home-service fleets competing for multi-town Map Pack reach.',
    },
    {
      region: 'Jersey Shore & South Jersey',
      counties: 'Monmouth, Ocean, Camden, Burlington, Atlantic',
      cities: 'Red Bank, Freehold, Toms River, Cherry Hill, Mount Laurel, Atlantic City',
      notes:
        'Seasonal coastal surges alongside year-round Philadelphia-metro suburban demand. Clean service-area pages capture both local residents and shore property owners.',
    },
  ];

  const sabChecklist = [
    'Hide or verify physical storefront vs. Service Area Business (SAB) radius settings properly to avoid GBP suspensions',
    'Build genuinely distinct county and major-town landing pages with local landmarks, ZIP codes, and project proof',
    'Eliminate outdated suite numbers and duplicate NJ directory records across Apple Maps, Bing, BBB, and Yelp',
    'Embed Service + AreaServed JSON-LD schema so Google and AI engines connect your brand to target NJ counties',
  ];

  const njSectors = [
    {
      name: 'HVAC, Plumbing, Roofing & Remodeling',
      desc: 'Win emergency and replacement calls across Bergen, Morris, and Middlesex homeowners instead of buying shared leads from national aggregators.',
    },
    {
      name: 'Personal Injury, Family & Business Law',
      desc: 'Rank for high-value New Jersey legal queries in Newark, Hackensack, Cherry Hill, and Morristown where paid clicks routinely exceed $90.',
    },
    {
      name: 'Dental, Orthopedic & MedSpa Clinics',
      desc: 'Attract local patients searching near suburban shopping corridors with practitioner schema, review velocity, and fast mobile booking.',
    },
    {
      name: 'B2B Logistics, Warehousing & Industrial',
      desc: 'Capture commercial contracts along the NJ Turnpike, Port Newark, and I-78 corridors with technical spec pages and regional authority.',
    },
  ];

  const quarterlyPlan = [
    {
      phase: 'Quarter 1 (Days 1–30)',
      title: 'Technical Diagnostics & GBP Stabilization',
      bullets: [
        'Audit Core Web Vitals, crawl depth, and duplicate URLs across existing NJ town pages.',
        'Optimize Google Business Profile categories, service menus, UTM call tracking, and spam-listing takedowns.',
        'Research high-volume and low-competition New Jersey SEO keywords by county.',
      ],
    },
    {
      phase: 'Quarter 1 (Days 31–60)',
      title: 'County Hubs, Copywriting & Citation Cleanup',
      bullets: [
        'Publish unique, conversion-driven landing pages for priority NJ counties and commercial hubs.',
        'Standardize Name, Address, and Phone records across 60+ trusted NJ and national business directories.',
        'Launch structured review-request workflows that build steady 4.8★+ local proof.',
      ],
    },
    {
      phase: 'Quarter 1 (Days 61–90+)',
      title: 'Regional Backlinks, Geo-Grids & AI Readiness',
      bullets: [
        'Earn editorial links from New Jersey chambers, sponsorships, and industry publications.',
        'Track 7x7 geo-grid rankings across North, Central, and South Jersey to expand Map Pack reach.',
        'Refine FAQ and answer-first blocks so Google AI Overviews and ChatGPT cite your business.',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Can one New Jersey office rank in Google Maps across multiple counties?',
      a: 'Google Maps relies heavily on proximity, so a single office cannot magically rank #1 in every corner of New Jersey. However, combining strong domain authority, county-specific landing pages, regional NJ citations, and consistent review velocity significantly expands your Map Pack radius while capturing top organic rankings across neighboring towns.',
    },
    {
      q: 'How do you avoid doorway page penalties when targeting multiple New Jersey towns?',
      a: 'Doorway penalties happen when sites swap only the city name across identical paragraphs. We write genuinely distinct pages organized around real NJ county corridors, local buyer concerns, project examples, and unique heading structures so every URL provides standalone value.',
    },
    {
      q: 'What keywords do New Jersey business owners search when hiring SEO help?',
      a: 'High-intent commercial searches include "New Jersey SEO company," "NJ local SEO services," "SEO consultant Bergen County," "small business SEO New Jersey," and town-specific queries like "Jersey City SEO expert" or "Cherry Hill digital marketing." We pair these competitive terms with faster-ranking, low-competition niche keywords.',
    },
    {
      q: 'How does AEO and GEO help my New Jersey business show up in AI search?',
      a: 'When prospects ask ChatGPT, Perplexity, or Google AI Overviews for trusted providers in New Jersey, AI models rely on clear factual copy, consistent NAP citations, and validated LocalBusiness schema. We structure your pages so AI systems can verify and recommend your brand.',
    },
    {
      q: 'How long does New Jersey local SEO take to generate measurable phone calls?',
      a: 'Most Garden State businesses see noticeable lifts in Google Business Profile calls, direction requests, and long-tail county rankings within 45 to 60 days. Broader statewide and competitive multi-county head terms typically compound across months three to six.',
    },
    {
      q: 'Do you optimize both storefronts and mobile service-area businesses in NJ?',
      a: 'Yes. Whether you operate a physical clinic in Paramus or Red Bank, or run mobile dispatch crews across Central Jersey without a public walk-in office, we configure your Google Business Profile and local schema strictly within Google guidelines.',
    },
    {
      q: 'What makes your New Jersey SEO approach different from large national agencies?',
      a: 'Large agencies often assign your account to junior coordinators using generic templates. You work directly with an experienced local SEO strategist who understands New Jersey’s county geography, highway corridors, and competitive CPC landscape.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in New Jersey', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in New Jersey',
        serviceType: 'New Jersey Local SEO & Multi-County Search Strategy',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'State', name: 'New Jersey' },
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
            <Compass size={14} /> Garden State Multi-County Search &amp; Map Pack Strategy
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
                New Jersey SEO Services Engineered for County-Wide Local Dominance
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                New Jersey is the most densely populated state in America, yet search behavior here splits cleanly across tight county lines and major highway corridors. A homeowner in Bergen County, a clinic patient in Edison, and a facility manager in Cherry Hill rarely click the same generic statewide ad.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                As a dedicated New Jersey SEO consultant, I build white-hat organic search and Google Business Profile systems that capture high-intent local buyers without wasting budget on overlapping paid clicks or thin doorway templates.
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
                  Request Your Free NJ SEO Audit <ArrowRight size={15} />
                </Link>
                <Link
                  to="/local-seo"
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
                  Explore Local SEO Process
                </Link>
              </div>
            </div>

            {/* Visual 1: NJ Multi-County Telemetry SVG */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0d1014' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#34d399', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                New Jersey Multi-County Growth Telemetry
              </div>
              <svg viewBox="0 0 420 240" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="New Jersey County Search Growth Dashboard">
                <rect x="0" y="0" width="420" height="240" rx="12" fill="#0d1014" />
                <rect x="16" y="16" width="120" height="64" rx="10" fill="#151a21" stroke="#1f2937" />
                <text x="26" y="38" fill="#9ca3af" fontSize="10">NJ Map Pack Calls</text>
                <text x="26" y="64" fill="#34d399" fontSize="20" fontWeight="800">+285%</text>
                <rect x="150" y="16" width="120" height="64" rx="10" fill="#151a21" stroke="#1f2937" />
                <text x="160" y="38" fill="#9ca3af" fontSize="10">County Keywords</text>
                <text x="160" y="64" fill="#f3f4f6" fontSize="20" fontWeight="800">140+ Top 3</text>
                <rect x="284" y="16" width="120" height="64" rx="10" fill="#151a21" stroke="#1f2937" />
                <text x="294" y="38" fill="#9ca3af" fontSize="10">Citation Accuracy</text>
                <text x="294" y="64" fill="#60a5fa" fontSize="20" fontWeight="800">99.2%</text>
                <text x="18" y="112" fill="#d1d5db" fontSize="11" fontWeight="700">6-MONTH ORGANIC LEAD TRAJECTORY (BERGEN • ESSEX • MIDDLESEX)</text>
                <path d="M 24 202 C 95 195, 165 168, 235 142 C 300 118, 350 105, 396 96" fill="none" stroke="#10b981" strokeWidth="3.5" />
                <circle cx="396" cy="96" r="5" fill="#34d399" />
                <text x="24" y="224" fill="#6b7280" fontSize="10">Month 1</text>
                <text x="195" y="224" fill="#6b7280" fontSize="10">Month 3</text>
                <text x="355" y="224" fill="#6b7280" fontSize="10">Month 6</text>
              </svg>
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
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Why Garden State Service Businesses Win With County-First Organic Search
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
                New Jersey consumers rarely search by state name alone. They search by town, county, and nearby highway—“emergency plumber Bergen County,” “personal injury lawyer Newark NJ,” or “SEO company Middlesex County.” Businesses that rely only on paid ads pay steep premiums in overlapping auctions against New York and Philadelphia metro advertisers, watching their cost per lead climb every quarter.
              </p>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
                When your website is structured around real county and corridor intent, Google rewards you with durable organic rankings and wider Map Pack visibility—turning one-time searchers into repeat Garden State customers at a fraction of paid ad costs.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                By pairing high-volume statewide terms with faster-ranking county and municipality modifiers, we help New Jersey contractors, medical practices, and B2B firms capture immediate calls while steadily building domain authority for competitive regional keywords.
              </p>
            </div>

            {/* Visual 2: NJ Corridor Hub SVG */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0d1014' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#34d399', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                NJ Hub-and-Spoke Authority Flow
              </div>
              <svg viewBox="0 0 400 185" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="New Jersey Hub and Spoke SEO Architecture">
                <rect x="0" y="0" width="400" height="185" rx="12" fill="#0d1014" />
                <rect x="125" y="18" width="150" height="36" rx="8" fill="#065f46" stroke="#34d399" />
                <text x="200" y="40" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontWeight="700">New Jersey Core Hub</text>
                <line x1="200" y1="54" x2="70" y2="110" stroke="#34d399" strokeWidth="1.5" />
                <line x1="200" y1="54" x2="200" y2="110" stroke="#34d399" strokeWidth="1.5" />
                <line x1="200" y1="54" x2="330" y2="110" stroke="#34d399" strokeWidth="1.5" />
                <rect x="16" y="110" width="108" height="52" rx="8" fill="#151a21" stroke="#374151" />
                <text x="70" y="133" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="700">North Jersey</text>
                <text x="70" y="150" textAnchor="middle" fill="#9ca3af" fontSize="9">Bergen • Essex • Hudson</text>
                <rect x="146" y="110" width="108" height="52" rx="8" fill="#151a21" stroke="#374151" />
                <text x="200" y="133" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="700">Central Jersey</text>
                <text x="200" y="150" textAnchor="middle" fill="#9ca3af" fontSize="9">Middlesex • Somerset</text>
                <rect x="276" y="110" width="108" height="52" rx="8" fill="#151a21" stroke="#374151" />
                <text x="330" y="133" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="700">Shore &amp; South</text>
                <text x="330" y="150" textAnchor="middle" fill="#9ca3af" fontSize="9">Monmouth • Camden</text>
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #2: Regional Breakdown + Visual 3 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              Mapping Search Behavior Across North, Central, and South New Jersey
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              Each New Jersey region carries distinct competition levels, commuter patterns, and keyword modifiers. We tailor your landing pages and local citations to match how residents in each region actually search.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {njRegions.map((r) => (
              <div key={r.region} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                  <MapPin size={14} /> {r.counties}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.45rem 0' }}>{r.region}</h3>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.72, marginBottom: '0.75rem' }}>{r.cities}</div>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>{r.notes}</p>
              </div>
            ))}
          </div>

          {/* Visual 3: Highway Corridor Matrix */}
          <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.95rem', fontWeight: 800, color: 'var(--accent-color)' }}>
                <Route size={16} /> Garden State Corridor Geo-Grid Targets
              </span>
              <span style={{ fontSize: '12px', opacity: 0.7 }}>NJ Turnpike • Garden State Pkwy • Route 1 • I-287</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '0.75rem', fontSize: '12px', textAlign: 'center' }}>
              {[
                'Hackensack / Paramus',
                'Jersey City / Hoboken',
                'Newark / Montclair',
                'Morristown / Parsippany',
                'Edison / Woodbridge',
                'Princeton / New Brunswick',
                'Red Bank / Freehold',
                'Cherry Hill / Mount Laurel',
              ].map((hub) => (
                <div key={hub} style={{ padding: '0.8rem', border: '1px solid var(--border-color)', fontWeight: 700 }}>
                  {hub}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #3 & #4 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2.5rem',
              alignItems: 'start',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
                How We Build Town-Level Authority Without Triggering Doorway Spam
              </h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                Many New Jersey websites get penalized or filtered out of search results because they clone 40 identical town pages with only the municipality name swapped. Google’s helpful content systems easily spot thin duplication, leaving those URLs stuck in "Crawled – currently not indexed" status.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 0.9rem 0' }}>
                Instead, we consolidate overlapping towns into strong county-corridor hubs supported by original project notes, neighborhood FAQs, internal links, and verified customer reviews—giving every indexed URL clear, defensible value.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                Each county hub addresses local permitting realities, commuter patterns, and specific service expectations across Bergen, Essex, Middlesex, Monmouth, and Camden Counties so searchers immediately recognize genuine local expertise.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
                Solving the Service-Area Business Challenge for NJ Contractors &amp; Clinics
              </h2>
              <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {sabChecklist.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.93rem', lineHeight: 1.6 }}>
                    <CheckCircle2 size={17} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* H2 #5: Sectors */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              Commercial Sectors Driving High-Margin Organic Leads in New Jersey
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              From residential trades to multi-county legal and medical practices, New Jersey businesses use local SEO to build predictable phone and form volume year-round.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {njSectors.map((sec) => (
              <div key={sec.name} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Building2 size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{sec.name}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{sec.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #6: Quarterly Plan + Visual 4 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
                Quarterly Execution Plan: From Technical Cleanup to Statewide Map Dominance
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                Clear deliverables every 30 days—with zero guesswork, zero risky link schemes, and full Search Console &amp; call-tracking transparency.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {quarterlyPlan.map((step) => (
                <div key={step.phase} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.45rem' }}>
                    {step.phase}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 1rem 0' }}>{step.title}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.92rem', opacity: 0.84 }}>
                    {step.bullets.map((b) => (
                      <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <TrendingUp size={15} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Visual 4: Benchmarks */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem', textAlign: 'center' }}>
              {[
                { k: 'Mobile LCP Target', v: '< 1.8s' },
                { k: 'Directory NAP Sync', v: '60+ Portals' },
                { k: 'Schema Validation', v: '100% Clean' },
                { k: 'Contract Lock-In', v: 'None' },
              ].map((stat) => (
                <div key={stat.k} style={{ padding: '1.25rem', border: '1px solid var(--border-color)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-color)' }}>{stat.v}</div>
                  <div style={{ fontSize: '12px', opacity: 0.72, marginTop: '0.25rem' }}>{stat.k}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #7: AI Search / GEO + Visual 5 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.75rem' }}>
                <Bot size={15} /> AI Search &amp; Entity Optimization
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Structuring Your NJ Website for AI Search Answers &amp; Local Entities
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                Searchers across New Jersey increasingly rely on Google AI Overviews, ChatGPT, and Perplexity to compare local agencies, contractors, and clinics before clicking a single website.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                By pairing clear question-and-answer formatting with verified New Jersey entity citations and LocalBusiness JSON-LD, your brand becomes the authoritative source AI engines quote and recommend.
              </p>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0d1014' }}>
              <svg viewBox="0 0 420 180" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="New Jersey Entity and AI Search Graph">
                <rect x="0" y="0" width="420" height="180" rx="12" fill="#0d1014" />
                <text x="20" y="28" fill="#6ee7b7" fontSize="11" fontWeight="700">AI OVERVIEW &amp; GEO ENTITY TRUST SIGNALS</text>
                <rect x="20" y="48" width="175" height="48" rx="8" fill="#151a21" stroke="#10b981" />
                <text x="107" y="70" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="700">Verified NJ Business Entity</text>
                <text x="107" y="86" textAnchor="middle" fill="#9ca3af" fontSize="9">GBP + Apple Maps + BBB</text>
                <rect x="225" y="48" width="175" height="48" rx="8" fill="#151a21" stroke="#3b82f6" />
                <text x="312" y="70" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="700">Answer-First Service Pages</text>
                <text x="312" y="86" textAnchor="middle" fill="#9ca3af" fontSize="9">FAQPage + Service Schema</text>
                <rect x="95" y="118" width="230" height="44" rx="8" fill="#064e3b" stroke="#34d399" />
                <text x="210" y="144" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontWeight="700">Cited in Google AI &amp; Map Pack Top 3</text>
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #8: NJ Keyword & Competitor Strategy */}
        <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
              High-Volume vs. Low-Competition New Jersey Keywords That Drive Real Pipeline
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
              Competitors ranking at the top of New Jersey search results rarely rely on a single keyword. Instead, they map commercial intent across three distinct layers: broad statewide head terms like "New Jersey SEO company" and "NJ digital marketing," mid-tier county phrases such as "Bergen County HVAC repair" or "Middlesex County family law," and low-competition, high-urgency queries tied to specific towns and services.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.8, margin: '0 0 1rem 0' }}>
              In North and Central Jersey, national lead aggregators like Angi, Thumbtack, and Yelp frequently dominate page one because local service businesses leave their on-page headings vague and their Google Business Profiles incomplete. By structuring clear service-plus-county landing pages, optimizing Core Web Vitals for mobile commuters, and earning genuine Garden State backlinks from chambers and local sponsorships, your owned website steadily displaces middlemen.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Equally important is how modern New Jersey buyers evaluate trust once they click. We integrate clear service guarantees, real project photography, transparent process breakdowns, and structured FAQPage schema—ensuring both human visitors and AI search engines recognize your company as an established New Jersey provider worth calling first.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Whether you serve residential homeowners in Bergen, Morris, and Monmouth Counties or run commercial B2B operations along the Route 1 and I-287 corridors, every monthly sprint focuses on measurable revenue indicators: Google Business Profile phone calls, direction requests, non-branded organic clicks, and Map Pack geo-grid expansion.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              When you request a New Jersey SEO audit, we inspect your live Google Business Profile categories, compare your review velocity and citation accuracy against the top three Map Pack competitors in your target county, check Core Web Vitals on mobile, and deliver a clear 90-day roadmap to capture exclusive Garden State leads without long-term lock-in contracts.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Just as importantly, we structure your New Jersey service pages around real local search behavior—balancing high-volume regional terms with faster-ranking county and municipality modifiers. Whether a homeowner in Paramus needs emergency HVAC repair, a patient in Edison is searching for dental care, or a facility manager in Cherry Hill is comparing commercial contractors, your website answers their exact questions clearly and guides them straight to a phone call or quote form.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
              Every technical improvement, citation update, and editorial link placement is 100% white-hat and built to hold page-one visibility through every Google core algorithm update.
            </p>
          </div>
        </section>

        {/* H2 #9: FAQ */}
        <section className="container" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            New Jersey Local SEO Questions From Business Owners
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
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '10px', fontWeight: 800, letterSpacing: '0.24em', color: 'var(--accent-color)', textTransform: 'uppercase' }}>
                <PhoneCall size={14} /> READY FOR COUNTY-WIDE NJ GROWTH?
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Build Lasting Organic Authority Across New Jersey
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Get a free county-by-county visibility audit showing where your New Jersey competitors outrank you—and the exact steps to win those calls.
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
              Claim Your Free NJ SEO Audit <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default NewJerseySEO;
