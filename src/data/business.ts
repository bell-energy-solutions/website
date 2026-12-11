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

export const serviceArea = {
  summary: 'Eastern Washington and North Idaho',
  base: 'Spokane, WA',
  line: 'Eastern Washington and North Idaho, based in Spokane',
  // Example towns (owner-approved); the service area is the two regions, not only these towns.
  regions: [
    {
      name: 'Eastern Washington',
      state: 'WA',
      towns: ['Spokane', 'Spokane Valley', 'Liberty Lake', 'Cheney', 'Airway Heights', 'Mead', 'Deer Park'],
    },
    {
      name: 'North Idaho',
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
    short: 'Help getting your project to meet the Washington State Energy Code.',
    homeowners: false,
  },
  {
    slug: 'eri-scores',
    name: 'ERI Scores',
    short: 'A single score for how a home performs, produced by a BSI Level 2 Verifier.',
    homeowners: false,
  },
];
