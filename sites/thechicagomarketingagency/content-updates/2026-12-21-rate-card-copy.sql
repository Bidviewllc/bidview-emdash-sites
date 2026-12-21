-- Rewrite public copy that still reads like an internal note about a
-- missing rate card. Pricing stays the same meaning: a written scope
-- after the free audit. FAQ JSON-LD on blog posts is built from the
-- body, so these REPLACE statements keep schema and visible text aligned.
--
-- Apply to D1 database thechicagomarketingagency-db
-- (355c578f-cec8-4d51-84d7-438bc4b07f39). This pull request does not run it.
-- Until it is applied, those posts keep their current titles, excerpts,
-- descriptions, and bodies.
-- Idempotent: each UPDATE runs only while the current exact string is
-- still present. REPLACE targets that exact string.

UPDATE ec_posts
SET
	meta_description = REPLACE(
		meta_description,
		'Chicago SEO consultant rates depend on competition, scope, and geography. This guide explains what changes an SEO proposal. It does not publish a rate card.',
		'Chicago SEO consultant rates depend on competition, scope, and geography. This guide explains what changes an SEO proposal and how to get a written scope for your business.'
	),
	excerpt = REPLACE(
		excerpt,
		'Chicago SEO consultant rates are not one number. Competition, scope, and whether the work is a neighborhood or citywide campaign change the proposal. This site does not publish a rate.',
		'Chicago SEO consultant rates are not one number. Competition, scope, and whether the work is a neighborhood or citywide campaign change the proposal.'
	),
	body = REPLACE(
		REPLACE(
			body,
			'There is no public rate card on this site; a written scope comes after the audit.',
			'Pricing for that level of work is set in a written scope after the audit.'
		),
		'There is no public SEO rate card on this site. After the free audit, if the work is a fit, you get a written scope for the searches and pages that matter. Agency retainers that mix SEO with ads, content, or social are a different proposal, covered in the marketing agency cost guide.',
		'SEO pricing is set in a written scope for your business. After the free audit, if the work is a fit, you get a written scope for the searches and pages that matter. Agency retainers that mix SEO with ads, content, or social are a different proposal, covered in the marketing agency cost guide.'
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'how-much-does-seo-cost-chicago'
	AND (
		instr(ifnull(meta_description, ''), 'It does not publish a rate card.') > 0
		OR instr(ifnull(excerpt, ''), 'This site does not publish a rate.') > 0
		OR instr(body, 'There is no public rate card on this site; a written scope comes after the audit.') > 0
		OR instr(body, 'There is no public SEO rate card on this site.') > 0
	);

UPDATE ec_posts
SET
	body = REPLACE(
		REPLACE(
			REPLACE(
				REPLACE(
					body,
					'This site does not publish a rate card. The public numbers that do exist',
					'Agency pricing is set in a written scope for each business. The public numbers that do exist'
				),
				'The U.S. Small Business Administration does not publish a Chicago rate card either.',
				'The U.S. Small Business Administration does not set a standard marketing price either.'
			),
			' There is no public rate card on this site.',
			''
		),
		'This site does not publish a rate card. What changes a written scope is on the ',
		'Every engagement is priced in a written scope. What changes a written scope is on the '
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'chicago-marketing-costs'
	AND (
		instr(body, 'This site does not publish a rate card.') > 0
		OR instr(body, 'does not publish a Chicago rate card') > 0
		OR instr(body, 'There is no public rate card on this site.') > 0
	);

UPDATE ec_posts
SET
	body = REPLACE(
		body,
		'Ask for a written scope rather than shopping a published rate card.',
		'Ask for a written scope for the project rather than comparing firms by a published price list.'
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'how-to-choose-web-design-agency-chicago'
	AND instr(body, 'Ask for a written scope rather than shopping a published rate card.') > 0;

UPDATE ec_posts
SET
	body = REPLACE(
		body,
		'Scoped after an audit; no public rate card',
		'Scoped after an audit in a written proposal'
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'paid-ads-vs-seo-chicago'
	AND instr(body, 'Scoped after an audit; no public rate card') > 0;
