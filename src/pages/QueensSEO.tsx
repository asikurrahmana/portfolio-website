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
  theme?: 'light' | 'dark';
}

const QueensSEO: React.FC<QueensSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#0e1418] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 mb-6">
          <Globe className="w-3.5 h-3.5" />
          Astoria • Long Island City • Flushing • Forest Hills Local SEO
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Queens, NY SEO Services Built for New York’s Largest Commercial Borough
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Covering 109 square miles of distinct commercial districts, Queens does not respond to one-size-fits-all SEO templates. A contractor targeting Forest Hills homeowners, a clinic serving Flushing families, and a B2B studio in Long Island City each face unique local search patterns, hyphenated address quirks, and neighborhood competition.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              My white-hat Queens SEO services organize your website and Google Business Profile around real neighborhood hubs, standardized Queens citations, and fast mobile performance—turning local searches into steady phone calls and booked appointments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold transition-all shadow-lg shadow-cyan-500/20">
                Get Your Free Queens SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/local-citations" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${isDark ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-500/50' : 'border-slate-300 bg-white text-slate-800'}`}>
                Citation Cleanup Process
              </Link>
            </div>
          </div>

          {/* Visual 1: Queens Transit & Commercial Hub Map SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border shadow-2xl ${isDark ? 'bg-[#151e24] border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                Queens Multi-Hub Visibility Map
              </div>
              <svg viewBox="0 0 400 220" className="w-full h-auto" role="img" aria-label="Queens NY Commercial Hub Architecture">
                <rect x="0" y="0" width="400" height="220" rx="12" fill="#090e12" />
                <text x="18" y="28" fill="#67e8f9" fontSize="11" fontWeight="700">QUEENS COMMERCIAL CORRIDOR COVERAGE</text>
                <line x1="65" y1="80" x2="335" y2="80" stroke="#0891b2" strokeWidth="2.5" />
                <line x1="200" y1="80" x2="200" y2="165" stroke="#0891b2" strokeWidth="2.5" />
                {[
                  { x: 65, y: 80, label: 'LIC / Astoria' },
                  { x: 200, y: 80, label: 'Jackson Hts' },
                  { x: 335, y: 80, label: 'Flushing' },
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
        </div>
      </section>

      {/* H2 #1 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#151e24]/60 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Navigating New York’s Largest Borough: Why Queens Requires Hub-Level SEO
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Unlike compact Manhattan districts, Queens stretches from the East River waterfront all the way to the Nassau County border. Customers searching for an HVAC tech, immigration attorney, or dental clinic along Queens Boulevard rarely want to cross the entire borough—they choose businesses with clear local relevance in their specific hub.
            </p>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Structuring hub-level service pages around major commercial centers—while keeping your technical crawl paths clean—captures both high-volume Queens-wide searches and faster-ranking neighborhood queries.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Whether your customers commute through Jamaica Station, shop along Austin Street in Forest Hills, or run warehouses near Maspeth and Long Island City, aligning your on-page headings, schema, and local citations with real Queens geography turns scattered traffic into predictable inbound calls.
            </p>
          </div>

          {/* Visual 2: Queens Keyword Intent Matrix */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#0e1418] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                Queens Keyword Intent Matrix
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { tier: 'High-Volume Head', kw: 'Queens SEO services / NYC local SEO' },
                  { tier: 'Hub Commercial', kw: 'Astoria dental clinic / LIC contractor' },
                  { tier: 'Low-Competition Fast Win', kw: 'Forest Hills emergency HVAC repair' },
                  { tier: 'AI / GEO Query', kw: 'Best rated SEO consultant in Queens NY' },
                ].map((row) => (
                  <div key={row.tier} className="p-3 rounded-xl bg-[#151e24] border border-slate-800">
                    <div className="text-cyan-400 font-bold">{row.tier}</div>
                    <div className="text-slate-200 mt-0.5">{row.kw}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #2: Hubs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Search Patterns Across Long Island City, Astoria, Flushing &amp; Forest Hills
          </h2>
          <p className={`text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Each Queens sub-market has its own buyer expectations, competitive density, and search modifiers.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {queensHubs.map((h) => (
            <div key={h.hub} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#151e24] border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {h.profile}
              </div>
              <h3 className="text-lg font-bold mb-2">{h.hub}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{h.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #3 & #4 + Visual 3 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#151e24]/60 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Capturing Multilingual &amp; Community-Specific Queries in Queens
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Queens is one of the most linguistically diverse counties in the United States. Structuring clear service descriptions, accurate hreflang or localized content where appropriate, and natural neighborhood terminology helps search engines connect your brand to diverse local households.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Technical Architecture for Queens Contractors, Clinics &amp; Local Retailers
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                We eliminate slow scripts, broken redirects, and orphan URLs—ensuring every service and neighborhood hub loads rapidly on mobile data along the 7, E, F, M, and R train corridors.
              </p>
            </div>
          </div>

          {/* Visual 3: Multilingual & Entity Diagram SVG */}
          <div className="lg:col-span-6">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#0e1418] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Queens Entity and Technical Signals">
                <rect x="0" y="0" width="420" height="185" rx="12" fill="#090e12" />
                <text x="20" y="28" fill="#67e8f9" fontSize="11" fontWeight="700">QUEENS TECHNICAL &amp; ENTITY SIGNAL STACK</text>
                <rect x="20" y="48" width="180" height="48" rx="8" fill="#151e24" stroke="#06b6d4" />
                <text x="110" y="70" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700">Clean Hyphenated NAP</text>
                <text x="110" y="85" textAnchor="middle" fill="#94a3b8" fontSize="9">USPS + GBP Synced</text>

                <rect x="220" y="48" width="180" height="48" rx="8" fill="#151e24" stroke="#06b6d4" />
                <text x="310" y="70" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700">Fast Mobile Core Vitals</text>
                <text x="310" y="85" textAnchor="middle" fill="#94a3b8" fontSize="9">Sub-1.8s LCP Target</text>

                <rect x="65" y="118" width="290" height="44" rx="8" fill="#083344" stroke="#22d3ee" />
                <text x="210" y="144" textAnchor="middle" fill="#ecfeff" fontSize="11" fontWeight="700">Higher Map Pack Stability Across Queens</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #5: Citation Cleanup + Visual 4 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Cleaning Up Duplicate Citations and Inconsistent Queens Street Formats
          </h2>
          <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Hyphenated Queens addresses frequently fracture across automated data aggregators—causing your business to look like two separate companies. Fixing those records unlocks immediate Map Pack trust.
          </p>
          <div className="space-y-3">
            {addressFixes.map((fix) => (
              <div key={fix} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>{fix}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual 4: Queens GBP & Citation Telemetry */}
        <div className="lg:col-span-6">
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#151e24] border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4" /> Queens GBP &amp; Citation Health Snapshot
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              {[
                { label: 'Hyphenated Address Match', val: '100%' },
                { label: 'GBP Call Actions', val: '+240%' },
                { label: 'Duplicate Suppression', val: 'Zero Clashes' },
                { label: 'Rich Schema Coverage', val: '100% Valid' },
              ].map((m) => (
                <div key={m.label} className="p-4 rounded-xl bg-[#0e1418] border border-slate-800">
                  <div className="text-xl font-extrabold text-cyan-400">{m.val}</div>
                  <div className="text-xs text-slate-400 mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #6: AI Search + H2 #7: Phased Rollout + Visual 5 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#151e24]/60 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
              <Bot className="w-4 h-4" /> Generative AI &amp; Answer Engine Optimization
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Preparing Queens Business Pages for Generative AI Search Results
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              When Queens customers ask AI tools for trusted local providers, models pull from clear, structured service answers supported by strong third-party citations. We format your pages so both traditional Google search and AI Overviews cite your business.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              By pairing concise question-and-answer sections with verified LocalBusiness JSON-LD, standardized hyphenated Queens addresses, and consistent reviews across Google, Yelp, and Apple Maps, your company earns prominent placement in both Map Pack results and AI-generated shortlists across Astoria, Flushing, Long Island City, and Forest Hills.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Phased Queens Rollout: First 30, 60, and 90 Days
            </h2>
            {/* Visual 5: 3-Phase Queens Lead Snapshot */}
            <div className="grid md:grid-cols-3 gap-6">
              {rolloutPhases.map((p) => (
                <div key={p.stage} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#0e1418] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> {p.stage}
                  </div>
                  <ul className={`space-y-2.5 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #8: Queens Competitor & Keyword Strategy */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-[#151e24] border-slate-800' : 'bg-white border-slate-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            How Queens Service Brands Outrank National Aggregators in Organic Search
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Across Astoria, Long Island City, Flushing, Forest Hills, and Jamaica, national lead-generation directories often sit at the top of organic results simply because local Queens businesses neglect foundational on-page SEO and hyphenated citation hygiene. Those aggregator sites offer zero neighborhood expertise, slow mobile templates, and shared leads that force you to compete on price alone.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Our Queens SEO playbook displaces generic directories by pairing clean technical architecture with two-tier keyword targeting. We anchor high-volume borough terms—such as "Queens SEO services," "Queens NY dental clinic," and "general contractor Queens"—on authoritative hub pages, while capturing faster-ranking, low-competition neighborhood modifiers like "Astoria HVAC repair," "Flushing tax accountant," and "Forest Hills personal injury lawyer."
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Each page speaks naturally to how Queens residents and commercial buyers evaluate providers—highlighting transit accessibility, clear pricing or consultation steps, verified customer reviews, and structured Service + FAQPage schema so both Google and AI search engines recommend your company directly.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Beyond on-page copy, our monthly Queens SEO execution addresses the technical and off-page signals that separate page-one leaders from stagnant listings. We audit Core Web Vitals on mobile connections, remove duplicate URL parameters, standardize hyphenated building numbers across more than sixty directories, and build clean internal links from Queens-wide service pillars down to Astoria, Long Island City, Flushing, and Forest Hills neighborhood hubs.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            We also track 7x7 Map Pack geo-grid rankings across targeted Queens ZIP codes every month, pairing Search Console non-branded click data with UTM-tagged Google Business Profile call tracking. That way you always see exactly which keywords, neighborhoods, and pages are driving real phone calls and consultation requests—with zero lock-in contracts and 100% white-hat execution built to survive every Google core update.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether you operate a medical practice on Queens Boulevard, a legal office near Flushing Main Street, or a contracting crew serving Western and Central Queens, aligning your website, citations, and AI-ready structured data gives your business a durable competitive edge over both paid advertisers and national directory aggregators.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Before writing a single line of copy, we audit the top-ranking Queens competitors in your exact niche—analyzing why they hold page-one positions in Astoria, Long Island City, Flushing, or Forest Hills. We review their Google Business Profile categories, hyphenated citation consistency, backlink sources, and service-page depth so we can build a stronger, cleaner, and faster digital presence for your brand.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            By combining fast mobile rendering, unique hub-level content, and consistent monthly execution without long-term contracts, your Queens business turns everyday local searches into predictable inbound calls and booked appointments.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether your customers live near Astoria Park, work in Long Island City’s commercial towers, shop in downtown Flushing, or own homes in Forest Hills and Bayside, our localized SEO framework ensures your business appears prominently at the exact moment buyers are ready to call. Every technical fix, citation update, and content asset compounds your visibility across both Google’s Map Pack and modern AI search assistants.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Instead of relying on expensive pay-per-click ads that stop the second your daily budget runs out, Queens local SEO builds permanent digital assets on your own domain. Over each 90-day cycle, your service pages gain stronger topical relevance, your Google Business Profile earns higher Map Pack share across neighboring ZIP codes, and your business captures exclusive phone calls from high-intent local buyers.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Request your free Queens SEO audit today to review your current Google Business Profile health, hyphenated citation consistency, and top-priority keyword opportunities across Astoria, Long Island City, Flushing, and Forest Hills.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            You will receive a practical, step-by-step 90-day roadmap showing exactly how we will help your Queens business capture higher Map Pack rankings and more qualified local calls.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#0e1418] border border-slate-800">
              <div className="text-cyan-400 font-bold uppercase mb-1">Western Queens</div>
              <div className="text-slate-300">Astoria, LIC &amp; Sunnyside: fast mobile UX, modern B2B, medical &amp; home-service demand</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1418] border border-slate-800">
              <div className="text-cyan-400 font-bold uppercase mb-1">Central &amp; North Queens</div>
              <div className="text-slate-300">Flushing, Bayside &amp; Forest Hills: multilingual entity clarity, legal, dental &amp; CPA growth</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0e1418] border border-slate-800">
              <div className="text-cyan-400 font-bold uppercase mb-1">South &amp; JFK Corridor</div>
              <div className="text-slate-300">Jamaica, Ozone Park &amp; Kew Gardens: logistics, trades &amp; verified Map Pack calls</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Frequently Asked Questions on Queens, NY Local SEO
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#151e24] border-slate-800' : 'bg-white border-slate-200'}`}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold">
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 text-center shadow-2xl">
          <PhoneCall className="w-10 h-10 mx-auto mb-4 text-slate-900" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Capture More Calls Across Every Queens ZIP Code
          </h2>
          <p className="text-base sm:text-lg text-slate-900/90 max-w-2xl mx-auto mb-8 font-medium">
            Get a custom Queens SEO &amp; citation audit showing how to win top-three Map Pack spots in Astoria, LIC, Flushing, and Forest Hills.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-950 text-white font-bold hover:bg-slate-900 transition-all">
              Request Free Queens Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-new-york" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/30 hover:bg-white/45 text-slate-950 font-bold border border-slate-950/20 transition-all">
              Explore NYC SEO Services
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default QueensSEO;
