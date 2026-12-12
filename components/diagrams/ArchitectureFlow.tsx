import Icon from "@/components/Icon";

export default function ArchitectureFlow({
  title,
  stages,
  caption,
}: {
  title: string;
  stages: { name: string; detail: string }[];
  caption?: string;
}) {
  return (
    <figure className="not-prose my-8 rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
      <figcaption className="text-lg font-semibold">{title}</figcaption>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage, index) => (
          <li key={stage.name} className="relative rounded-xl border border-slate-700 bg-slate-900 p-4">
            {index < stages.length - 1 && (
              <Icon name="arrow-right" size={14} className="mb-3 text-teal-300" />
            )}
            <div className="text-sm font-semibold text-teal-200">{stage.name}</div>
            <p className="mt-2 text-xs leading-5 text-slate-300">{stage.detail}</p>
          </li>
        ))}
      </ol>
      {caption && <p className="mt-4 text-sm leading-6 text-slate-300">{caption}</p>}
    </figure>
  );
}
