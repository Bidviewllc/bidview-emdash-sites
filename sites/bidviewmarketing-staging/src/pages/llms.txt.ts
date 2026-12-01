// llms.txt, generated from the page list so it never drifts from the site.
import { SITE_URL } from '../lib/site';
import { ENTRIES, getPage, INDUSTRY_PATHS } from '../lib/pages';

export const prerender = false;

const line = (path: string, label: string, text?: string) =>
  `- [${label}](${SITE_URL}${path})${text ? `: ${text}` : ''}`;

export function GET() {
  const have = ENTRIES.filter((e) => getPage(e.path));
  const desc = (p: string) => getPage(p)?.metaDescription;
  const group = (title: string, items: typeof have) =>
    items.length ? [`## ${title}`, '', ...items.map((e) => line(e.path, e.label, desc(e.path))), ''] : [];

  const industryHubs = INDUSTRY_PATHS.map((p) => have.find((e) => e.path === p)).filter((e) => !!e) as typeof have;
  const services = have.filter((e) => e.group === 'services');
  const industryPages = have.filter(
    (e) => e.kind !== 'article' && !['services', 'industries'].includes(e.group) && !INDUSTRY_PATHS.includes(e.path),
  );
  const insights = have.filter((e) => e.kind === 'article');

  const body = [
    '# Bidview Marketing',
    '',
    '> Bidview Marketing is a digital marketing agency for local professionals: law firms, accounting and tax firms, financial advisors, medical and dental practices, audiology practices, engineering and architecture firms, and M&A advisors. Every engagement starts with an audit that measures what is broken before any work is recommended.',
    '',
    '## Main pages',
    '',
    line('/', 'Home', 'What Bidview does and how an engagement starts.'),
    line('/marketing-audit/', 'Marketing audit', 'Request an audit of your market, website, ads, Google listing, AI search visibility, and intake.'),
    line('/free-tools/', 'Free tools', 'Local Authority Score and Marketing Snapshot.'),
    line('/results/', 'Results', 'Client testimonials and how Bidview reports results.'),
    line('/about/', 'About', 'The story of Bidview and its founder, Cameron LiButti.'),
    line('/contact-us/', 'Contact', 'Reach the Bidview team.'),
    '',
    ...group('Industries', industryHubs),
    ...group('Services', services),
    ...group('Industry service pages', industryPages),
    ...group('Insights', insights),
  ].join('\n');

  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
