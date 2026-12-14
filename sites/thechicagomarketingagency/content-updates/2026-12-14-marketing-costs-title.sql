-- Retitle the marketing-costs post so it no longer targets the same search
-- as /blog/how-much-does-seo-cost-chicago/.
--
-- The live title is "How Much Does Marketing Cost in Chicago?" and the
-- meta title is "Chicago Marketing Costs and SEO Pricing (2026 Guide)".
-- Search Console shows both URLs for the same SEO-pricing queries, and the
-- post's FAQ heading is the other guide's query. That heading is emitted as
-- FAQPage schema.
--
-- Apply to D1 database thechicagomarketingagency-db
-- (355c578f-cec8-4d51-84d7-438bc4b07f39). This pull request does not run it.
-- Until it is applied, the live post keeps the old title.

UPDATE ec_posts
SET
	title = 'How Much Does a Marketing Agency Cost in Chicago?',
	meta_title = 'How Much Does a Marketing Agency Cost in Chicago?',
	meta_description = 'There is no single price for a marketing agency in Chicago. This guide cites the 2026 CMO Survey and Gartner budget benchmarks, explains what changes the cost by channel, and sends SEO pricing to its own guide.',
	body = REPLACE(body, 'How much does SEO cost in Chicago?', 'Where is SEO pricing covered?'),
	updated_at = '2026-12-14 00:00:00'
WHERE slug = 'chicago-marketing-costs';
