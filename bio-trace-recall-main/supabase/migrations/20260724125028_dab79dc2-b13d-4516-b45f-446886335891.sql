
ALTER TABLE public.recalls ADD COLUMN IF NOT EXISTS image_url TEXT;

UPDATE public.recalls SET image_url = CASE
  WHEN lower(category) LIKE '%dairy%' THEN 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&q=80'
  WHEN lower(category) LIKE '%produce%' OR lower(category) LIKE '%vegetable%' OR lower(category) LIKE '%fruit%' THEN 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80'
  WHEN lower(category) LIKE '%seafood%' OR lower(category) LIKE '%fish%' THEN 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80'
  WHEN lower(category) LIKE '%meat%' OR lower(category) LIKE '%poultry%' THEN 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&q=80'
  WHEN lower(category) LIKE '%baker%' OR lower(category) LIKE '%bread%' THEN 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80'
  WHEN lower(category) LIKE '%bever%' OR lower(category) LIKE '%drink%' THEN 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80'
  WHEN lower(category) LIKE '%snack%' OR lower(category) LIKE '%chip%' THEN 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80'
  WHEN lower(category) LIKE '%infant%' OR lower(category) LIKE '%baby%' OR lower(category) LIKE '%formula%' THEN 'https://images.unsplash.com/photo-1607000975470-e4b6ee7ab5cd?w=800&q=80'
  WHEN lower(category) LIKE '%supplement%' OR lower(category) LIKE '%nutra%' THEN 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80'
  ELSE 'https://images.unsplash.com/photo-1506617420156-8e4536971650?w=800&q=80'
END
WHERE image_url IS NULL;
