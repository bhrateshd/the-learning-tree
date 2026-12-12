import type { ReactNode } from "react";
import Icon, { type IconName } from "@/components/Icon";

export type CalloutType =
  | "note"
  | "tip"
  | "warning"
  | "danger"
  | "info"
  | "success";

const styles: Record<
  CalloutType,
  { wrapper: string; icon: string; title: string; iconName: IconName }
> = {
  note: {
    wrapper: "border-slate-200 bg-slate-50",
    icon: "bg-slate-200 text-slate-700",
    title: "text-slate-900",
    iconName: "book",
  },
  tip: {
    wrapper: "border-emerald-200 bg-emerald-50/70",
    icon: "bg-emerald-100 text-emerald-700",
    title: "text-emerald-950",
    iconName: "lightbulb",
  },
  warning: {
    wrapper: "border-amber-200 bg-amber-50/80",
    icon: "bg-amber-100 text-amber-700",
    title: "text-amber-950",
    iconName: "alert",
  },
  danger: {
    wrapper: "border-rose-200 bg-rose-50/80",
    icon: "bg-rose-100 text-rose-700",
    title: "text-rose-950",
    iconName: "shield",
  },
  info: {
    wrapper: "border-sky-200 bg-sky-50/80",
    icon: "bg-sky-100 text-sky-700",
    title: "text-sky-950",
    iconName: "sparkles",
  },
  success: {
    wrapper: "border-emerald-200 bg-emerald-50/80",
    icon: "bg-emerald-100 text-emerald-700",
    title: "text-emerald-950",
    iconName: "check-circle",
  },
};

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

export default function Callout({
  type = "note",
  title,
  children,
}: CalloutProps) {
  const style = styles[type];

  return (
    <aside
      className={`my-8 flex gap-4 rounded-2xl border px-5 py-5 ${style.wrapper}`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
      >
        <Icon name={style.iconName} size={19} />
      </div>
      <div className="min-w-0 text-[0.95rem] leading-7 text-slate-700">
        {title && (
          <p className={`mb-1 font-semibold ${style.title}`}>{title}</p>
        )}
        <div className="[&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
          {children}
        </div>
      </div>
    </aside>
  );
}
