import type { NormalizedMetaInsightRow } from "./normalizeMetaInsights";

export function filterByProject(
  rows: NormalizedMetaInsightRow[],
  keyword: string | null,
): NormalizedMetaInsightRow[] {
  if (!keyword) return rows;
  return rows.filter((r) => r.campaign_name.includes(keyword));
}

export type TotalsMetrics = {
  spend: number;
  leads: number;
  cpl: number | null;
  impressions: number;
  reach: number;
  clicks: number;
  inline_link_clicks: number;
  ctr: number;
  cpc: number;
  cpm: number;
};

export type CampaignSummary = {
  campaign_id: string;
  campaign_name: string;
  spend: number;
  leads: number;
  cpl: number | null;
  impressions: number;
  reach: number;
  clicks: number;
  inline_link_clicks: number;
  ctr: number;
  cpc: number;
  cpm: number;
  frequency: number;
};

export type DailySummary = {
  date: string;
  spend: number;
  leads: number;
  cpl: number | null;
  clicks: number;
  ctr: number;
};

export function computeTotals(rows: NormalizedMetaInsightRow[]): TotalsMetrics {
  let spend = 0, leads = 0, impressions = 0, reach = 0, clicks = 0, inline_link_clicks = 0;

  for (const r of rows) {
    spend += r.spend;
    leads += r.leads;
    impressions += r.impressions;
    reach += r.reach;
    clicks += r.clicks;
    inline_link_clicks += r.inline_link_clicks;
  }

  return {
    spend,
    leads,
    cpl: leads > 0 ? spend / leads : null,
    impressions,
    reach,
    clicks,
    inline_link_clicks,
    ctr: impressions > 0 ? (clicks / impressions) * 100 : 0,
    cpc: clicks > 0 ? spend / clicks : 0,
    cpm: impressions > 0 ? (spend / impressions) * 1000 : 0,
  };
}

export function groupByCampaign(rows: NormalizedMetaInsightRow[]): CampaignSummary[] {
  const acc = new Map<
    string,
    { name: string; spend: number; leads: number; impressions: number; reach: number; clicks: number; inline_link_clicks: number }
  >();

  for (const r of rows) {
    const existing = acc.get(r.campaign_id);
    if (existing) {
      existing.spend += r.spend;
      existing.leads += r.leads;
      existing.impressions += r.impressions;
      existing.reach += r.reach;
      existing.clicks += r.clicks;
      existing.inline_link_clicks += r.inline_link_clicks;
    } else {
      acc.set(r.campaign_id, {
        name: r.campaign_name,
        spend: r.spend,
        leads: r.leads,
        impressions: r.impressions,
        reach: r.reach,
        clicks: r.clicks,
        inline_link_clicks: r.inline_link_clicks,
      });
    }
  }

  return Array.from(acc.entries()).map(([id, d]) => ({
    campaign_id: id,
    campaign_name: d.name,
    spend: d.spend,
    leads: d.leads,
    cpl: d.leads > 0 ? d.spend / d.leads : null,
    impressions: d.impressions,
    reach: d.reach,
    clicks: d.clicks,
    inline_link_clicks: d.inline_link_clicks,
    ctr: d.impressions > 0 ? (d.clicks / d.impressions) * 100 : 0,
    cpc: d.clicks > 0 ? d.spend / d.clicks : 0,
    cpm: d.impressions > 0 ? (d.spend / d.impressions) * 1000 : 0,
    frequency: d.reach > 0 ? d.impressions / d.reach : 0,
  }));
}

export function groupByDate(rows: NormalizedMetaInsightRow[]): DailySummary[] {
  const acc = new Map<string, { spend: number; leads: number; clicks: number; impressions: number }>();

  for (const r of rows) {
    const existing = acc.get(r.date_start);
    if (existing) {
      existing.spend += r.spend;
      existing.leads += r.leads;
      existing.clicks += r.clicks;
      existing.impressions += r.impressions;
    } else {
      acc.set(r.date_start, {
        spend: r.spend,
        leads: r.leads,
        clicks: r.clicks,
        impressions: r.impressions,
      });
    }
  }

  return Array.from(acc.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, d]) => ({
      date,
      spend: d.spend,
      leads: d.leads,
      cpl: d.leads > 0 ? d.spend / d.leads : null,
      clicks: d.clicks,
      ctr: d.impressions > 0 ? (d.clicks / d.impressions) * 100 : 0,
    }));
}
