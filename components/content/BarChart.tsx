interface BarDatum {
  label: string;
  value: number;
  note?: string;
  color?: string;
}

interface BarChartProps {
  data: BarDatum[];
  title?: string;
  eyebrow?: string;
  unit?: string;
  max?: number;
  color?: string;
  caption?: string;
}

export default function BarChart({
  data,
  title,
  eyebrow,
  unit = "%",
  max,
  color = "#2563eb",
  caption,
}: BarChartProps) {
  const ceiling = Math.max(max ?? 0, ...data.map((item) => item.value), 1);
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

      <div
        className="mt-6 space-y-4"
        role="img"
        aria-label={title ? `${title}. ${summary}` : summary}
      >
        {data.map((item) => {
          const width = Math.max(1.5, (item.value / ceiling) * 100);
          return (
            <div key={item.label}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-slate-700">
                  {item.label}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {item.value}
                  {unit}
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-[width] duration-700"
                  style={{
                    width: `${width}%`,
                    backgroundColor: item.color ?? color,
                  }}
                />
              </div>
              {item.note && (
                <p className="mt-1.5 text-xs leading-5 text-slate-500">
                  {item.note}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {caption && (
        <figcaption className="mt-5 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
