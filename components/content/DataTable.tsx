import type { ReactNode } from "react";

interface DataTableProps {
  columns: ReactNode[];
  rows: ReactNode[][];
  caption?: string;
  /** Optional column to visually emphasise (0-based). */
  emphasize?: number;
}

export default function DataTable({
  columns,
  rows,
  caption,
  emphasize = 0,
}: DataTableProps) {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {columns.map((column, index) => (
                <th
                  key={index}
                  scope="col"
                  className="whitespace-nowrap px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-slate-500"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-5 py-3.5 align-top leading-6 ${
                      cellIndex === emphasize
                        ? "font-medium text-slate-900"
                        : "text-slate-600"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="border-t border-slate-100 bg-slate-50/60 px-5 py-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
