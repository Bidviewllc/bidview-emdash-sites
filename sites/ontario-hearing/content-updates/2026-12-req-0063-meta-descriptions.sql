-- REQ-0063: update the three published Ontario blog post meta descriptions.

UPDATE ec_blog_posts
SET meta_description = 'Learn what helps tinnitus go away: there is no cure yet, but sound therapy, CBT and hearing aids ease the ringing. Contact our Rochester audiologists.'
WHERE slug = 'what-helps-tinnitus-go-away' AND status = 'published' AND deleted_at IS NULL
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND meta_description = 'Tinnitus is a common symptom of underlying medical conditions, and for many people, it can clear up if the condition that caused it in the first place is dealt with.';

UPDATE ec_blog_posts
SET meta_description = 'Spot swimmer''s ear symptoms, learn what causes this outer ear infection and how to prevent it, then call our Rochester audiologists for treatment.'
WHERE slug = 'swimmers-ear' AND status = 'published' AND deleted_at IS NULL
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND meta_description = 'Swimmer''s ear is an infection that occurs when excess moisture and bacteria grow in the outer ear canal. Here are some tips to help you prevent swimmers'' ear from happening.';

UPDATE ec_blog_posts
SET meta_description = 'Find out why ears produce so much wax and how age, genetics and ear canal shape affect buildup. Call our Rochester audiologists for safe wax removal.'
WHERE slug = 'why-do-ears-produce-so-much-wax' AND status = 'published' AND deleted_at IS NULL
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND meta_description = 'Ear wax helps maintain a healthy ear environment. However, if ear wax buildup causes discomfort or affects hearing, seek professional advice from an audiologist.';
