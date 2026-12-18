// /llms.txt: a plain-language summary of the site for AI assistants and search tools.
// Built from the same data as the pages (src/data), so it can't drift from business-facts.md.
// Facts only: no instructions to AI, and no claims the website itself doesn't make.
import type { APIRoute } from 'astro';
import { business, serviceArea, credentials, services, standardPrices, priceText, bulkPricingLine } from '../data/business';
import { residentialFaqs, commercialFaqs, type Faq } from '../data/faqs';

const url = (path: string) => `${business.url}${path}`;
const list = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
const [washington, idaho] = serviceArea.regions;

const qa = (faqs: Faq[]) =>
  faqs.map((f) => `### ${f.q}\n${f.a}${f.more ? ` ${f.more.label}: ${url(f.more.href)}` : ''}`).join('\n\n');

const body = `# ${business.name}

> ${business.name} is a Spokane-based company serving ${serviceArea.summary}. We help people design comfortable, long-lasting homes through consulting, design, and third-party testing, including blower door (air leakage) testing for homes and commercial buildings.

This is a summary of ${business.url} for AI assistants and search tools. "We" means ${business.name}.

## Business details
- Name: ${business.name}
- Website: ${business.url}
- Phone: ${business.phone}
- Email: ${business.email}
- Based in: ${serviceArea.base}. No public office address.
- Service area: ${washington.name} (including ${list.format(washington.towns)}) and ${idaho.name} (including ${list.format(idaho.towns)})
- Hours: ${business.hours}. ${business.hoursNote}
- Pricing: our standard prices are listed below and at ${url('/pricing/')}. ${bulkPricingLine} For work not listed: ${business.quoteLine}
- Who we work with: builders, architects, engineering firms, and home designers. Homeowners can book blower door testing, radon testing, and thermal imaging.

## Credentials
${credentials.map((c) => `- ${c}`).join('\n')}

## Standard prices
These are our standard prices. Every price is plus mileage. ${bulkPricingLine}
${standardPrices.map((p) => `- ${p.name}: ${priceText(p.dollars)}`).join('\n')}

## Services
${services.map((s) => `- [${s.name}](${url(`/services/${s.slug}/`)}): ${s.short}${s.homeowners ? ' Also for homeowners.' : ''}`).join('\n')}

## Blower door testing for homes: common questions
${qa(residentialFaqs)}

## Commercial blower door testing: common questions
${qa(commercialFaqs)}

## More pages
- [Standard prices](${url('/pricing/')})
- [Service area](${url('/service-area/')})
- [About](${url('/about/')})
- [Contact](${url('/contact/')})
`;

// The host serves .txt files without a charset, so keep the file plain ASCII:
// an en dash (as in the hours) could otherwise show up as stray characters.
const ascii = (text: string) => text.replaceAll('–', '-');

export const GET: APIRoute = () =>
  new Response(ascii(body), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
