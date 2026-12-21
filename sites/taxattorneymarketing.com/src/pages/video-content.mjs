import { SITE, buildCanonicalUrl } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
  renderShortInquiryForm,
} from '../components/layout.mjs';
import { renderVideoStoryboard } from '../components/exhibits.mjs';

export const VIDEO_PATH = '/video-content/';

// FAQ copy lives in one place so the visible answers and the FAQPage schema always match.
// Each answer stays under 50 words. No view counts or conversion rates.
export const VIDEO_FAQS = [
  {
    q: 'How much partner time does the monthly video take?',
    a: 'The planning baseline is roughly 45 minutes of guided recording per monthly cycle, plus one consolidated review of the flagship cut, short clips, captions, and page text. Nothing publishes until the attorney approves that batch.',
  },
  {
    q: 'Do you use a synthetic voice or avatar?',
    a: 'No. Recording uses the attorney’s own voice and likeness. Bidview does not synthesize a voice or an avatar, and it does not invent client stories or endorsements. Explanations are educational commentary, not advice for one taxpayer.',
  },
  {
    q: 'Where does the approved video go?',
    a: 'The flagship cut goes on YouTube. Short clips come from the same session. The approved video and transcript also go on the priority service page, so a visitor can see how the attorney thinks about that dispute.',
  },
  {
    q: 'How do you tell if video is working?',
    a: 'Views are a reach diagnostic. The count that matters is a qualified controversy inquiry that becomes a held consultation. Intake tracking keeps that ledger, and an inquiry with no reliable source stays in Unknown.',
  },
  {
    q: 'Can the video replace the written service page?',
    a: 'No. The page still has to say who the matter is for, what the attorney reviews first, and how to book a consultation. The video and transcript support that page. They do not stand in for it.',
  },
];

const COMPARISON_ROWS = [
  [
    'Flagship YouTube video',
    'A full explanation of one dispute a prospect or referring CPA can watch.',
    'One guided conversation, then approval of the cut.',
    'Whether viewers reach the matching service page and become qualified inquiries.',
  ],
  [
    'Short clip',
    'One issue-spotting point from the same session.',
    'No second recording. Approval of the clip.',
    'Whether it sends people to the service page.',
  ],
  [
    'Service-page video',
    'The hiring page, where a consultation starts.',
    'Approval of the placement and the words around it.',
    'Held consultations from that page.',
  ],
  [
    'Transcript and Q&amp;A',
    'A referring CPA, or an assistant, who reads rather than watches.',
    'An accuracy review before anything is published.',
    'Inquiries tied to that page. Views stay a separate diagnostic.',
  ],
];

function renderFaqItems() {
  return VIDEO_FAQS.map(
    (item, i) => `
        <div class="faq-item">
          <h3 class="faq-question" id="video-faq-${i + 1}">${escapeHtml(item.q)}</h3>
          <p class="faq-answer">${escapeHtml(item.a)}</p>
        </div>`
  ).join('');
}

function buildVideoGraphNodes() {
  const pageUrl = buildCanonicalUrl(VIDEO_PATH);
  return [
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      isPartOf: { '@id': `${pageUrl}#webpage` },
      mainEntity: VIDEO_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];
}

export function renderVideoContentPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="video-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/video-content/')}
        <div class="kicker">Flagship service</div>
        <h1 id="video-h1">Video marketing for tax attorneys.</h1>

        <div class="answer-summary" aria-labelledby="video-answer-label">
          <div class="excerpt-label" id="video-answer-label">Short answer</div>
          <p>
            A tax controversy firm can turn one guided partner conversation, about 45 minutes a month, into a flagship video, short clips, and a reviewed transcript on the service page for that dispute.
          </p>
          <p>
            Nothing publishes until the attorney approves the batch, and Bidview does not synthesize a voice or likeness.
          </p>
          <p>
            Judge the work by qualified inquiries and held consultations, not by views alone.
          </p>
        </div>

        <div class="action-group">
          <a class="btn-primary" href="#hero-inquiry">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="text-link" href="/#offer">See the full monthly program &rarr;</a>
        </div>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'video_hero' })}
    </div>
  </section>

  <section class="band band-surface">
    <div class="wrap">
      <aside class="editorial-excerpt" aria-label="Partner time and approval rules">
        <div class="excerpt-label">Partner time &amp; publication approval gate</div>
        <p style="font-size:0.95rem;color:var(--ink);margin-bottom:12px;">
          <strong>Nothing goes live without written attorney approval.</strong> Your firm reviews one consolidated batch containing the flagship cut, short clips, captions, and companion page text.
        </p>
        <p class="excerpt-annotation">
          Real attorney voice and likeness only. We never synthesize voices or avatars, never disclose identifiable client matter facts, never invent endorsements, and frame every explanation as educational commentary rather than individual legal advice.
        </p>
      </aside>
    </div>
  </section>

  <section class="band" aria-labelledby="partner-role-heading">
    <div class="wrap">
      <h2 id="partner-role-heading">What your attorney does versus what Bidview handles.</h2>
      <div class="passage-pair" style="margin-top:28px;">
        <div class="passage-col">
          <h3 style="font-size:1.3rem;margin-bottom:6px;">Your firm&rsquo;s commitment (~45 minutes + review)</h3>
          <ul class="editorial-list">
            <li><strong>Choose priority dispute types:</strong> Point us at the IRS or state tax matters your partners want more of each quarter.</li>
            <li><strong>Speak naturally in one guided session:</strong> Answer real prospect questions in your own words without memorizing a script.</li>
            <li><strong>Approve accuracy and disclaimers:</strong> Sign off on legal precision and state bar advertising compliance before anything publishes.</li>
          </ul>
        </div>

        <div class="passage-col">
          <h3 style="font-size:1.3rem;margin-bottom:6px;">Bidview&rsquo;s production &amp; placement work</h3>
          <ul class="editorial-list">
            <li><strong>Question research:</strong> Pull actual search queries, AI assistant prompts, and intake questions around your priority matters.</li>
            <li><strong>Editing, captions &amp; reviewed transcript:</strong> Cut the flagship YouTube video and short clips with accurate IRC and procedural captions.</li>
            <li><strong>Service-page integration:</strong> Embed lightweight non-autoplay video and structured Q&amp;A copy onto your commercial pages and track inquiries.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="band band-surface" aria-labelledby="storyboard-heading">
    <div class="wrap split-5-7">
      <div>
        <div class="kicker">Example monthly batch</div>
        <h2 id="storyboard-heading">How one audit question becomes three working assets.</h2>
        <p class="prose-note">
          Every substantive claim on the companion page traces directly back to the recorded interview or an approved firm source. Video views are reported as reach diagnostics, while <a href="/intake-tracking/">Intake Tracking</a> measures whether visitors turn into held consultations.
        </p>
      </div>

      ${renderVideoStoryboard()}
    </div>
  </section>

  <section class="band" aria-labelledby="workflow-steps-heading">
    <div class="wrap">
      <h2 id="workflow-steps-heading">The monthly recording and publishing workflow.</h2>
      <ol class="ruled-list" style="margin-top:28px;">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Select real buyer and referral questions</h3>
          <p class="row-body">
            We map questions prospects ask before hiring counsel on payroll tax assessments, civil and eggshell audits, Collection Due Process hearings, Tax Court petitions, and state revenue audits.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Record a guided remote interview</h3>
          <p class="row-body">
            A producer checks framing and audio, then interviews your attorney on what facts they request first and why the answers change strategy.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Edit, caption, and submit one consolidated review</h3>
          <p class="row-body">
            AI assists internally with raw transcription and rough cuts; human editors verify legal terminology and package the flagship video, clips, captions, and transcript for your attorney&rsquo;s sign-off.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">04</span>
          <h3 class="row-title">Publish to YouTube and priority service pages</h3>
          <p class="row-body">
            Approved videos go live with captions and accessible transcripts on your <a href="/seo/">SEO service pages</a>, supporting both human conversion and accurate <a href="/ai-visibility/">AI visibility</a> citations. The <a href="/resources/seo-for-tax-attorneys/">SEO guide</a> and the <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice page guide</a> cover the pages those videos should support. More guides sit on the <a href="/resources/">resources</a> hub.
          </p>
        </li>
      </ol>
    </div>
  </section>

  <section class="band band-surface" id="video-comparison" aria-labelledby="video-comparison-heading">
    <div class="wrap">
      <h2 id="video-comparison-heading">What each video asset is for.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        One recording can feed four assets. The comparison is about the job of each asset. It is not a set of view counts or conversion rates.
      </p>
      <div class="evidence-block" role="region" aria-label="Comparison of video assets">
        <div class="evidence-header">
          <h3 class="evidence-title">Four assets from one approved session</h3>
          <span class="sample-caption">Planning comparison, not performance data</span>
        </div>
        <div class="table-scroll">
          <table class="report-table comparison-table">
            <thead>
              <tr>
                <th scope="col">Asset</th>
                <th scope="col">Who it is for</th>
                <th scope="col">What the attorney adds</th>
                <th scope="col">What to judge</th>
              </tr>
            </thead>
            <tbody>
              ${COMPARISON_ROWS.map(
                (row) => `
              <tr>
                <th scope="row">${row[0]}</th>
                <td data-label="Who it is for">${row[1]}</td>
                <td data-label="What the attorney adds">${row[2]}</td>
                <td data-label="What to judge">${row[3]}</td>
              </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <section class="band" id="video-faq" aria-labelledby="video-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="video-faq-heading">Questions firms ask about attorney video.</h2>
        <p class="prose-note">
          Short answers. The sections above have the workflow. Views stay a diagnostic. Held consultations are the count.
        </p>
      </div>
      <div class="faq-list">${renderFaqItems()}
      </div>
    </div>
  </section>

  ${renderRelatedServices('/video-content/')}

  ${renderClosingCta({
    heading: 'Discuss video and marketing for your firm.',
    body: 'Share the IRS or state tax disputes your partners want to grow. On a 25-minute call, we walk through the first three interview prompts we would record with your firm and how they connect to your service pages.',
    primaryLabel: 'Discuss video and marketing for your firm',
  })}
  `;

  return renderLayout({
    pathname: VIDEO_PATH,
    title: 'Video Marketing for Tax Attorneys | Bidview',
    description:
      'Turn about 45 minutes of guided partner recording into approved YouTube videos, short clips, transcripts, and tax law pages judged by held consultations.',
    bodyHtml,
    graphNodes: buildVideoGraphNodes(),
  });
}
