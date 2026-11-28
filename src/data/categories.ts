/**
 * Editorial taxonomy. The category slug is also the first URL segment of
 * guides: /[category]/[slug]/.
 * Icons are original SVG paths (viewBox 0 0 24 24, stroke).
 */
export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: string;
  name: string;
  /** Short label for the navigation bar. */
  short: string;
  description: string;
  icon: string;
  subcategories: Subcategory[];
}

export const CATEGORIES = [
  {
    slug: 'investing',
    name: 'Investing',
    short: 'Investing',
    description:
      'Stocks, bonds, funds and ETFs: how investment products work, how to value them and how to build a diversified portfolio.',
    icon: 'M4 19h16M6 16V10m4 6V6m4 10v-4m4 4V8',
    subcategories: [
      { slug: 'stocks', name: 'Stocks' },
      { slug: 'bonds', name: 'Bonds' },
      { slug: 'funds-and-etfs', name: 'Funds & ETFs' },
      { slug: 'portfolio', name: 'Portfolio Management' },
      { slug: 'valuation', name: 'Valuation & Ratios' },
    ],
  },
  {
    slug: 'personal-finance',
    name: 'Personal Finance',
    short: 'Personal Finance',
    description:
      'Budgeting, saving, debt, retirement and insurance: practical tools to manage your everyday finances with confidence.',
    icon: 'M4 9h16v10H4zM8 9V6a4 4 0 0 1 8 0v3m-4 4v3',
    subcategories: [
      { slug: 'saving', name: 'Saving & Budgeting' },
      { slug: 'retirement', name: 'Retirement' },
      { slug: 'credit', name: 'Loans & Mortgages' },
      { slug: 'insurance', name: 'Insurance' },
    ],
  },
  {
    slug: 'economy',
    name: 'Economy',
    short: 'Economy',
    description:
      'Inflation, GDP, monetary and fiscal policy: the concepts you need to follow economic news and understand the business cycle.',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0m9-9v18M3.6 9h16.8M3.6 15h16.8',
    subcategories: [
      { slug: 'macroeconomics', name: 'Macroeconomics' },
      { slug: 'monetary-policy', name: 'Monetary Policy' },
      { slug: 'fiscal-policy', name: 'Fiscal Policy' },
      { slug: 'indicators', name: 'Economic Indicators' },
    ],
  },
  {
    slug: 'markets',
    name: 'Markets & Trading',
    short: 'Markets',
    description:
      'How exchanges, indexes, orders and derivatives work, and the risks that come with trading in financial markets.',
    icon: 'M3 17l5-5 4 4 8-8m0 0h-5m5 0v5',
    subcategories: [
      { slug: 'stock-markets', name: 'Exchanges & Indexes' },
      { slug: 'orders', name: 'Orders & Execution' },
      { slug: 'derivatives', name: 'Derivatives' },
      { slug: 'analysis', name: 'Market Analysis' },
    ],
  },
  {
    slug: 'banking',
    name: 'Banking & Payments',
    short: 'Banking',
    description:
      'Accounts, cards, transfers, interest rates and consumer protection: how banks and the payment system work.',
    icon: 'M3 10l9-6 9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18',
    subcategories: [
      { slug: 'accounts-and-cards', name: 'Accounts & Cards' },
      { slug: 'payments', name: 'Payments' },
      { slug: 'rates-and-fees', name: 'Rates & Fees' },
      { slug: 'consumer-protection', name: 'Consumer Protection' },
    ],
  },
  {
    slug: 'crypto',
    name: 'Crypto',
    short: 'Crypto',
    description:
      'Blockchain, bitcoin, stablecoins and the EU rules on crypto-assets, with a clear focus on the risks involved.',
    icon: 'M7 4h10l4 8-4 8H7l-4-8zm2 8h6m-3-3v6',
    subcategories: [
      { slug: 'basics', name: 'Crypto Basics' },
      { slug: 'stablecoins', name: 'Stablecoins' },
      { slug: 'regulation', name: 'Regulation' },
    ],
  },
  {
    slug: 'taxes',
    name: 'Taxes',
    short: 'Taxes',
    description:
      'How income, investment returns and property are taxed, with a European focus and clear explanations of Italian rules.',
    icon: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5',
    subcategories: [
      { slug: 'income-tax', name: 'Income Tax' },
      { slug: 'investment-tax', name: 'Investment Taxes' },
      { slug: 'tax-returns', name: 'Tax Returns' },
    ],
  },
  {
    slug: 'corporate-finance',
    name: 'Corporate Finance',
    short: 'Corporate Finance',
    description:
      'Financial statements, ratios, company valuation and capital structure: finance seen from the company’s side.',
    icon: 'M4 21V8l8-5 8 5v13M9 21v-6h6v6M9 11h.01M15 11h.01',
    subcategories: [
      { slug: 'financial-statements', name: 'Financial Statements' },
      { slug: 'ratios', name: 'Financial Ratios' },
      { slug: 'valuation', name: 'Company Valuation' },
      { slug: 'capital-structure', name: 'Capital Structure' },
    ],
  },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export function getCategory(slug: string): Category {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) throw new Error(`Unknown category: ${slug}`);
  return cat;
}
