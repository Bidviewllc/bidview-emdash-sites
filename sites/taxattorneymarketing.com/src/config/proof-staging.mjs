// Staged, repo-verified case proof records.
// GOVERNANCE RULE: Keep `approvedForPublicSite: false` and `SITE.features.resultsApproved: false`
// until written client sign-off for public B2B showcase use (name, quote, and numbers) is on file.
// Every metric below is verbatim from `08-clients/client-law-offices-of-michael-raff/weekly-pulse/traffic-snapshots/2026-11-w3.json`
// and `knowledge.md` (zero extrapolations, zero dollar conversions, zero em dashes).

export const STAGED_CASE_STUDIES = [
  {
    id: 'raff-law-yoy-2026-11',
    approvedForPublicSite: false,
    firmName: 'Law Offices of Michael Raff',
    attorneyName: 'Michael Raff, JD, LL.M. in Taxation',
    market: 'Lincolnshire, Illinois (IRS & Illinois Department of Revenue Tax Services)',
    period: 'Matched 21-Day Window: Nov 1 to Nov 21, 2025 vs. Nov 1 to Nov 21, 2026',
    source: 'Google Search Console, GA4 & Server Access Logs',
    title: 'Illinois Tax Attorney: 4.1x Year-Over-Year Search Clicks & Page-One Visibility Built Around Guided Attorney Video',
    problem:
      'An independent Illinois tax law firm handling IRS and Illinois Department of Revenue matters needed stronger non-branded search visibility and authentic attorney video on its commercial and educational pages without pulling the principal attorney into full-time writing.',
    baseline:
      'From November 1 to November 21, 2025, Google Search Console recorded 35 clicks, 2,829 impressions, and an average search position of 20.3 across queries. Google Analytics 4 recorded 55 organic sessions and 168 total sessions over the same 21-day window.',
    intervention:
      'Bidview conducted guided remote interviews with the principal attorney, turned approved recordings into YouTube videos and companion website articles linked to a structured Media hub, separated Illinois Department of Revenue Offer in Compromise and sales tax exam representation pages from federal IRS pages, and monitored technical and AI crawler health.',
    metricDefinition:
      'Matched 21-day year-over-year comparison (Nov 1 to Nov 21, 2025 vs. Nov 1 to Nov 21, 2026) in Google Search Console (excluding unusual impression spikes) and Google Analytics 4, paired with September 2026 server-log crawler verification.',
    outcome:
      'Over the matched November 1 to November 21, 2026 window, Google Search Console clicks rose from 35 to 145 (4.1x), impressions rose from 2,829 to 26,257 excluding unusual days (29,247 raw), and average search position improved from 20.3 to 6.9. GA4 organic sessions rose from 55 to 206 (3.7x) and total sessions rose from 168 to 433 (2.6x). Server logs also confirmed OpenAI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User) crawling the site at higher volume than Googlebot.',
    limitations:
      'These figures measure verified search impressions, clicks, average ranking position, organic visits, and crawler activity alongside the engagement. Because this firm books consultations through an external third-party calendar outside agency database visibility, this snapshot does not claim held-consultation counts or retained legal fees from web analytics alone.',
    statsStrip: [
      { value: '35 to 145', label: 'Google Search clicks (matched Nov 1-21 YoY window)' },
      { value: '20.3 to 6.9', label: 'Average Google Search position across queries' },
      { value: '55 to 206', label: 'GA4 organic sessions (3.7x year-over-year)' },
      { value: '2,829 to 26,257', label: 'Search impressions (excluding unusual days)' },
    ],
    // Populate verbatim only after Michael replies to docs/michael-raff-clearance-request.md:
    clientQuote: '',
    approvedClipUrl: '',
    approvedClipCaptionsUrl: '',
  },
];

export function getApprovedCaseStudies() {
  return STAGED_CASE_STUDIES.filter((c) => c.approvedForPublicSite === true);
}
