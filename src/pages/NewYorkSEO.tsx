import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Globe2,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
} from '../components/LocationIcons';

interface NewYorkSEOProps {
  theme?: 'light' | 'dark';
}

const NewYorkSEO: React.FC<NewYorkSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#0f1115] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/15 text-blue-400 border border-blue-500/30 mb-6">
          <MapPin className="w-3.5 h-3.5" />
          Five-Borough New York City Search &amp; Map Pack Strategy
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              SEO Services in New York Built for High-Stakes Five-Borough Competition
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Ranking a business in New York City means competing against venture-backed brands, multi-location chains, and aggregator directories fighting for every pixel of Google’s first page. Paid search clicks in NYC routinely cost \$40 to \$130+ per click—and vanish the second your daily budget caps out.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              My white-hat New York SEO services turn organic search and Google Maps into a durable acquisition channel. By uniting technical Core Web Vitals, five-borough entity architecture, regional digital PR, and AI search optimization, your company captures qualified local calls across Manhattan, Brooklyn, Queens, The Bronx, and Staten Island.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all shadow-lg shadow-blue-600/25"
              >
                Book Your Free NYC SEO Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/seo-results"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${
                  isDark ? 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-blue-500/50' : 'border-slate-300 bg-white text-slate-800 hover:border-blue-500'
                }`}
              >
                View Before &amp; After Proof
              </Link>
            </div>
          </div>

          {/* Visual 1: NY Skyline Dashboard */}
          <div className="lg:col-span-5">
            <div className={`rounded-2xl overflow-hidden border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <img
                src="/ny-seo-skyline-dashboard.jpg"
                alt="New York City local SEO analytics dashboard showing Google Maps 3-Pack and organic call growth"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 text-xs text-slate-400 flex items-center justify-between border-t border-slate-800/70">
                <span className="text-blue-400 font-semibold flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4" /> NYC Organic &amp; Map Pack Telemetry
                </span>
                <span>5 Boroughs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #1 */}
      <section className={`py-14 border-y ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Competing in the World’s Most Crowded Search Market Without Burning Ad Spend
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Most New York companies start with Google Ads because they need immediate pipeline, only to discover that rising cost-per-click rates and click fraud quickly erode margins. In legal, medical, home services, and B2B consulting, NYC auctions routinely punish small and mid-sized advertisers who cannot outbid national aggregators every single day. Meanwhile, top-ranking organic listings and the Google Maps 3-Pack capture the majority of high-trust clicks from New Yorkers who deliberately skip sponsored results.
            </p>
            <p className={`text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Effective New York local SEO balances quick-win, low-competition neighborhood terms with long-term authority building for high-volume NYC commercial keywords. Instead of renting visibility month to month, every optimized service page, regional citation, and editorial backlink compounds your domain’s equity. Over six to twelve months, your cost per qualified lead drops steadily while inbound call volume continues even if you pause paid campaigns.
            </p>
          </div>

          {/* Visual 2: Bespoke NYC CPC vs Organic ROI SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3">
                NYC Acquisition Cost: Paid Ads vs. Organic SEO
              </div>
              <svg viewBox="0 0 420 200" className="w-full h-auto" role="img" aria-label="NYC Paid Ads vs Organic SEO Cost Curve">
                <rect x="0" y="0" width="420" height="200" rx="12" fill="#090d16" />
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
        </div>
      </section>

      {/* H2 #2: Borough Signals */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Five-Borough Search Signals: How NYC Intent Splits Across Micro-Markets
          </h2>
          <p className={`text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            A searcher in Tribeca types and evaluates results differently from a homeowner in Bayside or a warehouse manager in Hunts Point. Treating New York City as a single uniform keyword bucket leaves massive local intent untapped.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {boroughSignals.map((item) => (
            <div key={item.borough} className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1.5">{item.profile}</div>
              <h3 className="text-xl font-bold mb-2">{item.borough}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #3: Technical, E-E-A-T & Digital PR + Visual 3 */}
      <section className={`py-14 border-y ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Inside Our NYC Technical, E-E-A-T &amp; Digital PR Execution
            </h2>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Top-ranking New York agencies and service brands win because their technical foundation, local Google Business Profile signals, and regional backlinks reinforce one another cleanly.
            </p>
            <div className="space-y-4">
              {executionPillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base sm:text-lg mb-1">{p.title}</h3>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{p.copy}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            {/* Visual 3: NY Growth Blueprint JPG */}
            <div className={`rounded-2xl overflow-hidden border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
              <img
                src="/ny-seo-growth-blueprint.jpg"
                alt="New York SEO architecture blueprint connecting technical SEO, borough hubs, and digital PR"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 text-xs text-slate-400 border-t border-slate-800/70">
                Hub-and-spoke NYC SEO blueprint uniting technical speed, borough pages, and PR authority.
              </div>
            </div>

            {/* Visual 4: NY Local Citation Trust JPG */}
            <div className={`rounded-2xl overflow-hidden border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
              <img
                src="/ny-local-citation-trust.jpg"
                alt="New York local citation consistency and verified NAP trust metrics across directories"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 text-xs text-slate-400 border-t border-slate-800/70">
                Suite-accurate NAP synchronization across NYC business directories and map aggregators.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #4: Before vs After + Visual 5 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Before vs. After: Fixing NYC Visibility Bottlenecks
          </h2>
          <p className={`text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            How resolving technical crawl traps, thin location copy, and citation mismatches transforms New York organic lead flow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-900/70 border-red-900/40' : 'bg-red-50/40 border-red-200'}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">Common NYC Starting Point</div>
            <h3 className="text-xl font-bold mb-3">Stuck on Page 3 Beneath Aggregators</h3>
            <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <li>• One generic “NYC Services” page competing against itself across boroughs</li>
              <li>• Unverified or conflicting suite numbers across Yelp, BBB, and Apple Maps</li>
              <li>• Heavy page scripts hurting mobile Core Web Vitals on subway commutes</li>
              <li>• Zero structured schema or answer-ready sections for AI search engines</li>
            </ul>
          </div>
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-900/70 border-emerald-500/40' : 'bg-emerald-50/40 border-emerald-200'}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">Post-Optimization State</div>
            <h3 className="text-xl font-bold mb-3">Top-3 Map Pack &amp; High-Intent Organic Calls</h3>
            <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              <li>• Distinct, authoritative landing pages mapped to high-intent NYC buyer queries</li>
              <li>• 98%+ NAP accuracy and steady review velocity reinforcing Map Pack trust</li>
              <li>• Sub-2-second mobile load times with validated Service and FAQPage schema</li>
              <li>• Direct brand mentions in Google AI Overviews and generative answer engines</li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2 #5: Month-by-Month Momentum */}
      <section className={`py-14 border-y ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Month-by-Month Momentum Across New York City SERPs
            </h2>
            <p className={`text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Every campaign follows a transparent, milestone-driven sequence engineered for steady, penalty-free gains in New York’s toughest search verticals.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {milestones.map((m) => (
              <div key={m.window} className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <h3 className="text-lg font-bold text-blue-400 mb-4">{m.window}</h3>
                <ul className={`space-y-3 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {m.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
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
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            New York Industries Turning Organic Visibility Into Exclusive Inbound Calls
          </h2>
          <p className={`text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Whether you sell high-ticket B2B engagements in Midtown or emergency residential services in Queens, organic search delivers prospects who are ready to hire now.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nycIndustries.map((ind) => (
            <div key={ind.sector} className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
              <Building2 className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">{ind.sector}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{ind.angle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #7: AI Search / GEO + Visual 6 */}
      <section className={`py-14 border-y ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 mb-3">
              <Bot className="w-4 h-4" /> AEO &amp; Generative Engine Optimization (GEO)
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Getting Cited in Google AI Overviews, ChatGPT &amp; Perplexity for NYC Queries
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              New York buyers increasingly ask AI assistants for shortlist recommendations—such as “who is the best local SEO consultant in New York” or “top rated dental clinic near Midtown.” Traditional keyword stuffing fails here; answer engines synthesize structured facts, third-party consensus, and clear entity relationships before surfacing a business name.
            </p>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              We structure your service pages with concise answer blocks, verified schema graphs, and authoritative NYC citations so both Google’s traditional index and modern AI search systems surface your business with confidence.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              When your brand entity is reinforced across the New York Chamber, Better Business Bureau, industry directories, and clean on-site Service schema, AI Overviews and chat-based search tools treat your company as a primary local authority rather than an unverified listing.
            </p>
          </div>

          {/* Visual 6: Bespoke AI Search Readiness Matrix */}
          <div className="lg:col-span-6">
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">NYC AI &amp; Organic Readiness Signals</span>
                <Search className="w-4 h-4 text-blue-400" />
              </div>
              <div className="space-y-3 text-xs sm:text-sm">
                {[
                  { label: 'Entity & Schema Precision (JSON-LD)', score: '98%' },
                  { label: 'Borough-Specific Intent Coverage', score: '95%' },
                  { label: 'NYC Citation & Third-Party Consensus', score: '94%' },
                  { label: 'Answer-First GEO Content Clarity', score: '97%' },
                ].map((row) => (
                  <div key={row.label} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-200 font-medium">{row.label}</span>
                    <span className="text-emerald-400 font-bold">{row.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #8: Keyword Balance */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            How We Balance High-Volume NYC Head Terms With Fast-Win Borough Keywords
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Going after "New York SEO company" or "NYC personal injury lawyer" on day one without supporting topical depth is a common reason campaigns stall. Top-ranking NYC domains pair high-volume metro terms with dozens of lower-competition, high-intent neighborhood and specialty phrases—such as "Midtown corporate tax advisor," "Park Slope pediatric dentist," or "Long Island City commercial mover."
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            As those targeted borough and niche pages earn clicks, dwell time, and local backlinks, they pass authority upward to your primary New York service hubs. That two-tier strategy generates qualified calls in the first 60 to 90 days while building the domain strength required to win the most competitive five-borough search terms.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Every piece of New York content is written from scratch for human decision-makers—never spun from templates—and verified against Google Search Console impression data, local competitor benchmarks, and AI search citation clarity so your visibility compounds safely year-round.
          </p>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Answers to Common Questions About Hiring a New York SEO Specialist
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold"
                >
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-blue-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-center shadow-2xl">
          <Award className="w-10 h-10 mx-auto mb-4 text-blue-200" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Claim Top-3 NYC Search &amp; Map Pack Visibility
          </h2>
          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Request a tailored New York City audit covering your technical health, Google Business Profile gaps, and a clear roadmap to outrank your top borough competitors.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-100 transition-all">
              Get Your Free NYC SEO Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-usa" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-950/30 hover:bg-slate-950/50 text-white font-semibold border border-white/25 transition-all">
              Explore All USA Locations
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default NewYorkSEO;
