import type { ReactNode } from "react";
import Icon from "@/components/Icon";

interface LabProps {
  title: string;
  objective: string;
  time?: string;
  level?: string;
  children: ReactNode;
}

export default function Lab({
  title,
  objective,
  time,
  level = "Hands-on",
  children,
}: LabProps) {
  return (
    <section className="my-10 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
      <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50/60 px-6 py-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white">
            <Icon name="flask" size={13} />
            Lab
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-[0.7rem] font-medium text-slate-600 ring-1 ring-slate-200">
            {level}
          </span>
          {time && (
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[0.7rem] font-medium text-slate-600 ring-1 ring-slate-200">
              <Icon name="clock" size={12} />
              {time}
            </span>
          )}
        </div>
        <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">{objective}</p>
      </div>
      <div className="px-6 py-2">{children}</div>
    </section>
  );
}
