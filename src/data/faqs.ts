// Common questions shown on the blower door pages (visible text plus FAQPage structured data)
// and in /llms.txt. Every answer restates a fact from business-facts.md or from the page it sits on.
// Don't add "best" or "#1 rated" style claims here: nothing in business-facts.md backs them.
import { business, serviceArea, credentials } from './business';

export type Faq = {
  q: string;
  a: string;
  more?: { href: string; label: string };
};

const list = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
const [washington, idaho] = serviceArea.regions;
const retrotec = credentials.find((c) => c.includes('Retrotec'));
const otherCredentials = credentials.filter((c) => c !== retrotec);
const noPrices = `We don't list prices. ${business.quoteLine}`;

export const residentialFaqs: Faq[] = [
  {
    q: 'Who does blower door testing in Spokane?',
    a: `We do. We're a Spokane-based company providing third-party blower door (air leakage) testing for homes and commercial buildings across ${serviceArea.summary}.`,
  },
  {
    q: 'What areas do you serve?',
    a: `${serviceArea.summary}. That includes ${list.format(washington.towns)} in Washington, and ${list.format(idaho.towns)} in Idaho.`,
    more: { href: '/service-area/', label: 'See the service area' },
  },
  {
    q: 'What does a blower door test measure?',
    a: 'How much air a building leaks. A fan sealed into an exterior doorway holds the building at a set pressure difference, typically 50 pascals, and the airflow needed to hold that pressure shows how leaky the building envelope is. Results are commonly reported as CFM50 (airflow at 50 Pa) and ACH50 (air changes per hour at 50 Pa).',
  },
  {
    q: 'Does the Washington State Energy Code require a blower door test?',
    a: 'The Washington State Energy Code requires air leakage testing of new homes. We provide that test as a third party.',
  },
  {
    q: 'What certifications do you hold?',
    a: `${retrotec}. Our other credentials: ${otherCredentials.join('; ')}.`,
  },
  {
    q: 'Can homeowners book a blower door test?',
    a: 'Yes. Homeowners can book blower door testing, radon testing, and thermal imaging.',
  },
  {
    q: 'How much does a blower door test cost?',
    a: noPrices,
  },
  {
    q: 'How do I schedule a blower door test?',
    a: `Call ${business.phone} or send us a message through the contact page. Hours are ${business.hours}, by appointment only.`,
    more: { href: '/contact/', label: 'Contact us' },
  },
];

export const commercialFaqs: Faq[] = [
  {
    q: 'Who does commercial blower door testing in Spokane?',
    a: `We do. We're a Spokane-based company providing third-party commercial blower door testing, including multi-fan setups, across ${serviceArea.summary}.`,
  },
  {
    q: 'What is a multi-fan blower door test?',
    a: 'Large buildings need more airflow than a single fan can deliver. A multi-fan setup runs several blower door fans together, controlled as one system, to reach the target test pressure on bigger building envelopes.',
  },
  {
    q: 'Can you help our project meet the Washington State Energy Code?',
    a: 'Yes. We help builders, architects, and engineering firms achieve the Washington State Energy Code on commercial projects with third-party blower door testing.',
  },
  {
    q: 'How are commercial blower door results reported?',
    a: 'Commonly as airflow normalized to the building envelope area at a stated test pressure, so buildings of different sizes can be compared.',
  },
  {
    q: 'What do you need to get started?',
    a: `Your plan set or project details. Send them through the contact page or call ${business.phone}, and we'll talk through what your building needs.`,
    more: { href: '/contact/', label: 'Contact us' },
  },
  {
    q: 'How much does commercial blower door testing cost?',
    a: noPrices,
  },
  {
    q: 'Do you also test homes?',
    a: 'Yes. We provide third-party blower door testing for homes, for builders and homeowners.',
    more: { href: '/services/blower-door-testing/', label: 'Blower door testing for homes' },
  },
];
