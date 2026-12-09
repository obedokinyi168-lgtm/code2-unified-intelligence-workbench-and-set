-- Provision every Auth account with a least-privilege pending profile.
-- No application role or institutional authority is granted by signup.

CREATE OR REPLACE FUNCTION private.handle_new_auth_user_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  INSERT INTO public.user_profiles (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION private.handle_new_auth_user_profile() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created_profile ON auth.users;

CREATE TRIGGER on_auth_user_created_profile
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION private.handle_new_auth_user_profile();

-- Backfill any Auth users created before the trigger existed.
INSERT INTO public.user_profiles (user_id)
SELECT u.id
FROM auth.users AS u
LEFT JOIN public.user_profiles AS p ON p.user_id = u.id
WHERE p.user_id IS NULL
ON CONFLICT (user_id) DO NOTHING;

COMMENT ON FUNCTION private.handle_new_auth_user_profile()
IS 'Creates a default pending user profile after Supabase Auth user creation. No application role is assigned.';
