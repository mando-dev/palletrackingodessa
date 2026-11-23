import site from '../data/site.mjs';
import guides from '../data/guides.mjs';
import { P, abs } from '../lib/seo.mjs';

export function GET() {
  const lines = [
    `# ${site.brand}`,
    '',
    `> ${site.metaDescription}`,
    '',
    site.disclosure,
    `Phone: ${site.phoneDisplay}`,
    `Area: ${site.city}, ${site.stateAbbr} and ${site.region}`,
    '',
    '## Services',
    ...site.services.map((s) => `- [${s.name}](${abs(P.service(s))}): ${s.short}`),
    '',
    '## Service areas',
    ...site.areas.map((a) => `- [${a.name}, ${site.stateAbbr}](${abs(P.area(a))})`),
    '',
    '## Guides',
    ...guides.map((g) => `- [${g.h1}](${abs(P.guide(g))}): ${g.desc}`),
    '',
    '## More',
    `- [${site.costNav}](${abs(P.cost)})`,
    `- [FAQ](${abs('/faq/')})`,
    `- [Contact](${abs('/contact/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
