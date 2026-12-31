CREATE TABLE public.contact_submissions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), name text NOT NULL, email text NOT NULL, phone text NOT NULL DEFAULT '', message text NOT NULL, interest text NOT NULL, source text NOT NULL, is_spam boolean NOT NULL DEFAULT false);
GRANT ALL ON public.contact_submissions TO service_role;
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions(created_at DESC);
COMMENT ON TABLE public.contact_submissions IS 'Private business enquiries; server-only inserts, owner access via Lovable Cloud.';