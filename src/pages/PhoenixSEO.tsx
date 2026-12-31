import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Layers,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sun,
  TrendingUp,
} from '../components/LocationIcons';

interface PhoenixSEOProps {
  theme?: 'light' | 'dark';
}

const PhoenixSEO: React.FC<PhoenixSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.localseoexpertpro.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'SEO Services in USA',
            item: 'https://www.localseoexpertpro.com/seo-services-in-usa',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'SEO Services in Phoenix, AZ',
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Phoenix, AZ',
        serviceType: 'Local SEO & Search Engine Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: {
          '@type': 'City',
          name: 'Phoenix',
          containedInPlace: {
            '@type': 'State',
            name: 'Arizona',
          },
        },
        provider: {
          '@type': 'ProfessionalService',
          name: 'Asikur Rahman Asik',
          url: 'https://www.localseoexpertpro.com/',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div
      className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${
        isDark ? 'bg-[#1a1311] text-stone-100' : 'bg-stone-50 text-stone-900'
      }`}
    >
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-orange-500/15 text-orange-400 border border-orange-500/30 mb-6">
          <Sun className="w-3.5 h-3.5" />
          Maricopa County &amp; Valley of the Sun Local Search Specialists
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Phoenix, AZ SEO Services That Turn Valley Searchers Into Booked Jobs
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-6 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              Greater Phoenix is one of the fastest-growing commercial markets in the United States, and customers from Downtown Phoenix to Scottsdale, Mesa, Tempe, and Chandler rely on Google Search and the Maps 3-Pack before they ever pick up the phone. If your business sits on page two or gets buried beneath national lead brokers, every high-intent query goes straight to a competitor.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              As a dedicated Phoenix SEO consultant, I build white-hat local search systems engineered around real Maricopa County buyer behavior—combining Google Business Profile optimization, technical website architecture, and regional Arizona authority so your brand earns consistent calls, form submissions, and compounding organic revenue.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all shadow-lg shadow-orange-500/20"
              >
                Request Your Free Phoenix SEO Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#phoenix-sprint"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${
                  isDark
                    ? 'border-stone-700 hover:border-orange-500/50 text-stone-200 bg-[#241b18]'
                    : 'border-stone-300 hover:border-orange-500 text-stone-800 bg-white'
                }`}
              >
                See Our 90-Day Roadmap
              </a>
            </div>
          </div>

          {/* Visual 1: Generated Phoenix SEO Dashboard */}
          <div className="lg:col-span-5">
            <div className={`rounded-2xl overflow-hidden border shadow-2xl ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}>
              <img
                src="/phx-seo-dashboard.jpg"
                alt="Phoenix AZ local SEO analytics dashboard showing Google Maps 3-Pack and organic traffic growth across Maricopa County"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 border-t border-stone-800/60 flex items-center justify-between text-xs text-stone-400">
                <span className="flex items-center gap-1.5 font-medium text-orange-400">
                  <BarChart3 className="w-4 h-4" />
                  Phoenix Map Pack &amp; Organic Telemetry
                </span>
                <span>Maricopa County, AZ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Greater Phoenix Needs a Valley-Wide Strategy */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#211815] border-stone-800/80' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Why Greater Phoenix Businesses Need a Valley-Wide Search Strategy
            </h2>
            <p className={`text-base leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Phoenix does not behave like a compact East Coast city. Spanning more than 500 square miles across interconnected suburbs—linked by I-10, I-17, Loop 101, Loop 202, and US-60—search intent shifts dramatically from one ZIP code to the next. A homeowner in Gilbert searching for emergency cooling repair has different proximity signals than a business executive in Biltmore looking for corporate counsel. Winning consistent visibility across the Valley requires an intentional architecture that connects your Google Business Profile, regional citations, and neighborhood-specific landing pages into one cohesive authority engine.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              <Compass className="w-7 h-7 text-orange-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Sprawling Proximity Signals</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Google’s local algorithm weighs distance, relevance, and prominence. Without structured corridor pages and strong domain authority, a single Phoenix office rarely ranks organically in neighboring Scottsdale, Chandler, or Peoria.
              </p>
            </div>
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              <PhoneCall className="w-7 h-7 text-orange-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Rising Cost-Per-Click Pressure</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                Rapid population growth has pulled national franchises and lead-generation aggregators into Maricopa County, driving paid ad clicks higher every quarter. Phoenix local SEO builds permanent organic shelf space that lowers your blended acquisition cost.
              </p>
            </div>
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              <Clock className="w-7 h-7 text-orange-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Seasonal &amp; Year-Round Demand</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                From intense summer home-service surges to winter visitor and relocation spikes, we align content calendars and technical SEO Phoenix improvements ahead of peak buyer demand so you capture traffic when budgets are ready to spend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Core Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Five Core Pillars of Our Phoenix Search &amp; Map Pack Execution
            </h2>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Sustainable rankings require every layer of your digital footprint to reinforce the same geographic and topical trust signals. Whether you need a complete rebuild or targeted small business SEO in Phoenix AZ, our methodology connects technical precision with persuasive local storytelling.
            </p>

            <div className="space-y-4">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`p-5 rounded-2xl border transition-all ${
                      isDark ? 'bg-[#241b18] border-stone-800 hover:border-orange-500/40' : 'bg-white border-stone-200 hover:border-orange-400'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-xl bg-orange-500/15 text-orange-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold mb-1.5">
                          0{idx + 1}. {pillar.title}
                        </h3>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual 2: Generated Valley Architecture + Visual 3: Bespoke SVG Signal Stack */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`rounded-2xl overflow-hidden border ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}>
              <img
                src="/phx-valley-architecture.jpg"
                alt="Greater Phoenix Valley of the Sun SEO architecture diagram connecting Downtown Phoenix, Scottsdale, Mesa, Tempe, and Chandler"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 text-xs text-stone-400 border-t border-stone-800/60">
                Hub-and-spoke Valley corridor architecture designed for clean internal PageRank flow.
              </div>
            </div>

            {/* Visual 3: Bespoke Phoenix Ranking Signal Stack SVG */}
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}>
              <div className="text-xs font-semibold uppercase tracking-wider text-orange-400 mb-3">
                Maricopa County Authority Stack
              </div>
              <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Phoenix SEO Signal Weights Diagram">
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

      {/* Visual 4: Phoenix Before vs. After Local Authority */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#211815] border-stone-800/80' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Phoenix Market Snapshot: Before vs. After Local Authority
            </h2>
            <p className={`text-base ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              What happens when a fragmented Maricopa County website transitions to structured Google Business Profile optimization, technical hygiene, and corridor-level content.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1311] border-red-900/40' : 'bg-red-50/40 border-red-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-red-400 mb-3">
                Before Phoenix SEO Optimization
              </div>
              <h3 className="text-xl font-bold mb-4">Invisible Outside a 2-Mile Radius</h3>
              <ul className={`space-y-2.5 text-sm ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                <li>• Ranking #14–#28 in Google Maps for core commercial service searches</li>
                <li>• One generic “Services” page trying to target all of Arizona</li>
                <li>• Slow mobile load times and unindexed location URLs</li>
                <li>• Inconsistent suite numbers and old phone numbers across directories</li>
                <li>• Heavy dependence on expensive Google Ads just to keep crews busy</li>
              </ul>
            </div>

            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1311] border-emerald-500/40' : 'bg-emerald-50/40 border-emerald-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                After 90–150 Days of Execution
              </div>
              <h3 className="text-xl font-bold mb-4">Top-3 Valley Map Pack &amp; Page-One Leads</h3>
              <ul className={`space-y-2.5 text-sm ${isDark ? 'text-stone-200' : 'text-stone-800'}`}>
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

      {/* Valley Coverage + Visual 5: Bespoke Maricopa Coverage Matrix */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Neighborhood, East Valley &amp; West Valley Coverage Across Maricopa County
          </h2>
          <p className={`text-base leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            Whether your customers live in Arcadia, book consultations in Old Town Scottsdale, or run facilities along the I-10 industrial corridor, our Maricopa County local SEO framework maps real geographic intent to pages that rank cleanly without duplicate-content penalties.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {valleyCorridors.map((corridor) => (
            <div
              key={corridor.zone}
              className={`p-6 rounded-2xl border ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}
            >
              <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                {corridor.zone}
              </div>
              <h3 className="text-lg font-bold mb-2">{corridor.areas}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                {corridor.focus}
              </p>
            </div>
          ))}
        </div>

        {/* Visual 5: Bespoke Maricopa Corridor Matrix */}
        <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold text-orange-400">
              Valley of the Sun Geo-Grid Expansion Targets
            </h3>
            <span className="text-xs text-stone-400">Loop 101 • Loop 202 • I-10 • I-17</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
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
              <div key={node.city} className="p-3 rounded-xl bg-[#1a1311] border border-stone-800">
                <div className="font-bold text-stone-100">{node.city}</div>
                <div className="text-orange-400 mt-1">{node.metric}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 90-Day Phoenix SEO Sprint */}
      <section id="phoenix-sprint" className={`py-14 border-y ${isDark ? 'bg-[#211815] border-stone-800/80' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              How Our 90-Day Phoenix SEO Sprint Builds Compounding Pipeline
            </h2>
            <p className={`text-base leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              You never have to guess what is being worked on each month. Every engagement follows a transparent three-phase sprint built to fix foundational bottlenecks first, then scale authority and conversions across Greater Phoenix.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {sprintPhases.map((step) => (
              <div
                key={step.phase}
                className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}
              >
                <div className="inline-block px-3 py-1 rounded-lg bg-orange-500/15 text-orange-400 text-xs font-bold mb-3">
                  {step.phase}
                </div>
                <h3 className="text-lg font-bold mb-4">{step.heading}</h3>
                <ul className={`space-y-3 text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Industries Across the Sun Corridor That Win With Organic Visibility
          </h2>
          <p className={`text-base leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            As an experienced Phoenix SEO company partner, I work with service providers and multi-location brands where one booked client justifies months of search investment. Rather than chasing empty traffic metrics, every page, schema block, and local link is built to attract high-intent buyers actively comparing providers across Maricopa County.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className={`p-6 rounded-2xl border ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}
            >
              <Building2 className="w-6 h-6 text-orange-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">{ind.name}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                {ind.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Transparent Reporting & Deliverables */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#211815] border-stone-800/80' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Transparent Reporting, Deliverables &amp; What Happens Every Month
            </h2>
            <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Vanity impressions do not pay payroll. Every monthly report ties Phoenix search rankings directly to phone calls, direction requests, website clicks, and qualified quote forms—so you always see the exact return on your SEO investment. You get full visibility into every technical ticket resolved, every piece of local content published, and every Maricopa County citation or editorial backlink earned on your behalf.
            </p>
            <div className="flex items-center gap-3 text-sm text-orange-400 font-semibold">
              <Award className="w-5 h-5" />
              <span>100% White-Hat • No Long-Term Lock-In Contracts • Direct Strategist Access</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className={`p-6 rounded-2xl border space-y-3 ${isDark ? 'bg-[#1a1311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              {deliverables.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                  <span className={isDark ? 'text-stone-200' : 'text-stone-800'}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Frequently Asked Questions About SEO Services in Phoenix, AZ
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#241b18] border-stone-800' : 'bg-white border-stone-200'}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-orange-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-orange-600 to-amber-700 text-white shadow-2xl text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Ready to Claim #1 Across Phoenix &amp; the Valley of the Sun?
          </h2>
          <p className="text-base sm:text-lg text-orange-100 max-w-2xl mx-auto mb-8">
            Get a custom breakdown of your current Maricopa County rankings, Google Business Profile gaps, and a clear 90-day roadmap to outrank your top local competitors.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-stone-950 font-bold hover:bg-stone-100 transition-all"
            >
              Claim Your Free Phoenix SEO Audit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/seo-services-in-usa"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-stone-950/30 hover:bg-stone-950/50 text-white font-semibold border border-white/25 transition-all"
            >
              Explore All USA Locations
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default PhoenixSEO;
