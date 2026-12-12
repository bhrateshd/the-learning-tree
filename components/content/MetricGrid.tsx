interface Metric {
  label: string;
  value: string;
  hint?: string;
}

interface MetricGridProps {
  items: Metric[];
  columns?: 2 | 3 | 4;
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export default function MetricGrid({ items, columns = 3 }: MetricGridProps) {
  return (
    <div className={`my-8 grid gap-3 ${columnClasses[columns]}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-2xl font-semibold tracking-tight text-slate-900">
            {item.value}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">{item.label}</p>
          {item.hint && (
            <p className="mt-1 text-xs leading-5 text-slate-500">{item.hint}</p>
          )}
        </div>
      ))}
    </div>
  );
}
