create or replace function private.create_bot_work_item_impl(
  p_entity_key text,
  p_message text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid;
  v_entity public.institutional_entities%rowtype;
  v_version public.entity_versions%rowtype;
  v_has_versions boolean;
  v_work_item public.work_items%rowtype;
begin
  v_user_id := auth.uid();

  if v_user_id is null then
    raise exception 'Authentication is required.' using errcode = '28000';
  end if;

  if p_entity_key is null or length(trim(p_entity_key)) = 0
     or p_message is null or length(trim(p_message)) = 0
     or length(p_message) > 12000 then
    raise exception 'A valid workspace and task message are required (maximum 12000 characters).'
      using errcode = '22023';
  end if;

  if not exists (
    select 1 from public.user_profiles up
    where up.user_id = v_user_id and up.account_status = 'active'
  ) then
    raise exception 'The account is not active.' using errcode = '42501';
  end if;

  select e.* into v_entity
  from public.institutional_entities e
  where e.entity_key = p_entity_key and e.is_active = true
  limit 1;

  if not found then
    raise exception 'The selected workspace is not active or is not registered.'
      using errcode = '55000';
  end if;

  if v_entity.lifecycle_status not in ('approved', 'adopted', 'active') then
    raise exception 'The selected workspace has no approved operational status.'
      using errcode = '55000';
  end if;

  if not private.has_permission('work.create', v_entity.id) then
    raise exception 'The account does not have task-creation permission for this workspace.'
      using errcode = '42501';
  end if;

  select exists (
    select 1 from public.entity_versions ev where ev.entity_id = v_entity.id
  ) into v_has_versions;

  if v_has_versions then
    select ev.* into v_version
    from public.entity_versions ev
    where ev.entity_id = v_entity.id
      and ev.status in ('approved', 'adopted')
    order by
      case when ev.status = 'adopted' then 0 else 1 end,
      ev.effective_date desc nulls last,
      ev.created_at desc
    limit 1;

    if not found then
      raise exception 'The workspace has no approved or adopted version. Draft and unverified versions cannot authorise intake.'
        using errcode = '55000';
    end if;
  end if;

  insert into public.work_items (
    entity_id, title, description, status, priority, created_by
  )
  values (
    v_entity.id, left(trim(p_message), 160), trim(p_message),
    'queued', 'normal', v_user_id
  )
  returning * into v_work_item;

  insert into public.audit_events (
    actor_user_id, actor_kind, entity_id, event_type,
    target_table, target_id, outcome, event_metadata
  )
  values (
    v_user_id, 'user', v_entity.id, 'work_item.created',
    'work_items', v_work_item.id::text, 'success',
    jsonb_build_object(
      'source', 'BOT PROGRAM',
      'entity_key', v_entity.entity_key,
      'version_label', v_version.version_label,
      'version_status', v_version.status,
      'execution', 'not_started'
    )
  );

  return jsonb_build_object(
    'workItemId', v_work_item.id,
    'entityKey', v_entity.entity_key,
    'status', v_work_item.status,
    'versionLabel', v_version.version_label,
    'versionStatus', v_version.status,
    'execution', 'not_started'
  );
end;
$function$;

revoke all on function private.create_bot_work_item_impl(text, text) from public;
revoke all on function private.create_bot_work_item_impl(text, text) from anon;
grant usage on schema private to authenticated;
grant execute on function private.create_bot_work_item_impl(text, text) to authenticated;

create or replace function public.create_bot_work_item(
  p_entity_key text,
  p_message text
)
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.create_bot_work_item_impl(p_entity_key, p_message);
$function$;

revoke all on function public.create_bot_work_item(text, text) from public;
revoke all on function public.create_bot_work_item(text, text) from anon;
grant execute on function public.create_bot_work_item(text, text) to authenticated;
