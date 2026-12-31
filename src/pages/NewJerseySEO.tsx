import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  MapPin,
  PhoneCall,
  Route,
  TrendingUp,
} from '../components/LocationIcons';

interface NewJerseySEOProps {
  theme?: 'light' | 'dark';
}

const NewJerseySEO: React.FC<NewJerseySEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#121417] text-stone-100' : 'bg-stone-50 text-stone-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-6">
          <Compass className="w-3.5 h-3.5" />
          Garden State Multi-County Search &amp; Map Pack Strategy
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              New Jersey SEO Services Engineered for County-Wide Local Dominance
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              New Jersey is the most densely populated state in America, yet search behavior here splits cleanly across tight county lines and major highway corridors. A homeowner in Bergen County, a clinic patient in Edison, and a facility manager in Cherry Hill rarely click the same generic statewide ad.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              As a dedicated New Jersey SEO consultant, I build white-hat organic search and Google Business Profile systems that capture high-intent local buyers without wasting budget on overlapping paid clicks or thin doorway templates.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all shadow-lg shadow-emerald-600/20">
                Request Your Free NJ SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/local-seo" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${isDark ? 'border-stone-700 bg-stone-900 text-stone-200 hover:border-emerald-500/50' : 'border-stone-300 bg-white text-stone-800'}`}>
                Explore Local SEO Process
              </Link>
            </div>
          </div>

          {/* Visual 1: NJ Multi-County Telemetry SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border shadow-2xl ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                New Jersey Multi-County Growth Telemetry
              </div>
              <svg viewBox="0 0 420 240" className="w-full h-auto" role="img" aria-label="New Jersey County Search Growth Dashboard">
                <rect x="0" y="0" width="420" height="240" rx="14" fill="#0d1014" />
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
        </div>
      </section>

      {/* H2 #1 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Why Garden State Service Businesses Win With County-First Organic Search
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              New Jersey consumers rarely search by state name alone. They search by town, county, and nearby highway—“emergency plumber Bergen County,” “personal injury lawyer Newark NJ,” or “SEO company Middlesex County.” Businesses that rely only on paid ads pay steep premiums in overlapping auctions against New York and Philadelphia metro advertisers, watching their cost per lead climb every quarter.
            </p>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              When your website is structured around real county and corridor intent, Google rewards you with durable organic rankings and wider Map Pack visibility—turning one-time searchers into repeat Garden State customers at a fraction of paid ad costs.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              By pairing high-volume statewide terms with faster-ranking county and municipality modifiers, we help New Jersey contractors, medical practices, and B2B firms capture immediate calls while steadily building domain authority for competitive regional keywords.
            </p>
          </div>

          {/* Visual 2: NJ Corridor Hub SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#121417] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                NJ Hub-and-Spoke Authority Flow
              </div>
              <svg viewBox="0 0 400 185" className="w-full h-auto" role="img" aria-label="New Jersey Hub and Spoke SEO Architecture">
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
        </div>
      </section>

      {/* H2 #2 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Mapping Search Behavior Across North, Central, and South New Jersey
          </h2>
          <p className={`text-base ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            Each New Jersey region carries distinct competition levels, commuter patterns, and keyword modifiers. We tailor your landing pages and local citations to match how residents in each region actually search.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {njRegions.map((r) => (
            <div key={r.region} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {r.counties}
              </div>
              <h3 className="text-lg font-bold mb-2">{r.region}</h3>
              <div className="text-xs font-semibold text-stone-400 mb-3">{r.cities}</div>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>{r.notes}</p>
            </div>
          ))}
        </div>

        {/* Visual 3: Highway Corridor Geo-Grid Matrix */}
        <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <Route className="w-4 h-4" /> Garden State Corridor Geo-Grid Targets
            </span>
            <span className="text-xs text-stone-400">NJ Turnpike • Garden State Pkwy • Route 1 • I-287</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-center">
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
              <div key={hub} className="p-3 rounded-xl bg-[#121417] border border-stone-800 text-stone-200 font-semibold">
                {hub}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #3 & #4 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              How We Build Town-Level Authority Without Triggering Doorway Spam
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Many New Jersey websites get penalized or filtered out of search results because they clone 40 identical town pages with only the municipality name swapped. Google’s helpful content systems easily spot thin duplication, leaving those URLs stuck in "Crawled – currently not indexed" status.
            </p>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Instead, we consolidate overlapping towns into strong county-corridor hubs supported by original project notes, neighborhood FAQs, internal links, and verified customer reviews—giving every indexed URL clear, defensible value.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Each county hub addresses local permitting realities, commuter patterns, and specific service expectations across Bergen, Essex, Middlesex, Monmouth, and Camden Counties so searchers immediately recognize genuine local expertise.
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Solving the Service-Area Business Challenge for NJ Contractors &amp; Clinics
            </h2>
            <div className={`p-6 rounded-2xl border space-y-3 ${isDark ? 'bg-[#121417] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              {sabChecklist.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className={isDark ? 'text-stone-200' : 'text-stone-800'}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #5: Sectors */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Commercial Sectors Driving High-Margin Organic Leads in New Jersey
          </h2>
          <p className={`text-base ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            From residential trades to multi-county legal and medical practices, New Jersey businesses use local SEO to build predictable phone and form volume year-round.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {njSectors.map((sec) => (
            <div key={sec.name} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
              <Building2 className="w-6 h-6 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">{sec.name}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{sec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #6: Quarterly Plan + Visual 4 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Quarterly Execution Plan: From Technical Cleanup to Statewide Map Dominance
            </h2>
            <p className={`text-base ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Clear deliverables every 30 days—with zero guesswork, zero risky link schemes, and full Search Console &amp; call-tracking transparency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {quarterlyPlan.map((step) => (
              <div key={step.phase} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#121417] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">{step.phase}</div>
                <h3 className="text-lg font-bold mb-4">{step.title}</h3>
                <ul className={`space-y-2.5 text-sm ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Visual 4: NJ Citation & Entity Scoreboard */}
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#121417] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4">
              Garden State Authority &amp; Conversion Benchmarks
            </div>
            <div className="grid sm:grid-cols-4 gap-4 text-center">
              {[
                { k: 'Mobile LCP Target', v: '< 1.8s' },
                { k: 'Directory NAP Sync', v: '60+ Portals' },
                { k: 'Schema Validation', v: '100% Clean' },
                { k: 'Contract Lock-In', v: 'None' },
              ].map((stat) => (
                <div key={stat.k} className="p-4 rounded-xl bg-[#181b20] border border-stone-800">
                  <div className="text-xl font-extrabold text-emerald-400">{stat.v}</div>
                  <div className="text-xs text-stone-400 mt-1">{stat.k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #7: AI Search / GEO + Visual 5 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
            <Bot className="w-4 h-4" /> AI Search &amp; Entity Optimization
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Structuring Your NJ Website for AI Search Answers &amp; Local Entities
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            Searchers across New Jersey increasingly rely on Google AI Overviews, ChatGPT, and Perplexity to compare local agencies, contractors, and clinics before clicking a single website.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            By pairing clear question-and-answer formatting with verified New Jersey entity citations and LocalBusiness JSON-LD, your brand becomes the authoritative source AI engines quote and recommend.
          </p>
        </div>

        {/* Visual 5: Bespoke NJ Entity Graph SVG */}
        <div className="lg:col-span-6">
          <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
            <svg viewBox="0 0 420 180" className="w-full h-auto" role="img" aria-label="New Jersey Entity and AI Search Graph">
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
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            High-Volume vs. Low-Competition New Jersey Keywords That Drive Real Pipeline
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            Competitors ranking at the top of New Jersey search results rarely rely on a single keyword. Instead, they map commercial intent across three distinct layers: broad statewide head terms like "New Jersey SEO company" and "NJ digital marketing," mid-tier county phrases such as "Bergen County HVAC repair" or "Middlesex County family law," and low-competition, high-urgency queries tied to specific towns and services.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            In North and Central Jersey, national lead aggregators like Angi, Thumbtack, and Yelp frequently dominate page one because local service businesses leave their on-page headings vague and their Google Business Profiles incomplete. By structuring clear service-plus-county landing pages, optimizing Core Web Vitals for mobile commuters, and earning genuine Garden State backlinks from chambers and local sponsorships, your owned website steadily displaces middlemen.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Equally important is how modern New Jersey buyers evaluate trust once they click. We integrate clear service guarantees, real project photography, transparent process breakdowns, and structured FAQPage schema—ensuring both human visitors and AI search engines recognize your company as an established New Jersey provider worth calling first.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Whether you serve residential homeowners in Bergen, Morris, and Monmouth Counties or run commercial B2B operations along the Route 1 and I-287 corridors, every monthly sprint focuses on measurable revenue indicators: Google Business Profile phone calls, direction requests, non-branded organic clicks, and Map Pack geo-grid expansion. You receive direct strategist communication, clear Search Console reporting, and 100% white-hat execution built to survive core algorithm updates.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            If your current agency is still copying and pasting identical paragraphs across dozens of New Jersey town pages or relying solely on paid clicks to keep your schedule full, transitioning to county-first local SEO will lower your acquisition cost and build lasting search equity across the Garden State.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            When you request a New Jersey SEO audit, we inspect your live Google Business Profile categories, compare your review velocity and citation accuracy against the top three Map Pack competitors in your target county, check Core Web Vitals on mobile, and identify immediate keyword gaps across North, Central, and South Jersey. You walk away with a clear, actionable 90-day roadmap showing exactly which technical fixes, county hub pages, and regional backlinks will generate the fastest return on investment for your business.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every deliverable is built for long-term stability under Google’s helpful content and spam guidelines—giving your team a reliable, owned source of exclusive Garden State leads month after month.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Whether your priority is dominating Bergen County home-service searches, capturing corporate B2B contracts in Middlesex and Somerset Counties, or expanding Map Pack calls along the Jersey Shore, our county-first approach turns regional search demand into predictable booked revenue without long-term lock-in contracts.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mt-6 text-xs">
            <div className="p-4 rounded-xl bg-[#121417] border border-stone-800">
              <div className="text-emerald-400 font-bold uppercase mb-1">High-Volume Anchors</div>
              <div className="text-stone-300">New Jersey SEO services, NJ local SEO company, Bergen &amp; Essex County commercial queries</div>
            </div>
            <div className="p-4 rounded-xl bg-[#121417] border border-stone-800">
              <div className="text-emerald-400 font-bold uppercase mb-1">Fast-Win Low Competition</div>
              <div className="text-stone-300">Town-modified emergency trades, specialty clinics, and B2B corridor services along Route 1 &amp; I-287</div>
            </div>
            <div className="p-4 rounded-xl bg-[#121417] border border-stone-800">
              <div className="text-emerald-400 font-bold uppercase mb-1">AI &amp; Voice Intent</div>
              <div className="text-stone-300">Comparison and "best rated near me" queries formatted for Google AI Overviews &amp; ChatGPT</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          New Jersey Local SEO Questions From Business Owners
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#181b20] border-stone-800' : 'bg-white border-stone-200'}`}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold">
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-emerald-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-emerald-600 to-teal-700 text-white text-center shadow-2xl">
          <PhoneCall className="w-10 h-10 mx-auto mb-4 text-emerald-200" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Build Lasting Organic Authority Across New Jersey
          </h2>
          <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto mb-8">
            Get a free county-by-county visibility audit showing where your New Jersey competitors outrank you—and the exact steps to win those calls.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-stone-950 font-bold hover:bg-stone-100 transition-all">
              Claim Your Free NJ SEO Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-usa" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-stone-950/30 hover:bg-stone-950/50 text-white font-semibold border border-white/25 transition-all">
              All USA Locations
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default NewJerseySEO;
