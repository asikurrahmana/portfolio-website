import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sun,
  TrendingUp,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface PhoenixSEOProps {
  theme: 'light' | 'dark';
}

const PhoenixSEO: React.FC<PhoenixSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in Phoenix AZ | Rank #1 on Maps & Search';
  const pageDescription =
    'Grow local leads with white-hat SEO services in Phoenix AZ. Rank #1 in Google Maps 3-Pack and organic search across Scottsdale, Mesa, Tempe, and Chandler.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-phoenix-az';

  const pillars = [
    {
      icon: MapPin,
      title: 'Google Business Profile & Valley Map Pack Dominance',
      detail:
        'We optimize your primary and secondary GBP categories, build service-specific menus, geo-tag authentic job-site media, and structure weekly Q&A and update posts so your listing earns top-three visibility from Downtown Phoenix to North Scottsdale.',
    },
    {
      icon: Layers,
      title: 'Hyper-Local Corridor & Suburb Architecture',
      detail:
        'Instead of thin doorway pages, we engineer genuinely distinct service-area hubs for Scottsdale, Mesa, Tempe, Chandler, Gilbert, Glendale, and Peoria—each backed by local landmarks, ZIP-level demand signals, and conversion-focused proof.',
    },
    {
      icon: Search,
      title: 'Commercial-Intent Keyword & Entity Mapping',
      detail:
        'We target high-margin phrases buyers actually type when they need immediate help—matching Phoenix SEO company, emergency service, and consultation queries to clean URL silos without keyword stuffing or cannibalization.',
    },
    {
      icon: ShieldCheck,
      title: 'Technical Speed, Crawlability & Schema Precision',
      detail:
        'Mobile searchers across Maricopa County abandon slow sites in seconds. We tighten Core Web Vitals, eliminate index bloat, fix canonical conflicts, and deploy validated LocalBusiness, Service, and FAQPage structured data.',
    },
    {
      icon: TrendingUp,
      title: 'Arizona Authority Links & NAP Citation Velocity',
      detail:
        'We clean up inconsistent directory records across Apple Maps, Bing Places, Yelp, BBB, and industry portals, then earn editorial placements from Arizona business associations, chambers, and regional publications.',
    },
  ];

  const valleyCorridors = [
    {
      zone: 'Central Phoenix & Midtown',
      areas: 'Downtown Phoenix, Midtown, Biltmore, Arcadia, Camelback Corridor, Roosevelt Row',
      focus: 'High-density legal, medical, financial, and commercial service competition requiring strong entity authority and review velocity.',
    },
    {
      zone: 'Scottsdale & Paradise Valley',
      areas: 'Old Town Scottsdale, North Scottsdale, Kierland, McCormick Ranch, Paradise Valley',
      focus: 'Affluent residential, cosmetic, wealth management, and luxury home-service queries with high customer lifetime value.',
    },
    {
      zone: 'East Valley Growth Belt',
      areas: 'Tempe, Mesa, Chandler, Gilbert, Queen Creek, Apache Junction',
      focus: 'Rapidly expanding residential and tech corridors where ASU-adjacent and family-owned service searches surge year-round.',
    },
    {
      zone: 'West Valley & North Phoenix',
      areas: 'Glendale, Peoria, Surprise, Goodyear, Avondale, Buckeye, Deer Valley, Desert Ridge',
      focus: 'Fast-growing suburban rooftops driving demand for HVAC, roofing, plumbing, dental, and multi-location Map Pack coverage.',
    },
  ];

  const sprintPhases = [
    {
      phase: 'Days 1–30',
      heading: 'Forensic Audit, GBP Stabilization & Technical Foundation',
      points: [
        'Complete crawl diagnostics, Core Web Vitals remediation, and indexation cleanup across every existing template.',
        'Full Google Business Profile overhaul: category alignment, service catalog build-out, UTM call tracking, and spam-competitor monitoring.',
        'Maricopa County keyword blueprint mapping commercial buyer terms to dedicated landing pages and internal link hubs.',
      ],
    },
    {
      phase: 'Days 31–60',
      heading: 'On-Page Authority Build, Corridor Pages & Citation Cleanup',
      points: [
        'Launch conversion-engineered service pages and East/West Valley location hubs written in natural, persuasive American English.',
        'Suppress duplicate listings and standardize Name, Address, and Phone signals across 60+ trusted national and Arizona directories.',
        'Implement structured review generation workflows that steadily grow keyword-rich customer feedback.',
      ],
    },
    {
      phase: 'Days 61–90+',
      heading: 'Regional Link Acquisition, Heatmap Expansion & CRO',
      points: [
        'Earn white-hat local backlinks from Phoenix chambers, sponsorships, trade associations, and Arizona editorial outlets.',
        'Track 5x5 and 7x7 geo-grid Map Pack rankings across Greater Phoenix to spot weak ZIP codes and reinforce them.',
        'Refine headlines, trust badges, and click-to-call flows based on real Search Console and call-tracking conversion data.',
      ],
    },
  ];

  const industries = [
    {
      name: 'HVAC, Plumbing & Home Services',
      note: 'Capture urgent summer cooling, water heater, and roof repair searches across Phoenix, Mesa, and Gilbert before prospects call a national aggregator.',
    },
    {
      name: 'Law Firms & Legal Practices',
      note: 'Rank for high-value personal injury, family law, and business litigation terms in Downtown Phoenix and Scottsdale without burning $80+ per ad click.',
    },
    {
      name: 'Dental, MedSpa & Healthcare Clinics',
      note: 'Build patient trust with HIPAA-aware review velocity, practitioner schema, and local Map Pack dominance near residential neighborhoods.',
    },
    {
      name: 'Moving, Logistics & Commercial Contractors',
      note: 'Win interstate and local relocation leads along the I-10 and Loop 101 corridors with dedicated fleet and commercial service pages.',
    },
    {
      name: 'Real Estate, Property Management & Solar',
      note: 'Establish year-round organic authority across Maricopa County housing and clean-energy queries that convert into qualified consultations.',
    },
    {
      name: 'Multi-Location & Franchise Brands',
      note: 'Coordinate store-level Google Business Profiles, localized landing pages, and unified analytics across every Valley storefront.',
    },
  ];

  const deliverables = [
    'Dedicated Phoenix SEO strategist—never handed off to a generic ticket queue',
    'Live Google Looker Studio & Search Console reporting with call and form attribution',
    'Monthly Google Business Profile posting, Q&A seeding, and photo optimization',
    'Custom editorial copywriting tailored to Maricopa County buyer intent',
    'Ongoing technical health monitoring for crawl errors, redirects, and schema validity',
    'Competitor Map Pack spam fighting to remove keyword-stuffed fake listings',
  ];

  const faqs = [
    {
      q: 'How long does it take to see measurable results from SEO services in Phoenix, AZ?',
      a: 'Most Greater Phoenix businesses begin seeing stronger Google Business Profile impressions, cleaner indexation, and early movement on long-tail service keywords within 45 to 60 days. Competitive Map Pack top-three placements and high-volume Valley-wide organic rankings typically compound between months three and six, depending on domain history and how aggressively competitors invest in Scottsdale, Mesa, or Central Phoenix.',
    },
    {
      q: 'Why is local SEO a better long-term investment than relying solely on Google Ads in Phoenix?',
      a: 'Paid search clicks in Maricopa County—especially for home services, legal, dental, and commercial trades—have climbed sharply as national lead brokers bid up auctions. The moment you pause ad spend, your phone stops ringing. White-hat local SEO builds owned assets—your website pages, regional backlinks, and Google Business Profile authority—that continue generating calls and quote requests at a dramatically lower cost per acquisition.',
    },
    {
      q: 'Can you help my Phoenix business rank in Scottsdale, Chandler, Mesa, and Tempe too?',
      a: 'Yes. Ranking across the entire Valley of the Sun requires more than listing city names in a footer. We build distinct, helpful corridor pages, strengthen your local entity signals, earn regional Arizona citations, and align your Google Business Profile service areas so Google trusts your relevance across neighboring East Valley and West Valley cities.',
    },
    {
      q: 'What makes a Phoenix SEO consultant different from a national agency?',
      a: 'A generic national agency often applies cookie-cutter templates that ignore how Phoenix searchers actually navigate the metro—from Loop 101 and I-10 commutes to seasonal demand spikes. We tailor keyword research, content angles, and citation priorities specifically around Maricopa County neighborhoods, local competition, and real customer intent.',
    },
    {
      q: 'Do you follow Google guidelines, or do you use risky link schemes?',
      a: 'We strictly follow Google Search Essentials and Google Business Profile guidelines. Every audit fix, piece of copy, citation cleanup, and regional link placement is 100% white-hat so your rankings survive core algorithm updates and grow steadily year after year.',
    },
    {
      q: 'What is included in a free Phoenix SEO audit before we start?',
      a: 'Your audit includes a technical crawl snapshot, Google Business Profile category and review benchmark against the top three Phoenix Map Pack competitors, keyword gap analysis for your highest-margin services, and a prioritized 90-day action plan tailored to your Maricopa County service footprint.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in Phoenix, AZ', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Phoenix, AZ',
        serviceType: 'Local SEO & Search Engine Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'City', name: 'Phoenix', containedInPlace: { '@type': 'State', name: 'Arizona' } },
        provider: { '@type': 'ProfessionalService', name: 'Asikur Rahman Asik', url: 'https://www.localseoexpertpro.com/' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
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
            <Sun size={14} /> Maricopa County &amp; Valley of the Sun Local Search Specialists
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
                Phoenix, AZ SEO Services That Turn Valley Searchers Into Booked Jobs
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                Greater Phoenix is one of the fastest-growing commercial markets in the United States, and customers from Downtown Phoenix to Scottsdale, Mesa, Tempe, and Chandler rely on Google Search and the Maps 3-Pack before they ever pick up the phone. If your business sits on page two or gets buried beneath national lead brokers, every high-intent query goes straight to a competitor.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                As a dedicated Phoenix SEO consultant, I build white-hat local search systems engineered around real Maricopa County buyer behavior—combining Google Business Profile optimization, technical website architecture, and regional Arizona authority so your brand earns consistent calls, form submissions, and compounding organic revenue.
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
                  Request Your Free Phoenix SEO Audit <ArrowRight size={15} />
                </Link>
                <a
                  href="#phoenix-sprint"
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
                  See Our 90-Day Roadmap
                </a>
              </div>
            </div>

            <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#1a1311', overflow: 'hidden' }}>
              <img
                src="/phx-seo-dashboard.jpg"
                alt="Phoenix AZ local SEO analytics dashboard showing Google Maps 3-Pack and organic traffic growth across Maricopa County"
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
                  color: '#d6d3d1',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#fb923c', fontWeight: 700 }}>
                  <BarChart3 size={15} /> Phoenix Map Pack &amp; Organic Telemetry
                </span>
                <span>Maricopa County, AZ</span>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #1 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Why Greater Phoenix Businesses Need a Valley-Wide Search Strategy
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: 0 }}>
                Phoenix does not behave like a compact East Coast city. Spanning more than 500 square miles across interconnected suburbs—linked by I-10, I-17, Loop 101, Loop 202, and US-60—search intent shifts dramatically from one ZIP code to the next. A homeowner in Gilbert searching for emergency cooling repair has different proximity signals than a business executive in Biltmore looking for corporate counsel. Winning consistent visibility across the Valley requires an intentional architecture that connects your Google Business Profile, regional citations, and neighborhood-specific landing pages into one cohesive authority engine.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
              <div style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Compass size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.75rem' }} />
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>Sprawling Proximity Signals</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                  Google’s local algorithm weighs distance, relevance, and prominence. Without structured corridor pages and strong domain authority, a single Phoenix office rarely ranks organically in neighboring Scottsdale, Chandler, or Peoria.
                </p>
              </div>
              <div style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <PhoneCall size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.75rem' }} />
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>Rising Cost-Per-Click Pressure</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                  Rapid population growth has pulled national franchises and lead-generation aggregators into Maricopa County, driving paid ad clicks higher every quarter. Phoenix local SEO builds permanent organic shelf space that lowers your blended acquisition cost.
                </p>
              </div>
              <div style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Clock size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.75rem' }} />
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>Seasonal &amp; Year-Round Demand</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>
                  From intense summer home-service surges to winter visitor and relocation spikes, we align content calendars and technical SEO Phoenix improvements ahead of peak buyer demand so you capture traffic when budgets are ready to spend.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #2: Pillars + Visuals 2 & 3 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '2.5rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Five Core Pillars of Our Phoenix Search &amp; Map Pack Execution
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: '0 0 1.75rem 0' }}>
                Sustainable rankings require every layer of your digital footprint to reinforce the same geographic and topical trust signals. Whether you need a complete rebuild or targeted small business SEO in Phoenix AZ, our methodology connects technical precision with persuasive local storytelling.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {pillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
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
                        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, margin: '0 0 0.4rem 0' }}>
                          0{idx + 1}. {pillar.title}
                        </h3>
                        <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{pillar.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ border: '1px solid var(--border-color)', backgroundColor: '#1a1311', overflow: 'hidden' }}>
                <img
                  src="/phx-valley-architecture.jpg"
                  alt="Greater Phoenix Valley of the Sun SEO architecture diagram connecting Downtown Phoenix, Scottsdale, Mesa, Tempe, and Chandler"
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div style={{ padding: '0.9rem 1.15rem', fontSize: '12px', color: '#d6d3d1', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  Hub-and-spoke Valley corridor architecture designed for clean internal PageRank flow.
                </div>
              </div>

              <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#1a1311' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#fb923c', marginBottom: '0.85rem' }}>
                  Maricopa County Authority Stack
                </div>
                <svg viewBox="0 0 420 210" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Phoenix SEO Signal Weights Diagram">
                  <rect x="0" y="0" width="420" height="210" rx="14" fill="#1a1311" />
                  <text x="20" y="30" fill="#fed7aa" fontSize="12" fontWeight="700">GOOGLE MAPS &amp; ORGANIC SIGNAL WEIGHTS</text>
                  <text x="20" y="64" fill="#e7e5e4" fontSize="11">GBP Categories, Services &amp; Activity</text>
                  <rect x="20" y="72" width="380" height="12" rx="6" fill="#2e221e" />
                  <rect x="20" y="72" width="335" height="12" rx="6" fill="#f97316" />
                  <text x="20" y="108" fill="#e7e5e4" fontSize="11">On-Page Corridor Content &amp; Technical Speed</text>
                  <rect x="20" y="116" width="380" height="12" rx="6" fill="#2e221e" />
                  <rect x="20" y="116" width="305" height="12" rx="6" fill="#fb923c" />
                  <text x="20" y="152" fill="#e7e5e4" fontSize="11">Arizona Backlinks, Citations &amp; Review Velocity</text>
                  <rect x="20" y="160" width="380" height="12" rx="6" fill="#2e221e" />
                  <rect x="20" y="160" width="275" height="12" rx="6" fill="#fdba74" />
                  <text x="20" y="195" fill="#a8a29e" fontSize="10">Calibrated for competitive Phoenix, Scottsdale &amp; East Valley SERPs</text>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #3: Before vs After */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
                Phoenix Market Snapshot: Before vs. After Local Authority
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                What happens when a fragmented Maricopa County website transitions to structured Google Business Profile optimization, technical hygiene, and corridor-level content.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
              <div style={{ border: '1px solid rgba(239, 68, 68, 0.4)', padding: '2rem', backgroundColor: 'rgba(239, 68, 68, 0.04)' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#ef4444', marginBottom: '0.6rem' }}>
                  Before Phoenix SEO Optimization
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Invisible Outside a 2-Mile Radius</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.94rem', opacity: 0.85 }}>
                  <li>• Ranking #14–#28 in Google Maps for core commercial service searches</li>
                  <li>• One generic “Services” page trying to target all of Arizona</li>
                  <li>• Slow mobile load times and unindexed location URLs</li>
                  <li>• Inconsistent suite numbers and old phone numbers across directories</li>
                  <li>• Heavy dependence on expensive Google Ads just to keep crews busy</li>
                </ul>
              </div>

              <div style={{ border: '1px solid rgba(16, 185, 129, 0.45)', padding: '2rem', backgroundColor: 'rgba(16, 185, 129, 0.05)' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#10b981', marginBottom: '0.6rem' }}>
                  After 90–150 Days of Execution
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 1rem 0' }}>Top-3 Valley Map Pack &amp; Page-One Leads</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.94rem', opacity: 0.9 }}>
                  <li>• Top-3 Maps 3-Pack placement across Phoenix, Scottsdale, and Tempe</li>
                  <li>• Dedicated, fast-loading service and corridor hubs converting organic visits</li>
                  <li>• Validated LocalBusiness + Service schema winning rich search snippets</li>
                  <li>• Clean NAP citations and steady 4.8★+ customer review momentum</li>
                  <li>• Predictable inbound phone calls and quote requests without ad-auction spikes</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #4: Valley Coverage */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              Neighborhood, East Valley &amp; West Valley Coverage Across Maricopa County
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              Whether your customers live in Arcadia, book consultations in Old Town Scottsdale, or run facilities along the I-10 industrial corridor, our Maricopa County local SEO framework maps real geographic intent to pages that rank cleanly without duplicate-content penalties.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {valleyCorridors.map((corridor) => (
              <div key={corridor.zone} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                  <MapPin size={14} /> {corridor.zone}
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{corridor.areas}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{corridor.focus}</p>
              </div>
            ))}
          </div>

          <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-color)', margin: 0 }}>
                Valley of the Sun Geo-Grid Expansion Targets
              </h3>
              <span style={{ fontSize: '12px', opacity: 0.72 }}>Loop 101 • Loop 202 • I-10 • I-17</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))', gap: '0.75rem', textAlign: 'center', fontSize: '0.86rem' }}>
              {[
                { city: 'Phoenix Core', metric: 'Rank #1–#3 Target' },
                { city: 'Scottsdale', metric: 'High-Ticket Local' },
                { city: 'Mesa & Tempe', metric: 'East Valley Hub' },
                { city: 'Chandler & Gilbert', metric: 'Suburban Map Pack' },
                { city: 'Glendale', metric: 'West Valley Growth' },
                { city: 'Peoria', metric: 'Loop 101 North' },
                { city: 'Paradise Valley', metric: 'Luxury Authority' },
                { city: 'Goodyear & Surprise', metric: 'I-10 West Corridor' },
              ].map((node) => (
                <div key={node.city} style={{ padding: '0.85rem', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 800 }}>{node.city}</div>
                  <div style={{ color: 'var(--accent-color)', fontSize: '12px', marginTop: '0.2rem' }}>{node.metric}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #5: 90-Day Sprint */}
        <section id="phoenix-sprint" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
                How Our 90-Day Phoenix SEO Sprint Builds Compounding Pipeline
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                You never have to guess what is being worked on each month. Every engagement follows a transparent three-phase sprint built to fix foundational bottlenecks first, then scale authority and conversions across Greater Phoenix.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem' }}>
              {sprintPhases.map((step) => (
                <div key={step.phase} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.45rem' }}>
                    {step.phase}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 1rem 0' }}>{step.heading}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.92rem', opacity: 0.84 }}>
                    {step.points.map((pt) => (
                      <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <CheckCircle2 size={15} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                        <span>{pt}</span>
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
              Industries Across the Sun Corridor That Win With Organic Visibility
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              As an experienced Phoenix SEO company partner, I work with service providers and multi-location brands where one booked client justifies months of search investment. Rather than chasing empty traffic metrics, every page, schema block, and local link is built to attract high-intent buyers actively comparing providers across Maricopa County.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '1.5rem' }}>
            {industries.map((ind) => (
              <div key={ind.name} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Building2 size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{ind.name}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{ind.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #7: Transparent Reporting */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Transparent Reporting, Deliverables &amp; What Happens Every Month
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1.25rem 0' }}>
                Vanity impressions do not pay payroll. Every monthly report ties Phoenix search rankings directly to phone calls, direction requests, website clicks, and qualified quote forms—so you always see the exact return on your SEO investment. You get full visibility into every technical ticket resolved, every piece of local content published, and every Maricopa County citation or editorial backlink earned on your behalf.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-color)' }}>
                <Award size={18} /> 100% White-Hat • No Long-Term Lock-In Contracts • Direct Strategist Access
              </div>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {deliverables.map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.94rem', lineHeight: 1.6 }}>
                  <CheckCircle2 size={17} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #8: FAQ */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            Frequently Asked Questions About SEO Services in Phoenix, AZ
          </h2>
          <div style={{ borderTop: '1px solid var(--border-color)' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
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
                    <span style={{ fontSize: '1.08rem', fontWeight: 700 }}>{faq.q}</span>
                    <span style={{ fontSize: '1.3rem', color: 'var(--accent-color)' }}>{isOpen ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                        <p style={{ margin: '0 0 1.4rem 0', maxWidth: '780px', lineHeight: 1.75, opacity: 0.82 }}>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* H2 #9: CTA */}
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
                READY TO RANK IN PHOENIX &amp; MARICOPA COUNTY?
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Ready to Claim #1 Across Phoenix &amp; the Valley of the Sun?
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Get a custom breakdown of your current Maricopa County rankings, Google Business Profile gaps, and a clear 90-day roadmap to outrank your top local competitors.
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
              Claim Your Free Phoenix SEO Audit <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default PhoenixSEO;
