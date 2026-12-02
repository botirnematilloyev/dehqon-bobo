-- Bo'sh qolgan ekin + bosqichlar uchun standart (draft) profillar, toki dehqon
-- har qaysi ekin va bosqichda retsept ola olsin. Hammasi agronom tasdig'ini
-- kutadi (status = 1, ilovada "Agronom hali tasdiqlamagan"); agronom API
-- orqali yangisini kiritib tasdiqlaydi.
--
-- Manba va yondashuv (mmol/L dan mg/L, HPG molyar massalari bilan):
--   * Qalampir, qulupnay, salat — Sonneveld & Voogt (2009) standart eritmalari
--     asosidagi tipik qiymatlar (NH4, K, Ca, Mg, NO3, H2PO4); SO4 ion
--     balansidan (kation = anion); mikro — pomidor bilan bir xil (Fe 15, Mn 10,
--     B 30, Zn 5, Cu 0.75, Mo 0.5 µmol/L). O'sish va hosil bosqichida bir xil.
--   * Ko'chat (barcha ekinlar) — o'sish eritmasining 60% kuchi (yosh ildiz
--     uchun past EC). Bu amaliy taxmin, manba qiymati emas.
--   * ec_target — HPG bahosi 0.095 × (kation meq + 2).
-- Faqat shu ekin + bosqichda rasmiy profil bo'lmasa qo'shiladi.

INSERT INTO crop_profiles (
    crop_id, stage, title, status, source,
    nh4_n, no3_n, p, k, ca, mg, s, cl,
    fe, mn, b, zn, cu, mo,
    ec_target, ph_min, ph_max, created_at, updated_at
)
SELECT c.id, v.stage, v.title, 1, v.source,
       v.nh4_n, v.no3_n, v.p, v.k, v.ca, v.mg, v.s, 0,
       v.fe, v.mn, v.b, v.zn, v.cu, v.mo,
       v.ec_target, 5.5, 6.5, 1764633600, 1764633600
FROM (VALUES
    ('tomato', 1, 'Ko''chat eritmasi (60%)', 'Taxminiy: o''sish eritmasining 60% kuchi (agronom tasdig''i kutilmoqda)',
     10.085, 134.464, 27.876, 222.860, 129.853, 34.999, 84.652,
     0.5026, 0.3296, 0.1946, 0.1961, 0.0286, 0.0288, 1.7),
    ('cucumber', 1, 'Ko''chat eritmasi (60%)', 'Taxminiy: o''sish eritmasining 60% kuchi (agronom tasdig''i kutilmoqda)',
     10.505, 134.464, 23.230, 187.672, 96.187, 20.052, 26.454,
     0.5026, 0.3296, 0.1946, 0.1961, 0.0286, 0.0288, 1.3),
    ('pepper', 1, 'Ko''chat eritmasi (60%)', 'Taxminiy: o''sish eritmasining 60% kuchi (agronom tasdig''i kutilmoqda)',
     10.505, 130.262, 23.230, 146.619, 114.222, 21.874, 31.263,
     0.5026, 0.3296, 0.1946, 0.1961, 0.0286, 0.0288, 1.3),
    ('pepper', 2, 'Tipik eritma', 'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
     17.508, 217.104, 38.717, 244.364, 190.371, 36.457, 52.106,
     0.8377, 0.5494, 0.3243, 0.3269, 0.0477, 0.0480, 2.1),
    ('pepper', 3, 'Tipik eritma', 'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
     17.508, 217.104, 38.717, 244.364, 190.371, 36.457, 52.106,
     0.8377, 0.5494, 0.3243, 0.3269, 0.0477, 0.0480, 2.1),
    ('strawberry', 1, 'Ko''chat eritmasi (60%)', 'Taxminiy: o''sish eritmasining 60% kuchi (agronom tasdig''i kutilmoqda)',
     8.404, 92.444, 23.230, 117.295, 84.164, 14.583, 26.454,
     0.5026, 0.3296, 0.1946, 0.1961, 0.0286, 0.0288, 1.0),
    ('strawberry', 2, 'Tipik eritma', 'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
     14.007, 154.074, 38.717, 195.492, 140.273, 24.305, 44.089,
     0.8377, 0.5494, 0.3243, 0.3269, 0.0477, 0.0480, 1.6),
    ('strawberry', 3, 'Tipik eritma', 'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
     14.007, 154.074, 38.717, 195.492, 140.273, 24.305, 44.089,
     0.8377, 0.5494, 0.3243, 0.3269, 0.0477, 0.0480, 1.6),
    ('lettuce', 1, 'Ko''chat eritmasi (60%)', 'Taxminiy: o''sish eritmasining 60% kuchi (agronom tasdig''i kutilmoqda)',
     8.404, 159.676, 37.169, 258.049, 108.211, 14.583, 19.239,
     0.5026, 0.3296, 0.1946, 0.1961, 0.0286, 0.0288, 1.5),
    ('lettuce', 2, 'Tipik eritma', 'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
     14.007, 266.127, 61.948, 430.081, 180.351, 24.305, 32.065,
     0.8377, 0.5494, 0.3243, 0.3269, 0.0477, 0.0480, 2.4),
    ('lettuce', 3, 'Tipik eritma', 'Sonneveld & Voogt 2009 asosida tipik qiymat (agronom tasdig''i kutilmoqda)',
     14.007, 266.127, 61.948, 430.081, 180.351, 24.305, 32.065,
     0.8377, 0.5494, 0.3243, 0.3269, 0.0477, 0.0480, 2.4)
) AS v(crop, stage, title, source, nh4_n, no3_n, p, k, ca, mg, s, fe, mn, b, zn, cu, mo, ec_target)
JOIN crops c ON c.code = v.crop
WHERE NOT EXISTS (
    SELECT 1 FROM crop_profiles p
    WHERE p.crop_id = c.id AND p.stage = v.stage AND p.owner_user_id IS NULL AND p.status <> 3
);
