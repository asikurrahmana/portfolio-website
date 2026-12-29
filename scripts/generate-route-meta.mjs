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
    title: 'SEO Services in USA | Rank #1 on Google Maps & Search',
    description:
      'Grow organic leads with proven SEO services in USA. Rank #1 in Google Maps 3-Pack and organic search across United States cities with white-hat SEO today.',
    keywords:
      'SEO services in USA, local SEO services USA, SEO services in United States, best SEO company in USA, small business SEO USA, Google Business Profile optimization USA, technical SEO United States',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-usa',
  },
  {
    path: 'seo-services-in-new-york',
    title: 'SEO Services in New York | Rank #1 in NYC Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in New York. Rank #1 in NYC Google Maps 3-Pack and organic search across Manhattan, Brooklyn, and Queens.',
    keywords:
      'SEO services New York, NYC local SEO, New York SEO company, SEO consultant New York, Manhattan SEO services, Brooklyn local SEO, Queens SEO, Google Business Profile NYC',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-new-york',
  },
  {
    path: 'seo-services-in-new-jersey',
    title: 'SEO Services in New Jersey | Rank #1 in NJ Maps & Google',
    description:
      'Grow local leads with white-hat SEO services in New Jersey. Rank #1 in Google Maps 3-Pack and organic search across Newark, Jersey City, Edison, and Bergen.',
    keywords:
      'SEO services New Jersey, NJ local SEO, New Jersey SEO company, SEO consultant New Jersey, Bergen County SEO, Jersey City local SEO, Newark SEO, Edison SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-new-jersey',
  },
  {
    path: 'seo-services-in-manhattan',
    title: 'SEO Services in Manhattan | Rank #1 on Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Manhattan. Rank #1 in Google Maps 3-Pack and organic search across Midtown, SoHo, Chelsea, and FiDi today.',
    keywords:
      'SEO services Manhattan, Manhattan local SEO, Manhattan SEO company, SEO consultant Manhattan, Midtown SEO services, SoHo local SEO, Financial District SEO, Upper East Side SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-manhattan',
  },
  {
    path: 'seo-services-in-brooklyn',
    title: 'SEO Services in Brooklyn | Rank #1 on Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Brooklyn. Rank #1 in Google Maps 3-Pack and organic search across Williamsburg, DUMBO, and Park Slope.',
    keywords:
      'SEO services Brooklyn, Brooklyn local SEO, Brooklyn SEO company, SEO consultant Brooklyn, Williamsburg SEO services, DUMBO SEO, Park Slope local SEO, Google Business Profile Brooklyn',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-brooklyn',
  },
  {
    path: 'seo-services-in-queens',
    title: 'SEO Services in Queens | #1 on Google Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Queens. Rank #1 in Google Maps 3-Pack and organic search across Astoria, Long Island City, and Flushing.',
    keywords:
      'SEO services Queens, Queens local SEO, Queens SEO company, SEO consultant Queens, Astoria SEO services, Long Island City SEO, Flushing SEO, Forest Hills local SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-queens',
  },
  {
    path: 'seo-services-in-the-bronx',
    title: 'SEO Services in The Bronx | #1 on Google Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in The Bronx. Rank #1 in Google Maps 3-Pack and organic search across Riverdale, Fordham, and Pelham Bay.',
    keywords:
      'SEO services The Bronx, Bronx local SEO, Bronx SEO company, SEO consultant The Bronx, Riverdale SEO services, Fordham local SEO, Pelham Bay SEO, Mott Haven SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-the-bronx',
  },
  {
    path: 'seo-services-in-staten-island',
    title: 'SEO Services in Staten Island | #1 on Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Staten Island. Rank #1 in Google Maps 3-Pack and organic search across St. George, New Dorp, and Tottenville.',
    keywords:
      'SEO services Staten Island, Staten Island local SEO, Staten Island SEO company, SEO consultant Staten Island, St. George SEO, New Dorp local SEO, Tottenville SEO, Great Kills SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-staten-island',
  },
  {
    path: 'seo-services-in-texas',
    title: 'SEO Services in Texas | Rank #1 on Google Maps & Search',
    description:
      'Grow organic leads with white-hat SEO services in Texas. Rank #1 in Google Maps 3-Pack and organic search across Houston, Dallas, Austin, and San Antonio.',
    keywords:
      'SEO services in Texas, Texas local SEO, Texas SEO company, SEO consultant in Texas, Houston SEO services, Dallas Fort Worth SEO, Austin SEO services, San Antonio local SEO, small business SEO Texas',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-texas',
  },
  {
    path: 'seo-services-in-jacksonville-fl',
    title: 'SEO Services in Jacksonville FL | #1 on Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Jacksonville FL. Rank #1 in Google Maps 3-Pack and organic search across Duval County, Mandarin, and Beaches.',
    keywords:
      'SEO services Jacksonville FL, Jacksonville SEO company, Jacksonville local SEO, SEO consultant Jacksonville FL, First Coast SEO, Duval County local SEO, Mandarin SEO, Jacksonville Beach SEO',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-jacksonville-fl',
  },
  {
    path: 'seo-services-in-san-diego-ca',
    title: 'SEO Services in San Diego CA | Rank #1 on Google Maps',
    description:
      'Grow local leads with white-hat SEO services in San Diego CA. Rank #1 in Google Maps 3-Pack and organic search across La Jolla, North Park, and Carlsbad.',
    keywords:
      'SEO services San Diego CA, San Diego SEO company, San Diego local SEO, SEO consultant San Diego, La Jolla SEO, North County San Diego SEO, Carlsbad SEO, Google Business Profile San Diego',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-san-diego-ca',
  },
  {
    path: 'seo-services-in-philadelphia-pa',
    title: 'SEO Services in Philadelphia PA | #1 on Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Philadelphia PA. Rank #1 in Google Maps 3-Pack and organic search across Center City, Fishtown, and Main Line.',
    keywords:
      'SEO services Philadelphia PA, Philadelphia SEO company, Philadelphia local SEO, SEO consultant Philadelphia, Center City SEO, Main Line SEO, Fishtown local SEO, Google Business Profile Philadelphia',
    canonical: 'https://www.localseoexpertpro.com/seo-services-in-philadelphia-pa',
  },
  {
    path: 'seo-services-in-phoenix-az',
    title: 'SEO Services in Phoenix AZ | Rank #1 on Maps & Search',
    description:
      'Grow local leads with white-hat SEO services in Phoenix AZ. Rank #1 in Google Maps 3-Pack and organic search across Scottsdale, Mesa, Tempe, and Chandler.',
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
