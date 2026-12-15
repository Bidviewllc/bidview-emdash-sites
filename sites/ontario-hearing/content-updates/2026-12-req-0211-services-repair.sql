-- REQ-0211: append only when the repair section is still the last item.
UPDATE ec_service_pages
SET content = content || char(10) || char(10) || 'Ontario Hearing Center repairs and cleans hearing aids in Rochester, NY. Our audiologists handle cleaning and checks in the office at 2210 Monroe Avenue, Brighton, Rochester NY, and they keep supporting your hearing aids after the fitting. Call (585) 442-4180 to book a repair visit.'
WHERE id = 'services' AND slug = 'services' AND status = 'published'
  AND live_revision_id IS NULL AND draft_revision_id IS NULL
  AND substr(content, -207) = '#### Hearing Aid Cleaning & Repairs

Routine care from an audiologist extends the life of your hearing aids and keeps sound clear. We offer in-office cleaning, checks, and ongoing support after your fitting.'
  AND instr(content, 'Ontario Hearing Center repairs and cleans hearing aids') = 0;
