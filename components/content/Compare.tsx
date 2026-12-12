import Icon from "@/components/Icon";

interface ComparisonSide {
  title: string;
  items: string[];
}

interface CompareProps {
  left: ComparisonSide;
  right: ComparisonSide;
}

export default function Compare({ left, right }: CompareProps) {
  return (
    <div className="my-8 grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-rose-950">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
            <Icon name="x" size={15} />
          </span>
          {left.title}
        </h3>
        <ul className="mt-4 space-y-2.5 pl-0">
          {left.items.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-sm leading-6 text-rose-900"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-400" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-emerald-950">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <Icon name="check" size={15} />
          </span>
          {right.title}
        </h3>
        <ul className="mt-4 space-y-2.5 pl-0">
          {right.items.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-sm leading-6 text-emerald-900"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
