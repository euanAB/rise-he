export type ZohoNote = {
  id: string
  createdAt: Date
  author: string
  comment: string
  path: string
  title: string | null
  imageUrl: string
}

export type ZohoResult = { ok: true } | { ok: false; reason: string }

type ZohoEnv = {
  accountsUrl: string
  analyticsUrl: string
  clientId: string
  clientSecret: string
  refreshToken: string
  orgId: string
  workspaceId: string
  viewId: string
}

export function readZohoEnv(env: Record<string, string | undefined> = process.env): ZohoEnv | null {
  const accountsUrl = env.ZOHO_ACCOUNTS_URL?.replace(/\/$/, "")
  const analyticsUrl = env.ZOHO_ANALYTICS_URL?.replace(/\/$/, "")
  const clientId = env.ZOHO_CLIENT_ID
  const clientSecret = env.ZOHO_CLIENT_SECRET
  const refreshToken = env.ZOHO_REFRESH_TOKEN
  const orgId = env.ZOHO_ANALYTICS_ORG_ID
  const workspaceId = env.ZOHO_ANALYTICS_WORKSPACE_ID
  const viewId = env.ZOHO_ANALYTICS_VIEW_ID
  if (!accountsUrl || !analyticsUrl || !clientId || !clientSecret || !refreshToken || !orgId || !workspaceId || !viewId) {
    return null
  }
  return { accountsUrl, analyticsUrl, clientId, clientSecret, refreshToken, orgId, workspaceId, viewId }
}

function zohoStamp(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0")
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`
}

export function zohoColumns(note: ZohoNote) {
  return {
    "Note id": note.id,
    "Created at": zohoStamp(note.createdAt),
    Author: note.author,
    Comment: note.comment,
    Page: note.path,
    Title: note.title ?? "",
    "Image URL": note.imageUrl,
  }
}

export async function pushZohoNote(note: ZohoNote): Promise<ZohoResult> {
  const settings = readZohoEnv()
  if (!settings) return { ok: false, reason: "Zoho Analytics is not connected." }

  const tokenResponse = await fetch(`${settings.accountsUrl}/oauth/v2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: settings.refreshToken,
      client_id: settings.clientId,
      client_secret: settings.clientSecret,
      grant_type: "refresh_token",
    }),
  })
  const tokenBody = (await tokenResponse.json().catch(() => null)) as { access_token?: string; error?: string } | null
  if (!tokenResponse.ok || !tokenBody?.access_token) {
    return { ok: false, reason: "Zoho Analytics did not accept the connection." }
  }

  const config = JSON.stringify({
    columns: zohoColumns(note),
    columnDateFormat: { "Created at": "yyyy-MM-dd HH:mm:ss" },
  })
  const endpoint = `${settings.analyticsUrl}/restapi/v2/workspaces/${settings.workspaceId}/views/${settings.viewId}/rows?CONFIG=${encodeURIComponent(config)}`
  const rowResponse = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${tokenBody.access_token}`,
      "ZANALYTICS-ORGID": settings.orgId,
    },
  })
  if (!rowResponse.ok) return { ok: false, reason: "Zoho Analytics did not store this note." }
  return { ok: true }
}
