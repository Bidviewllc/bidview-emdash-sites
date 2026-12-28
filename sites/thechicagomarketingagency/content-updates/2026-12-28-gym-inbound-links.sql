-- Add inbound links to /blog/gym-marketing-ideas/.
-- Apply to D1 database thechicagomarketingagency-db
-- (355c578f-cec8-4d51-84d7-438bc4b07f39). This pull request does not run it.
-- Until it is applied, those posts keep their current bodies.
-- Idempotent: each UPDATE runs only when the destination URL is still absent.
-- Uses json_insert so it can apply before or after other Dec 28 link updates.

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk28gymsm","style":"normal","markDefs":[{"_key":"l28gymsm","_type":"link","href":"/blog/gym-marketing-ideas/"}],"children":[{"_type":"span","_key":"s28gymsm1","text":"Fitness studios are one of the business types where Instagram is strong. For the Maps, trial and ads steps, read "},{"_type":"span","_key":"s28gymsm2","text":"how to market a gym","marks":["l28gymsm"]},{"_type":"span","_key":"s28gymsm3","text":"."}]}')
	),
	updated_at = '2026-12-28 00:00:00'
WHERE slug = 'social-media-chicago-businesses'
	AND instr(body, '/blog/gym-marketing-ideas/') = 0;

UPDATE ec_posts
SET
	body = json_insert(
		body,
		'$[#]',
		json('{"_type":"block","_key":"lnk28gymseo","style":"normal","markDefs":[{"_key":"l28gymseo","_type":"link","href":"/blog/gym-marketing-ideas/"}],"children":[{"_type":"span","_key":"s28gymseo1","text":"A single-location gym in Pilsen is one example of a neighborhood-focused business. For the marketing steps, see "},{"_type":"span","_key":"s28gymseo2","text":"how to market a gym","marks":["l28gymseo"]},{"_type":"span","_key":"s28gymseo3","text":"."}]}')
	),
	updated_at = '2026-12-28 00:00:00'
WHERE slug = 'how-much-does-seo-cost-chicago'
	AND instr(body, '/blog/gym-marketing-ideas/') = 0;
