/**
 * Registry of the financial calculators published under /tools/.
 * Every calculator runs entirely in the reader's browser: nothing is sent or stored.
 * Icons are original line drawings (24×24 viewBox, stroke only).
 */
export interface Tool {
  slug: string;
  /** Page title (H1). */
  name: string;
  /** Card label on the tools index and home page. */
  short: string;
  /** Meta description, max 160 characters. */
  description: string;
  /** Dek under the title. */
  lead: string;
  /** SVG path data for the icon. */
  icon: string;
  /** Related reading: internal paths and labels (published pages only). */
  related: { label: string; href: string }[];
}

export const TOOLS: Tool[] = [
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    short: 'Compound Interest',
    description: 'Estimate how savings grow with compound interest and regular monthly deposits, with a year-by-year table and chart. Free, private, no sign-up.',
    lead: 'See how an initial amount and regular monthly deposits could grow over time when interest is reinvested.',
    icon: 'M4 19h16M6 16v-3M10 16V9M14 16v-5M18 16V5M5 9l4-3 4 3 5-5',
    related: [
      { label: 'Compound Interest', href: '/terms/compound-interest/' },
      { label: 'Rate of Return', href: '/terms/rate-of-return/' },
      { label: 'How to Start Investing', href: '/investing/how-to-start-investing/' },
    ],
  },
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    short: 'Mortgage Payment',
    description: 'Calculate the monthly payment, total interest and yearly amortization schedule of a fixed-rate mortgage. Free, private, no sign-up.',
    lead: 'Estimate the monthly installment of a fixed-rate mortgage and see how each payment splits between interest and principal.',
    icon: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5',
    related: [
      { label: 'Mortgage', href: '/terms/mortgage/' },
      { label: 'Fixed-Rate vs. Variable-Rate Mortgages', href: '/personal-finance/fixed-vs-variable-mortgage/' },
      { label: 'Annual Percentage Rate (APR)', href: '/terms/apr/' },
    ],
  },
  {
    slug: 'savings-goal-calculator',
    name: 'Savings Goal Calculator',
    short: 'Savings Goal',
    description: 'Find out how much to set aside each month to reach a savings goal by a target date, given what you have already saved. Free and private.',
    lead: 'Work out the monthly amount needed to reach a target sum by a chosen date, starting from what you have already saved.',
    icon: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM12 12l7-7M16 5h3v3',
    related: [
      { label: 'How to Make a Household Budget', href: '/personal-finance/household-budget/' },
      { label: 'Emergency Fund', href: '/terms/emergency-fund/' },
      { label: 'Compound Interest', href: '/terms/compound-interest/' },
    ],
  },
  {
    slug: 'inflation-calculator',
    name: 'Inflation Calculator',
    short: 'Inflation & Purchasing Power',
    description: 'See how an assumed inflation rate erodes purchasing power over time and what real return your savings earn. Free, private, no sign-up.',
    lead: 'Estimate how much prices could rise over time and what your money will be worth in today’s terms, at an inflation rate you choose.',
    icon: 'M4 6h16l-1.5 9h-13zM7 19.5a1 1 0 1 0 0-.01M17 19.5a1 1 0 1 0 0-.01M12 8.5v4M10.5 11l1.5 1.5 1.5-1.5',
    related: [
      { label: 'Inflation', href: '/terms/inflation/' },
      { label: 'Interest Rate', href: '/terms/interest-rate/' },
      { label: 'How ECB Monetary Policy Works', href: '/economy/ecb-monetary-policy/' },
    ],
  },
  {
    slug: 'investment-return-calculator',
    name: 'Investment Return Calculator',
    short: 'Investment Return (CAGR)',
    description: 'Calculate the total return and the compound annual growth rate (CAGR) of an investment, plus its doubling time. Free, private, no sign-up.',
    lead: 'Turn a starting value and an ending value into a total return and an annualized growth rate you can compare across investments.',
    icon: 'M4 20V4M4 20h16M7 15l4-4 3 3 6-6M16 8h4v4',
    related: [
      { label: 'Rate of Return', href: '/terms/rate-of-return/' },
      { label: 'Compound Interest', href: '/terms/compound-interest/' },
      { label: 'Stocks vs. Bonds', href: '/investing/stocks-vs-bonds/' },
    ],
  },
  {
    slug: 'emergency-fund-calculator',
    name: 'Emergency Fund Calculator',
    short: 'Emergency Fund',
    description: 'Size an emergency fund from your essential monthly expenses, see the gap to your target and how long it takes to close it. Free and private.',
    lead: 'Add up your essential monthly expenses to size a cash cushion for job loss, repairs or other unexpected costs.',
    icon: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4',
    related: [
      { label: 'Emergency Fund', href: '/terms/emergency-fund/' },
      { label: 'How to Make a Household Budget', href: '/personal-finance/household-budget/' },
      { label: 'Current Account', href: '/terms/current-account/' },
    ],
  },
];

export const toolPath = (slug: string) => `/tools/${slug}/`;
export const getTool = (slug: string): Tool => {
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown tool: ${slug}`);
  return t;
};
