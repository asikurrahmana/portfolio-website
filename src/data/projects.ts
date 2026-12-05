export type ProjectCategory = 'Digital Marketing' | 'Website SEO' | 'Local SEO';

export interface Project {
    id: string;
    title: string;
    category: ProjectCategory;
    description: string;
    image: string;
    tags: string[];
    link: string;
    video?: string;
}

export const projects: Project[] = [
    {
        id: '1',
        title: 'Infinity Garage Doors — Local 3-Pack',
        category: 'Local SEO',
        description: 'Ranked #1 in Google Maps Local 3-Pack across 14 service zip codes via Google Business Profile optimization, NAP citation cleanup, and geo-targeted service pages.',
        image: '/projects/optimized/infinitygaragedoorsrepairs.webp',
        tags: ['Google Business Profile', 'Local 3-Pack', '+210% Calls'],
        link: ''
    },
    {
        id: '2',
        title: 'Pedestal E-Commerce — Organic Scale',
        category: 'Website SEO',
        description: 'Full technical SEO overhaul, Core Web Vitals optimization, and commercial keyword clustering that grew non-branded organic traffic by 285% in 6 months.',
        image: '/projects/optimized/pedestal.webp',
        tags: ['Technical SEO', 'On-Page SEO', '+285% Traffic'],
        link: ''
    },
    {
        id: '3',
        title: 'JLN Solar — Paid Lead Generation',
        category: 'Digital Marketing',
        description: 'High-intent Google Search & Meta retargeting funnel with GA4 server-side conversion tracking, cutting cost-per-qualified-lead by 44% while scaling monthly bookings.',
        image: '/projects/optimized/jlnsolars.webp',
        tags: ['Google Ads', 'Meta Ads', '4.6x ROAS'],
        link: ''
    },
    {
        id: '4',
        title: 'BuyMyLand — Dallas Local Search',
        category: 'Local SEO',
        description: 'Captured top local rankings for high-value real estate acquisition keywords in Dallas, TX through hyper-local landing pages, local schema, and review velocity.',
        image: '/projects/optimized/buymyland.webp',
        tags: ['Local Schema', 'Geo Landing Pages', 'Top 3 Maps'],
        link: ''
    },
    {
        id: '5',
        title: 'LeadsRecovery — Full-Funnel Growth',
        category: 'Digital Marketing',
        description: 'End-to-end digital marketing architecture combining conversion-optimized landing pages, email drip sequences, and paid acquisition to lift lead conversion by 62%.',
        image: '/projects/optimized/leadsrecovery.webp',
        tags: ['CRO Funnel', 'Paid Acquisition', '+62% Leads'],
        link: ''
    },
    {
        id: '6',
        title: 'Pillar Engineering — Technical SEO',
        category: 'Website SEO',
        description: 'Resolved 400+ crawl & indexation bottlenecks, rebuilt internal linking architecture, and secured 35+ high-DR industry backlinks for page-one B2B visibility.',
        image: '/projects/optimized/pillarengineerings.webp',
        tags: ['Site Audit', 'Link Building', 'B2B SEO'],
        link: ''
    },
    {
        id: '7',
        title: 'Gordon Builders — Map Pack Dominance',
        category: 'Local SEO',
        description: 'Complete Google Business Profile overhaul, local directory citation building, and neighborhood project showcases driving consistent high-ticket construction inquiries.',
        image: '/projects/optimized/gordonbuildersinc.webp',
        tags: ['GBP Optimization', 'Citations', '+175% Direction Clicks'],
        link: ''
    },
    {
        id: '8',
        title: 'Pooches Emporium UK — E-Com SEO',
        category: 'Website SEO',
        description: 'Product schema implementation, category page SEO rewrites, and long-tail buyer intent targeting that doubled organic e-commerce revenue year-over-year.',
        image: '/projects/optimized/poochemporium-co-uk.webp',
        tags: ['E-Commerce SEO', 'Product Schema', '2x Organic Sales'],
        link: ''
    },
    {
        id: '9',
        title: 'BHV Care — Healthcare Digital Growth',
        category: 'Digital Marketing',
        description: 'Targeted local search ads and patient education content marketing strategy designed to increase clinic bookings with transparent Looker Studio ROI reporting.',
        image: '/projects/optimized/bhv-care.webp',
        tags: ['Search Ads', 'Content Marketing', 'GA4 Tracking'],
        link: ''
    },
    {
        id: '10',
        title: 'Mayberry Media — Local Studio SEO',
        category: 'Local SEO',
        description: 'Optimized Google Business Profile categories, geo-tagged portfolio imagery, and client review workflows to rank #1 for local commercial photography searches.',
        image: '/projects/optimized/mayberrymediaphotography.webp',
        tags: ['Review Growth', 'Local Citations', '#1 Local Pack'],
        link: ''
    },
    {
        id: '11',
        title: 'AutoTrader Africa — Content & SEO',
        category: 'Website SEO',
        description: 'Scaled programmatic SEO templates, faceted navigation canonicals, and editorial authority hubs to capture 120K+ monthly organic sessions.',
        image: '/projects/optimized/autotraderafrica.webp',
        tags: ['Programmatic SEO', 'Topical Authority', '120K+ Visits/mo'],
        link: ''
    },
    {
        id: '12',
        title: 'Rodrigue & Sons — Multi-Channel Ads',
        category: 'Digital Marketing',
        description: 'Combined Meta brand awareness, Google Local Services Ads, and remarketing funnels to keep service calendars booked out 4 weeks in advance.',
        image: '/projects/optimized/rodrigue-sons.webp',
        tags: ['Meta & Google Ads', 'Retargeting', 'Lead Gen'],
        link: ''
    }
];
