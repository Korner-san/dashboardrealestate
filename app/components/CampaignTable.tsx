import type { CampaignSummary } from "@/lib/calculations";
import { formatCurrency, formatNumber, formatOptionalCurrency, formatPercent } from "@/lib/format";

type Props = { campaigns: CampaignSummary[] };

export function CampaignTable({ campaigns }: Props) {
  if (campaigns.length === 0) {
    return <p className="text-sm" style={{ color: "#64748B" }}>No campaign data available.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm" style={{ border: "1px solid #D1E4F6" }}>
      <table className="min-w-full divide-y" style={{ borderColor: "#E8F1FB" }}>
        <thead>
          <tr style={{ background: "linear-gradient(135deg, #003366 0%, #1565C0 100%)" }}>
            {["קמפיין", "הוצאה", "לידים", "CPL", "חשיפות", "Reach", "קליקים", "Link Clicks", "CTR", "CPC", "CPM", "Frequency"].map(
              (col, i) => (
                <th
                  key={col}
                  className="whitespace-nowrap px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
                  style={{ textAlign: i === 0 ? "left" : "right" }}
                >
                  {col}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody className="bg-white">
          {campaigns.map((c, idx) => (
            <tr
              key={c.campaign_id}
              style={{ backgroundColor: idx % 2 === 0 ? "#FFFFFF" : "#F5F9FF" }}
              className="transition-colors hover:!bg-[#E3F0FF]"
            >
              <td
                className="max-w-[240px] truncate whitespace-nowrap px-4 py-3 text-sm font-semibold"
                style={{ color: "#003366" }}
                title={c.campaign_name}
              >
                {c.campaign_name}
              </td>
              <Num>{formatCurrency(c.spend)}</Num>
              <Num>{formatNumber(c.leads)}</Num>
              <Num>{formatOptionalCurrency(c.cpl)}</Num>
              <Num>{formatNumber(c.impressions)}</Num>
              <Num>{formatNumber(c.reach)}</Num>
              <Num>{formatNumber(c.clicks)}</Num>
              <Num>{formatNumber(c.inline_link_clicks)}</Num>
              <Num>{formatPercent(c.ctr)}</Num>
              <Num>{formatCurrency(c.cpc)}</Num>
              <Num>{formatCurrency(c.cpm)}</Num>
              <Num>{c.frequency.toFixed(2)}</Num>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Num({ children }: { children: React.ReactNode }) {
  return (
    <td className="whitespace-nowrap px-4 py-3 text-right text-sm tabular-nums" style={{ color: "#1E3A5F" }}>
      {children}
    </td>
  );
}
