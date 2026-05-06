import type { MetaActionValue, MetaInsightRow } from "./meta";

export type NormalizedMetaInsightRow = {
  campaign_id: string;
  campaign_name: string;
  date_start: string;
  date_stop: string;
  spend: number;
  impressions: number;
  reach: number;
  frequency: number;
  clicks: number;
  inline_link_clicks: number;
  ctr: number;
  cpc: number;
  cpm: number;
  leads: number;
  cost_per_lead: number | null;
};

function toNumber(value: string | number | null | undefined): number {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function findActionValue(actions: MetaActionValue[] | undefined, actionType: string): number | null {
  const action = actions?.find((item) => item.action_type === actionType);

  if (!action?.value) {
    return null;
  }

  return toNumber(action.value);
}

export function normalizeMetaInsights(rows: MetaInsightRow[]): NormalizedMetaInsightRow[] {
  return rows.map((row) => {
    const leads = findActionValue(row.actions, "lead") ?? 0;
    const costPerLead = findActionValue(row.cost_per_action_type, "lead");

    return {
      campaign_id: row.campaign_id ?? "",
      campaign_name: row.campaign_name ?? "",
      date_start: row.date_start ?? "",
      date_stop: row.date_stop ?? "",
      spend: toNumber(row.spend),
      impressions: toNumber(row.impressions),
      reach: toNumber(row.reach),
      frequency: toNumber(row.frequency),
      clicks: toNumber(row.clicks),
      inline_link_clicks: toNumber(row.inline_link_clicks),
      ctr: toNumber(row.ctr),
      cpc: toNumber(row.cpc),
      cpm: toNumber(row.cpm),
      leads,
      cost_per_lead: leads > 0 ? costPerLead : null,
    };
  });
}
