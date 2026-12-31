import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Building,
  CheckCircle2,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import Footer from '../sections/Footer';

interface ManhattanSEOProps {
  theme: 'light' | 'dark';
}

const ManhattanSEO: React.FC<ManhattanSEOProps> = ({ theme }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in Manhattan | Rank #1 on NYC Maps & Search';
  const pageDescription =
    'Capture high-value leads with white-hat SEO services in Manhattan. Rank #1 in Google Maps and organic search across Midtown, FiDi, SoHo, and Upper East Side.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-manhattan';

  const districts = [
    {
      name: 'Midtown & Plaza District',
      intent: 'Corporate Law, Consulting, B2B SaaS & Executive Healthcare',
      copy: 'Thousands of commercial offices share overlapping ZIP codes. Ranking here requires authoritative backlinks, clear practitioner or partner bios, and fast mobile UX for executives searching between meetings.',
    },
    {
      name: 'Financial District (FiDi) & Tribeca',
      intent: 'Wealth Management, Accounting, Commercial Real Estate & Legal',
      copy: 'High-trust financial and legal queries demand airtight E-E-A-T signals, validated Organization schema, and clean suite-level NAP consistency across multi-tenant skyscrapers.',
    },
    {
      name: 'SoHo, Chelsea & Flatiron',
      intent: 'Design Studios, Luxury Retail, MedSpas & Tech Startups',
      copy: 'Visual and experience-driven buyers compare Google Business Profile photos, 4.8★+ reviews, and crisp landing pages before booking consultations or showroom visits.',
    },
    {
      name: 'Upper East Side, Upper West Side & Harlem',
      intent: 'Private Clinics, Dental Practices, Education & Home Services',
      copy: 'Neighborhood loyalty drives repeat searches. Localized service pages paired with steady patient and client reviews lock in top-three Map Pack visibility block by block.',
    },
  ];

  const suiteFixes = [
    'Standardize exact Suite / Floor formatting (e.g., Ste 1402 vs. #1402) across every directory',
    'Verify primary GBP categories separately from competing co-working or virtual-office tenants',
    'Prevent Google Maps filtering when multiple businesses in the same industry share one tower',
    'Use dedicated local phone numbers and clean Organization + LocalBusiness JSON-LD markup',
  ];

  const verticals = [
    { title: 'Corporate & Injury Law Firms', detail: 'Reduce reliance on $100+ Manhattan PPC clicks by ranking organically for practice-area and neighborhood modifiers.' },
    { title: 'Cosmetic, Dental & Medical Specialists', detail: 'Win high-lifetime-value patient appointments with procedure hubs, doctor schema, and verified reviews.' },
    { title: 'Financial Advisory & CPA Firms', detail: 'Build credibility with decision-makers vetting fiduciary advisors and tax specialists across Midtown and FiDi.' },
    { title: 'Luxury Real Estate & Architecture', detail: 'Showcase neighborhood expertise and portfolio authority for high-ticket Manhattan residential and commercial projects.' },
  ];

  const timeline = [
    { step: 'Weeks 1–4', title: 'Tower & Suite Audit + Core Speed', desc: 'Resolve suite-level NAP conflicts, audit Google Business Profile filtering risks, and tune Core Web Vitals.' },
    { step: 'Weeks 5–8', title: 'District Hubs & E-E-A-T Copy', desc: 'Publish deep, conversion-focused service pages tailored to Midtown, Downtown, and Uptown search intent.' },
    { step: 'Weeks 9–12', title: 'Digital PR & Geo-Grid Expansion', desc: 'Earn authoritative NYC editorial links and expand 7x7 Map Pack rankings block by block across Manhattan.' },
  ];

  const faqs = [
    {
      q: 'Why does my Manhattan business disappear from Google Maps just 10 blocks away?',
      a: 'Manhattan has the densest concentration of competing listings in the country. Google Maps tightens its proximity radius dramatically in Midtown and Downtown. Expanding beyond a few blocks requires stronger domain authority, category-aligned reviews, and consistent Manhattan entity citations.',
    },
    {
      q: 'Can a business in a shared Manhattan office building or co-working space rank on Google Maps?',
      a: 'Yes, provided your business maintains a dedicated suite or private office, clear signage where required, unique phone and URL records, and avoids sharing primary GBP categories with another tenant in the same building.',
    },
    {
      q: 'What keywords convert best for SEO services in Manhattan?',
      a: 'High-intent commercial terms combine your specialty with Manhattan or district modifiers—such as "Manhattan SEO consultant," "Midtown corporate law firm," "Upper East Side cosmetic dentist," or "FiDi CPA firm."',
    },
    {
      q: 'How do you measure ROI for Manhattan SEO campaigns?',
      a: 'We track qualified phone calls via UTM-tagged GBP links, form submissions, Search Console non-branded clicks, and block-level geo-grid Map Pack movement—tying every deliverable directly to pipeline.',
    },
    {
      q: 'How long does it take to rank in Manhattan’s competitive Map Pack?',
      a: 'Technical cleanup, suite-level citation fixes, and GBP tuning typically produce early call and impression lifts within 45 to 60 days. Winning top-three Map Pack placements across wider Midtown or Downtown blocks usually compounds over three to six months as NYC backlinks and reviews accumulate.',
    },
    {
      q: 'Is local SEO still worth it if we already run Google Ads in Manhattan?',
      a: 'Yes. Manhattan PPC clicks in legal, medical, and B2B finance routinely exceed $80 to $140 per click. Organic rankings and Map Pack visibility capture high-trust searchers who skip ads, steadily lowering your blended customer acquisition cost.',
    },
    {
      q: 'Can you target both Manhattan and outer-borough or tri-state clients?',
      a: 'Yes. While your Manhattan page anchors district-level authority in Midtown, FiDi, SoHo, and Uptown, we can build distinct, non-overlapping hubs for Brooklyn, Queens, New Jersey, or national B2B audiences.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in Manhattan', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Manhattan',
        serviceType: 'Manhattan Local SEO & High-Density Map Pack Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'Place', name: 'Manhattan, New York, NY' },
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
            <Building size={14} /> Midtown • FiDi • SoHo • Uptown Search Authority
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
                Manhattan SEO Services Built for Block-by-Block Map &amp; Organic Dominance
              </h1>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.75, opacity: 0.88, margin: '0 0 1rem 0' }}>
                In Manhattan, two competitors can sit three avenues apart—yet one collects steady consultations from Google Maps while the other pays $80 to $140 per ad click just to stay visible. Vertical office towers, tight proximity radii, and fierce enterprise competition make Manhattan unlike any other local market in the United States.
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 2rem 0' }}>
                I build precision Manhattan SEO campaigns combining suite-accurate citations, E-E-A-T editorial authority, and high-speed technical architecture so your firm wins top-three Map Pack placements and AI search recommendations across every key district.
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
                  Get Your Manhattan SEO Audit <ArrowRight size={15} />
                </Link>
                <Link
                  to="/on-page-seo"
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
                  See On-Page Standards
                </Link>
              </div>
            </div>

            {/* Visual 1: Geo-Grid Heatmap SVG */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#090b10' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#fbbf24', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Manhattan 5x5 Map Pack Geo-Grid (After Optimization)
              </div>
              <svg viewBox="0 0 360 220" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Manhattan Map Pack Geo-Grid Rankings">
                <rect x="0" y="0" width="360" height="220" rx="12" fill="#090b10" />
                {[0, 1, 2, 3, 4].map((row) =>
                  [0, 1, 2, 3, 4].map((col) => {
                    const rank = row === 2 && col === 2 ? 1 : row + col < 4 ? 2 : 3;
                    const color = rank === 1 ? '#10b981' : rank === 2 ? '#34d399' : '#f59e0b';
                    return (
                      <g key={`${row}-${col}`}>
                        <circle cx={60 + col * 60} cy={34 + row * 38} r="13" fill={color} opacity="0.9" />
                        <text x={60 + col * 60} y={38 + row * 38} textAnchor="middle" fill="#090b10" fontSize="11" fontWeight="800">
                          #{rank}
                        </text>
                      </g>
                    );
                  })
                )}
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#a1a1aa', marginTop: '0.75rem' }}>
                <span>Midtown • Flatiron • Chelsea • FiDi</span>
                <span style={{ color: '#34d399', fontWeight: 700 }}>Top-3 Pack</span>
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
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 1rem 0' }}>
                Why 10-Block Proximity Battles Decide Who Wins Manhattan Search
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
                Unlike suburban counties where a single office covers 20 miles effortlessly, Manhattan’s extreme density forces Google to narrow local Map Pack distance thresholds. A prospect standing near Bryant Park sees a completely different set of top-three listings than someone searching near Union Square, even though the two locations sit barely fifteen blocks apart.
              </p>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
                To push past a tight 10-block bubble, your brand needs unmistakable domain prominence—earned through authoritative NYC backlinks, granular district landing pages, and consistent review velocity that signals category leadership.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                Competitors who dominate Midtown and FiDi combine fast technical architecture with deep, verifiable E-E-A-T content—proving to both search algorithms and executive buyers that their firm holds genuine Manhattan authority.
              </p>
            </div>

            {/* Visual 2 */}
            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#090b10' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.18em', color: '#fbbf24', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Midtown &amp; FiDi CPC Pressure vs. Organic Pipeline
              </div>
              <svg viewBox="0 0 400 175" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Manhattan CPC vs Organic Comparison">
                <rect x="0" y="0" width="400" height="175" rx="12" fill="#090b10" />
                <text x="20" y="34" fill="#e4e4e7" fontSize="11">Manhattan Legal / Finance PPC</text>
                <rect x="20" y="44" width="350" height="14" rx="7" fill="#ef4444" />
                <text x="20" y="76" fill="#fca5a5" fontSize="10">$85 – $140+ per click (recurring)</text>
                <text x="20" y="112" fill="#e4e4e7" fontSize="11">Owned Organic + Map Pack Asset</text>
                <rect x="20" y="122" width="145" height="14" rx="7" fill="#10b981" />
                <text x="20" y="154" fill="#6ee7b7" fontSize="10">Compounding leads with zero per-click fee</text>
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #2: Districts */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              District-by-District Buyer Intent: FiDi, Midtown, SoHo &amp; Uptown
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              Manhattan buyers search with neighborhood precision. Aligning your copy and structured data with each district’s commercial profile lifts both click-through rates and consultation quality.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {districts.map((d) => (
              <div key={d.name} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                  <MapPin size={14} /> {d.intent}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{d.name}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{d.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #3: Suite-Number Conflicts + Visual 3 */}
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
                Overcoming Suite-Number Conflicts and Multi-Tenant Office Buildings on Google Maps
              </h2>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: '0 0 1.25rem 0' }}>
                When dozens of businesses share a single Madison Avenue or Broadway address, minor suite formatting mismatches or overlapping GBP categories can silently filter your profile out of Map Pack results.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {suiteFixes.map((fix) => (
                  <div key={fix} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.94rem', lineHeight: 1.6 }}>
                    <CheckCircle2 size={17} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                    <span>{fix}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: '#090b10' }}>
              <svg viewBox="0 0 420 190" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Manhattan Multi-Tenant Suite Disambiguation">
                <rect x="0" y="0" width="420" height="190" rx="12" fill="#090b10" />
                <text x="20" y="28" fill="#fbbf24" fontSize="11" fontWeight="700">MULTI-TENANT TOWER ENTITY DISAMBIGUATION</text>
                <rect x="20" y="48" width="170" height="54" rx="8" fill="#18181b" stroke="#ef4444" />
                <text x="105" y="71" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="700">Unverified Shared Tower</text>
                <text x="105" y="88" textAnchor="middle" fill="#a1a1aa" fontSize="9">Filtered by Possum / Category Clash</text>
                <rect x="230" y="48" width="170" height="54" rx="8" fill="#18181b" stroke="#10b981" />
                <text x="315" y="71" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Suite-Synced Entity</text>
                <text x="315" y="88" textAnchor="middle" fill="#d4d4d8" fontSize="9">Unique Phone + Exact Ste # + Schema</text>
                <rect x="65" y="122" width="290" height="44" rx="8" fill="#1c1917" stroke="#f59e0b" />
                <text x="210" y="148" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="700">Clean Map Pack Eligibility Across Manhattan</text>
              </svg>
            </div>
          </div>
        </section>

        {/* H2 #4 & #5 + Visual 4 */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <div style={{ maxWidth: '780px', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, lineHeight: 1.1, margin: '0 0 0.9rem 0' }}>
              High-Stakes Manhattan Verticals: Legal, Medical, Finance &amp; Luxury B2B
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
              Where client lifetime value is measured in thousands or tens of thousands of dollars, organic authority delivers unmatched return on investment.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
            {verticals.map((v) => (
              <div key={v.title} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                <ShieldCheck size={22} style={{ color: 'var(--accent-color)', marginBottom: '0.85rem' }} />
                <h3 style={{ fontSize: '1.14rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{v.title}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{v.detail}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 3.3vw, 2.4rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
                Technical Speed, Schema &amp; Editorial Authority That Survive Core Updates
              </h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 0.9rem 0' }}>
                Every Google core update rewards sites with fast rendering, clean crawl paths, and genuine expertise. We eliminate bloated scripts, tighten canonicals, and pair author credibility with validated LocalBusiness and Service structured data.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 0.9rem 0' }}>
                In competitive Manhattan verticals like corporate law, cosmetic medicine, and financial advisory, thin AI-generated filler gets filtered out quickly. We craft original, authoritative service hubs that answer complex buyer questions, showcase real credentials, and convert discerning decision-makers into booked consultations.
              </p>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
                Our internal linking architecture connects high-level practice or service pillars directly to Midtown, Downtown, SoHo, and Uptown context pages so PageRank flows cleanly without creating duplicate-content traps.
              </p>
            </div>

            <div style={{ border: '1px solid var(--border-color)', padding: '1.5rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)' }}>
                <Layers size={15} /> Manhattan E-E-A-T &amp; Schema Stack
              </div>
              {['Verified Organization & LocalBusiness JSON-LD', 'Practitioner / Strategist Author Signals', 'Core Web Vitals < 1.8s LCP Mobile Speed', 'Editorial NYC Backlinks & Digital PR'].map((row) => (
                <div key={row} style={{ padding: '0.8rem 1rem', border: '1px solid var(--border-color)', fontWeight: 600 }}>
                  {row}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #6 & #7 + Visual 5 */}
        <section style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.65rem' }}>
                  <Bot size={15} /> Generative Engine Optimization (GEO)
                </div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                  How Manhattan Brands Earn Citations Inside AI Overviews &amp; Answer Engines
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                  Executive buyers and consumers now ask ChatGPT and Google AI Overviews for curated Manhattan shortlists. By publishing concise, factual answers backed by strong NYC third-party citations, your firm positions itself to be named directly in AI-generated recommendations.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 0.9rem 0' }}>
                  Measuring Manhattan ROI Beyond Vanity Impressions
                </h2>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.75, opacity: 0.82, margin: 0 }}>
                  Every monthly report tracks UTM-attributed GBP calls, consultation form submissions, and block-level Map Pack geo-grid progress across Midtown, FiDi, SoHo, and Uptown.
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
              {timeline.map((t) => (
                <div key={t.step} style={{ border: '1px solid var(--border-color)', padding: '1.75rem', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '11px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>
                    <TrendingUp size={15} /> {t.step}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: '0 0 0.55rem 0' }}>{t.title}</h3>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8, margin: 0 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H2 #8: Competitor Breakdown */}
        <section className="container" style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
          <div style={{ border: '1px solid var(--border-color)', padding: 'clamp(1.75rem, 4vw, 3rem)', backgroundColor: 'rgba(var(--text-color-rgb), 0.02)' }}>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.5rem)', fontWeight: 800, lineHeight: 1.12, margin: '0 0 1rem 0' }}>
              Competitor Breakdown: What Top-3 Manhattan Firms Do Differently
            </h2>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75, opacity: 0.84, margin: '0 0 1rem 0' }}>
              When you audit the firms holding positions one through three in Midtown, FiDi, SoHo, and the Upper East Side, three consistent advantages stand out. First, their websites load rapidly on mobile without bloated third-party scripts, giving impatient Manhattan executives immediate access to practice credentials, case outcomes, and booking links. Second, their Google Business Profiles maintain spotless suite-level NAP consistency, active Q&amp;A sections, and steady customer reviews that reference specific Manhattan neighborhoods and services.
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, opacity: 0.8, margin: '0 0 1rem 0' }}>
              Third—and most overlooked—top-ranking Manhattan competitors do not rely on a single generic homepage to rank for twenty services. They build dedicated, authoritative landing pages for each high-margin specialty and pair them with high-authority NYC backlinks from legal journals, medical associations, real estate publications, and local chambers. That combination satisfies Google’s strict E-E-A-T standards while also feeding clear entity signals into ChatGPT, Perplexity, and Google AI Overviews.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Every Manhattan campaign includes forensic technical diagnostics, Core Web Vitals optimization for busy mobile professionals, suite-level citation synchronization across 70+ directories, and white-hat NYC digital PR outreach. We also audit competing Map Pack profiles in Midtown, FiDi, SoHo, and Uptown to remove keyword-stuffed spam listings that violate Google Business Profile guidelines.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Whether you are launching a new Manhattan practice in Midtown East, expanding a multi-partner firm in the Financial District, or trying to outrank national lead-generation directories in SoHo and the Upper East Side, consistent monthly execution turns organic search into a predictable source of high-value consultations—without restrictive annual contracts.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              To keep your Manhattan rankings resilient against core algorithm updates, we pair high-volume head terms like "Manhattan SEO services" and "Midtown corporate law firm" with dozens of lower-competition, high-intent district modifiers across Tribeca, Flatiron, Chelsea, and the Upper West Side. As those targeted neighborhood pages earn organic clicks, dwell time, and editorial NYC backlinks, they reinforce your primary practice hubs and expand your Google Maps 3-Pack reach well beyond a ten-block radius.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: '0 0 1rem 0' }}>
              Every month you receive transparent Search Console metrics, UTM-tagged Google Business Profile call tracking, and block-by-block geo-grid updates—so you always see the exact return on your Manhattan search investment.
            </p>
            <p style={{ fontSize: '0.94rem', lineHeight: 1.75, opacity: 0.78, margin: 0 }}>
              Request your free Manhattan SEO audit today to uncover suite-level citation conflicts, technical speed bottlenecks, and immediate keyword opportunities across New York’s most competitive commercial borough.
            </p>
          </div>
        </section>

        {/* H2 #9: FAQ */}
        <section className="container" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.7rem)', fontWeight: 800, marginBottom: '2rem' }}>
            Manhattan SEO Strategy Questions Answered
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
                <Sparkles size={14} /> READY TO DOMINATE MANHATTAN SEARCH?
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: '0.6rem 0 0.75rem 0' }}>
                Outrank National Competitors in Manhattan
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                Request your free Manhattan SEO &amp; Map Pack audit to uncover suite-level bottlenecks, keyword gaps, and a clear 90-day growth plan.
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
              Request Free Manhattan Audit <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default ManhattanSEO;
