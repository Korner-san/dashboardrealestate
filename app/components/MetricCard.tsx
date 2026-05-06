type MetricCardProps = {
  label: string;
  value: string;
};

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div
      className="rounded-xl bg-white px-5 py-4 shadow-sm transition-shadow hover:shadow-md"
      style={{
        borderTop: "1px solid #D1E4F6",
        borderRight: "1px solid #D1E4F6",
        borderBottom: "1px solid #D1E4F6",
        borderLeft: "4px solid #1565C0",
      }}
    >
      <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#1565C0" }}>
        {label}
      </p>
      <p className="mt-2 truncate text-xl font-extrabold tabular-nums" style={{ color: "#003366" }}>
        {value}
      </p>
    </div>
  );
}
