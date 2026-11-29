import Link from "next/link";
import Introduction, {
  frontmatter,
} from "@/content/linux/fundamentals/introduction.mdx";

export default function LinuxFundamentalsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >
            The Learning Tree
          </Link>

          <Link
            href="/learn/linux"
            className="text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            ← Linux Learning Path
          </Link>

        </div>
      </header>

      {/* Documentation */}
      <div className="mx-auto max-w-4xl px-6 py-16">

        {/* Metadata */}
        <div className="mb-10">

          <div className="flex flex-wrap gap-2">

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              {frontmatter.category}
            </span>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {frontmatter.level}
            </span>

            <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
              {frontmatter.access === "free"
                ? "Free"
                : "Premium"}
            </span>

          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
            {frontmatter.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {frontmatter.description}
          </p>

        </div>

        {/* MDX Content */}
        <article className="docs-content">
          <Introduction />
        </article>

        {/* YouTube */}
        <div className="mt-12 rounded-xl border border-red-200 bg-red-50 p-6">

          <h2 className="text-xl font-semibold text-red-900">
            Watch the video
          </h2>

          <p className="mt-2 text-red-800">
            Watch the practical explanation on The Learning Tree
            YouTube channel.
          </p>

          <a
            href="https://www.youtube.com/@TheLearning_Tree"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-semibold text-red-700 hover:text-red-900"
          >
            Watch on YouTube →
          </a>

        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between border-t border-slate-200 pt-8">

          <Link
            href="/learn/linux"
            className="rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-50"
          >
            ← Linux
          </Link>

          <Link
            href="/learn/linux"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
          >
            Linux Learning Path →
          </Link>

        </div>

      </div>

    </main>
  );
}