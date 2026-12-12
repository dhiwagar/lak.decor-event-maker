export interface SeoKeywordCluster {
  id: string;
  name: string;
  description: string;
  keywords: string[];
}

export const TARGET_SEO_KEYWORDS_100: SeoKeywordCluster[] = [
  {
    id: 'core-6-keywords',
    name: 'Focused 6 Primary Google Index Keywords',
    description: 'Exact priority phrases for Google indexing in Pondicherry',
    keywords: [
      'Pondicherry wedding stage decoration',
      'mandap decoration in Pondicherry',
      'wedding planner in Pondicherry',
      'Pondicherry event management',
      'traditional stage decoration at Pondicherry',
      'best wedding decoration at Pondicherry',
    ],
  },
];

export const ALL_TARGET_KEYWORDS_100: string[] = TARGET_SEO_KEYWORDS_100.flatMap(
  (cluster) => cluster.keywords
);
