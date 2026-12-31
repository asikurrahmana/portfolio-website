import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  MapPin,
  Search,
  Star,
  Store,
  Wrench,
} from '../components/LocationIcons';

interface BrooklynSEOProps {
  theme?: 'light' | 'dark';
}

const BrooklynSEO: React.FC<BrooklynSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageTitle = 'SEO Services in Brooklyn | Rank #1 on Brooklyn Maps & Search';
  const pageDescription =
    'Grow local calls with white-hat SEO services in Brooklyn NY. Rank #1 in Google Maps 3-Pack and organic search across Williamsburg, Park Slope, DUMBO, and Bay Ridge.';
  const canonicalUrl = 'https://www.localseoexpertpro.com/seo-services-in-brooklyn';

  const corridors = [
    {
      zone: 'North Brooklyn (Williamsburg, Greenpoint, Bushwick)',
      detail:
        'Design-savvy consumers, creative agencies, hospitality, and boutique wellness clinics dominate search volume. Strong visual GBP galleries, neighborhood modifiers, and fast mobile UX win clicks.',
    },
    {
      zone: 'DUMBO, Downtown Brooklyn & Brooklyn Heights',
      detail:
        'Tech startups, legal offices, and B2B firms compete for high-intent commercial keywords. Authoritative editorial backlinks and clean entity schema separate leaders from template sites.',
    },
    {
      zone: 'Brownstone Belt (Park Slope, Carroll Gardens, Cobble Hill, Fort Greene)',
      detail:
        'Homeowners actively search for brownstone restoration, HVAC, plumbing, pediatricians, and family dentists. Detailed service pages backed by verified neighborhood reviews convert at high rates.',
    },
    {
      zone: 'South Brooklyn (Bay Ridge, Bensonhurst, Sheepshead Bay, Midwood)',
      detail:
        'Tight-knit residential communities rely heavily on Google Maps 3-Pack trust, clear phone accessibility, and consistent NAP citations across local directories.',
    },
  ];

  const playbookSteps = [
    {
      icon: Wrench,
      title: 'Technical & Mobile Speed Remediation',
      desc: 'Brooklyn searchers browse on phones while commuting on the L, G, F, or R trains. We optimize Core Web Vitals, clean up crawl errors, and ensure instant tap-to-call conversion.',
    },
    {
      icon: Star,
      title: 'Review Velocity & Geo-Tagged Job Proof',
      desc: 'We implement ethical review workflows that encourage customers to mention their Brooklyn neighborhood and service type naturally, reinforcing Map Pack relevance.',
    },
    {
      icon: Search,
      title: 'High-Intent & Low-Competition Keyword Mapping',
      desc: 'We pair competitive head terms like "Brooklyn SEO company" and "Brooklyn contractor" with faster-ranking neighborhood phrases across Williamsburg, Park Slope, and Bay Ridge.',
    },
    {
      icon: Store,
      title: 'Local Citations & Community Authority Links',
      desc: 'We sync directory records across Apple Maps, Yelp, BBB, and Brooklyn Chamber listings while earning regional editorial mentions that lift domain prominence.',
    },
  ];

  const brooklynIndustries = [
    { name: 'Brownstone Contractors, HVAC & Plumbing', note: 'Capture high-margin renovation and emergency home repair calls without paying shared lead brokers.' },
    { name: 'Dental, Pediatric & Wellness Clinics', note: 'Fill appointment calendars across Park Slope, Williamsburg, and Bay Ridge with neighborhood patient trust.' },
    { name: 'Independent Law & Accounting Practices', note: 'Rank for family law, real estate closings, and small-business tax queries across Downtown Brooklyn.' },
    { name: 'Creative Studios, Boutiques & Hospitality', note: 'Turn local "near me" discovery and AI recommendations into steady foot traffic and inquiries.' },
  ];

  const faqs = [
    {
      q: 'Why do neighborhood names matter so much for SEO services in Brooklyn?',
      a: 'Brooklyn has over 2.5 million residents spread across deeply distinct neighborhoods. Someone in Greenpoint rarely wants to travel to Sheepshead Bay for a dentist or local contractor. Incorporating natural neighborhood context helps Google match your business to nearby high-intent searchers.',
    },
    {
      q: 'How can an independent Brooklyn business outrank national chains on Google?',
      a: 'National chains often rely on generic corporate pages with weak local signals. By pairing a hyper-optimized Google Business Profile, genuine Brooklyn customer reviews, neighborhood-specific service pages, and fast mobile performance, local brands routinely beat big chains in the Maps 3-Pack.',
    },
    {
      q: 'How long does it take to see results from Brooklyn local SEO?',
      a: 'Most Brooklyn businesses see noticeable Google Business Profile call and direction increases within 45 to 60 days, while competitive organic keyword rankings across multiple corridors compound steadily over months three to six.',
    },
    {
      q: 'Do you optimize Brooklyn websites for AI search engines like ChatGPT and Perplexity?',
      a: 'Yes. We format service explanations cleanly, deploy validated LocalBusiness and FAQPage schema, and strengthen third-party Brooklyn citations so AI search tools recommend your business accurately.',
    },
    {
      q: 'What kind of Brooklyn businesses get the highest ROI from local SEO?',
      a: 'Home improvement and brownstone contractors, HVAC and plumbing teams, dental and medical clinics, family and injury law firms, and B2B studios in DUMBO and Downtown Brooklyn see exceptional ROI because a single booked client covers months of optimization.',
    },
    {
      q: 'Can you help if my Google Business Profile in Brooklyn was suspended or lost rankings?',
      a: 'Yes. We audit NAP inconsistencies, category conflicts, and guideline compliance issues to restore clean Map Pack eligibility and rebuild lost visibility safely.',
    },
    {
      q: 'How do you track whether Brooklyn SEO is actually bringing in phone calls?',
      a: 'We configure UTM-tagged Google Business Profile links, Google Search Console tracking, and form/call attribution so you see exact call counts, direction requests, and non-branded keyword growth every month.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO Services in Brooklyn', item: canonicalUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'SEO Services in Brooklyn',
        serviceType: 'Brooklyn Local SEO & Neighborhood Map Pack Optimization',
        description: pageDescription,
        url: canonicalUrl,
        areaServed: { '@type': 'Place', name: 'Brooklyn, New York, NY' },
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#121016] text-stone-100' : 'bg-stone-50 text-stone-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-violet-500/15 text-violet-400 border border-violet-500/30 mb-6">
          <Compass className="w-3.5 h-3.5" />
          Williamsburg • DUMBO • Park Slope • Bay Ridge Local Search
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Brooklyn SEO Services That Turn Neighborhood Searches Into Loyal Clients
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              If Brooklyn were its own city, it would be the fourth largest in America—and every neighborhood searches differently. From DUMBO tech buyers and Williamsburg residents to Park Slope homeowners and Bay Ridge families, customers check Google Maps and local reviews before ever calling.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              My white-hat Brooklyn SEO campaigns combine neighborhood-level content architecture, Google Business Profile optimization, and clean technical speed so independent businesses outrank national chains and stop overpaying for clicks.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition-all shadow-lg shadow-violet-600/20">
                Request Free Brooklyn SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/google-business-profile-optimization" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${isDark ? 'border-stone-700 bg-stone-900 text-stone-200 hover:border-violet-500/50' : 'border-stone-300 bg-white text-stone-800'}`}>
                Google Maps Optimization
              </Link>
            </div>
          </div>

          {/* Visual 1: Brooklyn Corridor Demand Telemetry SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border shadow-2xl ${isDark ? 'bg-[#1a1721] border-stone-800' : 'bg-white border-stone-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-violet-400 mb-3">
                Brooklyn Corridor Map Pack Velocity
              </div>
              <svg viewBox="0 0 400 210" className="w-full h-auto" role="img" aria-label="Brooklyn SEO Growth Metrics">
                <rect x="0" y="0" width="400" height="210" rx="12" fill="#0d0b11" />
                <text x="18" y="28" fill="#c4b5fd" fontSize="11" fontWeight="700">NEIGHBORHOOD VISIBILITY &amp; CALLS</text>
                {[
                  { name: 'Williamsburg / Greenpoint', w: 320, pct: '+265%' },
                  { name: 'DUMBO / Downtown BK', w: 295, pct: '+230%' },
                  { name: 'Park Slope / Carroll Gardens', w: 340, pct: '+310%' },
                  { name: 'Bay Ridge / South BK', w: 280, pct: '+215%' },
                ].map((bar, i) => (
                  <g key={bar.name}>
                    <text x="18" y={58 + i * 38} fill="#e7e5e4" fontSize="10">{bar.name}</text>
                    <rect x="18" y={65 + i * 38} width="320" height="10" rx="5" fill="#272233" />
                    <rect x="18" y={65 + i * 38} width={bar.w * 0.85} height="10" rx="5" fill="#8b5cf6" />
                    <text x="348" y={74 + i * 38} fill="#34d399" fontSize="10" fontWeight="700">{bar.pct}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #1 & #2 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#1a1721]/60 border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              How Brooklyn’s Distinct Neighborhoods Shape Local Google Searches
            </h2>
            <p className={`text-base leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Brooklyn searchers rarely think in borough-wide generalities—they look for trusted providers right in their neighborhood or along their subway line. Generic city-level copy misses those hyper-local modifiers.
            </p>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold mb-6 text-violet-400">
            Four Commercial Corridors Powering Brooklyn Search Volume
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {corridors.map((c) => (
              <div key={c.zone} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#121016] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
                  <MapPin className="w-3.5 h-3.5" /> Brooklyn Corridor
                </div>
                <h3 className="text-lg font-bold mb-2">{c.zone}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #3 & #4 + Visual 2 & 3 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Turning Hyper-Local Reviews and Real Job-Site Proof Into Map Pack Trust
          </h2>
          <p className={`text-base leading-relaxed mb-5 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            In Brooklyn, social proof carries huge weight. When a homeowner sees 60+ verified reviews mentioning Park Slope, Carroll Gardens, or Williamsburg alongside real project photos, click-through rates and phone calls jump immediately. Even a strong website struggles in the Maps 3-Pack if its Google Business Profile sits stagnant without fresh photos, Q&amp;A updates, or neighborhood-specific customer feedback.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Why Brooklyn Independent Brands Beat Big Chains in Organic Results
          </h2>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Large franchises publish thin, cookie-cutter location pages that read like generic corporate brochures. Local Brooklyn businesses win by combining authentic neighborhood expertise, clean LocalBusiness schema, and consistent local citations across Apple Maps, Yelp, BBB, and Brooklyn Chamber portals.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            We pair high-volume commercial terms with faster-ranking, low-competition neighborhood modifiers—so your business starts winning local calls quickly while steadily climbing for competitive borough-wide keywords.
          </p>
        </div>

        {/* Visual 2: Review & Geo-Signal Flywheel SVG */}
        <div className="lg:col-span-6 space-y-5">
          <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#1a1721] border-stone-800' : 'bg-white border-stone-200'}`}>
            <svg viewBox="0 0 420 170" className="w-full h-auto" role="img" aria-label="Brooklyn Review and Map Pack Flywheel">
              <rect x="0" y="0" width="420" height="170" rx="12" fill="#0d0b11" />
              <text x="20" y="26" fill="#c4b5fd" fontSize="11" fontWeight="700">BROOKLYN MAP PACK TRUST FLYWHEEL</text>
              <rect x="20" y="45" width="115" height="50" rx="8" fill="#1e1b2e" stroke="#8b5cf6" />
              <text x="77" y="68" textAnchor="middle" fill="#f5f3ff" fontSize="10" fontWeight="700">Geo-Tagged Photos</text>
              <text x="77" y="83" textAnchor="middle" fill="#a78bfa" fontSize="9">Real Local Jobs</text>

              <rect x="152" y="45" width="115" height="50" rx="8" fill="#1e1b2e" stroke="#8b5cf6" />
              <text x="209" y="68" textAnchor="middle" fill="#f5f3ff" fontSize="10" fontWeight="700">4.8★+ Reviews</text>
              <text x="209" y="83" textAnchor="middle" fill="#a78bfa" fontSize="9">Neighborhood Terms</text>

              <rect x="284" y="45" width="115" height="50" rx="8" fill="#1e1b2e" stroke="#10b981" />
              <text x="341" y="68" textAnchor="middle" fill="#ecfdf5" fontSize="10" fontWeight="700">#1–#3 Map Pack</text>
              <text x="341" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="9">Higher Call Volume</text>

              <text x="20" y="132" fill="#d6d3d1" fontSize="10">Result: Independent Brooklyn businesses capture 60%+ of local clicks without ad spend.</text>
            </svg>
          </div>

          {/* Visual 3: Before/After Card */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#1a1721] border border-red-900/40">
              <div className="text-red-400 font-bold uppercase mb-1">Before Brooklyn SEO</div>
              <div className="text-stone-300">Rank #16 in Maps • Zero neighborhood hubs • Slow mobile UX</div>
            </div>
            <div className="p-4 rounded-xl bg-[#1a1721] border border-emerald-500/40">
              <div className="text-emerald-400 font-bold uppercase mb-1">After 90–120 Days</div>
              <div className="text-stone-200">Top-3 Map Pack • Steady calls across 4 corridors • 99% NAP sync</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #5: Playbook + Visual 4 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#1a1721]/60 border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              From Crawl Fixes to Community Backlinks: Our Brooklyn Execution Playbook
            </h2>
            <p className={`text-base ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Every technical, content, and authority action is built around how Brooklyn customers search and convert on mobile.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {playbookSteps.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.title} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#121016] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
                  <Icon className="w-6 h-6 text-violet-400 mb-3" />
                  <h3 className="text-lg font-bold mb-2">{st.title}</h3>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{st.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Visual 4: Mobile Near-Me Funnel SVG */}
          <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#121016] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-violet-400 mb-3">
              Brooklyn Mobile “Near Me” Conversion Funnel
            </div>
            <div className="grid sm:grid-cols-4 gap-3 text-center text-xs">
              {[
                { stage: '1. Local Query', detail: '“Plumber Park Slope”' },
                { stage: '2. Map Pack 3', detail: '4.9★ + Clear Hours' },
                { stage: '3. Fast Landing Page', detail: '1.5s Mobile Load' },
                { stage: '4. Booked Job', detail: 'Direct Call / Form' },
              ].map((s) => (
                <div key={s.stage} className="p-3.5 rounded-xl bg-[#1a1721] border border-stone-800">
                  <div className="font-bold text-violet-300">{s.stage}</div>
                  <div className="text-stone-400 mt-1">{s.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #6 & #7 + Visual 5 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
              <Bot className="w-4 h-4" /> AI Search &amp; Voice Readiness
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Optimizing Brooklyn Service Pages for AI Search &amp; Voice Queries
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Whether a resident asks Siri for an emergency service or asks ChatGPT to compare top Brooklyn providers, structured FAQ answers, verified schema, and consistent local citations put your brand in the recommendation set.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Traditional SEO focused solely on blue links, whereas modern AEO and GEO (Generative Engine Optimization) ensure your business facts—service areas, specialties, pricing clarity, and customer ratings—are easy for AI Overviews and chat engines to verify and quote.
            </p>
          </div>
          {/* Visual 5: Voice & AI Answer Card */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border space-y-2.5 text-xs ${isDark ? 'bg-[#1a1721] border-stone-800' : 'bg-white border-zinc-200'}`}>
              <div className="font-bold text-violet-400 uppercase tracking-wider">Brooklyn AEO / GEO Checklist</div>
              {['Clear Neighborhood Service Summaries', 'Validated LocalBusiness + FAQPage Schema', 'Consistent Apple Maps, Bing & Yelp Records'].map((x) => (
                <div key={x} className="flex items-center gap-2 text-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{x}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-6">
          Brooklyn Trades, Clinics &amp; Boutiques Growing Without Ad Burn
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {brooklynIndustries.map((ind) => (
            <div key={ind.name} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#1a1721] border-stone-800' : 'bg-white border-stone-200'}`}>
              <Award className="w-6 h-6 text-violet-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">{ind.name}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{ind.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #8: Brooklyn Keyword & Competitor Playbook */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-[#1a1721] border-stone-800' : 'bg-white border-stone-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Neighborhood Keyword &amp; Competitor Playbook Across Brooklyn’s ZIP Codes
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            Studying the top-ranking businesses across Williamsburg, DUMBO, Park Slope, Bushwick, and Bay Ridge reveals a clear pattern: winners speak the language of the neighborhood. National directories and out-of-borough advertisers often rank by default only when local Brooklyn providers publish thin two-paragraph pages with no neighborhood context, no local project proof, and inconsistent directory citations.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            To take those spots back, we organize keyword research into two complementary tracks. First, we target high-volume commercial terms like "Brooklyn SEO services," "Brooklyn HVAC contractor," or "Brooklyn dental clinic" on authoritative core hubs. Second, we capture lower-competition, high-converting neighborhood searches—such as "brownstone contractor Park Slope," "pediatric dentist Carroll Gardens," or "creative agency DUMBO"—where buyers are ready to book immediately.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every page is written in natural, human American English without robotic keyword repetition. Combined with steady Google Business Profile photo updates, review velocity, and clean LocalBusiness + FAQPage schema, your Brooklyn brand builds durable authority in both Google Maps and modern AI search engines like ChatGPT and Perplexity.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Our monthly Brooklyn workflow covers every ranking lever without fluff: resolving mobile speed bottlenecks for subway commuters, cleaning up mismatched suite or street citations across Apple Maps, Yelp, and BBB, publishing neighborhood-relevant service copy, and earning genuine Brooklyn community backlinks. We also monitor competitor Map Pack listings for guideline violations so legitimate local businesses keep their rightful visibility.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Whether you are an independent contractor in Park Slope, a medical or dental clinic in Williamsburg, or a boutique B2B studio in DUMBO, every action is measured against real phone calls, direction clicks, and qualified quote requests—never vanity impressions or long-term lock-in contracts.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            When we start a Brooklyn engagement, we begin by benchmarking your website and Google Business Profile directly against the top three local competitors in your target corridors. We examine why those competitors rank—looking at their primary and secondary GBP categories, neighborhood keyword placement, review frequency, photo activity, backlink quality, and mobile page speed. Often, even top-three Brooklyn listings have glaring technical or content gaps that an organized, white-hat campaign can surpass within a few months.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Next, we build out genuinely distinct neighborhood and service hubs written specifically for Brooklyn buyers—incorporating real project details, transparent next steps, and structured schema markup. Every page avoids generic fluff and robotic phrasing, ensuring both human visitors and modern AI search assistants view your company as an authentic, trustworthy Brooklyn leader.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            With consistent monthly execution, clean directory citations, and geo-grid tracking across North, Central, and South Brooklyn, your business steadily captures more high-intent local calls while reducing dependence on expensive paid search ads.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Our Brooklyn strategy also accounts for how modern consumers verify credibility across multiple touchpoints before dialing. A resident in Park Slope or Williamsburg might discover your listing in Google Maps, read your neighborhood reviews, click through to check project photos on your website, and even ask ChatGPT or Google AI Overviews for a second opinion. By keeping your brand narrative, service coverage, NAP records, and structured schema completely consistent across every channel, you convert far more local searchers into paying clients.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every Brooklyn business we partner with receives a clear, milestone-driven roadmap rather than vague agency promises. From fixing slow mobile templates and cleaning up duplicate directory listings to publishing original neighborhood landing pages and building local authority backlinks, each deliverable is documented in plain English and tied directly to Search Console growth, Google Business Profile calls, and booked estimates.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            If you are ready to stop sharing low-quality leads with national directories and start owning page one across your highest-value Brooklyn neighborhoods, request a free audit today to see exact ranking opportunities.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Your audit covers mobile Core Web Vitals, Google Business Profile category and review benchmarks against top-three Brooklyn competitors, neighborhood keyword gaps across Williamsburg, DUMBO, Park Slope, and Bay Ridge, and a clear 90-day action plan to turn local searches into steady phone calls and booked estimates.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Whether you are scaling an established trade business or launching a new clinic in Brooklyn, white-hat local SEO gives you an owned, compounding lead engine that keeps working long after paid ad clicks stop.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every monthly deliverable—from Core Web Vitals optimization and Google Business Profile posting to neighborhood content and citation cleanup—is built for lasting Google Maps and AI search visibility across Brooklyn.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Get started with a free Brooklyn SEO audit today and see how your business can win more local calls across Williamsburg, Park Slope, DUMBO, and Bay Ridge.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#121016] border border-stone-800">
              <div className="text-violet-400 font-bold uppercase mb-1">North Brooklyn Focus</div>
              <div className="text-stone-300">Williamsburg, Greenpoint &amp; Bushwick: visual GBP proof, hospitality, clinics &amp; studios</div>
            </div>
            <div className="p-4 rounded-xl bg-[#121016] border border-stone-800">
              <div className="text-violet-400 font-bold uppercase mb-1">Brownstone &amp; DUMBO</div>
              <div className="text-stone-300">Park Slope, Fort Greene &amp; DUMBO: restoration trades, legal, tech &amp; family practices</div>
            </div>
            <div className="p-4 rounded-xl bg-[#121016] border border-stone-800">
              <div className="text-violet-400 font-bold uppercase mb-1">South Brooklyn Reach</div>
              <div className="text-stone-300">Bay Ridge, Bensonhurst &amp; Sheepshead Bay: urgent "near me" calls &amp; review trust</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          What Brooklyn Owners Ask Before Launching Local SEO
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#1a1721] border-stone-800' : 'bg-white border-stone-200'}`}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold">
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-violet-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-violet-600 to-purple-700 text-white text-center shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Own Page One Across Your Brooklyn Neighborhoods
          </h2>
          <p className="text-base sm:text-lg text-violet-100 max-w-2xl mx-auto mb-8">
            Get a free Brooklyn SEO &amp; Google Maps audit showing exact ranking opportunities across Williamsburg, DUMBO, Park Slope, and South Brooklyn.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-stone-950 font-bold hover:bg-stone-100 transition-all">
              Claim Free Brooklyn Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-new-york" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-stone-950/30 hover:bg-stone-950/50 text-white font-semibold border border-white/25 transition-all">
              Explore NYC Services
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default BrooklynSEO;
