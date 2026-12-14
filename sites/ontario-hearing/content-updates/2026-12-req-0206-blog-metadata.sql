-- REQ-0206. Only update the published metadata and ear exam image if the original values still match.

UPDATE ec_blog_posts
SET meta_title = 'Ear Wax Causes and Care | Ontario Hearing Center',
    meta_description = 'Ear wax protects your ears, but too much can muffle hearing. Learn what causes buildup, how to care for your ears and when to see an audiologist.',
    featured_image_url = '/assets/img/doctor-therapist-examining-ear-woman-patient-with-ostoscope--90b13058.webp',
    content = replace(content, '![An image of a woman eating salad smiling](/assets/img/Understanding-the-Impact-of-Diet-on-Ear-Health-b2a81a95.webp)', '![Doctor examining a patient’s ear with an otoscope](/assets/img/doctor-therapist-examining-ear-woman-patient-with-ostoscope--90b13058.webp)')
WHERE slug = 'understanding-ear-wax-causes-care-when-to-see-an-audiologist' AND status = 'published' AND deleted_at IS NULL
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND featured_image_url = '/assets/img/Understanding-the-Impact-of-Diet-on-Ear-Health-b2a81a95.webp'
  AND instr(content, '![An image of a woman eating salad smiling](/assets/img/Understanding-the-Impact-of-Diet-on-Ear-Health-b2a81a95.webp)') = 1
  AND meta_title = 'Understanding Ear Wax: Causes, Care, and When to See an Audiologist | Ontario Hearing Center'
  AND meta_description = 'While tinnitus has no definitive cure, your diet can play a significant role in managing symptoms and supporting ear health.';

UPDATE ec_blog_posts
SET meta_title = 'Is Professional Ear Cleaning Good? | Ontario Hearing Center',
    meta_description = 'Should you get your ears professionally cleaned? Learn what causes ear wax buildup, how professional cleaning is done and whether it hurts.'
WHERE slug = 'is-it-good-to-get-your-ears-professionally-cleaned' AND status = 'published' AND deleted_at IS NULL
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND meta_title = 'Is it good to get your ears professionally cleaned? | Ontario Hearing Center'
  AND meta_description = 'Professional ear cleaning clears wax buildup that blocks hearing. See how audiologists use irrigation, suction or a curette. Call to book in Rochester.';

UPDATE ec_blog_posts
SET meta_title = 'Which Hearing Aid Is Best for Me? | Ontario Hearing Center'
WHERE slug = 'what-kind-of-hearing-aids-would-work-best-for-me' AND status = 'published' AND deleted_at IS NULL
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND meta_title = 'What kind of hearing aids would work best for me? | Ontario Hearing Center';
