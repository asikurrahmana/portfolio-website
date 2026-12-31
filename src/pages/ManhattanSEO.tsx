import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../sections/Footer';
import {
  ArrowRight,
  Bot,
  Building,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from '../components/LocationIcons';

interface ManhattanSEOProps {
  theme?: 'light' | 'dark';
}

const ManhattanSEO: React.FC<ManhattanSEOProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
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
    <div className={`loc-page min-h-screen pt-24 pb-20 transition-colors duration-300 ${isDark ? 'bg-[#0b0d12] text-zinc-100' : 'bg-zinc-50 text-zinc-900'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30 mb-6">
          <Building className="w-3.5 h-3.5" />
          Midtown • FiDi • SoHo • Uptown Search Authority
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6">
              Manhattan SEO Services Built for Block-by-Block Map &amp; Organic Dominance
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed mb-5 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
              In Manhattan, two competitors can sit three avenues apart—yet one collects steady consultations from Google Maps while the other pays $80 to $140 per ad click just to stay visible. Vertical office towers, tight proximity radii, and fierce enterprise competition make Manhattan unlike any other local market in the United States.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              I build precision Manhattan SEO campaigns combining suite-accurate citations, E-E-A-T editorial authority, and high-speed technical architecture so your firm wins top-three Map Pack placements and AI search recommendations across every key district.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold transition-all shadow-lg shadow-amber-500/20">
                Get Your Manhattan SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/on-page-seo" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border transition-all ${isDark ? 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-amber-500/50' : 'border-zinc-300 bg-white text-zinc-800'}`}>
                See On-Page Standards
              </Link>
            </div>
          </div>

          {/* Visual 1: Manhattan Geo-Grid Heatmap SVG */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border shadow-2xl ${isDark ? 'bg-[#131722] border-zinc-800' : 'bg-white border-zinc-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                Manhattan 5x5 Map Pack Geo-Grid (After Optimization)
              </div>
              <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Manhattan Map Pack Geo-Grid Rankings">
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
              <div className="text-xs text-zinc-400 mt-3 flex justify-between">
                <span>Midtown • Flatiron • Chelsea • FiDi</span>
                <span className="text-emerald-400 font-semibold">Top-3 Pack</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #1 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#131722]/70 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Why 10-Block Proximity Battles Decide Who Wins Manhattan Search
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Unlike suburban counties where a single office covers 20 miles effortlessly, Manhattan’s extreme density forces Google to narrow local Map Pack distance thresholds. A prospect standing near Bryant Park sees a completely different set of top-three listings than someone searching near Union Square, even though the two locations sit barely fifteen blocks apart.
            </p>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              To push past a tight 10-block bubble, your brand needs unmistakable domain prominence—earned through authoritative NYC backlinks, granular district landing pages, and consistent review velocity that signals category leadership.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Competitors who dominate Midtown and FiDi combine fast technical architecture with deep, verifiable E-E-A-T content—proving to both search algorithms and executive buyers that their firm holds genuine Manhattan authority.
            </p>
          </div>

          {/* Visual 2: High-CPC vs Organic Chart */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#0b0d12] border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                Midtown &amp; FiDi CPC Pressure vs. Organic Pipeline
              </div>
              <svg viewBox="0 0 400 175" className="w-full h-auto" role="img" aria-label="Manhattan CPC vs Organic Comparison">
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
        </div>
      </section>

      {/* H2 #2: Districts */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            District-by-District Buyer Intent: FiDi, Midtown, SoHo &amp; Uptown
          </h2>
          <p className={`text-base ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
            Manhattan buyers search with neighborhood precision. Aligning your copy and structured data with each district’s commercial profile lifts both click-through rates and consultation quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {districts.map((d) => (
            <div key={d.name} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#131722] border-zinc-800' : 'bg-white border-zinc-200'}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {d.intent}
              </div>
              <h3 className="text-lg font-bold mb-2">{d.name}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{d.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* H2 #3: Suite-Number Conflicts + Visual 3 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#131722]/70 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Overcoming Suite-Number Conflicts and Multi-Tenant Office Buildings on Google Maps
            </h2>
            <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              When dozens of businesses share a single Madison Avenue or Broadway address, minor suite formatting mismatches or overlapping GBP categories can silently filter your profile out of Map Pack results.
            </p>
            <div className="space-y-3">
              {suiteFixes.map((fix) => (
                <div key={fix} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>{fix}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual 3: Suite Disambiguation SVG */}
          <div className="lg:col-span-6">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-[#0b0d12] border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
              <svg viewBox="0 0 420 190" className="w-full h-auto" role="img" aria-label="Manhattan Multi-Tenant Suite Disambiguation">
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
        </div>
      </section>

      {/* H2 #4: Verticals + H2 #5: Technical Stack + Visual 4 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            High-Stakes Manhattan Verticals: Legal, Medical, Finance &amp; Luxury B2B
          </h2>
          <p className={`text-base ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
            Where client lifetime value is measured in thousands or tens of thousands of dollars, organic authority delivers unmatched return on investment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {verticals.map((v) => (
            <div key={v.title} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#131722] border-zinc-800' : 'bg-white border-zinc-200'}`}>
              <ShieldCheck className="w-6 h-6 text-amber-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">{v.title}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{v.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Technical Speed, Schema &amp; Editorial Authority That Survive Core Updates
            </h2>
            <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              Every Google core update rewards sites with fast rendering, clean crawl paths, and genuine expertise. We eliminate bloated scripts, tighten canonicals, and pair author credibility with validated LocalBusiness and Service structured data.
            </p>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              In competitive Manhattan verticals like corporate law, cosmetic medicine, and financial advisory, thin AI-generated filler gets filtered out quickly. We craft original, authoritative service hubs that answer complex buyer questions, showcase real credentials, and convert discerning decision-makers into booked consultations.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Our internal linking architecture connects high-level practice or service pillars directly to Midtown, Downtown, SoHo, and Uptown context pages so PageRank flows cleanly without creating duplicate-content traps.
            </p>
          </div>
          {/* Visual 4: E-E-A-T Stack */}
          <div className="lg:col-span-5">
            <div className={`p-5 rounded-2xl border space-y-2.5 text-xs ${isDark ? 'bg-[#131722] border-zinc-800' : 'bg-white border-zinc-200'}`}>
              <div className="font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Manhattan E-E-A-T &amp; Schema Stack
              </div>
              {['Verified Organization & LocalBusiness JSON-LD', 'Practitioner / Strategist Author Signals', 'Core Web Vitals < 1.8s LCP Mobile Speed', 'Editorial NYC Backlinks & Digital PR'].map((row) => (
                <div key={row} className="p-2.5 rounded-lg bg-[#0b0d12] border border-zinc-800 text-zinc-200 font-medium">
                  {row}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 #6: AI Overviews + H2 #7: Measuring ROI + Visual 5 */}
      <section className={`py-14 border-y ${isDark ? 'bg-[#131722]/70 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                <Bot className="w-4 h-4" /> Generative Engine Optimization (GEO)
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                How Manhattan Brands Earn Citations Inside AI Overviews &amp; Answer Engines
              </h2>
              <p className={`text-base leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Executive buyers and consumers now ask ChatGPT and Google AI Overviews for curated Manhattan shortlists. By publishing concise, factual answers backed by strong NYC third-party citations, your firm positions itself to be named directly in AI-generated recommendations.
              </p>
            </div>
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Measuring Manhattan ROI Beyond Vanity Impressions
              </h2>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Every monthly report tracks UTM-attributed GBP calls, consultation form submissions, and block-level Map Pack geo-grid progress across Midtown, FiDi, SoHo, and Uptown.
              </p>
            </div>
          </div>

          {/* Visual 5: 12-Week Manhattan Timeline */}
          <div className="grid md:grid-cols-3 gap-6">
            {timeline.map((t) => (
              <div key={t.step} className={`p-6 rounded-2xl border ${isDark ? 'bg-[#0b0d12] border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> {t.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{t.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H2 #8: Competitor Breakdown */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className={`p-8 rounded-3xl border ${isDark ? 'bg-[#131722] border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Competitor Breakdown: What Top-3 Manhattan Firms Do Differently
          </h2>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
            When you audit the firms holding positions one through three in Midtown, FiDi, SoHo, and the Upper East Side, three consistent advantages stand out. First, their websites load rapidly on mobile without bloated third-party scripts, giving impatient Manhattan executives immediate access to practice credentials, case outcomes, and booking links. Second, their Google Business Profiles maintain spotless suite-level NAP consistency, active Q&amp;A sections, and steady customer reviews that reference specific Manhattan neighborhoods and services.
          </p>
          <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Third—and most overlooked—top-ranking Manhattan competitors do not rely on a single generic homepage to rank for twenty services. They build dedicated, authoritative landing pages for each high-margin specialty and pair them with high-authority NYC backlinks from legal journals, medical associations, real estate publications, and local chambers. That combination satisfies Google’s strict E-E-A-T standards while also feeding clear entity signals into ChatGPT, Perplexity, and Google AI Overviews.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Rather than guessing which keywords will move your pipeline, we map both high-volume Manhattan head terms and lower-competition, high-intent district modifiers—so your firm captures early consultation inquiries while steadily climbing for the most lucrative search terms in New York City.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Every Manhattan campaign includes forensic technical diagnostics, Core Web Vitals optimization for busy mobile professionals, suite-level citation synchronization across 70+ directories, and white-hat NYC digital PR outreach. We also audit competing Map Pack profiles in Midtown, FiDi, SoHo, and Uptown to remove keyword-stuffed spam listings that violate Google Business Profile guidelines.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Just as critically, we structure every service hub with clear, factual answer blocks and validated LocalBusiness, Service, and FAQPage JSON-LD schema—giving Google AI Overviews, ChatGPT, and Perplexity verified data to recommend your Manhattan practice when high-value buyers ask for top local specialists. You never sign a restrictive annual lock-in contract; every deliverable is tied transparently to Search Console growth, UTM call tracking, and real consultation bookings.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Before launching any Manhattan campaign, we run a complete competitive gap analysis against the top three Map Pack and organic leaders in your exact district—whether that means competing along Madison Avenue, Wall Street, Broadway in SoHo, or Upper East Side medical corridors. We inspect their backlink velocity, internal linking structure, review cadence, and suite-level citation footprint so we know precisely what it takes to overtake them.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            From there, we prioritize high-impact wins first: eliminating crawl waste, fixing suite-number conflicts that suppress Google Maps visibility, tightening mobile Core Web Vitals, and launching authoritative, human-written service pages that convert discerning Manhattan buyers into booked consultations.
          </p>
          <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Whether your firm needs to protect brand reputation, capture high-intent commercial keywords, or expand Map Pack reach beyond a ten-block radius, our Manhattan SEO framework delivers measurable, sustainable pipeline growth.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            In addition to on-page authority and Google Business Profile optimization, we build structured internal linking pathways between your primary Manhattan service pages and supporting educational resources—helping Google understand your topical depth across corporate law, medical specialties, financial advisory, or luxury B2B consulting. Every link, heading, and schema property works together to strengthen crawl efficiency, lift conversion rates, and position your firm as a clear category leader in New York’s most competitive commercial borough.
          </p>
          <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Whether you are launching a new Manhattan practice in Midtown East, expanding a multi-partner firm in the Financial District, or trying to outrank national lead-generation directories in SoHo and the Upper East Side, consistent monthly execution turns organic search into a predictable source of high-value consultations. You receive full Search Console transparency, call-tracking attribution, and direct access to your strategist every step of the way.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            By pairing clean technical foundations with suite-verified citations, district-specific content hubs, and white-hat NYC digital PR, your Manhattan brand builds compounding authority that outperforms paid search auctions year after year.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Request your free Manhattan SEO audit today to review your current Google Maps geo-grid, suite-level citation health, and highest-ROI keyword opportunities across Midtown, FiDi, SoHo, and Uptown.
          </p>
          <p className={`text-sm leading-relaxed mt-3 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            You walk away with a clear, prioritized 90-day roadmap engineered specifically for Manhattan’s competitive search and AI landscape.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#0b0d12] border border-zinc-800">
              <div className="text-amber-400 font-bold uppercase mb-1">High-Volume Targets</div>
              <div className="text-zinc-300">Manhattan SEO services, Midtown law &amp; medical head terms, FiDi financial advisory queries</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0b0d12] border border-zinc-800">
              <div className="text-amber-400 font-bold uppercase mb-1">Low-Competition Wins</div>
              <div className="text-zinc-300">Micro-district modifiers (Tribeca, Flatiron, Upper West Side) + niche procedure or B2B specs</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0b0d12] border border-zinc-800">
              <div className="text-amber-400 font-bold uppercase mb-1">Conversion Edge</div>
              <div className="text-zinc-300">Practitioner bios, transparent consultation CTAs, and validated LocalBusiness JSON-LD</div>
            </div>
          </div>
        </div>
      </section>

      {/* H2 #9: FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Manhattan SEO Strategy Questions Answered
        </h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-[#131722] border-zinc-800' : 'bg-white border-zinc-200'}`}>
                <button type="button" onClick={() => setOpenFaq(open ? null : idx)} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold">
                  <span>{f.q}</span>
                  {open ? <ChevronUp className="w-5 h-5 text-amber-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-zinc-400 shrink-0" />}
                </button>
                {open && <div className={`px-6 pb-5 text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>{f.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* H2 #9: CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-amber-500 to-orange-600 text-zinc-950 text-center shadow-2xl">
          <Sparkles className="w-10 h-10 mx-auto mb-4 text-zinc-900" />
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
            Outrank National Competitors in Manhattan
          </h2>
          <p className="text-base sm:text-lg text-zinc-900/90 max-w-2xl mx-auto mb-8 font-medium">
            Request your free Manhattan SEO &amp; Map Pack audit to uncover suite-level bottlenecks, keyword gaps, and a clear 90-day growth plan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-950 text-white font-bold hover:bg-zinc-900 transition-all">
              Request Free Manhattan Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/seo-services-in-new-york" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/30 hover:bg-white/45 text-zinc-950 font-bold border border-zinc-950/20 transition-all">
              See All NYC Services
            </Link>
          </div>
        </div>
      </section>
      <Footer theme={theme} />
    </div>
  );
};

export default ManhattanSEO;
