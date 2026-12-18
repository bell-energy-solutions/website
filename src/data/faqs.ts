// Common questions shown on the blower door pages (visible text plus FAQPage structured data)
// and in /llms.txt. Every answer restates a fact from business-facts.md or from the page it sits on.
// Don't add "best" or "#1 rated" style claims here: nothing in business-facts.md backs them.
import { business, serviceArea, credentials, standardPriceLines } from './business';

export type Faq = {
  q: string;
  a: string;
  more?: { href: string; label: string };
};

const list = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
const [washington, idaho] = serviceArea.regions;
const retrotec = credentials.find((c) => c.includes('Retrotec'));
const otherCredentials = credentials.filter((c) => c !== retrotec);
const noPrices = "We don't list prices for this on the site. Call or send a message and we'll give you a quote.";

export const residentialFaqs: Faq[] = [
  {
    q: 'Who does blower door testing in Spokane?',
    a: `We do. We're based in Spokane and run third-party blower door (air leakage) tests on homes and commercial buildings across ${serviceArea.summary}.`,
  },
  {
    q: 'What areas do you serve?',
    a: `${serviceArea.summary}. That includes ${list.format(washington.towns)} in Washington, and ${list.format(idaho.towns)} in Idaho. If your town isn't on the list, ask.`,
    more: { href: '/service-area/', label: 'See the service area' },
  },
  {
    q: 'What does a blower door test measure?',
    a: 'How much air the building leaks. We seal a fan into an exterior doorway, hold the building at a set pressure difference (typically 50 pascals), and measure the airflow it takes to stay there. Results usually come as CFM50 (airflow at 50 Pa) and ACH50 (air changes per hour at 50 Pa).',
  },
  {
    q: 'Does the Washington State Energy Code require a blower door test?',
    a: 'For new homes, yes. The Washington State Energy Code requires air leakage testing of new homes, and we run that test as a third party.',
  },
  {
    q: 'What certifications do you hold?',
    a: `We're ${retrotec}. Our other credentials: ${otherCredentials.join('; ')}.`,
  },
  {
    q: 'Can homeowners book a blower door test?',
    a: "Yes. You don't have to be a builder. Homeowners can book blower door testing, radon testing, and thermal imaging.",
  },
  {
    q: 'How much does a blower door test cost?',
    a: standardPriceLines.blowerDoor,
    more: { href: '/pricing/', label: 'See our standard prices' },
  },
  {
    q: 'How do I schedule a blower door test?',
    a: `Call ${business.phone} or send a message through the contact page. We work ${business.hours}, by appointment.`,
    more: { href: '/contact/', label: 'Contact us' },
  },
];

export const commercialFaqs: Faq[] = [
  {
    q: 'Who does commercial blower door testing in Spokane?',
    a: `We do. We're based in Spokane and test commercial buildings across ${serviceArea.summary}, including large ones that need a multi-fan setup.`,
  },
  {
    q: 'What is a multi-fan blower door test?',
    a: "It's a test that uses several blower door fans at once, controlled as one system. Large buildings need more airflow than one fan can deliver.",
  },
  {
    q: 'Can you help our project meet the Washington State Energy Code?',
    a: 'Yes. We work with builders, architects, and engineering firms on commercial projects, and we run the blower door test as a third party to help you meet the Washington State Energy Code.',
  },
  {
    q: 'How are commercial blower door results reported?',
    a: 'Usually as airflow per unit of building envelope area at a stated test pressure, so buildings of different sizes can be compared.',
  },
  {
    q: 'What do you need to get started?',
    a: `Your plan set or the project details. Send them through the contact page or call ${business.phone}, and we'll talk through what your building needs.`,
    more: { href: '/contact/', label: 'Contact us' },
  },
  {
    q: 'How much does commercial blower door testing cost?',
    a: noPrices,
  },
  {
    q: 'Do you also test homes?',
    a: 'Yes. We run third-party blower door tests on homes, for builders and for homeowners.',
    more: { href: '/services/blower-door-testing/', label: 'Blower door testing for homes' },
  },
];
