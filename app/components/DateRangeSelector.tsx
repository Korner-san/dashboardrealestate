export type DatePreset =
  | "yesterday"
  | "last_7d"
  | "last_14d"
  | "last_30d"
  | "this_month"
  | "last_month";

export const DATE_PRESET_LABELS: Record<DatePreset, string> = {
  yesterday: "אתמול",
  last_7d: "7 ימים אחרונים",
  last_14d: "14 ימים אחרונים",
  last_30d: "30 ימים אחרונים",
  this_month: "החודש הנוכחי",
  last_month: "החודש הקודם",
};

const OPTIONS: { label: string; value: DatePreset }[] = [
  { label: "Yesterday", value: "yesterday" },
  { label: "Last 7 days", value: "last_7d" },
  { label: "Last 14 days", value: "last_14d" },
  { label: "Last 30 days", value: "last_30d" },
  { label: "This month", value: "this_month" },
  { label: "Last month", value: "last_month" },
];

type Props = {
  value: DatePreset;
  onChange: (value: DatePreset) => void;
  disabled?: boolean;
};

export function DateRangeSelector({ value, onChange, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            disabled={disabled}
            className="rounded-lg px-4 py-2 text-sm font-semibold transition-all"
            style={{
              backgroundColor: isActive ? "#1565C0" : "#FFFFFF",
              color: isActive ? "#FFFFFF" : "#1565C0",
              border: `1.5px solid ${isActive ? "#1565C0" : "#D1E4F6"}`,
              cursor: disabled ? "not-allowed" : "pointer",
              opacity: disabled ? 0.55 : 1,
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
