# Content brief: bidviewmarketing.com pages

You write page content for the Bidview Marketing website as JSON files. Read this whole brief before you write. Read the model page too: `src/data/pages/law-firm-marketing/law-firm-seo.json`. Match its quality, structure, and voice.

## Your task

For each page in your batch list (given after this brief), create one JSON file. Do not edit any other file. Do not run git commands. Do not use web search.

File location, from the page path:

- `/law-firm-marketing/law-firm-seo/` -> `src/data/pages/law-firm-marketing/law-firm-seo.json`
- `/law-firm-marketing/` (a hub) -> `src/data/pages/law-firm-marketing/index.json`
- `/healthcare-marketing/dental-marketing/` -> `src/data/pages/healthcare-marketing/dental-marketing/index.json`
- `/insights/llm-seo/` -> `src/data/pages/insights/llm-seo.json`

A path is a hub if the batch list says `kind: hub`.

When you finish, run `node content-brief/validate.mjs` from the site folder and fix every error it reports for your files. Repeat until your files pass.

## JSON schema

```json
{
  "path": "/exact/path/from/the/list/",
  "eyebrow": "Short label, 2 to 5 words",
  "title": "Title tag, 60 characters or less, ends with | Bidview Marketing when it fits",
  "metaDescription": "120 to 155 characters. States what the page gives the reader.",
  "h1": "Page headline. Contains the head term or a natural form of it.",
  "intro": ["paragraph", "paragraph", "paragraph"],
  "sections": [
    {
      "h2": "Section heading",
      "body": ["paragraph", "paragraph"],
      "bullets": ["optional list item", "optional list item"],
      "after": ["optional paragraph shown after the bullets"],
      "accordion": [
        { "title": "Item title", "body": ["paragraph"], "bullets": ["optional"] }
      ]
    }
  ],
  "faq": [{ "q": "Question?", "a": "Plain text answer, 1 to 4 sentences." }],
  "related": ["/path/", "/path/"]
}
```

Rules for the fields:

- Strings in `intro`, `body`, `bullets`, `after` may contain only these HTML tags: `<b>`, `<i>`, and `<a href="/internal/path/">`. No other tags. No Markdown.
- `faq` answers are plain text with no HTML.
- `bullets`, `after`, and `accordion` are optional. Use an accordion in one section at most.
- Every `<a href>` and every `related` entry must be a path from the full path list at the bottom of this brief, or one of: `/marketing-audit/`, `/free-tools/`, `/results/`, `/insights/`, `/about/`, `/contact-us/`. No external links.
- `related`: 3 to 5 paths. Do not include the page's own path.
- Put 2 to 5 inline links in the body text, where they help the reader.
- Valid JSON, UTF-8. Escape double quotes inside strings.

## Length and structure

| Kind | Words | Sections | FAQ |
|---|---|---|---|
| Hub page | 800 to 1,100 | 4 to 6 | 4 to 5 |
| Service or industry page | 700 to 1,000 | 4 to 6 | 4 to 5 |
| Long-tail field page (head term under 300 searches) | 550 to 800 | 4 to 5 | 3 to 4 |
| Insight article | 800 to 1,100 | 4 to 7 | 2 to 3 |

Structure for service and industry pages (hub pages too):

1. **How people in this field get found, or what Bidview measures first.** Specific to the field. How does a client or patient of this profession search? What decides who they call?
2. **What is commonly broken.** Real faults seen in this field's marketing. Specific. This section is why the page exists. A reader in this profession must recognize their own situation.
3. **What the work includes.** In fix order. Say that the audit decides what is needed.
4. **What we do not claim.** The rules of the field (see "Regulated fields") and honest limits: no ranking guarantee, no date guarantee.
5. **How the audit works.** Short. Ends the page. The site template adds the call-to-action button, so do not write "click here" or "contact us today".

Do not copy section headings word for word from the model page on every page. Vary the headings to fit the field, and keep them plain nouns or plain statements.

Hub pages: the site template lists the child pages automatically below the content. Still link to the two or three most important child pages in the body.

Insight articles: answer the question in the first paragraph. Then explain. No sales section. One mention of the audit near the end is enough, with a link to the `linksTo` path from the batch list. Articles teach. A reader must be able to act on the article without hiring anyone.

Each page must be written for its own field. Do not reuse paragraphs between pages. Two pages that differ only by the profession's name is a failure.

## The head term

Each page has a head term and "also covers" terms. Use the head term in the `h1`, the `title`, the first 100 words, and one `h2` where it reads naturally. Use the "also covers" terms where they fit in normal sentences. Never stuff them. Never bold a keyword for its own sake.

## Who Bidview is (the only facts you may use)

- Bidview Marketing is a digital marketing agency for local professionals: law firms, accounting and tax firms, financial advisors, medical and dental practices, audiology practices, engineering and architecture firms, and M&A advisors.
- Founder: Cameron LiButti. He trained and worked as a mechanical engineer, then moved into marketing. He has thirteen years in marketing and has run Bidview for seven years.
- The position: Bidview diagnoses what is broken before it prescribes anything. Every engagement starts with an audit. The audit measures the market, the competitors, the website, the ad accounts, the Google Business Profile, visibility in AI answers, and how the phone gets answered.
- The owner receives findings with the evidence for each one, and a fix order.
- Bidview fixes things in order of what returns the most, and skips what the audit does not support.
- Every channel is measured against the outcome the owner cares about: booked appointments, consultations, signed clients, revenue. Not impressions.
- Bidview tells clients to stop spending on channels that do not perform, including channels Bidview runs.
- An honest "nothing is wrong here" is a normal audit result.
- Bidview turns down work when it does not think it can return more than it costs.
- Services: website design and build; website care (hosting, updates, security as one bundle); SEO; local SEO; Google Business Profile; review management; Google Ads and Meta Ads; content; Client Voice (Bidview interviews the professional and records how they speak, so content sounds like them); Authority Video (short videos where the professional answers the questions clients ask); email newsletters; AI search visibility (being named in answers from ChatGPT, Gemini, Perplexity, and Google AI Overviews and AI Mode); fractional CMO.
- Bidview has run marketing for more than 170 medical practices. **Use this number only on healthcare, dental, and audiology pages.** Never on law, accounting, financial, engineering, architecture, M&A, or service pages.
- The audit request page is `/marketing-audit/`. The button label is "Request a marketing audit".

## What you must never write

- **No invented facts.** No statistics, percentages, dollar figures, survey results, client names, client results, case studies, awards, team size, office locations, or years other than those above. No "studies show". No "X% of patients". If you want to make a point about scale, describe it in words without a number.
- **No prices.** No price ranges, no "starting at", no packages, no tiers. If the topic is cost, explain what drives cost and say that the audit sets the starting point.
- **No guarantees.** No promised rankings, lead counts, or dates.
- **No policies you invent for Bidview** (for example exclusivity by city, contract length, response times, refund terms).
- **No named competitors or named software products**, except Google, Google Business Profile, Google Search Console, Google Analytics, Google Ads, Meta, ChatGPT, Gemini, Perplexity.
- **No testimonials or quotes.** The template adds real ones.

## Voice (hard rules, checked by the validator)

The site speaks as "we" (Bidview). The reader is "you". The reader is an owner who is an expert in their own field and has been sold marketing that did not deliver. Write as a calm peer from another profession. Plain words. Specific over abstract.

1. **No em dashes and no en dashes.** Never use the characters — or –, and never use `--`. Rewrite the sentence.
2. **Banned words:** leverage, synergy, streamline, empower, holistic, game-changer, unlock, best-in-class, cutting-edge, next-level, dive deep, deep dive, circle back, low-hanging fruit, move the needle, thought leader, world-class, unleash, transformative, revolutionary, paradigm, journey, seamless, robust, elevate, supercharge, skyrocket, dominate, domination, crush, landscape, realm, tapestry, delve, navigate, harness, foster, bespoke, tailored, cookie-cutter, one-size-fits-all, in today's, ever-evolving, fast-paced, digital age, look no further, stand out from the crowd, take your, to the next level, amazing, incredible, powerful, stunning, top-notch, results-driven, data-driven.
3. **No setup phrases:** "Here's the thing", "It's worth noting", "Let's dive in", "The truth is", "The reality is", "Let's be honest", "Imagine", "Picture this", "When it comes to".
4. **No "X. Not Y." fragments** and no "It's not X, it's Y" contrast pairs. Say the point in one plain sentence.
5. **No rhetorical questions** in body text. Questions belong only in the FAQ and in headings of insight articles.
6. **No exclamation marks. No emoji.**
7. **No repetition for effect.** Say a thing once. The next sentence adds something new.
8. **No closing uplift.** Do not end a section or page on an inspirational line. End on a fact or an instruction.
9. **Short sentences.** Most under 22 words. One idea per sentence. Active voice.
10. **Use the field's own words.** Law: firm, attorney, client, matter, consultation, signed case, intake. Accounting: firm, client, engagement. Financial: advisor, client, household, assets under management. Medical and dental: practice, patient, appointment, new patient. Audiology: practice, patient, hearing evaluation. Engineering and architecture: firm, project, proposal, RFP. On service pages and hubs that cover all fields, say "business", "owner", "client". Do not say "practice" unless the page is medical, dental, or audiology.
11. **The kill test:** if a sentence would impress another marketer, rewrite it. It is written for owners.

## Regulated fields

State the limits plainly in the "what we do not claim" section. Be accurate and general. Do not give legal advice. Say that the owner or their compliance contact reviews content.

- **Law.** State bar advertising rules limit claims about results, specialization, and comparisons. Rules differ by state.
- **Financial advisors, wealth, RIA.** The SEC Marketing Rule covers testimonials, endorsements, and performance claims. FINRA rules cover communications by broker-dealer representatives. Content goes through the firm's compliance review.
- **Accounting.** State boards of accountancy and professional conduct rules restrict false or misleading advertising.
- **Healthcare (all).** HIPAA limits what a practice can say in review replies and what tracking tools can collect on pages about conditions. Google Ads and Meta restrict targeting by health condition.
- **Medical spa, plastic surgery, dermatology (cosmetic).** Before-and-after images face platform limits. Prescription products cannot be advertised like consumer goods. No outcome promises.
- **HRT clinics.** Google restricts ads for prescription hormones. No claims of treating or preventing disease.
- **Pain management.** Strict platform rules on prescription drug terms. No pain-relief guarantees.
- **Autism care and ABA therapy.** Parents are the readers. No outcome promises. Platforms restrict targeting by a child's condition.
- **Audiology.** Bidview does not run cold outreach to audiology practices. On audiology pages, say that Bidview works with independent practices, including members referred by Entheos Hearing. No hearing-outcome promises.
- **Dental, optometry, and others.** General healthcare rules above.

## Notes for specific pages

- `/services/fractional-cmo/`: Describe the role honestly: a senior marketing lead for a firm that has no marketing executive. The fractional CMO owns the plan, the budget, the vendors, and the reporting to the owner. It starts with the same audit. Do not state hours, price, or contract terms. Say scope is set after the audit.
- `/services/ai-search-visibility/` is the offer page for AI search. `/services/generative-engine-optimization/` explains how AI assistants choose the sources they name and what changes on a site and off it. `/services/answer-engine-optimization/` explains how a business becomes the direct answer to one question: page structure, FAQ content, schema, and the Google listing. The three pages must not repeat each other. Each of the two explainers links to the offer page.
- `/services/client-voice/`: explain what a voice profile is, why AI-written content without one sounds the same as everyone else's, and how Bidview captures it in an interview.
- `/services/website-design/`: include website care as one bundle (hosting, updates, security). Do not split it into three services.
- `/m-and-a-advisor-marketing/`: readers are M&A advisors and business brokers. Their clients are owners who sell a business once. Deal flow comes from referrals and reputation. The page covers what a seller sees when they look the advisor up, executive voice content, and Authority Video.
- Cost articles (`how-much-does-seo-cost`, `seo-cost-for-small-business`, `local-seo-services-pricing`): no figures. Explain the cost drivers (market size, competition, condition of the site, number of locations, number of service lines, content volume, link work) and what cheap SEO leaves out. Say the audit sets the starting point.
- `/insights/how-to-remove-bad-google-reviews/`: accurate steps only. A review can be removed only when it breaks Google's policies. Explain flagging, the appeal, and replying. For healthcare, the HIPAA limit on replies.
- `/insights/is-seo-dead-after-ai-mode/` and other AI articles: be measured. Do not predict. State what is known: AI answers draw on web pages, reviews, and business listings, so the base work still counts, and being named is a new thing to measure.
- Audiology pages replace existing pages. Keep to the same topics.

## Full path list (the only link targets allowed)

See `src/data/site-map.json`. Every `path` in that file is a valid link target, plus the six core paths named above.
