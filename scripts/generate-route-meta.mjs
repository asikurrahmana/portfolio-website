import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found, skipping route meta generation.');
  process.exit(0);
}

const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    path: 'moving-company-seo',
    title: 'Moving Company SEO Services | Rank Movers #1 on Google',
    description:
      'Grow your moving business with proven moving company SEO strategies. Attract local customers, improve Google visibility, and get more quote requests.',
    keywords:
      'moving company SEO services, SEO for moving companies, local SEO for movers, Google Business Profile for movers, moving company lead generation SEO, long distance moving SEO',
    canonical: 'https://www.localseoexpertpro.com/moving-company-seo',
  },
  {
    path: 'seo-results',
    title: 'Before & After SEO Results | Real Google Ranking Growth',
    description:
      'See real before and after SEO results: how white-hat local SEO, Google Business Profile optimization, and on-page fixes turn low traffic into #1 Map Pack leads.',
    keywords:
      'before and after SEO results, local SEO case study, Google Maps 3-Pack results, organic traffic growth SEO, SEO ranking proof',
    canonical: 'https://www.localseoexpertpro.com/seo-results',
  },
  {
    path: 'seo-services-in-usa',
    title: 'Best SEO Services in USA | Proven National Search Growth',
    description:
      'Attract high-intent US buyers with proven SEO services in USA. Boost Google Maps 3-Pack rankings, organic traffic, and inbound leads nationwide today.',
    keywords:
      'SEO services in USA, local SEO services USA, SEO services in United States, best SEO company in USA, small business SEO USA, Google Business Profile optimization USA, technical SEO United States',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-usa',
  },
  {
    path: 'seo-services-in-new-york',
    title: 'Top New York SEO Agency | #1 Five-Borough Map Rankings',
    description:
      'Cut wasted NYC ad spend with New York SEO built for tough five-borough SERPs. Climb Google Maps and convert local searches into steady client calls now.',
    keywords:
      'SEO services New York, NYC local SEO, New York SEO company, SEO consultant New York, Manhattan SEO services, Brooklyn local SEO, Queens SEO, Google Business Profile NYC',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-new-york',
  },
  {
    path: 'seo-services-in-new-jersey',
    title: 'Trusted New Jersey SEO Company | County-Wide Local Leads',
    description:
      'Earn consistent leads across Bergen, Essex, and Middlesex Counties. Tailored New Jersey SEO strategies that win Map Pack spots and local quote requests.',
    keywords:
      'SEO services New Jersey, NJ local SEO, New Jersey SEO company, SEO consultant New Jersey, Bergen County SEO, Jersey City local SEO, Newark SEO, Edison SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-new-jersey',
  },
  {
    path: 'seo-services-in-manhattan',
    title: 'Premier Manhattan SEO Consultant | Midtown & FiDi Growth',
    description:
      'Outperform rivals block by block in Manhattan. Get suite-synced citations, E-E-A-T authority, and page-one organic rankings across Midtown, SoHo & FiDi.',
    keywords:
      'SEO services Manhattan, Manhattan local SEO, Manhattan SEO company, SEO consultant Manhattan, Midtown SEO services, SoHo local SEO, Financial District SEO, Upper East Side SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-manhattan',
  },
  {
    path: 'seo-services-in-brooklyn',
    title: 'Results-Driven Brooklyn SEO | Rank Higher in Maps Today',
    description:
      'Turn neighborhood searches in Williamsburg, DUMBO, Park Slope, and Bay Ridge into booked jobs with Brooklyn local SEO and Google Maps 3-Pack authority.',
    keywords:
      'SEO services Brooklyn, Brooklyn local SEO, Brooklyn SEO company, SEO consultant Brooklyn, Williamsburg SEO services, DUMBO SEO, Park Slope local SEO, Google Business Profile Brooklyn',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-brooklyn',
  },
  {
    path: 'seo-services-in-queens',
    title: 'Leading Queens NY SEO Services | Capture More Local Calls',
    description:
      'Win more calls across Astoria, Long Island City, Flushing, and Forest Hills. Fix Queens citation gaps and climb Google Maps without overpaying for ads.',
    keywords:
      'SEO services Queens, Queens local SEO, Queens SEO company, SEO consultant Queens, Astoria SEO services, Long Island City SEO, Flushing SEO, Forest Hills local SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-queens',
  },
  {
    path: 'seo-services-in-the-bronx',
    title: 'Dedicated Bronx SEO Specialist | Mobile-First Local Leads',
    description:
      'Reach mobile buyers in Riverdale, Fordham, Mott Haven, and Pelham Bay. Fast-loading pages and Google Maps tuning designed to grow Bronx bookings fast.',
    keywords:
      'SEO services The Bronx, Bronx local SEO, Bronx SEO company, SEO consultant The Bronx, Riverdale SEO services, Fordham local SEO, Pelham Bay SEO, Mott Haven SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-the-bronx',
  },
  {
    path: 'seo-services-in-staten-island',
    title: 'Reliable Staten Island SEO | Outrank Off-Island Rivals',
    description:
      'Keep Richmond County customers from calling off-island rivals. Rank top-three on Google Maps from St. George to Tottenville with local Staten Island SEO.',
    keywords:
      'SEO services Staten Island, Staten Island local SEO, Staten Island SEO company, SEO consultant Staten Island, St. George SEO, New Dorp local SEO, Tottenville SEO, Great Kills SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-staten-island',
  },
  {
    path: 'seo-services-in-texas',
    title: 'Award-Winning Texas SEO | Scale Houston, DFW & Austin',
    description:
      'Expand organic revenue across Houston, Dallas-Fort Worth, Austin, and San Antonio. Custom metro SEO and Google Maps systems engineered for Texas brands.',
    keywords:
      'SEO services in Texas, Texas local SEO, Texas SEO company, SEO consultant in Texas, Houston SEO services, Dallas Fort Worth SEO, Austin SEO services, San Antonio local SEO, small business SEO Texas',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-texas',
  },
  {
    path: 'seo-services-in-jacksonville-fl',
    title: 'Expert Jacksonville FL SEO | Win Duval County Map Pack',
    description:
      'Dominate Duval County search results from San Marco and Mandarin to the Beaches. Proven Jacksonville local SEO that drives exclusive calls and inquiries.',
    keywords:
      'SEO services Jacksonville FL, Jacksonville SEO company, Jacksonville local SEO, SEO consultant Jacksonville FL, First Coast SEO, Duval County local SEO, Mandarin SEO, Jacksonville Beach SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl',
  },
  {
    path: 'seo-services-in-san-diego-ca',
    title: 'Custom San Diego SEO Strategy | SoCal Organic Visibility',
    description:
      'Stand out across La Jolla, Downtown, and North County San Diego. Technical speed upgrades and local SEO that convert SoCal searches into booked leads.',
    keywords:
      'SEO services San Diego CA, San Diego SEO company, San Diego local SEO, SEO consultant San Diego, La Jolla SEO, North County San Diego SEO, Carlsbad SEO, Google Business Profile San Diego',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-san-diego-ca',
  },
  {
    path: 'seo-services-in-philadelphia-pa',
    title: 'Affordable Philadelphia SEO | Greater Philly Lead Engine',
    description:
      'Outrank national directories in Center City, Fishtown, South Philly, and the Main Line. Data-driven Philadelphia SEO built for steady inbound clients.',
    keywords:
      'SEO services Philadelphia PA, Philadelphia SEO company, Philadelphia local SEO, SEO consultant Philadelphia, Center City SEO, Main Line SEO, Fishtown local SEO, Google Business Profile Philadelphia',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa',
  },
  {
    path: 'seo-services-in-phoenix-az',
    title: 'High-ROI Phoenix AZ SEO | Dominate Valley Local Search',
    description:
      'Claim Maricopa County Map Pack spots across Phoenix, Scottsdale, Mesa, Tempe, and Chandler. Local search and AI visibility built for Valley businesses.',
    keywords:
      'SEO services Phoenix AZ, Phoenix SEO company, Phoenix local SEO, SEO consultant Phoenix AZ, Scottsdale & East Valley SEO, Maricopa County local SEO, Google Business Profile optimization Phoenix, small business SEO Phoenix AZ, technical SEO Phoenix',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-phoenix-az',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const route of routes) {
  let html = template;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeKeywords = escapeHtml(route.keywords);
  const safeCanonical = escapeHtml(route.canonical);

  html = html.replace(
    /<title[^>]*>[\s\S]*?<\/title>/i,
    `<title data-rh="true">${safeTitle}</title>`
  );
  html = html.replace(
    /<meta[^>]*name=["']description["'][^>]*>/i,
    `<meta data-rh="true" name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta[^>]*name=["']keywords["'][^>]*>/i,
    `<meta data-rh="true" name="keywords" content="${safeKeywords}" />`
  );
  html = html.replace(
    /<link[^>]*rel=["']canonical["'][^>]*>/i,
    `<link data-rh="true" rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta[^>]*property=["']og:title["'][^>]*>/i,
    `<meta data-rh="true" property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta[^>]*property=["']og:description["'][^>]*>/i,
    `<meta data-rh="true" property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta[^>]*property=["']og:url["'][^>]*>/i,
    `<meta data-rh="true" property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta[^>]*name=["']twitter:title["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta[^>]*name=["']twitter:description["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:description" content="${safeDesc}" />`
  );

  const outDir = path.join(distDir, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`Generated static meta HTML for /${route.path}`);
}
