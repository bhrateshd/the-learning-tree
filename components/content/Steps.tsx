interface Step {
  title: string;
  body: string;
}

interface StepsProps {
  items: Step[];
}

export default function Steps({ items }: StepsProps) {
  return (
    <ol className="my-8 list-none space-y-0 pl-0">
      {items.map((item, index) => (
        <li key={item.title} className="relative flex gap-4 pb-7 last:pb-0">
          {index < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[15px] top-8 h-full w-px bg-slate-200"
            />
          )}
          <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-xs font-bold text-blue-700">
            {index + 1}
          </span>
          <div className="pt-0.5">
            <p className="font-semibold text-slate-900">{item.title}</p>
            <p className="mt-1 text-[0.95rem] leading-6 text-slate-600">
              {item.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
