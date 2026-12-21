// Business details used across the site. Every value here comes from business-facts.md
// (approved by the owner 2026-10-22). Change facts there first, then here.

export const business = {
  name: 'Bell Energy Solutions',
  owner: 'Caleb',
  url: 'https://bellenergysolutions.com',
  phone: '509-903-6458',
  phoneHref: 'tel:+15099036458',
  email: 'caleb@bellenergysolutions.com',
  hours: 'Monday–Friday, 8 am–5 pm',
  hoursNote: 'By appointment only. Closed on holidays.',
  quoteLine: 'Contact us for a quote.',
};

// Standard prices (business-facts.md, owner 2026-12-18). Every price is plus mileage.
// Say only "plus mileage": the owner does not publish a per-mile rate.
// They are our standard prices, not "homeowner prices". Work not listed here is by quote.
export type StandardPrice = { name: string; dollars: number; slug?: string };
export const standardPrices: StandardPrice[] = [
  { name: 'Blower door test', dollars: 200, slug: 'blower-door-testing' },
  { name: 'Duct leakage test', dollars: 275 },
  { name: 'Blower door and duct leakage test combo', dollars: 350 },
  { name: 'Thermal imaging', dollars: 150, slug: 'thermal-imaging' },
  { name: 'Radon test', dollars: 225, slug: 'radon-testing' },
];
export const priceText = (dollars: number) => `$${dollars} plus mileage`;
export const bulkPricingLine =
  'We do bulk pricing for subdivisions, neighborhoods, and repeat customers. Contact us for a quote.';
const priceOf = (name: string) => priceText(standardPrices.find((p) => p.name === name)!.dollars);
// One-line versions for the "Pricing" row on the service pages and the common questions.
export const standardPriceLines = {
  blowerDoor: `Our standard price for a blower door test is ${priceOf('Blower door test')}, or ${priceOf('Blower door and duct leakage test combo')} together with a duct leakage test. ${bulkPricingLine}`,
  thermal: `Our standard price for thermal imaging is ${priceOf('Thermal imaging')}. ${bulkPricingLine}`,
  radon: `Our standard price for a radon test is ${priceOf('Radon test')}. ${bulkPricingLine}`,
};

export const serviceArea = {
  summary: 'Eastern Washington and Northern Idaho',
  base: 'Spokane, WA',
  line: 'Eastern Washington and Northern Idaho',
  // Example towns (owner-approved); the service area is the two regions, not only these towns.
  regions: [
    {
      name: 'Eastern Washington',
      state: 'WA',
      towns: ['Spokane', 'Spokane Valley', 'Liberty Lake', 'Cheney', 'Airway Heights', 'Mead', 'Deer Park'],
    },
    {
      name: 'Northern Idaho',
      state: 'ID',
      towns: ["Coeur d'Alene", 'Post Falls', 'Hayden', 'Rathdrum'],
    },
  ],
};

export const credentials = [
  'Building Science Institute (BSI) Level 2 Verifier',
  'ENERGY STAR Verifier and ENERGY STAR Partner',
  'DOE Zero Energy Ready Home certified',
  'NRPP certified (National Radon Proficiency Program)',
  'Retrotec certified for residential blower door testing',
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  homeowners: boolean;
};

// Order matters: the owner leads with consulting, design, and third-party testing;
// ERI scores come after, as proof of results (business-facts.md, Positioning).
export const services: Service[] = [
  {
    slug: 'design-consulting',
    name: 'Consulting & Design',
    short: 'Help with the design decisions that make a home comfortable and long-lasting, before anything gets built.',
    homeowners: false,
  },
  {
    slug: 'blower-door-testing',
    name: 'Blower Door Testing',
    short: 'We measure how much air a home leaks. Third-party results from a Retrotec-certified tester.',
    homeowners: true,
  },
  {
    slug: 'commercial-blower-door-testing',
    name: 'Commercial Blower Door Testing',
    short: 'Air leakage testing for commercial buildings, with multi-fan setups for the larger ones, to help you meet the Washington State Energy Code.',
    homeowners: false,
  },
  {
    slug: 'thermal-imaging',
    name: 'Thermal Imaging',
    short: 'Infrared imaging that shows where a building leaks air or is missing insulation.',
    homeowners: true,
  },
  {
    slug: 'radon-testing',
    name: 'Radon Testing',
    short: 'Find out your radon level with a test from an NRPP-certified professional.',
    homeowners: true,
  },
  {
    slug: 'energy-code-compliance',
    name: 'Energy Code Compliance',
    short: 'We get your project to meet the Washington State Energy Code.',
    homeowners: false,
  },
  {
    slug: 'energy-credit-design',
    name: 'Energy Credit Design',
    short: 'The most cost-effective and energy-efficient way for your new home to meet the Washington State Energy Code.',
    homeowners: false,
  },
  {
    slug: 'eri-scores',
    name: 'ERI Scores',
    short: 'A single score for how a home performs, produced by a BSI Level 2 Verifier.',
    homeowners: false,
  },
];
