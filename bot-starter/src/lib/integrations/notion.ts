type NotionConnectionStatus =
  | "not_configured"
  | "token_verified_target_missing"
  | "target_id_invalid"
  | "credentials_rejected"
  | "target_inaccessible"
  | "provider_unavailable"
  | "connected_read_only";

export type NotionConnectionCheck = {
  provider: "notion";
  status: NotionConnectionStatus;
  apiVersion: "2026-03-11";
  checkedAt: string;
  targetPageVerified: boolean;
};

const NOTION_API_VERSION = "2026-03-11" as const;
const NOTION_API_BASE = "https://api.notion.com/v1";

async function notionGet(path: string, apiKey: string): Promise<Response> {
  return fetch(`${NOTION_API_BASE}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Notion-Version": NOTION_API_VERSION,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
}

/**
 * Performs a read-only preflight. It verifies the integration token and, when
 * configured, that the integration can retrieve the designated parent page.
 * It never reads page content, writes blocks, or changes Notion permissions.
 */
export async function checkNotionConnection(): Promise<NotionConnectionCheck> {
  const checkedAt = new Date().toISOString();
  const apiKey = process.env.NOTION_API_KEY?.trim();
  const rawPageId = process.env.NOTION_PARENT_PAGE_ID?.trim();

  const result = (
    status: NotionConnectionStatus,
    targetPageVerified = false,
  ): NotionConnectionCheck => ({
    provider: "notion",
    status,
    apiVersion: NOTION_API_VERSION,
    checkedAt,
    targetPageVerified,
  });

  if (!apiKey) return result("not_configured");

  try {
    const identityResponse = await notionGet("/users/me", apiKey);
    if (identityResponse.status === 401) return result("credentials_rejected");
    if (!identityResponse.ok) return result("provider_unavailable");

    if (!rawPageId) return result("token_verified_target_missing");

    const pageId = rawPageId.replace(/-/g, "");
    if (!/^[0-9a-fA-F]{32}$/.test(pageId)) {
      return result("target_id_invalid");
    }

    const pageResponse = await notionGet(`/pages/${pageId}`, apiKey);
    if (pageResponse.status === 401) return result("credentials_rejected");
    if (pageResponse.status === 403 || pageResponse.status === 404) {
      return result("target_inaccessible");
    }
    if (!pageResponse.ok) return result("provider_unavailable");

    return result("connected_read_only", true);
  } catch {
    return result("provider_unavailable");
  }
}
