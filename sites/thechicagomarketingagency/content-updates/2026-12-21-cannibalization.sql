-- Separate the SEO-cost post from the marketing-agency-cost post.
-- Search Console shows both URLs for "chicago seo consultant rates".
-- The marketing-costs title was already changed on 2026-12-14. This update
-- makes the SEO post own consultant-rate intent, and makes the agency-cost
-- post send that query away in the opening copy.
--
-- Apply to D1 database thechicagomarketingagency-db
-- (355c578f-cec8-4d51-84d7-438bc4b07f39). This pull request does not run it.
-- Until it is applied, the live posts keep the current titles and bodies.

UPDATE ec_posts
SET
	title = 'How Much Does SEO Cost in Chicago?',
	meta_title = 'Chicago SEO consultant rates and pricing',
	meta_description = 'Chicago SEO consultant rates depend on competition, scope, and geography. This guide explains what changes an SEO proposal. It does not publish a rate card.',
	excerpt = 'Chicago SEO consultant rates are not one number. Competition, scope, and whether the work is a neighborhood or citywide campaign change the proposal. This site does not publish a rate.',
	body = REPLACE(
		REPLACE(
			body,
			'There is no single Chicago SEO price. What you pay depends on competition, scope, and whether you''re targeting a neighborhood or all of Chicagoland. Let''s break down what actually changes as the engagement gets more involved.',
			'Chicago SEO consultant rates are not one published number. What an SEO proposal costs depends on competition, scope, and whether you are targeting a neighborhood or all of Chicagoland. This page is about SEO pricing only. Agency retainers across channels are covered in the marketing agency cost guide.'
		),
		'The Chicago Marketing Agency offers transparent, tiered SEO programs for Chicago businesses with no long-term lock-ins and monthly reporting that connects work to real outcomes. Book a free audit to find out what a realistic program would cost for your specific situation.',
		'There is no public SEO rate card on this site. After the free audit, if the work is a fit, you get a written scope for the searches and pages that matter. Agency retainers that mix SEO with ads, content, or social are a different proposal, covered in the marketing agency cost guide.'
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'how-much-does-seo-cost-chicago';

UPDATE ec_posts
SET
	meta_title = 'How Much Does a Marketing Agency Cost in Chicago?',
	meta_description = 'There is no single Chicago marketing agency price. This guide covers channel budgets and survey benchmarks. SEO consultant rates are in the separate SEO cost guide.',
	excerpt = 'There is no single price for a marketing agency in Chicago. This guide covers channel budgets and published survey benchmarks. SEO consultant rates have their own guide.',
	body = REPLACE(
		body,
		'There is no single price for marketing in Chicago. What you spend depends on the work, the competition for the terms you want, and how wide a geography you need to cover — a neighborhood practice is a different job from a citywide campaign.',
		'There is no single price for a marketing agency in Chicago. This page is about agency and channel budgets: site, ads, content, social, and the mix. SEO consultant rates are a different question, covered in the SEO cost guide. What you spend depends on the work, the competition, and how wide a geography you need to cover.'
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'chicago-marketing-costs';
