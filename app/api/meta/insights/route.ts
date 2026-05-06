import { NextResponse } from "next/server";
import { getMetaCampaignInsights } from "@/lib/meta";
import { normalizeMetaInsights } from "@/lib/normalizeMetaInsights";

const ALLOWED_PRESETS = new Set([
  "yesterday",
  "last_7d",
  "last_14d",
  "last_30d",
  "this_month",
  "last_month",
]);

const DEFAULT_FIELDS = [
  "campaign_id",
  "campaign_name",
  "spend",
  "impressions",
  "reach",
  "frequency",
  "clicks",
  "inline_link_clicks",
  "ctr",
  "cpc",
  "cpm",
  "actions",
  "cost_per_action_type",
  "date_start",
  "date_stop",
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("date_preset") ?? "last_7d";
  const date_preset = ALLOWED_PRESETS.has(raw) ? raw : "last_7d";

  try {
    const rawRows = await getMetaCampaignInsights({
      date_preset,
      level: "campaign",
      time_increment: 1,
      fields: DEFAULT_FIELDS,
    });

    return NextResponse.json({
      data: normalizeMetaInsights(rawRows),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Meta insights error";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
