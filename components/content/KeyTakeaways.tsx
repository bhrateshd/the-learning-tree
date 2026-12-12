import Icon from "@/components/Icon";

interface KeyTakeawaysProps {
  title?: string;
  items: string[];
}

export default function KeyTakeaways({
  title = "Key takeaways",
  items,
}: KeyTakeawaysProps) {
  return (
    <section className="my-10 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/60 p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <Icon name="check-circle" size={19} />
        </span>
        <h2 className="m-0 text-lg font-semibold text-emerald-950">
          {title}
        </h2>
      </div>
      <ul className="mb-0 mt-4 grid list-none gap-2.5 pl-0">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-[0.95rem] leading-6 text-emerald-900"
          >
            <Icon
              name="check"
              size={16}
              className="mt-1 shrink-0 text-emerald-600"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
