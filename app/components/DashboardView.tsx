"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { NormalizedMetaInsightRow } from "@/lib/normalizeMetaInsights";
import { computeTotals, filterByProject, groupByCampaign, groupByDate } from "@/lib/calculations";
import { formatCurrency, formatNumber, formatOptionalCurrency, formatPercent } from "@/lib/format";
import { MetricCard } from "@/app/components/MetricCard";
import { CampaignTable } from "@/app/components/CampaignTable";
import { DailyTrendTable } from "@/app/components/DailyTrendTable";
import { ProjectNav } from "@/app/components/ProjectNav";
import {
  DateRangeSelector,
  DATE_PRESET_LABELS,
  type DatePreset,
} from "@/app/components/DateRangeSelector";

type ApiResponse = {
  data?: NormalizedMetaInsightRow[];
  error?: string;
};

type Props = {
  projectFilter: string | null;
  projectLabel: string;
};

export function DashboardView({ projectFilter, projectLabel }: Props) {
  const [datePreset, setDatePreset] = useState<DatePreset>("last_7d");
  const [rows, setRows] = useState<NormalizedMetaInsightRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    setError(null);

    async function load() {
      try {
        const res = await fetch(`/api/meta/insights?date_preset=${datePreset}`);
        const payload = (await res.json()) as ApiResponse;

        if (!res.ok || payload.error) {
          throw new Error(payload.error ?? "Failed to fetch Meta insights");
        }

        if (mounted) setRows(payload.data ?? []);
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to fetch Meta insights");
          setRows(null);
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [datePreset]);

  const filteredRows = rows ? filterByProject(rows, projectFilter) : null;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F0F4FA" }}>
      {/* Header */}
      <header style={{ background: "linear-gradient(135deg, #003366 0%, #1565C0 100%)" }} className="shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center px-6 py-4">
          <div className="h-14 w-14 flex-shrink-0" />

          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold tracking-tight text-white">
              {projectFilter ? `${projectLabel} — Meta Ads` : "דוח קמפיינים — Meta Ads"}
            </h1>
            <p dir="rtl" className="mt-0.5 text-sm" style={{ color: "#90CAF9" }}>
              {DATE_PRESET_LABELS[datePreset]} · {projectFilter ? projectLabel : "כל הפרויקטים"} · צרפתי צבי ובניו
            </p>
          </div>

          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-md">
            <Image src="/logo.jpeg" alt="צרפתי צבי ובניו" width={56} height={56} className="object-contain" />
          </div>
        </div>
      </header>

      {/* Blue accent bar */}
      <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #5BB8E0 0%, #1565C0 50%, #003366 100%)" }} />

      {/* Project navigation tabs */}
      <ProjectNav />

      {/* Date range controls */}
      <div className="border-b bg-white shadow-sm" style={{ borderColor: "#D1E4F6" }}>
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-6 py-3">
          <div />
          <div className="flex justify-center">
            <DateRangeSelector value={datePreset} onChange={setDatePreset} disabled={isLoading} />
          </div>
          <div className="flex justify-end">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#003366" }}>
              טווח תאריכים
            </span>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-10 px-6 py-8">
        {isLoading && (
          <div className="flex items-center justify-center py-24">
            <div className="flex items-center gap-3">
              <div
                className="h-5 w-5 animate-spin rounded-full border-2"
                style={{ borderColor: "#D1E4F6", borderTopColor: "#1565C0" }}
              />
              <p className="text-sm font-medium" style={{ color: "#1565C0" }}>
                Loading Meta Ads data...
              </p>
            </div>
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-xl border p-6 shadow-sm" style={{ borderColor: "#FECACA", backgroundColor: "#FEF2F2" }}>
            <p className="font-semibold" style={{ color: "#991B1B" }}>
              Could not load Meta Ads data. Check token, permissions, or ad account access.
            </p>
            <p className="mt-1 text-sm" style={{ color: "#B91C1C" }}>
              {error}
            </p>
          </div>
        )}

        {!isLoading && filteredRows && (() => {
          const totals = computeTotals(filteredRows);
          const campaigns = groupByCampaign(filteredRows);
          const daily = groupByDate(filteredRows);

          const cards = [
            { label: "סה״כ הוצאה", value: formatCurrency(totals.spend) },
            { label: "סה״כ לידים", value: formatNumber(totals.leads) },
            { label: "CPL ממוצע", value: formatOptionalCurrency(totals.cpl) },
            { label: "חשיפות", value: formatNumber(totals.impressions) },
            { label: "Reach", value: formatNumber(totals.reach) },
            { label: "קליקים", value: formatNumber(totals.clicks) },
            { label: "Link Clicks", value: formatNumber(totals.inline_link_clicks) },
            { label: "CTR", value: formatPercent(totals.ctr) },
            { label: "CPC", value: formatCurrency(totals.cpc) },
            { label: "CPM", value: formatCurrency(totals.cpm) },
          ];

          return (
            <>
              <section>
                <SectionTitle>סיכום כללי</SectionTitle>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {cards.map((c) => (
                    <MetricCard key={c.label} label={c.label} value={c.value} />
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle>ביצועי קמפיינים</SectionTitle>
                <CampaignTable campaigns={campaigns} />
              </section>

              <section>
                <SectionTitle>מגמה יומית</SectionTitle>
                <DailyTrendTable days={daily} />
              </section>
            </>
          );
        })()}
      </main>

      <footer className="mt-10 border-t py-5 text-center text-xs" style={{ borderColor: "#D1E4F6", color: "#64748B" }}>
        צרפתי צבי ובניו · Meta Ads Dashboard · נתונים מ-Meta Ads API
      </footer>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <div className="h-5 w-1 rounded-full" style={{ backgroundColor: "#1565C0" }} />
      <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: "#003366" }}>
        {children}
      </h2>
    </div>
  );
}
