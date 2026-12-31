import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  MapPin,
  PhoneCall,
  ShieldAlert,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface BronxSEOProps {
  theme: 'light' | 'dark';
}

const BronxSEO: React.FC<BronxSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in The Bronx | Bronx Local SEO & Maps Expert';
  const pageDescription =
    'Get more local calls with white-hat SEO services in The Bronx NY. Rank #1 in Google Maps and organic search across Riverdale, Fordham, Mott Haven, and Pelham Bay.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-the-bronx';

  const bronxZones = [
    {
      area: 'Mott Haven & South Bronx',
      focus: 'Commercial Services, Contractors, Logistics & New Residential Retail',
      detail: 'Waterfront development and industrial corridors along the Major Deegan and Bruckner Expressway drive steady commercial and residential service demand.',
    },
    {
      area: 'Fordham, Belmont & Central Bronx',
      focus: 'Medical Clinics, Dental Practices, Auto Repair & Legal Offices',
      detail: 'High foot traffic and mobile "near me" searches around Fordham Road require clear GBP categories, fast click-to-call pages, and accurate business hours.',
    },
    {
      area: 'Riverdale, Kingsbridge & Northwest Bronx',
      focus: 'Family Healthcare, Home Improvement, Wealth & Private Education',
      detail: 'Residential homeowners and families vet Google reviews carefully before booking local contractors, pediatricians, or attorneys.',
    },
    {
      area: 'Pelham Bay, Throgs Neck & Morris Park',
      focus: 'HVAC, Plumbing, Roofing, Auto & Community Healthcare',
      detail: 'Neighborhood loyalty is strong; clean NAP citations and steady local reviews keep your company ahead of outdated directory aggregators.',
    },
  ];

  const trustSignals = [
    'Verified Google Business Profile primary & secondary categories aligned with Bronx buyer intent',
    'Prominent click-to-call buttons and clear emergency or weekend service hours on mobile',
    'Authentic customer reviews mentioning Bronx neighborhoods and specific completed jobs',
    'Consistent NAP records across Apple Maps, Bing Places, Yelp, BBB, and NY trade directories',
  ];

  const milestones = [
    {
      phase: 'Phase 1: Mobile Speed & GBP Cleanup',
      summary: 'Audit Core Web Vitals for cellular connections, fix broken links, and report keyword-stuffed competitor Map listings.',
    },
    {
      phase: 'Phase 2: Neighborhood Copy & Citations',
      summary: 'Publish conversion-focused Bronx service pages and sync directory listings across 60+ trusted platforms.',
    },
    {
      phase: 'Phase 3: Regional Links & AI Visibility',
      summary: 'Earn Bronx and NYC community backlinks while formatting FAQ and Service schema for AI search recommendations.',
    },
  ];

  const faqs = [
    {
      q: 'Why is mobile speed especially critical for SEO services in The Bronx?',
      a: 'A huge share of Bronx local searches happen on smartphones while customers are commuting, standing outside a shop, or dealing with an urgent home or auto issue. If a page stalls on mobile data, searchers bounce back to Google Maps and call the next listing.',
    },
    {
      q: 'Can small Bronx businesses outrank big directory sites like Yelp or Angi?',
      a: 'Yes. Google’s local algorithm prioritizes genuine local businesses with complete Google Business Profiles, authentic customer reviews, fast websites, and neighborhood-relevant content over generic national directory pages.',
    },
    {
      q: 'How do you handle fake or spammy competitor listings on Google Maps in The Bronx?',
      a: 'We audit the top Map Pack results for keyword-stuffed business names or virtual-office violations and submit documented redressal reports to Google so legitimate local businesses get fair visibility.',
    },
    {
      q: 'How long before my Bronx business starts getting more phone calls?',
      a: 'Most Bronx clients see measurable increases in Google Business Profile calls and direction clicks within 30 to 60 days, with broader organic keyword rankings compounding between months three and six.',
    },
    {
      q: 'Which Bronx industries benefit most from local SEO and Google Maps optimization?',
      a: 'Medical and dental clinics, personal injury and family law practices, auto repair and collision shops, HVAC and plumbing contractors, and commercial services along the Bruckner and Major Deegan corridors see strong returns from top-three Map Pack visibility.',
    },
    {
      q: 'What keywords do you target for SEO services in The Bronx?',
      a: 'We pair competitive borough-wide terms like "Bronx SEO services" and "Bronx local SEO" with lower-competition neighborhood modifiers—including Riverdale, Mott Haven, Fordham, Pelham Bay, and Throgs Neck—to capture immediate leads while building long-term domain authority.',
    },
    {
      q: 'Do you provide transparent monthly reporting for Bronx campaigns?',
      a: 'Yes. Every month you receive clear Search Console data, Google Business Profile call and direction metrics, geo-grid Map Pack progress, and a list of every technical fix, content update, and citation completed.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in The Bronx', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in The Bronx',
        serviceType: 'The Bronx NY Local SEO & Map Pack Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'Place', name: 'The Bronx, New York, NY' },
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
            <Smartphone size={14} /> Riverdale • Fordham • Mott Haven • Pelham Bay Local Search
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
                Bronx SEO Services Built to Win High-Intent Mobile Searches &amp; Local Calls
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                Across The Bronx, local customers rarely spend hours comparing twenty websites—they pull out their phone, check the top three Google Maps results, scan recent reviews, and tap to call. If your business is buried below outdated directories or slow-loading pages, those jobs go elsewhere.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                My white-hat Bronx SEO campaigns focus on practical, revenue-first execution: Google Business Profile optimization, fast mobile pages, clean Bronx citations, and persuasive local copy that turns neighborhood searches into booked appointments.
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
                  Request Free Bronx SEO Audit <ArrowRight size={15} />
                </Link>
                <Link
                  to="/technical-seo"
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
                  Technical Speed Standards
                </Link>
              </div>
            </div>

            {/* Visual 1 */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0b0d0b' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#a3e635', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Bronx Mobile Call &amp; Map Pack Uplift
              </div>
              <svg viewBox="0 0 400 205" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Bronx SEO Call Volume Growth Chart">
                <rect x="0" y="0" width="400" height="205" rx="12" fill="#0b0d0b" />
                <text x="18" y="28" fill="#bef264" fontSize="11" fontWeight="700">90-DAY GBP CALL &amp; DIRECTION ACTIONS</text>
                <rect x="35" y="130" width="55" height="45" rx="6" fill="#3f6212" />
                <rect x="120" y="102" width="55" height="73" rx="6" fill="#4d7c0f" />
                <rect x="205" y="72" width="55" height="103" rx="6" fill="#65a30d" />
                <rect x="290" y="46" width="55" height="129" rx="6" fill="#84cc16" />
                <text x="62" y="192" textAnchor="middle" fill="#a8a29e" fontSize="10">Baseline</text>
                <text x="147" y="192" textAnchor="middle" fill="#a8a29e" fontSize="10">Day 30</text>
                <text x="232" y="192" textAnchor="middle" fill="#a8a29e" fontSize="10">Day 60</text>
                <text x="317" y="192" textAnchor="middle" fill="#ecfccb" fontSize="10" fontWeight="700">Day 90</text>
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #1 & #2 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ maxWidth: '800px', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Why Practical, Mobile-First Search Wins Customers Across The Bronx
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                Bronx consumers value speed, clarity, and proof. Whether someone needs urgent dental care near Fordham Road, an auto body shop in Hunts Point, or a family lawyer in Riverdale, winning the click comes down to showing up in the Map Pack with strong reviews and a mobile page that loads instantly.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                Too many Bronx service businesses lose qualified calls to outdated national directories or pay inflated Google Ads rates because their own website lacks structured local signals. By combining clean technical SEO, verified Google Business Profile categories, and authentic neighborhood content, your business captures high-intent local searchers directly without paying per click.
              </p>
            </div>

            <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 800, color: 'var(--accent-color)', margin: '0 0 1.5rem 0' }}>
              Reaching Buyers in Mott Haven, Fordham, Riverdale &amp; Pelham Bay
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
              {bronxZones.map((z) => (
                <div key={z.area} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                    <MapPin size={14} /> {z.focus}
                  </div>
                  <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{z.area}</h3>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{z.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #3 & #4 + Visuals 3 & 4 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
                  Building Unshakeable Trust Signals for Bronx Healthcare, Legal &amp; Auto Brands
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {trustSignals.map((sig) => (
                    <div key={sig} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.94rem', lineHeight: 1.6 }}>
                      <CheckCircle2 size={17} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                      <span>{sig}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.8rem 0' }}>
                  Eliminating Fake Map Spam and Outranking Outdated Bronx Directories
                </h2>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.8, margin: 0 }}>
                  Keyword-stuffed fake listings steal calls from honest local businesses. We audit competitor Map Pack entries, submit compliant spam reports, and build stronger real-world citations so your verified listing claims the top spots.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#0b0d0b' }}>
                <svg viewBox="0 0 420 165" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Bronx Competitor Gap vs Opportunity Benchmark">
                  <rect x="0" y="0" width="420" height="165" rx="12" fill="#0b0d0b" />
                  <text x="20" y="28" fill="#bef264" fontSize="11" fontWeight="700">BRONX COMPETITOR GAP VS. OPPORTUNITY</text>
                  <text x="20" y="60" fill="#e7e5e4" fontSize="10">Typical Bronx Competitor (Outdated Site + Weak GBP)</text>
                  <rect x="20" y="68" width="380" height="10" rx="5" fill="#292524" />
                  <rect x="20" y="68" width="145" height="10" rx="5" fill="#ef4444" />
                  <text x="20" y="106" fill="#e7e5e4" fontSize="10">Optimized Local Authority (Fast Mobile + Synced Citations)</text>
                  <rect x="20" y="114" width="380" height="10" rx="5" fill="#292524" />
                  <rect x="20" y="114" width="340" height="10" rx="5" fill="#84cc16" />
                  <text x="20" y="148" fill="#a3e635" fontSize="10">Result: Fast displacement of stale directory listings</text>
                </svg>
              </div>

              <div style={{ padding: '1rem 1.25rem', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <ShieldAlert size={16} style={{ color: 'var(--accent-color)' }} /> Map Spam Removal &amp; Directory Sync
                </span>
                <span style={{ color: 'var(--accent-color)', fontWeight: 800 }}>60+ Directories</span>
              </div>
            </div>
          </div>
        </section>

        {/* H2 #5, #6, #7 + Visual 5 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                  Fast-Loading Mobile Pages Built for On-the-Go Bronx Searchers
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.85rem 0' }}>
                  Every page we optimize strips unnecessary bloat, compresses visuals, and surfaces service pricing, neighborhood coverage, and tap-to-call actions above the fold.
                </p>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                  When commuters or homeowners on cellular connections can read your credentials, confirm your Bronx coverage, and call in under five seconds, conversion rates climb sharply compared to slow, cluttered templates.
                </p>
              </div>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.6rem' }}>
                  <Bot size={15} /> AI Search Readiness
                </div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                  How AI Search Engines Evaluate Local Authority in The Bronx
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.85rem 0' }}>
                  ChatGPT, Perplexity, and Google AI Overviews check whether your business name, Bronx address, reviews, and structured Service schema match across the web before recommending you.
                </p>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                  We align your Google Business Profile, Apple Maps, Bing Places, and on-site FAQPage schema so answer engines surface your business confidently for Bronx local queries.
                </p>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1.75rem 0' }}>
                Step-by-Step Bronx Campaign Milestones
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
                {milestones.map((m) => (
                  <div key={m.phase} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.75rem' }}>
                      <TrendingUp size={15} /> {m.phase}
                    </div>
                    <p style={{ fontSize: '0.94rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>{m.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* H2 #8: High-Intent Bronx Queries */}
        <section className="container" style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
              High-Intent Bronx Search Queries &amp; How We Capture Them Without Paid Ads
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
              When a resident in Riverdale, Fordham, Mott Haven, or Pelham Bay searches Google for immediate help, they rarely type vague informational phrases. They search with clear commercial urgency—"Bronx auto repair near me," "personal injury lawyer Bronx NY," "emergency plumber Pelham Bay," or "pediatric dentist Fordham Road." Paying for every single click in those auctions drains marketing budgets fast, especially when national lead brokers bid aggressively on the same terms.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.8, margin: '0 0 1rem 0' }}>
              By analyzing the top-ranking Bronx competitors in each vertical, we see the same recurring gap: many established local businesses have loyal offline reputations, yet their websites load slowly on cellular networks, lack dedicated service pages, and suffer from mismatched directory addresses or unchallenged Map Pack spam. Fixing those fundamentals lets legitimate Bronx companies overtake stale directories and unverified listings remarkably fast.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Every Bronx engagement starts with a hands-on competitor and visibility audit across your priority neighborhoods—whether that means targeting commuters near Fordham Road, homeowners in Riverdale and Pelham Bay, or commercial buyers in Mott Haven and Hunts Point. We inspect why current Map Pack leaders rank, identify outdated directory listings or spam violations holding your profile back, and map both high-volume borough keywords and quick-win local modifiers.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              With fast mobile pages, verified Bronx directory citations, zero long-term contracts, and clear call-tracking transparency, your business turns everyday local searches into steady phone calls and booked appointments year-round.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              From medical and dental clinics near Fordham Road to auto repair shops in Hunts Point, home-service contractors in Pelham Bay, and law offices serving Riverdale and Mott Haven, our Bronx SEO methodology builds durable organic visibility that outlasts paid ad budgets. Every page loads rapidly on mobile devices, answers real customer questions clearly, and reinforces your Bronx entity signals across Google Maps, Apple Maps, Bing, and AI answer engines so local residents choose your business first.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Just as importantly, we never lock Bronx business owners into bloated annual retainers or hand your account off to automated templates. You work directly with a dedicated local SEO specialist who monitors your 7x7 Map Pack geo-grid, cleans up competitor spam listings, updates your Google Business Profile with real service proof, and refines your highest-converting landing pages month after month.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
              Your free Bronx SEO audit includes a full Google Business Profile review, mobile page-speed diagnostics, competitor Map Pack spam check, and a prioritized keyword list covering high-volume Bronx head terms alongside fast-win neighborhood queries in Riverdale, Fordham, Mott Haven, and Pelham Bay.
            </p>
          </div>
        </section>

        {/* H2 #9: FAQ */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            Common Questions About SEO Services in The Bronx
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
                <PhoneCall size={14} /> READY FOR MORE BRONX CALLS?
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Turn Bronx Mobile Searches Into Booked Appointments
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Request your free Bronx SEO &amp; Google Maps audit to see exact ranking gaps across Mott Haven, Fordham, Riverdale, and Pelham Bay.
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
              Claim Free Bronx Audit <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default BronxSEO;
