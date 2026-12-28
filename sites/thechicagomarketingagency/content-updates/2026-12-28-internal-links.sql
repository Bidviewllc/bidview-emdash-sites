-- Add inbound internal links to two URLs that currently have only two.
-- /blog/chicago-seo-guide-2026/ is linked from /blog/ and /industries/ecommerce/.
-- /industries/auto-dealers/ is linked from / and /industries/.
-- Nav and service-page links ship with the site. These post links wait on D1.
--
-- Apply to D1 database thechicagomarketingagency-db
-- (355c578f-cec8-4d51-84d7-438bc4b07f39). This pull request does not run it.
-- Idempotent: each UPDATE runs only when the destination URL is still absent.

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk28seo","style":"normal","markDefs":[{"_key":"l28seo","_type":"link","href":"/blog/chicago-seo-guide-2026/"}],"children":[{"_type":"span","_key":"s28seo1","text":"For the broader picture of what a Chicago SEO program should cover, read "},{"_type":"span","_key":"s28seo2","text":"Chicago SEO in 2026","marks":["l28seo"]},{"_type":"span","_key":"s28seo3","text":"."}]}')
	),
	updated_at = '2026-12-28 00:00:00'
WHERE slug = 'how-much-does-seo-cost-chicago'
	AND instr(body, '/blog/chicago-seo-guide-2026/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk28pad","style":"normal","markDefs":[{"_key":"l28pad","_type":"link","href":"/blog/chicago-seo-guide-2026/"},{"_key":"l28adl","_type":"link","href":"/industries/auto-dealers/"}],"children":[{"_type":"span","_key":"s28pad1","text":"If the organic side is the open question, start with "},{"_type":"span","_key":"s28pad2","text":"Chicago SEO in 2026","marks":["l28pad"]},{"_type":"span","_key":"s28pad3","text":". Dealership inventory and service campaigns are a separate industry scope, covered on the "},{"_type":"span","_key":"s28pad4","text":"auto dealer marketing","marks":["l28adl"]},{"_type":"span","_key":"s28pad5","text":" page."}]}')
	),
	updated_at = '2026-12-28 00:00:00'
WHERE slug = 'paid-ads-vs-seo-chicago'
	AND instr(body, '/blog/chicago-seo-guide-2026/') = 0
	AND instr(body, '/industries/auto-dealers/') = 0;
