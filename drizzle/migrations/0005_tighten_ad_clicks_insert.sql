DROP POLICY IF EXISTS "Authenticated users can insert ad clicks" ON public.ad_clicks;
CREATE POLICY "Authenticated users can insert clicks on active ads" ON public.ad_clicks
FOR INSERT TO authenticated
WITH CHECK (
  (select auth.uid()) IS NOT NULL
  AND clicked_at >= now() - interval '1 minute'
  AND clicked_at <= now() + interval '1 minute'
  AND EXISTS (SELECT 1 FROM public.ads a WHERE a.id = ad_id AND a.active = true)
);