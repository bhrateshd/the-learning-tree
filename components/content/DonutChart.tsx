interface DonutDatum {
  label: string;
  value: number;
  color?: string;
}

interface DonutChartProps {
  data: DonutDatum[];
  title?: string;
  eyebrow?: string;
  unit?: string;
  centerLabel?: string;
  centerValue?: string;
  caption?: string;
}

const palette = ["#2563eb", "#0ea5e9", "#8b5cf6", "#f59e0b", "#10b981", "#f43f5e"];

export default function DonutChart({
  data,
  title,
  eyebrow,
  unit = "%",
  centerLabel,
  centerValue,
  caption,
}: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;
  const percents = data.map((item) => (item.value / total) * 100);
  const segments = data.map((item, index) => ({
    ...item,
    percent: percents[index],
    offset: percents.slice(0, index).reduce((sum, value) => sum + value, 0),
    color: item.color ?? palette[index % palette.length],
  }));

  const summary = data
    .map((item) => `${item.label}: ${item.value}${unit}`)
    .join(", ");

  return (
    <figure className="my-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {eyebrow && (
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
      )}
      {title && (
        <h3 className="mt-2 text-base font-semibold text-slate-900">{title}</h3>
      )}

      <div className="mt-6 flex flex-col items-center gap-7 sm:flex-row sm:justify-center">
        <div className="relative shrink-0" role="img" aria-label={summary}>
          <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#f1f5f9"
              strokeWidth="14"
            />
            {segments.map((segment) => (
              <circle
                key={segment.label}
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke={segment.color}
                strokeWidth="14"
                pathLength={100}
                strokeDasharray={`${segment.percent} ${100 - segment.percent}`}
                strokeDashoffset={-segment.offset}
                strokeLinecap="butt"
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              {centerValue ?? `${Math.round(total)}${unit}`}
            </span>
            {centerLabel && (
              <span className="mt-0.5 max-w-[5.5rem] text-[0.65rem] font-medium uppercase tracking-wide text-slate-500">
                {centerLabel}
              </span>
            )}
          </div>
        </div>

        <ul className="w-full max-w-xs space-y-2.5 pl-0">
          {segments.map((segment) => (
            <li
              key={segment.label}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="flex items-center gap-2.5 text-slate-700">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                {segment.label}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                {segment.value}
                {unit}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {caption && (
        <figcaption className="mt-5 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
