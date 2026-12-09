-- Add indexes for public-schema foreign-key columns that currently lack
-- a valid, non-partial index with the FK columns as its leading columns.
-- These are additive performance indexes; no data or constraints are changed.

CREATE INDEX IF NOT EXISTS idx_agent_definitions_entity_id_fk
  ON public.agent_definitions (entity_id);
CREATE INDEX IF NOT EXISTS idx_agent_runs_agent_id_fk
  ON public.agent_runs (agent_id);
CREATE INDEX IF NOT EXISTS idx_agent_runs_project_id_fk
  ON public.agent_runs (project_id);
CREATE INDEX IF NOT EXISTS idx_agent_runs_requested_by_fk
  ON public.agent_runs (requested_by);
CREATE INDEX IF NOT EXISTS idx_approval_requests_decided_by_fk
  ON public.approval_requests (decided_by);
CREATE INDEX IF NOT EXISTS idx_approval_requests_requested_by_fk
  ON public.approval_requests (requested_by);
CREATE INDEX IF NOT EXISTS idx_audit_events_actor_user_id_fk
  ON public.audit_events (actor_user_id);
CREATE INDEX IF NOT EXISTS idx_documents_registered_by_fk
  ON public.documents (registered_by);
CREATE INDEX IF NOT EXISTS idx_entity_referrals_decided_by_fk
  ON public.entity_referrals (decided_by);
CREATE INDEX IF NOT EXISTS idx_entity_referrals_requested_by_fk
  ON public.entity_referrals (requested_by);
CREATE INDEX IF NOT EXISTS idx_entity_referrals_target_entity_id_fk
  ON public.entity_referrals (target_entity_id);
CREATE INDEX IF NOT EXISTS idx_entity_source_links_source_id_fk
  ON public.entity_source_links (source_id);
CREATE INDEX IF NOT EXISTS idx_entity_versions_approval_source_id_fk
  ON public.entity_versions (approval_source_id);
CREATE INDEX IF NOT EXISTS idx_entity_versions_predecessor_version_id_fk
  ON public.entity_versions (predecessor_version_id);
CREATE INDEX IF NOT EXISTS idx_evidence_claims_assessed_by_fk
  ON public.evidence_claims (assessed_by);
CREATE INDEX IF NOT EXISTS idx_evidence_claims_project_id_fk
  ON public.evidence_claims (project_id);
CREATE INDEX IF NOT EXISTS idx_evidence_claims_source_id_fk
  ON public.evidence_claims (source_id);
CREATE INDEX IF NOT EXISTS idx_institutional_entities_parent_entity_id_fk
  ON public.institutional_entities (parent_entity_id);
CREATE INDEX IF NOT EXISTS idx_integration_connections_entity_id_fk
  ON public.integration_connections (entity_id);
CREATE INDEX IF NOT EXISTS idx_projects_created_by_fk
  ON public.projects (created_by);
CREATE INDEX IF NOT EXISTS idx_role_permissions_permission_id_fk
  ON public.role_permissions (permission_id);
CREATE INDEX IF NOT EXISTS idx_source_records_created_by_fk
  ON public.source_records (created_by);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_assigned_by_fk
  ON public.user_role_assignments (assigned_by);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_entity_id_fk
  ON public.user_role_assignments (entity_id);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_role_id_fk
  ON public.user_role_assignments (role_id);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_user_id_fk
  ON public.user_role_assignments (user_id);
CREATE INDEX IF NOT EXISTS idx_work_items_assigned_to_fk
  ON public.work_items (assigned_to);
CREATE INDEX IF NOT EXISTS idx_work_items_created_by_fk
  ON public.work_items (created_by);
CREATE INDEX IF NOT EXISTS idx_work_items_parent_work_item_id_fk
  ON public.work_items (parent_work_item_id);
CREATE INDEX IF NOT EXISTS idx_work_items_project_id_fk
  ON public.work_items (project_id);
