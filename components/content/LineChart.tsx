interface TrendDatum {
  label: string;
  value: number;
}

interface LineChartProps {
  data: TrendDatum[];
  title?: string;
  eyebrow?: string;
  unit?: string;
  color?: string;
  caption?: string;
  target?: number;
  targetLabel?: string;
}

export default function LineChart({
  data,
  title,
  eyebrow,
  unit = "",
  color = "#2563eb",
  caption,
  target,
  targetLabel = "Target",
}: LineChartProps) {
  const width = 560;
  const height = 250;
  const padding = { top: 24, right: 20, bottom: 36, left: 42 };
  const values = data.map((item) => item.value);
  const ceiling = Math.max(...values, target ?? 0, 1) * 1.12;
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const x = (index: number) =>
    padding.left +
    (data.length <= 1 ? innerWidth / 2 : (index / (data.length - 1)) * innerWidth);
  const y = (value: number) =>
    padding.top + innerHeight - (value / ceiling) * innerHeight;

  const points = data.map((item, index) => `${x(index)},${y(item.value)}`);
  const area = `${padding.left},${padding.top + innerHeight} ${points.join(
    " ",
  )} ${padding.left + innerWidth},${padding.top + innerHeight}`;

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

      <div className="mt-4 overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full"
          role="img"
          aria-label={`${title ?? "Trend"}: ${data
            .map((item) => `${item.label} ${item.value}${unit}`)
            .join(", ")}`}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
            const lineY = padding.top + innerHeight * fraction;
            return (
              <line
                key={fraction}
                x1={padding.left}
                x2={padding.left + innerWidth}
                y1={lineY}
                y2={lineY}
                stroke="#eef2f7"
                strokeWidth="1"
              />
            );
          })}

          {target !== undefined && (
            <>
              <line
                x1={padding.left}
                x2={padding.left + innerWidth}
                y1={y(target)}
                y2={y(target)}
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <text
                x={padding.left + innerWidth}
                y={y(target) - 6}
                textAnchor="end"
                fontSize="10"
                fill="#b45309"
              >
                {targetLabel}
              </text>
            </>
          )}

          <polygon points={area} fill={color} opacity="0.07" />
          <polyline
            points={points.join(" ")}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {data.map((item, index) => (
            <g key={item.label}>
              <circle
                cx={x(index)}
                cy={y(item.value)}
                r="3.5"
                fill="#ffffff"
                stroke={color}
                strokeWidth="2"
              />
              {(data.length <= 8 || index % 2 === 0) && (
                <text
                  x={x(index)}
                  y={height - 14}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748b"
                >
                  {item.label}
                </text>
              )}
            </g>
          ))}

          <text x={padding.left - 8} y={padding.top + 4} textAnchor="end" fontSize="10" fill="#94a3b8">
            {Math.round(ceiling)}
          </text>
          <text
            x={padding.left - 8}
            y={padding.top + innerHeight}
            textAnchor="end"
            fontSize="10"
            fill="#94a3b8"
          >
            0
          </text>
        </svg>
      </div>

      {caption && (
        <figcaption className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
