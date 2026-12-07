// Centralized site, brand, commercial-scope, and navigation configuration.
// Keep domain, feature flags, and commercial baseline in this single module.

export const SITE = {
  brandName: 'Tax Attorney Marketing by Bidview',
  shortBrand: 'Tax Attorney Marketing',
  operatorName: 'Bidview Marketing',
  operatorLegalNote: 'Tax Attorney Marketing is a specialized B2B marketing program operated by Bidview Marketing.',
  operatorUrl: 'https://bidviewmarketing.com/',
  founderName: 'Cameron LiButti',
  founderUrl: 'https://cameronlibutti.com/',
  canonicalHost: 'taxattorneymarketing.com',
  canonicalOrigin: 'https://taxattorneymarketing.com',
  contactPath: '/contact/',
  offerAnchor: '/#offer',
  primaryCtaLabel: 'See what we\u2019d build for your firm',
  secondaryCtaLabel: 'See how attorney-led video works',
  // Production recipient confirmed by Cameron; active delivery stays gated in wrangler.jsonc (staging_sink) until launch sign-off.
  productionRecipientEmail: 'cameron@bidviewmarketing.com',
  features: {
    // Per PRD: omit /results/ route and nav item until a verified, client-cleared case study is approved.
    resultsApproved: false,
    productionAnalytics: true,
  },
  // Google Analytics 4 + Search Console. The GA4 tag renders only when features.productionAnalytics is true
  // and ga4MeasurementId is set, and it loads only on canonicalHost (never on preview hosts).
  analytics: {
    ga4MeasurementId: 'G-H0HBXV9MP1',
    googleSiteVerification: 'plmhFyV0dXjH-zVpKyoKJy_DR_k6VIm867PdsfYktuE',
  },
  // Founder 3-minute teardown slot (script in docs/founder-teardown-script.md).
  // Leave videoUrl empty until recorded; setting videoUrl + captionsUrl activates the lightweight non-autoplay <video> player.
  founderVideo: {
    videoUrl: '',
    captionsUrl: '',
    posterUrl: '',
    durationLabel: '3:00 Walkthrough',
    speakerLabel: 'Cameron LiButti · Founder, Bidview Marketing',
    headline: 'Why generic IRS notice blogs pull $2,500 debt callers, and what replaces them.',
    chapters: [
      { time: '00:00', title: 'Why textbook IRS notice articles attract free-advice callers' },
      { time: '00:28', title: 'Live comparison: informational query vs. ChatGPT hiring prompt' },
      { time: '01:08', title: 'How one 45-minute partner interview feeds YouTube + service pages' },
      { time: '01:55', title: 'Reconciling raw inquiries to held controversy consultations' },
    ],
    transcriptSummary:
      'Full founder walkthrough covering how AI summaries absorb generic tax definitions, what causes ChatGPT and Google to cite specific tax controversy pages, how Bidview captures partner judgment in 45 minutes a month without synthetic avatars, and how the monthly consultation ledger separates qualified disputes from low-dollar noise.',
  },
  // Proposed baseline from PRD: explicitly labeled on-page as a scoped planning baseline rather than a fixed public price sheet.
  offerBaseline: {
    programName: 'Attorney-Led Growth Program',
    statusLabel: 'Illustrative Monthly Scope | Confirmed Per Firm Before Signature',
    recordingTarget: 'Roughly 45 minutes of guided partner recording per monthly cycle, plus one consolidated review',
    deliverables: [
      {
        count: '01',
        unit: 'Flagship Video',
        detail: 'Guided partner interview edited for YouTube and referral vetting, complete with reviewed captions and clean transcript.',
      },
      {
        count: '04',
        unit: 'Short-Form Clips',
        detail: 'Focused issue-spotting excerpts cut from the approved session for YouTube Shorts, LinkedIn, and partner channels.',
      },
      {
        count: '01',
        unit: 'Service-Page Integration',
        detail: 'Reviewed video placement and structured copy/transcript update on a priority IRS or state controversy page.',
      },
      {
        count: '01',
        unit: 'Consultation Scorecard',
        detail: 'Monthly ledger separating raw inquiries, screened-out noise, qualified controversy leads, and held consultations.',
      },
    ],
    includedPillars: [
      'Monthly editorial planning around priority IRS and state tax matters',
      'Remote recording direction, editing, captions, and bar-aware claim review',
      'Ongoing traditional SEO and service-page authority architecture',
      'Fixed-prompt AI visibility monitoring across major assistant surfaces',
      'Intake source and consultation stage tracking with unknown-source separation',
    ],
    optionalAddOn: 'Google Ads management for priority controversy matters is included only when scoped in your proposal, with ad spend itemized separately.',
  },
};

export function getServiceNavItems() {
  return [
    {
      href: '/video-content/',
      label: 'Video Content',
      badge: 'Flagship',
      summary: 'Turn 45 minutes of partner judgment into YouTube authority, short clips, and service-page proof.',
    },
    {
      href: '/seo/',
      label: 'SEO',
      summary: 'Service-page architecture for federal IRS defense and state tax controversy.',
    },
    {
      href: '/ai-visibility/',
      label: 'AI Visibility',
      summary: 'Measure and improve how ChatGPT, Google AI Mode, and Perplexity describe your firm.',
    },
    {
      href: '/google-ads/',
      label: 'Google Ads',
      summary: 'Capture urgent controversy searches while filtering out low-dollar tax relief callers.',
    },
    {
      href: '/intake-tracking/',
      label: 'Intake Tracking',
      summary: 'Reconcile phone and form inquiries to qualified matters and held consultations.',
    },
  ];
}

export function getPrimaryNavItems() {
  const items = [
    { href: '/video-content/', label: 'Video Content' },
    {
      label: 'Search & Paid',
      children: [
        { href: '/seo/', label: 'SEO for Tax Attorneys', desc: 'Federal & state controversy pages, credentials, and organic visibility' },
        { href: '/ai-visibility/', label: 'AI Visibility (AEO)', desc: 'Prompt testing, citation accuracy, and assistant recommendations' },
        { href: '/google-ads/', label: 'Google Ads', desc: 'High-stakes dispute intent with negative-keyword screening' },
      ],
    },
    { href: '/intake-tracking/', label: 'Intake Tracking' },
  ];
  if (SITE.features.resultsApproved) {
    items.push({ href: '/results/', label: 'Results' });
  }
  items.push({ href: '/about/', label: 'About' });
  return items;
}

export function buildCanonicalUrl(pathname) {
  const clean = pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`;
  if (pathname.endsWith('.html')) {
    return `${SITE.canonicalOrigin}${pathname}`;
  }
  return `${SITE.canonicalOrigin}${clean}`;
}

// Stable sitewide Organization @id. Every WebSite, WebPage, and Service node references it.
export const ORG_ID = `${SITE.canonicalOrigin}/#organization`;

const US_AREA = { '@type': 'Country', name: 'United States' };
const FIRM_AUDIENCE = {
  '@type': 'BusinessAudience',
  audienceType: 'Independent U.S. Tax Law Firms and Tax Controversy Attorneys',
};

// Service pages: one Service node each, provider = the sitewide Organization.
export const SERVICE_PAGES = {
  '/video-content/': {
    name: 'Video Marketing for Tax Attorneys',
    serviceType: 'Attorney-led video marketing',
    breadcrumbLabel: 'Video Content',
  },
  '/seo/': {
    name: 'SEO for Tax Attorneys and Tax Law Firms',
    serviceType: 'Search engine optimization',
    breadcrumbLabel: 'SEO',
  },
  '/ai-visibility/': {
    name: 'AI Visibility for Tax Attorneys',
    serviceType: 'AI search visibility and answer engine optimization',
    breadcrumbLabel: 'AI Visibility',
  },
  '/google-ads/': {
    name: 'Google Ads for Tax Attorneys',
    serviceType: 'Paid search advertising management',
    breadcrumbLabel: 'Google Ads',
  },
  '/intake-tracking/': {
    name: 'Intake and Consultation Tracking for Tax Law Firms',
    serviceType: 'Marketing intake and consultation tracking',
    breadcrumbLabel: 'Intake Tracking',
  },
};

function stripContext(node) {
  const { '@context': _c, ...rest } = node;
  return rest;
}

export function buildOrganizationJsonLd(pageUrl, pageTitle, pageDescription, pathname = '/') {
  const graph = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE.brandName,
      url: `${SITE.canonicalOrigin}/`,
      description:
        'B2B marketing agency program by Bidview Marketing producing attorney-led video, SEO, AI visibility, Google Ads, and consultation tracking for independent U.S. tax law firms.',
      areaServed: US_AREA,
      parentOrganization: {
        '@type': 'Organization',
        name: SITE.operatorName,
        url: SITE.operatorUrl,
        founder: {
          '@type': 'Person',
          name: SITE.founderName,
          url: SITE.founderUrl,
        },
      },
      knowsAbout: [
        'Tax attorney marketing',
        'Tax law firm marketing',
        'Attorney video marketing',
        'Law firm SEO',
        'AI search visibility for attorneys',
        'Law firm consultation tracking',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.canonicalOrigin}/#website`,
      name: SITE.brandName,
      url: `${SITE.canonicalOrigin}/`,
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { '@id': `${SITE.canonicalOrigin}/#website` },
      about: { '@id': ORG_ID },
    },
  ];

  const service = SERVICE_PAGES[pathname];
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: pageDescription,
      url: pageUrl,
      provider: { '@id': ORG_ID },
      areaServed: US_AREA,
    });
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.canonicalOrigin}/` },
        { '@type': 'ListItem', position: 2, name: service.breadcrumbLabel, item: pageUrl },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
