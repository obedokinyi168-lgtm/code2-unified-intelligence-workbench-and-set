-- Require an active user profile before any role-based permission is granted.
-- Missing, pending, suspended, and closed profiles fail closed.
CREATE OR REPLACE FUNCTION private.has_permission(
  p_permission_key text,
  p_entity_id uuid DEFAULT NULL::uuid
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_role_assignments ura
    JOIN public.app_roles r ON r.id = ura.role_id
    JOIN public.role_permissions rp ON rp.role_id = r.id
    JOIN public.app_permissions p ON p.id = rp.permission_id
    WHERE ura.user_id = (SELECT auth.uid())
      AND EXISTS (
        SELECT 1
        FROM public.user_profiles up
        WHERE up.user_id = ura.user_id
          AND up.account_status = 'active'
      )
      AND ura.revoked_at IS NULL
      AND (ura.expires_at IS NULL OR ura.expires_at > now())
      AND p.permission_key = p_permission_key
      AND (
        (r.scope_type = 'global_technical'
          AND ura.entity_id IS NULL
          AND p_entity_id IS NULL)
        OR
        (r.scope_type = 'entity'
          AND ura.entity_id = p_entity_id
          AND p_entity_id IS NOT NULL)
      )
  );
$function$;
