-- New Leaf Hearing Care production D1 only (new-leaf-hearing-care-db).
-- REQ-0271: update SEO titles only. Match the previous published values.
UPDATE ec_internal_pages
SET meta_title = 'Giving Back With Hearing the Call | New Leaf Hearing Care'
WHERE slug = 'give-back/hearing-the-call' AND status = 'published'
  AND meta_title = 'Giving Back | Helping Our Community Hear and Thrive | New Leaf Hearing Care';

UPDATE ec_internal_pages
SET meta_title = 'Hearing Aid Fittings | New Leaf Hearing Care'
WHERE slug = 'hearing-aids-products/hearing-aid-fittings' AND status = 'published'
  AND meta_title = 'Hearing Aid Fittings in Arvada & Littleton, CO | Comfortable Fit, Clearer Sound With New Leaf Hearing Care';

UPDATE ec_internal_pages
SET meta_title = 'Hearing Loss, Dementia and Falls | New Leaf Hearing Care'
WHERE slug = 'resources/research-linking-untreated-hearing-loss' AND status = 'published'
  AND meta_title = 'Hearing Aids and Brain Health: Dementia, Brain Health, and Fall Risk | New Leaf Hearing Care';

-- REQ-0272: remove the shorter CTA's link mark and definition, retaining all text.
-- Confirm the later CTA is still linked to hearing assessments.
UPDATE ec_blog_posts
SET content = json_remove(content, '$[17].children[1].marks[0]', '$[17].markDefs[0]')
WHERE slug = 'otc-vs-prescription-hearing-aids' AND status = 'published'
  AND json_extract(content, '$[17]') = '{"_type":"block","_key":"otcb18","style":"normal","markDefs":[{"_key":"otcl18_1","_type":"link","href":"https://newleafhearing.com/audiology-services/hearing-assessments/"}],"children":[{"_type":"span","_key":"otcs18_0","text":"Book a ","marks":[]},{"_type":"span","_key":"otcs18_1","text":"hearing test in Arvada or Littleton","marks":["otcl18_1"]},{"_type":"span","_key":"otcs18_2","text":".","marks":[]}]}'
  AND json_extract(content, '$[28].children[1].marks[0]') = 'otcl29_1'
  AND json_extract(content, '$[28].markDefs[0].href') = 'https://newleafhearing.com/audiology-services/hearing-assessments/';
