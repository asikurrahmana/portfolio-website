import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bot,
  Home,
  MapPin,
  ShieldCheck,
  Star,
  TrendingUp,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface StatenIslandSEOProps {
  theme: 'light' | 'dark';
}

const StatenIslandSEO: React.FC<StatenIslandSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in Staten Island | Local SEO & Maps Expert';
  const pageDescription =
    'Capture exclusive leads with white-hat SEO services in Staten Island NY. Rank #1 in Google Maps and organic search across St. George, New Dorp, and Tottenville.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-staten-island';

  const islandZones = [
    {
      zone: 'North Shore (St. George, Tompkinsville, West Brighton)',
      detail: 'Ferry-corridor commercial offices, restaurants, legal practices, and municipal-adjacent services seeking steady local and commuter discovery.',
    },
    {
      zone: 'Mid-Island (New Dorp, Dongan Hills, Heartland Village)',
      detail: 'High-volume retail, medical, dental, and Hylan Boulevard service corridors where Map Pack top-three placement drives daily phone calls.',
    },
    {
      zone: 'South Shore (Great Kills, Eltingville, Tottenville)',
      detail: 'Suburban homeowner-heavy neighborhoods with strong demand for roofing, HVAC, landscaping, remodeling, and family healthcare.',
    },
  ];

  const residentialVerticals = [
    { name: 'Home Improvement, Roofing & Landscaping', note: 'Win high-ticket residential projects from South Shore and Mid-Island homeowners without paying bridge-toll competitors.' },
    { name: 'Family Dentistry, Pediatrics & Medical', note: 'Build multi-year patient trust with verified 5-star reviews, doctor schema, and clear Hylan Blvd / Richmond Ave directions.' },
    { name: 'Personal Injury, Real Estate & Family Law', note: 'Rank for local Staten Island legal queries where residents strongly prefer hiring an island-based attorney.' },
    { name: 'Auto Repair, Moving & Local Trades', note: 'Dominate urgent mobile "near me" searches across every Staten Island ZIP code (10301–10314).' },
  ];

  const cadence = [
    { window: 'Month 1', focus: 'Technical Audit, Core Web Vitals & GBP Optimization', note: 'Fix crawl errors, tune GBP categories, and research high-intent Staten Island keywords.' },
    { window: 'Month 2', focus: 'Neighborhood Copy, Schema & Citation Sync', note: 'Launch conversion-focused Staten Island pages and standardize directory listings.' },
    { window: 'Month 3+', focus: 'Review Flywheel, Local Links & AI Search', note: 'Grow verified reviews, earn island-relevant backlinks, and expand Map Pack coverage.' },
  ];

  const faqs = [
    {
      q: 'Why do Staten Island businesses lose leads to Brooklyn or New Jersey competitors on Google?',
      a: 'When a Staten Island business has weak citations, slow mobile pages, or an unoptimized Google Business Profile, Google often fills organic and Map Pack slots with larger Brooklyn or Woodbridge, NJ advertisers. Strengthening local Staten Island entity signals keeps those searches on-island.',
    },
    {
      q: 'How important are Google reviews for Staten Island local SEO?',
      a: 'Extremely important. Staten Island operates like a tight-knit community where homeowners and families check star ratings and recent review comments carefully before calling. Consistent, authentic review velocity directly lifts both Map Pack rank and call conversion.',
    },
    {
      q: 'Can you help my business rank across all of Staten Island from North Shore to Tottenville?',
      a: 'Yes. By structuring landing pages around North Shore, Mid-Island, and South Shore corridors, synchronizing ZIP-level citations, and building domain authority, your business gains broad island-wide visibility.',
    },
    {
      q: 'Does Staten Island SEO also help my business appear in AI search recommendations?',
      a: 'Yes. Clear, factual service copy paired with LocalBusiness and FAQPage JSON-LD schema helps ChatGPT, Perplexity, and Google AI Overviews verify and recommend your Staten Island business.',
    },
    {
      q: 'How long does it take to rank in the Staten Island Google Maps 3-Pack?',
      a: 'Technical fixes and Google Business Profile optimization typically boost Map Pack impressions and calls within 30 to 60 days, while island-wide organic and competitive head-term rankings compound across months three to six.',
    },
    {
      q: 'Do you target both high-volume and low-competition Staten Island keywords?',
      a: 'Yes. We combine high-volume island-wide terms with lower-competition neighborhood and ZIP-specific phrases across St. George, New Dorp, Great Kills, and Tottenville so you earn fast early calls while building long-term authority.',
    },
    {
      q: 'Are there any long-term contracts for Staten Island SEO campaigns?',
      a: 'No. Every campaign runs transparently month-to-month with full Search Console and call-tracking visibility.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in Staten Island', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Staten Island',
        serviceType: 'Staten Island NY Local SEO & Residential Map Pack Strategy',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'Place', name: 'Staten Island, New York, NY' },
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
            <Home size={14} /> St. George • New Dorp • Great Kills • Tottenville Local SEO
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
                Staten Island SEO Services Built to Keep Local Leads on the Island
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                Staten Island has its own tight-knit residential economy—and local homeowners and families strongly prefer hiring island businesses over companies crossing the Verrazzano or Outerbridge. Yet weak local SEO often hands top Google spots to Brooklyn or New Jersey advertisers.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                My white-hat Staten Island SEO campaigns strengthen your Google Business Profile, clean up directory citations, and build fast, trustworthy service pages so your business becomes the first call from North Shore to South Shore.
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
                  Request Free Staten Island Audit <ArrowRight size={15} />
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

            {/* Visual 1 */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#090c10' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#fb7185', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Staten Island Island-Wide Map Pack Coverage
              </div>
              <svg viewBox="0 0 400 205" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Staten Island Map Pack Coverage">
                <rect x="0" y="0" width="400" height="205" rx="12" fill="#090c10" />
                <text x="18" y="28" fill="#fda4af" fontSize="11" fontWeight="700">ZIP 10301 – 10314 VISIBILITY TARGETS</text>
                <path d="M 310 55 L 220 105 L 110 155" stroke="#f43f5e" strokeWidth="3" fill="none" />
                {[
                  { x: 310, y: 55, name: 'St. George (10301)' },
                  { x: 220, y: 105, name: 'New Dorp (10306)' },
                  { x: 110, y: 155, name: 'Tottenville (10307)' },
                ].map((n) => (
                  <g key={n.name}>
                    <circle cx={n.x} cy={n.y} r="10" fill="#fb7185" />
                    <text x={n.x} y={n.y - 16} textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="600">{n.name}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #1 & #2 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center', marginBottom: '3.5rem' }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                  Keeping Staten Island Searches Local Instead of Losing Leads Off-Island
                </h2>
                <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                  When Google lacks strong island-specific entity proof, it pulls search results from neighboring Brooklyn or Middlesex County. Dedicated Staten Island content, ZIP-code citations, and localized schema ensure island searchers find and hire you first.
                </p>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                  Whether a homeowner in Great Kills needs emergency roof repair or a family in New Dorp searches for a pediatric dentist, local search signals—like verified Staten Island NAP records, 10301–10314 ZIP relevance, and fast mobile pages—keep high-intent leads on the island instead of leaking across the bridges.
                </p>
              </div>

              <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#090c10' }}>
                <svg viewBox="0 0 380 140" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Staten Island Lead Retention Chart">
                  <rect x="0" y="0" width="380" height="140" rx="10" fill="#090c10" />
                  <text x="16" y="26" fill="#fda4af" fontSize="10" fontWeight="700">ON-ISLAND LEAD CAPTURE SHARE</text>
                  <text x="16" y="54" fill="#cbd5e1" fontSize="10">Before Optimization (Off-Island Leakage)</text>
                  <rect x="16" y="62" width="340" height="10" rx="5" fill="#1e293b" />
                  <rect x="16" y="62" width="120" height="10" rx="5" fill="#ef4444" />
                  <text x="16" y="96" fill="#cbd5e1" fontSize="10">After Staten Island SEO</text>
                  <rect x="16" y="104" width="340" height="10" rx="5" fill="#1e293b" />
                  <rect x="16" y="104" width="305" height="10" rx="5" fill="#10b981" />
                </svg>
              </div>
            </div>

            <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 800, color: 'var(--accent-color)', margin: '0 0 1.5rem 0' }}>
              North Shore, Mid-Island &amp; South Shore Search Behavior Explained
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
              {islandZones.map((z) => (
                <div key={z.zone} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <MapPin size={20} style={{ color: 'var(--accent-color)', marginBottom: '0.65rem' }} />
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>{z.zone}</h3>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{z.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #3 & #4 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center', marginBottom: '3.5rem' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
                Turning Word-of-Mouth Reputation Into #1 Google Maps Dominance
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                Staten Island runs on reputation. We help you convert happy past clients into steady Google reviews, pair them with real local project photos, and sync every directory so word-of-mouth trust translates directly into Map Pack #1 rankings.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                When prospects compare three listings in the Map Pack, a 4.9-star profile with detailed responses mentioning St. George, New Dorp, or Tottenville wins the phone call far more often than an unverified listing with generic stock imagery.
              </p>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '1rem' }}>
                <Star size={15} /> Homeowner Reputation Flywheel
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center', fontSize: '0.86rem' }}>
                <div style={{ padding: '1rem 0.5rem', border: '1px solid var(--border-color)', fontWeight: 700 }}>Verified 5★ Reviews</div>
                <div style={{ padding: '1rem 0.5rem', border: '1px solid var(--border-color)', fontWeight: 700 }}>Top-3 Map Pack</div>
                <div style={{ padding: '1rem 0.5rem', border: '1px solid rgba(16, 185, 129, 0.45)', color: '#10b981', fontWeight: 800 }}>+More Local Calls</div>
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1.75rem 0' }}>
            Home Improvement, Dental &amp; Legal SEO Built for Staten Island Families
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {residentialVerticals.map((v) => (
              <div key={v.name} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <Award size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{v.name}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{v.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #5, #6, #7 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                  Structured Data, Local Citations &amp; Technical Hygiene That Hold Page One
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.85rem 0' }}>
                  Fast mobile load times, clean LocalBusiness + Service JSON-LD, and synchronized citations across 60+ portals ensure your rankings stay resilient through every Google algorithm update.
                </p>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                  We eliminate broken redirects, slow hero scripts, and duplicate directory entries so search engines crawl and index your Staten Island service pages cleanly.
                </p>
              </div>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.6rem' }}>
                  <Bot size={15} /> AI Search Optimization
                </div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                  Winning Recommendations in ChatGPT, Perplexity &amp; Google AI Overviews
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.85rem 0' }}>
                  Answer-first formatting and consistent Staten Island entity records help AI engines recommend your business when residents ask for trusted local providers.
                </p>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                  Clear pricing context, verified service areas, and structured FAQPage schema make it easy for modern AI search tools to cite your brand directly.
                </p>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1.75rem 0' }}>
                Your Staten Island Execution Cadence
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
                {cadence.map((c) => (
                  <div key={c.window} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                      <TrendingUp size={15} /> {c.window}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>{c.focus}</h3>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{c.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* H2 #8: Staten Island Keyword Blueprint */}
        <section className="container" style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
              Staten Island Keyword Blueprint: Turning Local Intent Into Booked Revenue
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
              Unlike transient commuter markets, Staten Island’s search landscape is driven by homeowners, families, and long-term local business owners who value reliability and proximity. Yet when you inspect page one for high-value Staten Island queries—from roofing and kitchen remodeling to family dentistry and personal injury law—off-island Brooklyn and New Jersey companies frequently capture clicks simply because local island websites lack technical optimization and structured corridor pages.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.8, margin: '0 0 1rem 0' }}>
              To reverse that leakage, we build a two-layer keyword and authority architecture tailored specifically to Richmond County. On the top tier, we target high-volume commercial keywords such as "Staten Island SEO services," "Staten Island roofing contractor," and "Staten Island dental office." On the second tier, we capture lower-competition, high-converting neighborhood and corridor searches across St. George, New Dorp, Great Kills, Eltingville, and Tottenville.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              A thorough look at Staten Island’s search results shows why dedicated local SEO pays off so quickly: many island businesses rely solely on word-of-mouth referrals while their websites sit outdated, slow on mobile, and disconnected from their Google Business Profile. By tightening your technical SEO, synchronizing ZIP-level citations across 60+ trusted directories, and publishing genuinely helpful island-specific service pages, you reclaim that local demand permanently.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Whether your priority is home improvement, dental care, legal representation, or local trade services across Richmond County, white-hat Staten Island SEO gives you a permanent edge over off-island competitors and paid ad auctions—with transparent Search Console reporting and zero long-term contracts.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Unlike national agencies that treat Staten Island as an afterthought inside a generic New York City campaign, we structure every page, citation, and schema property around how Richmond County residents actually search. We highlight island-wide service coverage across ZIP codes 10301 through 10314, eliminate off-island leakage to Brooklyn and New Jersey competitors, and build clear conversion paths so neighbors can call or request a quote in seconds.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Every monthly sprint includes Core Web Vitals monitoring, Google Business Profile optimization and posting, authentic review-generation workflows, local authority link building, and clear Search Console plus call-tracking reports. You see exact movement across North Shore, Mid-Island, and South Shore neighborhoods—from St. George and New Dorp down to Great Kills and Tottenville.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Your free Staten Island audit benchmarks your website and Google Business Profile directly against the top three Richmond County Map Pack leaders—highlighting exact citation mismatches, mobile speed improvements, review-velocity targets, and neighborhood keyword opportunities so you can start capturing more on-island calls right away.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
              When Staten Island families, homeowners, and business owners search Google or ask AI assistants like ChatGPT and Perplexity for trusted local help, your brand stands ready with verified credentials and strong 5-star reviews.
            </p>
          </div>
        </section>

        {/* H2 #9: FAQ */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            Staten Island Local SEO Questions Answered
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
                <ShieldCheck size={14} /> READY TO KEEP LEADS ON-ISLAND?
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Become the First Call Across Staten Island
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Get a free Staten Island SEO &amp; Google Maps audit showing how to capture top-three visibility from St. George to Tottenville.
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
              Get Free Staten Island Audit <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default StatenIslandSEO;
