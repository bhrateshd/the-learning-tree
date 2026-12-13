import Link from "next/link";
import Icon from "@/components/Icon";
import { courses } from "@/lib/courses";

const columns = [
  {
    title: "Popular paths",
    links: courses.slice(0, 4).map((course) => ({
      label: course.shortName,
      href: `/learn/${course.slug}`,
    })),
  },
  {
    title: "Learn",
    links: [
      { label: "All learning paths", href: "/learn" },
      { label: "Free resources", href: "/resources" },
      { label: "Advanced courses", href: "/premium" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Refund policy", href: "/terms#refunds" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21v-7M12 14 6.5 8.5M12 14l5.5-5.5" />
                  <circle cx="6.5" cy="6.5" r="2.2" />
                  <circle cx="17.5" cy="6.5" r="2.2" />
                  <circle cx="12" cy="21" r="1.4" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                The Learning Tree
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
              Practical engineering education for Linux, containers, cloud and
              platform teams. Learn the concepts, run the commands, build the
              project.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                href="https://www.youtube.com/@TheLearning_Tree"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Learning Tree on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <Icon name="youtube" size={17} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              >
                <Icon name="github" size={17} />
              </a>
              <a
                href="mailto:hello@thelearningtree.dev"
                aria-label="Email The Learning Tree"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              >
                <Icon name="globe" size={17} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-900">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="transition hover:text-slate-900"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} The Learning Tree. All rights
            reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Learn. Build. Grow.
          </p>
        </div>
      </div>
    </footer>
  );
}
