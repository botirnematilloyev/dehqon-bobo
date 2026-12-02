-- Faqat shu migratsiya qo'shgan va hech qayerda ishlatilmagan profillar o'chadi.
DELETE FROM crop_profiles p
WHERE p.owner_user_id IS NULL
  AND p.source IN (
      'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
      'Taxminiy: o''sish eritmasining 60% kuchi (agronom tasdig''i kutilmoqda)'
  )
  AND NOT EXISTS (SELECT 1 FROM solution_batches b WHERE b.crop_profile_id = p.id);
