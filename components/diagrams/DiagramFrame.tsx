import type { ReactNode } from "react";

interface DiagramFrameProps {
  title?: string;
  caption?: string;
  children: ReactNode;
}

export default function DiagramFrame({
  title,
  caption,
  children,
}: DiagramFrameProps) {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white/80 px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
        </span>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
          {title ?? "Diagram"}
        </p>
      </div>
      <div className="overflow-x-auto px-4 py-5 sm:px-6">
        <div className="min-w-[560px]">{children}</div>
      </div>
      {caption && (
        <figcaption className="border-t border-slate-100 bg-white px-5 py-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
