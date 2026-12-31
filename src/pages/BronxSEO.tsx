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
  MapPin,
  PhoneCall,
  ShieldAlert,
  Smartphone,
  TrendingUp,
} from '../components/LocationIcons';

interface BronxSEOProps {
  theme?: 'light' | 'dark';
}

const BronxSEO: React.FC<BronxSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#111311] text-stone-100' : 'bg-stone-50 text-stone-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-lime-500/15 text-lime-400 border border-lime-500/30 mb-6">
          <Smartphone className="w-3.5 h-3.5" />
          Riverdale • Fordham • Mott Haven • Pelham Bay Local Search
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Bronx SEO Services Built to Win High-Intent Mobile Searches &amp; Local Calls
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              Across The Bronx, local customers rarely spend hours comparing twenty websites—they pull out their phone, check the top three Google Maps results, scan recent reviews, and tap to call. If your business is buried below outdated directories or slow-loading pages, those jobs go elsewhere.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              My white-hat Bronx SEO campaigns focus on practical, revenue-first execution: Google Business Profile optimization, fast mobile pages, clean Bronx citations, and persuasive local copy that turns neighborhood searches into booked appointments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-lime-500 hover:bg-lime-600 text-stone-950 font-bold transition-all shadow-lg shadow-lime-500/20">
                Request Free Bronx SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/technical-seo" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${isDark ? 'border-stone-700 bg-stone-900 text-stone-200 hover:border-lime-500/50' : 'border-stone-300 bg-white text-stone-800'}`}>
                Technical Speed Standards
              </Link>
            </div>
          </div>

          {/* Visual 1: Bronx Call-Volume Uplift SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border shadow-2xl ${isDark ? 'bg-[#181c18] border-stone-800' : 'bg-white border-stone-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-lime-400 mb-3">
                Bronx Mobile Call &amp; Map Pack Uplift
              </div>
              <svg viewBox="0 0 400 205" className="w-full h-auto" role="img" aria-label="Bronx SEO Call Volume Growth Chart">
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
        </div>
      </section>

      {/* H2 #1 & #2 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#181c18]/70 border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Why Practical, Mobile-First Search Wins Customers Across The Bronx
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              Bronx consumers value speed, clarity, and proof. Whether someone needs urgent dental care near Fordham Road, an auto body shop in Hunts Point, or a family lawyer in Riverdale, winning the click comes down to showing up in the Map Pack with strong reviews and a mobile page that loads instantly.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Too many Bronx service businesses lose qualified calls to outdated national directories or pay inflated Google Ads rates because their own website lacks structured local signals. By combining clean technical SEO, verified Google Business Profile categories, and authentic neighborhood content, your business captures high-intent local searchers directly without paying per click.
            </p>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold mb-6 text-lime-400">
            Reaching Buyers in Mott Haven, Fordham, Riverdale &amp; Pelham Bay
          </h2>
          {/* Visual 2: Neighborhood Targeting Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {bronxZones.map((z) => (
              <div key={z.area} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#111311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-lime-400 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {z.focus}
                </div>
                <h3 className="text-lg font-bold mb-2">{z.area}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{z.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #3 & #4 + Visual 3 & 4 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Building Unshakeable Trust Signals for Bronx Healthcare, Legal &amp; Auto Brands
            </h2>
            <div className="space-y-3">
              {trustSignals.map((sig) => (
                <div key={sig} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                  <span className={isDark ? 'text-stone-200' : 'text-stone-800'}>{sig}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Eliminating Fake Map Spam and Outranking Outdated Bronx Directories
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Keyword-stuffed fake listings steal calls from honest local businesses. We audit competitor Map Pack entries, submit compliant spam reports, and build stronger real-world citations so your verified listing claims the top spots.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          {/* Visual 3: Mobile Click-to-Call Trust Checklist SVG */}
          <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#181c18] border-stone-800' : 'bg-white border-stone-200'}`}>
            <svg viewBox="0 0 420 165" className="w-full h-auto" role="img" aria-label="Bronx Competitor Gap vs Opportunity Benchmark">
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

          {/* Visual 4: Trade Directory Authority Map */}
          <div className="p-4 rounded-xl bg-[#181c18] border border-stone-800 text-xs flex items-center justify-between">
            <span className="flex items-center gap-2 text-stone-200 font-semibold">
              <ShieldAlert className="w-4 h-4 text-lime-400" /> Map Spam Removal &amp; Directory Sync
            </span>
            <span className="text-lime-400 font-bold">60+ Directories</span>
          </div>
        </div>
      </section>

      {/* H2 #5 & #6 & #7 + Visual 5 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#181c18]/70 border-stone-800' : 'bg-white border-stone-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Fast-Loading Mobile Pages Built for On-the-Go Bronx Searchers
              </h2>
              <p className={`text-base leading-relaxed mb-3 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                Every page we optimize strips unnecessary bloat, compresses visuals, and surfaces service pricing, neighborhood coverage, and tap-to-call actions above the fold.
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                When commuters or homeowners on cellular connections can read your credentials, confirm your Bronx coverage, and call in under five seconds, conversion rates climb sharply compared to slow, cluttered templates.
              </p>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lime-400 mb-2">
                <Bot className="w-4 h-4" /> AI Search Readiness
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                How AI Search Engines Evaluate Local Authority in The Bronx
              </h2>
              <p className={`text-base leading-relaxed mb-3 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                ChatGPT, Perplexity, and Google AI Overviews check whether your business name, Bronx address, reviews, and structured Service schema match across the web before recommending you.
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                We align your Google Business Profile, Apple Maps, Bing Places, and on-site FAQPage schema so answer engines surface your business confidently for Bronx local queries.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Step-by-Step Bronx Campaign Milestones
            </h2>
            {/* Visual 5: 3-Phase Milestones */}
            <div className="grid md:grid-cols-3 gap-6">
              {milestones.map((m) => (
                <div key={m.phase} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#111311] border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
                  <div className="text-xs font-bold uppercase tracking-wider text-lime-400 mb-2 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> {m.phase}
                  </div>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>{m.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #8: High-Intent Bronx Queries */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-[#181c18] border-stone-800' : 'bg-white border-stone-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            High-Intent Bronx Search Queries &amp; How We Capture Them Without Paid Ads
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
            When a resident in Riverdale, Fordham, Mott Haven, or Pelham Bay searches Google for immediate help, they rarely type vague informational phrases. They search with clear commercial urgency—"Bronx auto repair near me," "personal injury lawyer Bronx NY," "emergency plumber Pelham Bay," or "pediatric dentist Fordham Road." Paying for every single click in those auctions drains marketing budgets fast, especially when national lead brokers bid aggressively on the same terms.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            By analyzing the top-ranking Bronx competitors in each vertical, we see the same recurring gap: many established local businesses have loyal offline reputations, yet their websites load slowly on cellular networks, lack dedicated service pages, and suffer from mismatched directory addresses or unchallenged Map Pack spam. Fixing those fundamentals lets legitimate Bronx companies overtake stale directories and unverified listings remarkably fast.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Our keyword blueprint pairs high-volume borough-wide terms like "Bronx SEO services" and "Bronx local SEO" with lower-competition neighborhood and corridor phrases across South Bronx, Kingsbridge, Throgs Neck, and Morris Park. Every page is written in clear, natural American English designed for fast mobile reading—giving searchers instant confidence in your credentials, service hours, and local coverage.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Combined with active Google Business Profile management, authentic review velocity, and validated LocalBusiness + FAQPage schema, your business builds compounding visibility in both Google’s Map Pack and AI-driven answer engines like ChatGPT, Perplexity, and Google AI Overviews—delivering exclusive phone calls month after month without ongoing ad-spend dependency.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            When we audit competing Bronx websites across healthcare, auto repair, legal services, and home improvement, the same weaknesses appear again and again: outdated mobile layouts, missing service-specific landing pages, inconsistent business hours across Apple Maps and Bing Places, and unchallenged keyword-stuffed spam listings on Google Maps. Addressing each of those gaps systematically allows honest, established Bronx businesses to climb into the top three Map Pack positions without risky link schemes or bloated retainers.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every month, we deliver tangible, verifiable progress: technical crawl and speed fixes, freshly optimized service and neighborhood copy tailored to Mott Haven, Fordham, Riverdale, and Pelham Bay, clean Bronx and NYC directory citations, and UTM-tracked Google Business Profile updates. You get direct access to your strategist and clear reporting tied to actual phone calls, direction clicks, and form leads—never vanity metrics or restrictive annual contracts.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            As your organic authority grows across The Bronx, every optimized page and local citation continues working around the clock—capturing urgent mobile searches from neighbors who are ready to book an appointment or request an estimate right now.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every Bronx engagement starts with a hands-on competitor and visibility audit across your priority neighborhoods—whether that means targeting commuters near Fordham Road, homeowners in Riverdale and Pelham Bay, or commercial buyers in Mott Haven and Hunts Point. We inspect why current Map Pack leaders rank, identify outdated directory listings or spam violations holding your profile back, and map both high-volume borough keywords and quick-win local modifiers.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            From there, we execute a clean, transparent monthly cadence: mobile speed improvements, persuasive human-written service copy, consistent NAP synchronization across 60+ trusted directories, and structured LocalBusiness + FAQPage schema so Google and AI search engines recommend your Bronx business with confidence.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            With zero long-term contracts and full call-tracking transparency, you always know how every dollar invested in Bronx local SEO translates into real customer inquiries.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            From medical and dental clinics near Fordham Road to auto repair shops in Hunts Point, home-service contractors in Pelham Bay, and law offices serving Riverdale and Mott Haven, our Bronx SEO methodology builds durable organic visibility that outlasts paid ad budgets. Every page loads rapidly on mobile devices, answers real customer questions clearly, and reinforces your Bronx entity signals across Google Maps, Apple Maps, Bing, and AI answer engines so local residents choose your business first.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Just as importantly, we never lock Bronx business owners into bloated annual retainers or hand your account off to automated templates. You work directly with a dedicated local SEO specialist who monitors your 7x7 Map Pack geo-grid, cleans up competitor spam listings, updates your Google Business Profile with real service proof, and refines your highest-converting landing pages month after month.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Request your free Bronx SEO audit today to uncover exact technical bottlenecks, local keyword gaps, and a practical 90-day plan to win more calls across every Bronx neighborhood you serve.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Your audit includes a full Google Business Profile review, mobile page-speed diagnostics, competitor Map Pack spam check, and a prioritized keyword list covering high-volume Bronx head terms alongside fast-win neighborhood queries in Riverdale, Fordham, Mott Haven, and Pelham Bay so you know exactly how we will grow your inbound phone calls.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Every recommendation is 100% white-hat, built for Google’s latest helpful content standards, and structured so both local searchers and AI answer engines recommend your Bronx business first.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Take the first step today and see exactly how your Bronx website and Google Business Profile compare against top-three local competitors across every neighborhood you serve.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            With fast mobile pages, verified Bronx directory citations, and clear conversion paths, your business can turn everyday local searches into steady phone calls and booked appointments year-round.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#111311] border border-stone-800">
              <div className="text-lime-400 font-bold uppercase mb-1">High-Volume Head Terms</div>
              <div className="text-stone-300">Bronx SEO services, Bronx medical &amp; legal core terms, Bruckner commercial trades</div>
            </div>
            <div className="p-4 rounded-xl bg-[#111311] border border-stone-800">
              <div className="text-lime-400 font-bold uppercase mb-1">Fast-Win Neighborhoods</div>
              <div className="text-stone-300">Riverdale, Mott Haven, Fordham, Pelham Bay &amp; Throgs Neck service modifiers</div>
            </div>
            <div className="p-4 rounded-xl bg-[#111311] border border-stone-800">
              <div className="text-lime-400 font-bold uppercase mb-1">Mobile &amp; AI Conversion</div>
              <div className="text-stone-300">Tap-to-call clarity, sub-1.8s mobile speed, and AI-ready FAQPage structured data</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Common Questions About SEO Services in The Bronx
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#181c18] border-stone-800' : 'bg-white border-stone-200'}`}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold">
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-lime-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-slate-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-lime-500 to-emerald-600 text-stone-950 text-center shadow-2xl">
          <PhoneCall className="w-10 h-10 mx-auto mb-4 text-stone-900" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Turn Bronx Mobile Searches Into Booked Appointments
          </h2>
          <p className="text-base sm:text-lg text-stone-900/90 max-w-2xl mx-auto mb-8 font-medium">
            Request your free Bronx SEO &amp; Google Maps audit to see exact ranking gaps across Mott Haven, Fordham, Riverdale, and Pelham Bay.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-stone-950 text-white font-bold hover:bg-stone-900 transition-all">
              Claim Free Bronx Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-new-york" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/30 hover:bg-white/45 text-stone-950 font-bold border border-stone-950/20 transition-all">
              All NYC Services
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default BronxSEO;
