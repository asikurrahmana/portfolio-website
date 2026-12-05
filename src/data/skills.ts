export interface SkillGroup {
    category: string;
    skills: {
        name: string;
        level: number; // 0 to 100
        description: string;
        subSkills: string[];
    }[];
}

export const skillGroups: SkillGroup[] = [
    {
        category: 'Digital Marketing & Paid Growth',
        skills: [
            {
                name: 'Performance Advertising',
                level: 96,
                description: 'Data-driven paid acquisition campaigns across Google Search, Display, and Meta Ads engineered for lower CPA and scalable ROAS.',
                subSkills: ['Google Ads', 'Meta Ads', 'Retargeting', 'A/B Testing']
            },
            {
                name: 'Funnel & Conversion Strategy',
                level: 94,
                description: 'Designing full-funnel customer journeys, landing page optimization, and lead nurturing systems that convert traffic into paying customers.',
                subSkills: ['CRO', 'Landing Pages', 'Lead Generation', 'Email Automation']
            },
            {
                name: 'Analytics & Attribution',
                level: 95,
                description: 'End-to-end conversion tracking with GA4, Google Tag Manager, and Looker Studio dashboards for crystal-clear ROI reporting.',
                subSkills: ['GA4', 'Tag Manager', 'Looker Studio', 'KPI Reporting']
            }
        ]
    },
    {
        category: 'Website SEO & Organic Growth',
        skills: [
            {
                name: 'Technical SEO Audits',
                level: 98,
                description: 'Deep site architecture audits covering crawlability, indexation, Core Web Vitals, canonicals, XML sitemaps, and structured JSON-LD schema.',
                subSkills: ['Core Web Vitals', 'Schema Markup', 'Crawl Budget', 'Site Speed']
            },
            {
                name: 'On-Page & Content SEO',
                level: 96,
                description: 'Search-intent keyword research, topical authority clustering, internal linking blueprints, and high-converting editorial optimization.',
                subSkills: ['Keyword Research', 'Topical Maps', 'On-Page Optimization', 'Content Audits']
            },
            {
                name: 'Off-Page & Authority Building',
                level: 92,
                description: 'White-hat link acquisition, digital PR outreach, competitor backlink gap analysis, and domain authority growth strategies.',
                subSkills: ['Link Building', 'Digital PR', 'Competitor Analysis', 'Ahrefs / Semrush']
            }
        ]
    },
    {
        category: 'Local SEO & Google Maps Dominance',
        skills: [
            {
                name: 'Google Business Profile Mastery',
                level: 99,
                description: 'Complete GBP setup, category optimization, geo-tagged media, Q&A management, and weekly posting systems that drive direct calls and direction requests.',
                subSkills: ['GBP Optimization', 'Local 3-Pack', 'Service Areas', 'Posts & Updates']
            },
            {
                name: 'Local Citations & NAP Consistency',
                level: 95,
                description: 'Building clean, authoritative local directory citations and resolving duplicate listings to strengthen geo-relevance signals.',
                subSkills: ['NAP Audits', 'Local Directories', 'Citation Building', 'Local Schema']
            },
            {
                name: 'Reputation & Geo-Grid Tracking',
                level: 93,
                description: 'Automated customer review generation workflows and hyper-local geo-grid rank tracking across target neighborhoods and cities.',
                subSkills: ['Review Velocity', 'Geo-Grid Maps', 'Local Landing Pages', 'Competitor Tracking']
            }
        ]
    }
];
