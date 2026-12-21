-- Add contextual inbound links to posts that currently have only the blog index.
-- Also point a few related posts at /pricing/.
--
-- Apply to D1 database thechicagomarketingagency-db
-- (355c578f-cec8-4d51-84d7-438bc4b07f39). This pull request does not run it.
-- Until it is applied, those posts keep their current bodies.
-- Idempotent: each UPDATE runs only when the destination URL is still absent.

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21wdg","style":"normal","markDefs":[{"_key":"l21wdg","_type":"link","href":"/blog/how-to-choose-web-design-agency-chicago/"},{"_key":"l21wdp","_type":"link","href":"/pricing/"}],"children":[{"_type":"span","_key":"s21wdg1","text":"If you are comparing firms before a rebuild, use the checklist in "},{"_type":"span","_key":"s21wdg2","text":"how to choose a web design agency in Chicago","marks":["l21wdg"]},{"_type":"span","_key":"s21wdg3","text":". Scope and what changes a proposal are on the "},{"_type":"span","_key":"s21wdg4","text":"pricing page","marks":["l21wdp"]},{"_type":"span","_key":"s21wdg5","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'chicago-seo-guide-2026'
	AND instr(body, '/blog/how-to-choose-web-design-agency-chicago/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21seo","style":"normal","markDefs":[{"_key":"l21seo","_type":"link","href":"/blog/how-much-does-seo-cost-chicago/"},{"_key":"l21core","_type":"link","href":"/blog/march-2026-google-core-update-chicago/"}],"children":[{"_type":"span","_key":"s21seo1","text":"SEO consultant rates and what changes an SEO scope are in "},{"_type":"span","_key":"s21seo2","text":"how much SEO costs in Chicago","marks":["l21seo"]},{"_type":"span","_key":"s21seo3","text":". After a broad core update, start with the "},{"_type":"span","_key":"s21seo4","text":"March 2026 Google core update notes for Chicago businesses","marks":["l21core"]},{"_type":"span","_key":"s21seo5","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'paid-ads-vs-seo-chicago'
	AND instr(body, '/blog/march-2026-google-core-update-chicago/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21rn","style":"normal","markDefs":[{"_key":"l21rn","_type":"link","href":"/blog/river-north-business-marketing-chicago/"}],"children":[{"_type":"span","_key":"s21rn1","text":"Neighborhood competition in River North is a different job from a citywide term. The local version is in "},{"_type":"span","_key":"s21rn2","text":"River North business marketing","marks":["l21rn"]},{"_type":"span","_key":"s21rn3","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'google-business-profile-chicago'
	AND instr(body, '/blog/river-north-business-marketing-chicago/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21sm","style":"normal","markDefs":[{"_key":"l21sm","_type":"link","href":"/blog/social-media-chicago-businesses/"}],"children":[{"_type":"span","_key":"s21sm1","text":"If the question is which platforms and posts are worth the time, read "},{"_type":"span","_key":"s21sm2","text":"social media for Chicago businesses","marks":["l21sm"]},{"_type":"span","_key":"s21sm3","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'paid-ads-vs-seo-chicago'
	AND instr(body, '/blog/social-media-chicago-businesses/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21cm","style":"normal","markDefs":[{"_key":"l21cm","_type":"link","href":"/blog/what-is-content-marketing/"}],"children":[{"_type":"span","_key":"s21cm1","text":"For a plain-English definition before a content scope, read "},{"_type":"span","_key":"s21cm2","text":"what content marketing is","marks":["l21cm"]},{"_type":"span","_key":"s21cm3","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'chicago-seo-guide-2026'
	AND instr(body, '/blog/what-is-content-marketing/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21pr","style":"normal","markDefs":[{"_key":"l21pr","_type":"link","href":"/pricing/"}],"children":[{"_type":"span","_key":"s21pr1","text":"This site does not publish a rate card. What changes a written scope is on the "},{"_type":"span","_key":"s21pr2","text":"pricing page","marks":["l21pr"]},{"_type":"span","_key":"s21pr3","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'chicago-marketing-costs'
	AND instr(body, '/pricing/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk21sc","style":"normal","markDefs":[{"_key":"l21scp","_type":"link","href":"/pricing/"},{"_key":"l21scm","_type":"link","href":"/blog/chicago-marketing-costs/"}],"children":[{"_type":"span","_key":"s21sc1","text":"What changes a written scope is on the "},{"_type":"span","_key":"s21sc2","text":"pricing page","marks":["l21scp"]},{"_type":"span","_key":"s21sc3","text":". Agency retainers across channels are in the "},{"_type":"span","_key":"s21sc4","text":"marketing agency cost guide","marks":["l21scm"]},{"_type":"span","_key":"s21sc5","text":"."}]}')
	),
	updated_at = '2026-12-21 00:00:00'
WHERE slug = 'how-much-does-seo-cost-chicago'
	AND instr(body, '/pricing/') = 0;
