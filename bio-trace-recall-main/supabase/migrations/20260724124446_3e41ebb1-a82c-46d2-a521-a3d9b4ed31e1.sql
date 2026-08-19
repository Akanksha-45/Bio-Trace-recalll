
-- Roles enum + table
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Security definer role check
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Recall classification enums
CREATE TYPE public.recall_severity AS ENUM ('class_i', 'class_ii', 'class_iii');
CREATE TYPE public.recall_status AS ENUM ('active', 'ongoing', 'completed', 'terminated');

-- Recalls table
CREATE TABLE public.recalls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recall_number text NOT NULL UNIQUE,
  product_name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  batch_codes text NOT NULL,
  distribution_area text NOT NULL,
  reason text NOT NULL,
  hazard_type text NOT NULL,
  severity recall_severity NOT NULL DEFAULT 'class_ii',
  status recall_status NOT NULL DEFAULT 'active',
  recall_date date NOT NULL DEFAULT CURRENT_DATE,
  company_contact text,
  image_url text,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.recalls TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recalls TO authenticated;
GRANT ALL ON public.recalls TO service_role;

ALTER TABLE public.recalls ENABLE ROW LEVEL SECURITY;

-- Public read for everyone (anon + authenticated)
CREATE POLICY "Recalls are viewable by everyone"
  ON public.recalls FOR SELECT
  USING (true);

-- Only admins can modify
CREATE POLICY "Only admins can insert recalls"
  ON public.recalls FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can update recalls"
  ON public.recalls FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins can delete recalls"
  ON public.recalls FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_recalls_updated_at
  BEFORE UPDATE ON public.recalls
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed sample recalls so the public page is populated
INSERT INTO public.recalls (recall_number, product_name, brand, category, batch_codes, distribution_area, reason, hazard_type, severity, status, recall_date, company_contact) VALUES
('FDA-2026-0142', 'Organic Baby Spinach 5oz', 'GreenLeaf Farms', 'Fresh Produce', 'Lot #BL-2426, BL-2427, BL-2428', 'CA, OR, WA, NV, AZ', 'Potential contamination with Listeria monocytogenes detected during routine environmental sampling at packaging facility.', 'Microbial — Listeria monocytogenes', 'class_i', 'active', CURRENT_DATE - 2, 'recalls@greenleaffarms.com | 1-800-555-0142'),
('FDA-2026-0138', 'Sunrise Peanut Butter Crunch Cereal', 'Sunrise Foods Inc.', 'Cereal & Grains', 'UPC 072250-04421, Best-by 08/2026', 'Nationwide (USA)', 'Undeclared tree nut (almond) allergen due to shared production line contamination.', 'Allergen — Undeclared almond', 'class_ii', 'ongoing', CURRENT_DATE - 6, 'consumer@sunrisefoods.com'),
('FDA-2026-0129', 'Frozen Wild-Caught Salmon Fillets', 'Northern Catch Co.', 'Seafood', 'Batch NC-25-1104 through NC-25-1109', 'East Coast USA', 'Elevated histamine levels detected in supplier lot; risk of scombroid poisoning.', 'Chemical — Histamine (scombroid)', 'class_ii', 'ongoing', CURRENT_DATE - 12, '1-888-555-0129'),
('FDA-2026-0117', 'Classic Whole Milk Yogurt 32oz', 'Meadow Creamery', 'Dairy', 'Container code MC-K042, MC-K043', 'IL, IN, WI, MI, OH', 'Foreign material (small plastic fragments) reported by consumer; confirmed at facility.', 'Physical — Foreign material', 'class_iii', 'completed', CURRENT_DATE - 24, 'support@meadowcreamery.com'),
('FDA-2026-0104', 'Herbal Immunity Tea Blend', 'Botanic Roots Wellness', 'Beverages', 'Lot BR-2401H, BR-2402H', 'Nationwide (USA), Canada', 'Salmonella detected in raw botanical ingredient during pre-distribution audit.', 'Microbial — Salmonella spp.', 'class_i', 'active', CURRENT_DATE - 4, 'quality@botanicroots.com');
