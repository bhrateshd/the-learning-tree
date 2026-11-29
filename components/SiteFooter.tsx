import Link from "next/link";

const footerLinks = {
  Learn: [
    { label: "Linux", href: "/learn/linux" },
    { label: "Learning Paths", href: "/#learn" },
    { label: "Resources", href: "/resources" },
    { label: "Premium", href: "/premium" },
  ],
  Company: [
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/signup" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/terms#refunds" },
  ],
};

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tight">
              The Learning Tree
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
              Practical technology courses and learning resources for
              Linux, DevOps, Cloud and modern engineering.
            </p>
            <a
              href="https://www.youtube.com/@TheLearning_Tree"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-red-600 hover:text-red-700"
            >
              YouTube →
            </a>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-slate-900">
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
                {links.map((link) => (
                  <li key={link.href}>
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

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} The Learning Tree. All rights
            reserved.
          </p>
          <p>Learn. Build. Grow.</p>
        </div>
      </div>
    </footer>
  );
}
