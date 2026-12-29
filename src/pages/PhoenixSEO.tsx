import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
  Search,
  BarChart3,
  Layers,
  Building2,
  ChevronDown,
  PhoneCall,
  Sparkles,
  Compass,
  Award,
} from 'lucide-react';

interface PhoenixSEOProps {
  theme: 'dark' | 'light';
}

const PhoenixSEO: React.FC<PhoenixSEOProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    const pageTitle = 'SEO Services in Phoenix AZ | Rank #1 on Google Maps';
    const pageDescription =
      'Grow local leads with white-hat SEO services in Phoenix AZ. Rank #1 in Google Maps 3-Pack and organic search across Scottsdale, Mesa, Chandler, and Tempe.';
    const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-phoenix-az';

    document.title = pageTitle;

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMetaTag('name', 'description', pageDescription);
    setMetaTag(
      'name',
      'keywords',
      'SEO services Phoenix AZ, Phoenix SEO company, Phoenix local SEO, SEO consultant Phoenix, Scottsdale SEO, Mesa local SEO, Chandler SEO, Tempe SEO, Google Business Profile Phoenix'
    );
    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', pageDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', 'website');

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const schemaData = {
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
              name: 'Locations',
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
          serviceType: 'Local Search Engine Optimization & Google Business Profile Management',
          description: pageDescription,
          url: canonicalUrl,
          areaServed: [
            { '@type': 'City', name: 'Phoenix', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Scottsdale', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Mesa', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Chandler', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Gilbert', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Tempe', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Glendale', addressRegion: 'AZ' },
            { '@type': 'City', name: 'Peoria', addressRegion: 'AZ' },
          ],
          provider: {
            '@type': 'Person',
            name: 'Asikur Rahman Asik',
            email: 'asikurrahmana608@gmail.com',
            url: 'https://www.localseoexpertpro.com',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How long does local SEO take to show results in Phoenix, AZ?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Most Phoenix businesses see measurable movement in Google Business Profile calls and Map Pack impressions within 45 to 60 days, while competitive organic rankings across Scottsdale, Mesa, and Chandler typically compound between months three and six.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can one Phoenix SEO campaign rank my business in Scottsdale, Mesa, and Tempe too?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. By combining a primary Phoenix Google Business Profile strategy with dedicated East Valley and West Valley city landing pages, local schema markup, and Maricopa County citations, your website can capture search demand across neighboring Valley cities without diluting your main office authority.',
              },
            },
            {
              '@type': 'Question',
              name: 'What makes a Phoenix SEO company different from a generic national agency?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Phoenix search behavior spans sprawling metro corridors, seasonal winter-resident spikes, and intense competition in home services, healthcare, and legal verticals. A dedicated Phoenix local SEO strategy accounts for neighborhood proximity, Spanish-English bilingual queries where relevant, and Valley-specific Map Pack grid tracking.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need a physical office in every Valley city to rank there?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You only need a verified physical address for your primary Google Business Profile to rank well in Maps near that hub. To win organic search results in Gilbert, Chandler, Glendale, or Peoria, you use locally tailored service-area pages backed by real project proof and regional backlinks.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do you measure ROI from SEO services in Phoenix AZ?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Every campaign tracks Google Business Profile phone calls, direction requests, website form submissions, organic traffic to commercial pages, and 5x5 or 7x7 local map grid positions across Phoenix zip codes rather than vanity keyword counts.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are your Phoenix SEO methods compliant with Google spam policies?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Every deliverable follows white-hat Google Search Essentials and Google Business Profile guidelines—no keyword-stuffed business names, no fake review schemes, and no automated doorway pages.',
              },
            },
          ],
        },
      ],
    };

    let script = document.getElementById('phoenix-seo-schema') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'phoenix-seo-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(schemaData);

    return () => {
      const existingScript = document.getElementById('phoenix-seo-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  const surfaceCard = isDark
    ? 'bg-[#1c1412] border border-[#fb923c]/20 text-stone-100'
    : 'bg-white border border-orange-200/80 text-stone-900 shadow-sm';

  const mutedText = isDark ? 'text-stone-300' : 'text-stone-600';
  const subtleBadge = isDark
    ? 'bg-[#fb923c]/15 text-[#fb923c] border border-[#fb923c]/30'
    : 'bg-orange-50 text-orange-700 border border-orange-200';

  const pillars = [
    {
      number: '01',
      title: 'Pillar 1: Google Business Profile & Map Pack Dominance',
      icon: MapPin,
      summary:
        'Your Google Business Profile is often the first and only impression a Phoenix homeowner or commercial buyer sees before dialing. We audit primary and secondary categories, build out service catalogs with natural Valley phrasing, optimize geo-relevant photo cadence, and structure review-generation workflows that mention real neighborhoods like Arcadia, Biltmore, and Ahwatukee.',
      outcomes: [
        'Accurate category & attribute alignment for Phoenix search intent',
        'Weekly GBP updates and Q&A seeding that convert mobile callers',
        'Zip-code level Map Pack grid tracking across Maricopa County',
      ],
    },
    {
      number: '02',
      title: 'Pillar 2: Multi-City & Neighborhood Service Page Engineering',
      icon: Layers,
      summary:
        'Phoenix is not a single compact downtown—it is an interconnected metro stretching from Anthem and Deer Valley down to Chandler and Gilbert. Copy-pasting the same template with a swapped city name triggers thin-content filters. Instead, we build distinct, locally grounded pages tailored to East Valley, West Valley, Scottsdale, and Central Phoenix buyer expectations.',
      outcomes: [
        'Unique city landing pages for Scottsdale, Mesa, Chandler, and Tempe',
        'Internal linking hubs connecting core services to Valley sub-markets',
        'Conversion-first layouts with clear phone and quote CTAs',
      ],
    },
    {
      number: '03',
      title: 'Pillar 3: Technical Core Web Vitals & Schema Markup',
      icon: Search,
      summary:
        'Over 70% of urgent local searches in the Valley—whether for emergency AC repair in July or a personal injury consultation—happen on mobile devices. Slow scripts, broken canonicals, and unindexed service pages silently bleed leads to faster competitors. We clean crawl bloat, tighten Core Web Vitals, and deploy validated LocalBusiness, Service, and FAQPage JSON-LD.',
      outcomes: [
        'Sub-2.5s mobile Largest Contentful Paint and clean crawl architecture',
        'Rich structured data connecting your brand to Maricopa County entities',
        'Zero duplicate-title, redirect-chain, or orphan-page bottlenecks',
      ],
    },
    {
      number: '04',
      title: 'Pillar 4: Maricopa County Authority & Local Link Acquisition',
      icon: Award,
      summary:
        'When two Phoenix SEO campaigns have clean websites and active profiles, Google breaks the tie using local trust signals. We clean inconsistent Name-Address-Phone citations across major aggregators and pursue authentic links from Greater Phoenix chambers, trade associations, regional sponsorships, and local business publications.',
      outcomes: [
        'Consistent NAP citations across 50+ high-trust US & Arizona directories',
        'Outreach to Phoenix-area chambers, industry groups, and local media',
        'Zero toxic link networks or risky automated PBN placements',
      ],
    },
  ];

  const cadenceSteps = [
    {
      phase: 'Days 1–30',
      heading: 'Forensic Audit, Tracking & Valley Baseline',
      detail:
        'We benchmark your current Phoenix Map Pack grid, audit every technical crawl issue, map commercial keywords to existing or missing URLs, and connect call-tracking and form attribution so every lead is measurable from day one.',
    },
    {
      phase: 'Days 31–60',
      heading: 'On-Page Rebuild, GBP Overhaul & Citation Cleanup',
      detail:
        'High-priority service pages are rewritten for user intent, schema markup is deployed, Google Business Profile categories and service menus are expanded, and conflicting directory listings across Maricopa County are suppressed or corrected.',
    },
    {
      phase: 'Days 61–90',
      heading: 'East & West Valley Expansion & Local Authority',
      detail:
        'Dedicated pages for Scottsdale, Mesa, Chandler, Gilbert, and Glendale go live alongside local link outreach and structured review velocity, pushing your brand into top Map Pack and Page 1 organic positions.',
    },
    {
      phase: 'Month 4+',
      heading: 'Compounding Market Share & Conversion Tuning',
      detail:
        'We double down on the highest-converting search terms, refresh seasonal campaigns ahead of summer heat peaks and winter visitor surges, and refine page conversion rates to lower your cost per booked job.',
    },
  ];

  const valleySubMarkets = [
    {
      corridor: 'Central & North Phoenix',
      cities: 'Downtown Phoenix, Midtown, Biltmore, Arcadia, Paradise Valley, Deer Valley, Desert Ridge',
      focus: 'High-competition commercial terms, B2B services, medical practices, and luxury home remodeling.',
    },
    {
      corridor: 'East Valley',
      cities: 'Scottsdale, Tempe, Mesa, Chandler, Gilbert, Queen Creek',
      focus: 'Dense residential & tech-corridor demand requiring neighborhood-specific landing pages and strong review velocity.',
    },
    {
      corridor: 'West Valley',
      cities: 'Glendale, Peoria, Surprise, Goodyear, Avondale, Buckeye',
      focus: 'Fast-growing suburban housing corridors where early local SEO investment captures dominant Map Pack share quickly.',
    },
    {
      corridor: 'South & Airport Corridor',
      cities: 'Ahwatukee, South Mountain, Sky Harbor Logistics & Industrial Zone',
      focus: 'Commercial contractors, fleet services, logistics providers, and multi-location service fleets.',
    },
  ];

  const industries = [
    {
      name: 'HVAC, Plumbing & Roofing',
      note: 'Extreme desert summer temperatures turn AC and roof failures into immediate high-intent mobile searches where Map Pack position #1–#3 wins the call.',
    },
    {
      name: 'Dental, MedSpa & Healthcare',
      note: 'Patients searching in Scottsdale, Arcadia, and Chandler compare reviews, proximity, and insurance-specific service pages before booking.',
    },
    {
      name: 'Personal Injury & Family Law',
      note: 'High-value legal keywords in Phoenix require airtight E-E-A-T signals, attorney bio schema, and authoritative local backlinks.',
    },
    {
      name: 'Moving, Solar & Home Remodeling',
      note: 'With steady migration into Maricopa County, movers, solar installers, and remodelers rely on organic search to beat rising PPC click costs.',
    },
    {
      name: 'Real Estate & Property Management',
      note: 'Hyper-local neighborhood guides and investor-focused service pages capture both relocating buyers and Valley landlords.',
    },
    {
      name: 'B2B, Commercial & Industrial',
      note: 'Manufacturing, logistics, and IT providers near Sky Harbor and the West Valley use technical SEO to capture regional RFPs.',
    },
  ];

  const faqs = [
    {
      q: 'How long does local SEO take to show results in Phoenix, AZ?',
      a: 'Most Phoenix businesses see measurable movement in Google Business Profile calls and Map Pack impressions within 45 to 60 days. Competitive organic rankings across Scottsdale, Mesa, and Chandler typically compound between months three and six depending on your domain history and competition.',
    },
    {
      q: 'Can one Phoenix SEO campaign rank my business in Scottsdale, Mesa, and Tempe too?',
      a: 'Yes. By pairing a well-optimized primary Phoenix Google Business Profile with dedicated East Valley and West Valley city landing pages, local schema markup, and Maricopa County citations, your website can capture high-intent searches across neighboring cities without diluting your main office authority.',
    },
    {
      q: 'What makes a Phoenix SEO company different from a generic national agency?',
      a: 'Phoenix search behavior spans huge geographic corridors, seasonal snowbird demand spikes, and intense competition in home services, healthcare, and legal verticals. A tailored Phoenix local SEO strategy accounts for zip-code proximity, Valley-specific Map Pack grid tracking, and real regional context.',
    },
    {
      q: 'Do I need a physical office in every Valley city to rank there?',
      a: 'You only need a verified physical address for your primary Google Business Profile to rank strongly in Maps near that hub. To win organic search results in Gilbert, Chandler, Glendale, or Peoria, you use locally grounded service-area pages supported by real project proof and regional backlinks.',
    },
    {
      q: 'How do you measure ROI from SEO services in Phoenix AZ?',
      a: 'Every campaign tracks Google Business Profile phone calls, direction requests, website quote forms, organic traffic to revenue-generating pages, and local map grid rankings across Phoenix zip codes—never vanity metrics.',
    },
    {
      q: 'Are your Phoenix SEO methods compliant with Google spam policies?',
      a: 'Completely. Every deliverable follows white-hat Google Search Essentials and Google Business Profile rules—no keyword-stuffed business names, no fake reviews, and no doorway pages.',
    },
  ];

  return (
    <div
      className={`min-h-screen pt-24 pb-20 transition-colors duration-300 ${
        isDark ? 'bg-[#120d0c] text-stone-100' : 'bg-[#fffaf6] text-stone-900'
      }`}
    >
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium">
          <Link to="/" className={`${mutedText} hover:text-[#fb923c] transition-colors`}>
            Home
          </Link>
          <span className={mutedText}>/</span>
          <Link
            to="/seo-services-in-usa"
            className={`${mutedText} hover:text-[#fb923c] transition-colors`}
          >
            SEO Services in USA
          </Link>
          <span className={mutedText}>/</span>
          <span className="text-[#fb923c]">Phoenix, AZ</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide ${subtleBadge}`}>
              <Compass className="w-3.5 h-3.5" />
              VALLEY OF THE SUN LOCAL SEARCH GROWTH
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              SEO Services in Phoenix, AZ Built for Valley-Wide Lead Capture
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed ${mutedText}`}>
              Metro Phoenix is one of the fastest-growing commercial markets in the United States,
              and paid ad clicks across Maricopa County get more expensive every quarter. If your
              business is buried below position three in the Google Map Pack or absent from organic
              search in Scottsdale, Mesa, Chandler, or the West Valley, ready-to-buy customers are
              calling your competitors instead.
            </p>

            <p className={`text-base leading-relaxed ${mutedText}`}>
              As a dedicated{' '}
              <strong className={isDark ? 'text-white' : 'text-stone-900'}>
                SEO consultant in Phoenix
              </strong>
              , I build white-hat local SEO systems that turn Google Maps and organic search into
              a steady, compounding source of qualified phone calls and quote requests.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#fb923c] hover:bg-orange-500 text-stone-950 font-bold text-sm transition-all shadow-lg shadow-orange-500/20"
              >
                Request Free Phoenix SEO Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#phoenix-pillars"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all ${
                  isDark
                    ? 'border-[#fb923c]/30 text-stone-200 hover:bg-[#1c1412]'
                    : 'border-stone-300 text-stone-800 hover:bg-orange-50'
                }`}
              >
                Explore 4-Pillar Strategy
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className={`rounded-2xl overflow-hidden ${surfaceCard} p-3`}>
              <img
                src="/phoenix-seo-dashboard.jpg"
                alt="Phoenix AZ local SEO analytics dashboard showing Google Maps 3-Pack and organic call growth"
                className="w-full h-auto rounded-xl object-cover"
              />
              <div className="px-2 pt-3 pb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#fb923c]">Phoenix Map Pack & Organic Tracker</span>
                <span className={mutedText}>Maricopa County Grid</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Why Phoenix Search Behavior Rewards Hyper-Local Relevance */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={`rounded-3xl p-8 sm:p-10 ${surfaceCard}`}>
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
              Local Market Reality
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-4">
              Why Phoenix Search Behavior Rewards Hyper-Local Relevance
            </h2>
            <p className={`leading-relaxed ${mutedText}`}>
              Greater Phoenix covers more than 500 square miles of distinct neighborhoods, freeway
              corridors, and incorporated suburbs. A homeowner in North Scottsdale does not search
              or evaluate service providers the same way a facilities manager near Sky Harbor or a
              family in Gilbert does. Generic national templates fail here because Google’s local
              algorithm weighs proximity, neighborhood relevance, and regional trust signals heavily.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#140e0d] border-[#fb923c]/15' : 'bg-orange-50/60 border-orange-200/70'}`}>
              <TrendingUp className="w-6 h-6 text-[#fb923c] mb-3" />
              <h3 className="font-bold text-lg mb-2">Rapid In-Migration & New Demand</h3>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                Tens of thousands of new residents and businesses relocate to Maricopa County every
                year. Newcomers have no ingrained word-of-mouth referrals—they open Google Maps first
                for contractors, doctors, movers, and attorneys.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#140e0d] border-[#fb923c]/15' : 'bg-orange-50/60 border-orange-200/70'}`}>
              <Sparkles className="w-6 h-6 text-[#fb923c] mb-3" />
              <h3 className="font-bold text-lg mb-2">Extreme Seasonal Search Swings</h3>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                From 115°F summer emergency service spikes to winter visitor population surges
                between November and April, a smart{' '}
                <strong className={isDark ? 'text-stone-100' : 'text-stone-900'}>
                  Phoenix local SEO
                </strong>{' '}
                plan prepares content and GBP updates before demand peaks.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-[#140e0d] border-[#fb923c]/15' : 'bg-orange-50/60 border-orange-200/70'}`}>
              <ShieldCheck className="w-6 h-6 text-[#fb923c] mb-3" />
              <h3 className="font-bold text-lg mb-2">Escaping Rising Google Ads CPCs</h3>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                In competitive Phoenix verticals, single clicks on paid search routinely cost \$25
                to \$120+. Organic rankings and Map Pack authority lower your blended customer
                acquisition cost month after month without paying per click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 4-Pillar Valley Visibility Architecture + Visual #2 */}
      <section id="phoenix-pillars" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
              Execution Blueprint
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-4">
              Valley of the Sun Visibility Architecture: Four Connected Pillars
            </h2>
            <p className={`leading-relaxed ${mutedText}`}>
              Sustainable rankings never come from a single tweak. A dependable{' '}
              <strong className={isDark ? 'text-white' : 'text-stone-900'}>
                Phoenix SEO company
              </strong>{' '}
              connects your Google Business Profile, technical site speed, city-level landing pages,
              and local authority into one unified growth engine.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className={`rounded-2xl overflow-hidden ${surfaceCard} p-3`}>
              <img
                src="/phoenix-valley-architecture.jpg"
                alt="Valley of the Sun SEO architecture diagram connecting Phoenix, Scottsdale, Mesa, Chandler, and Tempe"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.number} className={`rounded-2xl p-7 ${surfaceCard}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#fb923c]/15 text-[#fb923c]">
                    PILLAR {pillar.number}
                  </span>
                  <Icon className="w-5 h-5 text-[#10b981]" />
                </div>
                <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                <p className={`text-sm leading-relaxed mb-5 ${mutedText}`}>{pillar.summary}</p>
                <ul className="space-y-2">
                  {pillar.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Before vs. After Phoenix SEO Comparison (Custom #1c1412 UI Visual) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
            Measurable Transformation
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-3">
            Before vs. After: Measuring Phoenix Organic & Map Pack Growth
          </h2>
          <p className={`max-w-3xl leading-relaxed ${mutedText}`}>
            When local businesses invest in structured{' '}
            <strong className={isDark ? 'text-white' : 'text-stone-900'}>
              SEO services in Phoenix AZ
            </strong>
            , the goal is never abstract traffic spikes—it is owning top-3 visibility across high-margin
            zip codes and turning impressions into booked calls.
          </p>
        </div>

        {/* Custom Warm Desert-Terracotta UI Visual #3 */}
        <div className="rounded-3xl bg-[#1c1412] border border-[#fb923c]/25 p-6 sm:p-8 text-stone-100 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-800">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#fb923c] font-semibold">
                Phoenix Local Search Benchmark
              </p>
              <h3 className="text-xl font-bold mt-1">
                90–120 Day Visibility & Call Conversion Shift
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30">
              White-Hat Verified Trajectory
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="rounded-2xl bg-[#140e0d] border border-stone-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Before Optimization (Day 0)
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded bg-stone-800 text-stone-300">
                  Unoptimized Baseline
                </span>
              </div>
              <ul className="space-y-3 text-sm text-stone-300">
                <li className="flex justify-between border-b border-stone-800/80 pb-2">
                  <span>Map Pack Avg Position (Phoenix Metro)</span>
                  <span className="font-mono text-rose-400">#11 – #18</span>
                </li>
                <li className="flex justify-between border-b border-stone-800/80 pb-2">
                  <span>East & West Valley City Pages</span>
                  <span className="font-mono text-rose-400">0–1 Generic Page</span>
                </li>
                <li className="flex justify-between border-b border-stone-800/80 pb-2">
                  <span>NAP Citation Consistency</span>
                  <span className="font-mono text-amber-400">54% Conflicting</span>
                </li>
                <li className="flex justify-between">
                  <span>Monthly Organic & Map Call Share</span>
                  <span className="font-mono text-stone-400">Heavy Paid Ads Reliance</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#161e1a] border border-[#10b981]/30 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#10b981]">
                  After Phoenix SEO Execution (Month 4+)
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded bg-[#10b981]/20 text-[#10b981]">
                  Map Pack 3-Pack
                </span>
              </div>
              <ul className="space-y-3 text-sm text-stone-200">
                <li className="flex justify-between border-b border-stone-800 pb-2">
                  <span>Map Pack Avg Position (Core Radius)</span>
                  <span className="font-mono font-bold text-[#10b981]">#1 – #3</span>
                </li>
                <li className="flex justify-between border-b border-stone-800 pb-2">
                  <span>East & West Valley City Pages</span>
                  <span className="font-mono font-bold text-[#10b981]">6–10 Unique Hubs</span>
                </li>
                <li className="flex justify-between border-b border-stone-800 pb-2">
                  <span>NAP Citation Consistency</span>
                  <span className="font-mono font-bold text-[#10b981]">98%+ Synced</span>
                </li>
                <li className="flex justify-between">
                  <span>Monthly Organic & Map Call Share</span>
                  <span className="font-mono font-bold text-[#fb923c]">Compounding Inbound</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Monthly Execution Cadence + Custom #1c1412 SVG Visual #4 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            {/* Custom SVG Desert Growth Roadmap Visual #4 */}
            <div className="rounded-3xl bg-[#1c1412] border border-[#fb923c]/25 p-6 text-stone-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
                  Valley Growth Trajectory
                </span>
                <BarChart3 className="w-4 h-4 text-[#10b981]" />
              </div>
              <svg
                viewBox="0 0 360 220"
                className="w-full h-auto"
                role="img"
                aria-label="Phoenix SEO 4-stage ranking and call velocity curve"
              >
                <defs>
                  <linearGradient id="phxAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb923c" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <line x1="28" y1="180" x2="340" y2="180" stroke="#44403c" strokeWidth="1" />
                <line x1="28" y1="130" x2="340" y2="130" stroke="#292524" strokeDasharray="4 4" strokeWidth="1" />
                <line x1="28" y1="80" x2="340" y2="80" stroke="#292524" strokeDasharray="4 4" strokeWidth="1" />
                <line x1="28" y1="30" x2="340" y2="30" stroke="#292524" strokeDasharray="4 4" strokeWidth="1" />
                <path
                  d="M28 168 C90 158, 130 132, 185 102 C240 72, 285 45, 336 32 L336 180 L28 180 Z"
                  fill="url(#phxAreaGrad)"
                />
                <path
                  d="M28 168 C90 158, 130 132, 185 102 C240 72, 285 45, 336 32"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="168" r="5" fill="#fb923c" />
                <circle cx="130" cy="134" r="5" fill="#fb923c" />
                <circle cx="235" cy="76" r="5" fill="#10b981" />
                <circle cx="336" cy="32" r="6" fill="#10b981" />
                <text x="20" y="200" fill="#a8a29e" fontSize="10">M1 Audit</text>
                <text x="108" y="200" fill="#a8a29e" fontSize="10">M2 GBP</text>
                <text x="210" y="200" fill="#a8a29e" fontSize="10">M3 Valley</text>
                <text x="304" y="200" fill="#10b981" fontSize="10" fontWeight="bold">M4+ Scale</text>
              </svg>
              <p className="text-xs text-stone-400 mt-3">
                Transparent monthly milestones replace vague retainer checklists—every deliverable
                ties directly to rankings, calls, or conversion rate.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
              Transparent Retainer Structure
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-6">
              What a Phoenix SEO Company Should Deliver Every Month
            </h2>
            <div className="space-y-4">
              {cadenceSteps.map((step) => (
                <div key={step.phase} className={`rounded-2xl p-5 ${surfaceCard}`}>
                  <div className="flex flex-wrap items-center gap-3 mb-1.5">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#fb923c]/15 text-[#fb923c]">
                      {step.phase}
                    </span>
                    <h3 className="font-bold text-base">{step.heading}</h3>
                  </div>
                  <p className={`text-sm leading-relaxed ${mutedText}`}>{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Maricopa County Sub-Markets + Custom #1c1412 Coverage Matrix Visual #5 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
            Regional Reach
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-3">
            Phoenix & Maricopa County Sub-Markets We Serve
          </h2>
          <p className={`max-w-3xl leading-relaxed ${mutedText}`}>
            Whether your crews dispatch from Central Phoenix or your clinic serves families across
            Scottsdale, Mesa, Chandler, and Tempe, we structure your site architecture so each
            corridor builds topical authority instead of competing against itself.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {valleySubMarkets.map((market) => (
              <div key={market.corridor} className={`rounded-2xl p-5 ${surfaceCard}`}>
                <h3 className="font-bold text-base text-[#fb923c] mb-2">{market.corridor}</h3>
                <p className="text-xs font-semibold mb-2">{market.cities}</p>
                <p className={`text-xs leading-relaxed ${mutedText}`}>{market.focus}</p>
              </div>
            ))}
          </div>

          {/* Custom #1c1412 Sub-Market Signal Matrix Visual #5 */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1c1412] border border-[#fb923c]/25 p-6 text-stone-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
                  Valley Coverage Matrix
                </span>
                <Building2 className="w-4 h-4 text-[#10b981]" />
              </div>
              <h3 className="text-lg font-bold mb-4">
                Multi-City Signal Alignment Without Keyword Cannibalization
              </h3>
              <div className="space-y-3 text-xs">
                {[
                  { city: 'Phoenix (Primary Hub)', signal: 'GBP + Core Service Silos', pct: '100%' },
                  { city: 'Scottsdale & Paradise Valley', signal: 'Dedicated City Page + Local Proof', pct: '92%' },
                  { city: 'Mesa, Chandler & Gilbert', signal: 'East Valley Cluster + Schema', pct: '89%' },
                  { city: 'Tempe & Glendale / Peoria', signal: 'Corridor Pages + Local Links', pct: '85%' },
                ].map((row) => (
                  <div key={row.city} className="bg-[#140e0d] rounded-xl p-3 border border-stone-800">
                    <div className="flex justify-between font-semibold mb-1.5">
                      <span>{row.city}</span>
                      <span className="text-[#10b981]">{row.pct}</span>
                    </div>
                    <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mb-1">
                      <div className="h-full bg-[#fb923c] rounded-full" style={{ width: row.pct }} />
                    </div>
                    <p className="text-stone-400">{row.signal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Industries Competing Hardest in Phoenix */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
            Vertical Expertise
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 mb-3">
            Industries Competing Hardest for Phoenix Search Market Share
          </h2>
          <p className={`max-w-3xl leading-relaxed ${mutedText}`}>
            High-ticket local businesses in Arizona cannot rely on generic blog posts. Each
            vertical below requires conversion-ready service pages, trust signals, and disciplined
            Map Pack management.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind) => (
            <div key={ind.name} className={`rounded-2xl p-6 ${surfaceCard}`}>
              <h3 className="font-bold text-lg mb-2">{ind.name}</h3>
              <p className={`text-sm leading-relaxed ${mutedText}`}>{ind.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Phoenix Local SEO FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
            Common Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2">
            Questions Business Owners Ask About Local SEO in Phoenix, AZ
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className={`rounded-2xl overflow-hidden ${surfaceCard}`}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#fb923c] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className={`px-6 pb-5 text-sm leading-relaxed ${mutedText}`}>{faq.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 8: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="rounded-3xl bg-[#1c1412] border border-[#fb923c]/30 p-8 sm:p-12 text-center text-stone-100 shadow-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#fb923c] mb-3">
            Ready to Outrank Valley Competitors?
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Start Ranking Across Phoenix and the East & West Valley
          </h2>
          <p className="max-w-2xl mx-auto text-stone-300 text-sm sm:text-base leading-relaxed mb-8">
            Get a clear breakdown of where your website and Google Business Profile are losing
            calls across Phoenix, Scottsdale, Mesa, and Chandler—along with a practical roadmap to
            claim top-3 visibility.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#fb923c] hover:bg-orange-500 text-stone-950 font-bold text-sm transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              Book Your Phoenix SEO Strategy Call
            </Link>
            <a
              href="mailto:asikurrahmana608@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#fb923c]/40 hover:bg-[#fb923c]/10 text-stone-100 font-semibold text-sm transition-all"
            >
              asikurrahmana608@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PhoenixSEO;
