import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Award,
  Bot,
  ChevronDown,
  ChevronUp,
  Home,
  MapPin,
  ShieldCheck,
  Star,
  TrendingUp,
} from '../components/LocationIcons';

interface StatenIslandSEOProps {
  theme?: 'light' | 'dark';
}

const StatenIslandSEO: React.FC<StatenIslandSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#0f1318] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-rose-500/15 text-rose-400 border border-rose-500/30 mb-6">
          <Home className="w-3.5 h-3.5" />
          St. George • New Dorp • Great Kills • Tottenville Local SEO
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Staten Island SEO Services Built to Keep Local Leads on the Island
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Staten Island has its own tight-knit residential economy—and local homeowners and families strongly prefer hiring island businesses over companies crossing the Verrazzano or Outerbridge. Yet weak local SEO often hands top Google spots to Brooklyn or New Jersey advertisers.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              My white-hat Staten Island SEO campaigns strengthen your Google Business Profile, clean up directory citations, and build fast, trustworthy service pages so your business becomes the first call from North Shore to South Shore.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition-all shadow-lg shadow-rose-500/20">
                Request Free Staten Island Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/local-seo" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${isDark ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-rose-500/50' : 'border-slate-300 bg-white text-slate-800'}`}>
                Explore Local SEO Process
              </Link>
            </div>
          </div>

          {/* Visual 1: North Shore to South Shore Geo-Grid SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border shadow-2xl ${isDark ? 'bg-[#171d24] border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3">
                Staten Island Island-Wide Map Pack Coverage
              </div>
              <svg viewBox="0 0 400 205" className="w-full h-auto" role="img" aria-label="Staten Island Map Pack Coverage">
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
        </div>
      </section>

      {/* H2 #1 & #2 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#171d24]/60 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Keeping Staten Island Searches Local Instead of Losing Leads Off-Island
              </h2>
              <p className={`text-base leading-relaxed mb-3 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                When Google lacks strong island-specific entity proof, it pulls search results from neighboring Brooklyn or Middlesex County. Dedicated Staten Island content, ZIP-code citations, and localized schema ensure island searchers find and hire you first.
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Whether a homeowner in Great Kills needs emergency roof repair or a family in New Dorp searches for a pediatric dentist, local search signals—like verified Staten Island NAP records, 10301–10314 ZIP relevance, and fast mobile pages—keep high-intent leads on the island instead of leaking across the bridges.
              </p>
            </div>
            {/* Visual 2: Cross-Bridge Leakage Chart SVG */}
            <div className="lg:col-span-5">
              <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#0f1318] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <svg viewBox="0 0 380 140" className="w-full h-auto" role="img" aria-label="Staten Island Lead Retention Chart">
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
          </div>

          <h2 className="text-xl sm:text-2xl font-bold mb-6 text-rose-400">
            North Shore, Mid-Island &amp; South Shore Search Behavior Explained
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {islandZones.map((z) => (
              <div key={z.zone} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#0f1318] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
                <MapPin className="w-5 h-5 text-rose-400 mb-2" />
                <h3 className="text-base font-bold mb-2">{z.zone}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{z.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #3 & #4 + Visual 3 & 4 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Turning Word-of-Mouth Reputation Into #1 Google Maps Dominance
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Staten Island runs on reputation. We help you convert happy past clients into steady Google reviews, pair them with real local project photos, and sync every directory so word-of-mouth trust translates directly into Map Pack #1 rankings.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              When prospects compare three listings in the Map Pack, a 4.9-star profile with detailed responses mentioning St. George, New Dorp, or Tottenville wins the phone call far more often than an unverified listing with generic stock imagery.
            </p>
          </div>
          {/* Visual 3: Reputation Flywheel */}
          <div className="lg:col-span-6">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#171d24] border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400 mb-3">
                <Star className="w-4 h-4" /> Homeowner Reputation Flywheel
              </div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div className="p-3 rounded-xl bg-[#0f1318] border border-slate-800 text-slate-200 font-semibold">Verified 5★ Reviews</div>
                <div className="p-3 rounded-xl bg-[#0f1318] border border-slate-800 text-slate-200 font-semibold">Top-3 Map Pack</div>
                <div className="p-3 rounded-xl bg-[#0f1318] border border-slate-800 text-emerald-400 font-bold">+More Local Calls</div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-6">
          Home Improvement, Dental &amp; Legal SEO Built for Staten Island Families
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {residentialVerticals.map((v) => (
            <div key={v.name} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#171d24] border-slate-800' : 'bg-white border-slate-200'}`}>
              <Award className="w-6 h-6 text-rose-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">{v.name}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{v.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #5 & #6 & #7 + Visual 4 & 5 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#171d24]/60 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Structured Data, Local Citations &amp; Technical Hygiene That Hold Page One
              </h2>
              <p className={`text-base leading-relaxed mb-3 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Fast mobile load times, clean LocalBusiness + Service JSON-LD, and synchronized citations across 60+ portals ensure your rankings stay resilient through every Google algorithm update.
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                We eliminate broken redirects, slow hero scripts, and duplicate directory entries so search engines crawl and index your Staten Island service pages cleanly.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400 mb-2">
                <Bot className="w-4 h-4" /> AI Search Optimization
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Winning Recommendations in ChatGPT, Perplexity &amp; Google AI Overviews
              </h2>
              <p className={`text-base leading-relaxed mb-3 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Answer-first formatting and consistent Staten Island entity records help AI engines recommend your business when residents ask for trusted local providers.
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Clear pricing context, verified service areas, and structured FAQPage schema make it easy for modern AI search tools to cite your brand directly.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Your Staten Island Execution Cadence
            </h2>
            {/* Visual 4 & 5: Execution Cadence + Service Page Blueprint */}
            <div className="grid md:grid-cols-3 gap-6">
              {cadence.map((c) => (
                <div key={c.window} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#0f1318] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-2 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> {c.window}
                  </div>
                  <h3 className="text-base font-bold mb-2">{c.focus}</h3>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{c.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #8: Staten Island Keyword Blueprint */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-[#171d24] border-slate-800' : 'bg-white border-slate-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Staten Island Keyword Blueprint: Turning Local Intent Into Booked Revenue
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Unlike transient commuter markets, Staten Island’s search landscape is driven by homeowners, families, and long-term local business owners who value reliability and proximity. Yet when you inspect page one for high-value Staten Island queries—from roofing and kitchen remodeling to family dentistry and personal injury law—off-island Brooklyn and New Jersey companies frequently capture clicks simply because local island websites lack technical optimization and structured corridor pages.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            To reverse that leakage, we build a two-layer keyword and authority architecture tailored specifically to Richmond County. On the top tier, we target high-volume commercial keywords such as "Staten Island SEO services," "Staten Island roofing contractor," and "Staten Island dental office." On the second tier, we capture lower-competition, high-converting neighborhood and corridor searches across St. George, New Dorp, Great Kills, Eltingville, and Tottenville.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Every page is crafted in clear, natural American English without keyword stuffing or generic boilerplate. We highlight real island service coverage across ZIP codes 10301 through 10314, showcase verified 5-star customer proof, and embed LocalBusiness, Service, and FAQPage JSON-LD schema so both Google Maps and AI search engines like ChatGPT, Perplexity, and Google AI Overviews recognize your business as Staten Island’s trusted local choice.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            As your rankings strengthen across Hylan Boulevard, Richmond Avenue, and Forest Avenue, your business earns consistent inbound phone calls and quote requests from neighbors who are ready to hire—without paying inflated cross-borough ad clicks.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A thorough look at Staten Island’s search results shows why dedicated local SEO pays off so quickly: many island businesses rely solely on word-of-mouth referrals while their websites sit outdated, slow on mobile, and disconnected from their Google Business Profile. Meanwhile, Brooklyn and New Jersey companies run aggressive paid ads and broad regional landing pages to siphon off Richmond County homeowners and families. By tightening your technical SEO, synchronizing ZIP-level citations across 60+ trusted directories, and publishing genuinely helpful island-specific service pages, you reclaim that local demand permanently.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Every monthly sprint includes Core Web Vitals monitoring, Google Business Profile optimization and posting, authentic review-generation workflows, local authority link building, and clear Search Console plus call-tracking reports. You see exact movement across North Shore, Mid-Island, and South Shore neighborhoods—from St. George and New Dorp down to Great Kills and Tottenville—with zero long-term contracts and 100% white-hat practices designed for lasting Google and AI search visibility.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            When Staten Island residents ask Google, ChatGPT, or Perplexity for a reliable local provider near them, your business stands ready with verified credentials, strong reviews, and clear conversion paths.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Before launching your Staten Island SEO campaign, we benchmark your current website and Google Business Profile directly against the top three Map Pack and organic competitors in Richmond County. We examine why those businesses rank—evaluating their review velocity, local citation accuracy across St. George, New Dorp, Great Kills, and Tottenville, service-page structure, and mobile speed—so we can build a clear, measurable plan to overtake them.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Every piece of content is crafted specifically for Staten Island homeowners, families, and local decision-makers without robotic phrasing or generic city-swapped templates. Paired with clean JSON-LD schema, authentic review workflows, and steady local link acquisition, your business builds lasting search equity that keeps leads on-island instead of losing them to Brooklyn or New Jersey advertisers.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Request your free Staten Island SEO audit today to see exact ranking gaps, quick-win keyword opportunities, and a transparent 90-day roadmap tailored to your business.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether you serve homeowners in Tottenville and Great Kills, families in New Dorp and Dongan Hills, or commercial clients near St. George and West Brighton, our Staten Island SEO framework builds lasting authority across Google Maps, organic search, and AI-powered recommendations. By combining fast mobile performance, synchronized Richmond County citations, authentic 5-star review velocity, and helpful neighborhood content, your business captures steady on-island leads without relying on expensive paid ads.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Unlike national agencies that treat Staten Island as an afterthought inside a generic New York City campaign, we structure every page, citation, and schema property around how Richmond County residents actually search. We highlight island-wide service coverage, eliminate off-island leakage to Brooklyn and New Jersey competitors, and build clear conversion paths so neighbors can call or request a quote in seconds.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            With transparent monthly reporting, Search Console verification, and zero long-term contracts, you can build permanent local search equity across Staten Island with complete confidence.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Your free Staten Island audit benchmarks your website and Google Business Profile directly against the top three Richmond County Map Pack leaders—highlighting exact citation mismatches, mobile speed improvements, review-velocity targets, and neighborhood keyword opportunities from St. George and New Dorp to Great Kills and Tottenville so you can start capturing more on-island calls right away.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Everything is built on clean technical hygiene, authentic Staten Island local copy, and transparent monthly reporting—giving your business a reliable competitive advantage across every island ZIP code.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            When Staten Island families, homeowners, and business owners search Google or ask AI assistants for trusted local help, your brand will be positioned right at the top where decisions happen.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Whether your priority is home improvement, dental care, legal representation, or local trade services across Richmond County, white-hat Staten Island SEO gives you a permanent edge over off-island competitors and paid ad auctions.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#0f1318] border border-slate-800">
              <div className="text-rose-400 font-bold uppercase mb-1">North Shore Focus</div>
              <div className="text-slate-300">St. George, Tompkinsville &amp; West Brighton: legal, medical, ferry-corridor commerce</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0f1318] border border-slate-800">
              <div className="text-rose-400 font-bold uppercase mb-1">Mid-Island Corridors</div>
              <div className="text-slate-300">New Dorp, Dongan Hills &amp; Heartland Village: Hylan Blvd retail, dental &amp; services</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0f1318] border border-slate-800">
              <div className="text-rose-400 font-bold uppercase mb-1">South Shore Homeowners</div>
              <div className="text-slate-300">Great Kills, Eltingville &amp; Tottenville: roofing, HVAC, remodeling &amp; family care</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Staten Island Local SEO Questions Answered
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#171d24] border-slate-800' : 'bg-white border-slate-200'}`}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold">
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-rose-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-rose-500 to-pink-600 text-white text-center shadow-2xl">
          <ShieldCheck className="w-10 h-10 mx-auto mb-4 text-rose-200" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Become the First Call Across Staten Island
          </h2>
          <p className="text-base sm:text-lg text-rose-100 max-w-2xl mx-auto mb-8">
            Get a free Staten Island SEO &amp; Google Maps audit showing how to capture top-three visibility from St. George to Tottenville.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-100 transition-all">
              Get Free Staten Island Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-new-york" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-950/30 hover:bg-slate-950/50 text-white font-semibold border border-white/25 transition-all">
              All NYC Services
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default StatenIslandSEO;
