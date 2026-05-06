import type { DailySummary } from "@/lib/calculations";
import { formatCurrency, formatDate, formatNumber, formatOptionalCurrency, formatPercent } from "@/lib/format";

type Props = { days: DailySummary[] };

export function DailyTrendTable({ days }: Props) {
  if (days.length === 0) {
    return <p className="text-sm" style={{ color: "#64748B" }}>No daily data available.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm" style={{ border: "1px solid #D1E4F6" }}>
      <table className="min-w-full divide-y" style={{ borderColor: "#E8F1FB" }}>
        <thead>
          <tr style={{ background: "linear-gradient(135deg, #003366 0%, #1565C0 100%)" }}>
            {["תאריך", "הוצאה", "לידים", "CPL", "קליקים", "CTR"].map((col, i) => (
              <th
                key={col}
                className="whitespace-nowrap px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
                style={{ textAlign: i === 0 ? "left" : "right" }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white">
          {days.map((d, idx) => (
            <tr
              key={d.date}
              style={{ backgroundColor: idx % 2 === 0 ? "#FFFFFF" : "#F5F9FF" }}
              className="transition-colors hover:!bg-[#E3F0FF]"
            >
              <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold" style={{ color: "#003366" }}>
                {formatDate(d.date)}
              </td>
              <Num>{formatCurrency(d.spend)}</Num>
              <Num>{formatNumber(d.leads)}</Num>
              <Num>{formatOptionalCurrency(d.cpl)}</Num>
              <Num>{formatNumber(d.clicks)}</Num>
              <Num>{formatPercent(d.ctr)}</Num>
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
