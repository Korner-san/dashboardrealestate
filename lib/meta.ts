export type MetaInsightsParams = {
  date_preset?: string;
  level?: string;
  time_increment?: string | number;
  fields?: string[] | string;
};

export type MetaActionValue = {
  action_type?: string;
  value?: string;
};

export type MetaInsightRow = {
  campaign_id?: string;
  campaign_name?: string;
  date_start?: string;
  date_stop?: string;
  spend?: string;
  impressions?: string;
  reach?: string;
  frequency?: string;
  clicks?: string;
  inline_link_clicks?: string;
  ctr?: string;
  cpc?: string;
  cpm?: string;
  actions?: MetaActionValue[];
  cost_per_action_type?: MetaActionValue[];
};

type MetaInsightsResponse = {
  data?: MetaInsightRow[];
  paging?: {
    next?: string;
  };
  error?: {
    message?: string;
    type?: string;
    code?: number;
    error_subcode?: number;
    fbtrace_id?: string;
  };
};

const META_GRAPH_BASE_URL = "https://graph.facebook.com";

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function getMetaConfig() {
  return {
    accessToken: requireEnv("META_ACCESS_TOKEN"),
    adAccountId: requireEnv("META_AD_ACCOUNT_ID"),
    apiVersion: requireEnv("META_API_VERSION"),
  };
}

function formatFields(fields?: string[] | string): string | undefined {
  if (Array.isArray(fields)) {
    return fields.join(",");
  }

  return fields;
}

function buildMetaInsightsUrl(params: MetaInsightsParams): string {
  const { accessToken, adAccountId, apiVersion } = getMetaConfig();
  const url = new URL(`${META_GRAPH_BASE_URL}/${apiVersion}/${adAccountId}/insights`);

  url.searchParams.set("access_token", accessToken);

  if (params.date_preset) {
    url.searchParams.set("date_preset", params.date_preset);
  }

  if (params.level) {
    url.searchParams.set("level", params.level);
  }

  if (params.time_increment !== undefined) {
    url.searchParams.set("time_increment", String(params.time_increment));
  }

  const fields = formatFields(params.fields);
  if (fields) {
    url.searchParams.set("fields", fields);
  }

  return url.toString();
}

async function fetchMetaPage(url: string): Promise<MetaInsightsResponse> {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const payload = (await response.json()) as MetaInsightsResponse;

  if (!response.ok || payload.error) {
    const message = payload.error?.message ?? response.statusText;
    const code = payload.error?.code ? ` code ${payload.error.code}` : "";
    const trace = payload.error?.fbtrace_id ? ` fbtrace_id ${payload.error.fbtrace_id}` : "";

    throw new Error(`Meta API error:${code} ${message}${trace}`.trim());
  }

  return payload;
}

export async function getMetaCampaignInsights(params: MetaInsightsParams = {}) {
  const rows: MetaInsightRow[] = [];
  let nextUrl: string | undefined = buildMetaInsightsUrl(params);

  while (nextUrl) {
    const page = await fetchMetaPage(nextUrl);
    rows.push(...(page.data ?? []));
    nextUrl = page.paging?.next;
  }

  return rows;
}
