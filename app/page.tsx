import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import CourseCard from "@/components/CourseCard";
import { courseLessons, courses } from "@/lib/courses";

const totalLessons = courses.reduce(
  (total, course) => total + courseLessons(course).length,
  0,
);

const totalLabs = courses.reduce(
  (total, course) =>
    total +
    courseLessons(course).filter(
      (lesson) => lesson.type === "lab" || lesson.type === "project",
    ).length,
  0,
);

const learningLoop = [
  {
    step: "01",
    icon: "book" as const,
    title: "Read the mental model",
    body: "Every lesson starts with the concept and a diagram, so commands make sense instead of being memorised.",
  },
  {
    step: "02",
    icon: "terminal" as const,
    title: "Run real commands",
    body: "Copy-ready examples with expected output, flags explained and the failure modes that actually happen.",
  },
  {
    step: "03",
    icon: "flask" as const,
    title: "Prove it in a lab",
    body: "Hands-on labs and troubleshooting scenarios that mirror what you will do on a real system.",
  },
  {
    step: "04",
    icon: "check-circle" as const,
    title: "Check your recall",
    body: "Short quizzes with explanations, so gaps surface before an interview or an incident does.",
  },
];

const paths = [
  {
    label: "Start here",
    title: "Linux",
    description: "The foundation everything else runs on.",
    href: "/learn/linux/introduction",
  },
  {
    label: "Then",
    title: "Docker & Git",
    description: "Package your work and collaborate safely.",
    href: "/learn/docker/introduction",
  },
  {
    label: "Build",
    title: "Kubernetes & AWS",
    description: "Run workloads on real infrastructure.",
    href: "/learn/kubernetes/architecture",
  },
  {
    label: "Operate",
    title: "Terraform, CI/CD & DevOps",
    description: "Automate delivery and keep systems healthy.",
    href: "/learn/terraform/introduction",
  },
];

export default function Home() {
  const featured = courses.slice(0, 6);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50">
          <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
          <div
            className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blue-200/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-48 left-1/5 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Practical engineering education
                </div>

                <h1 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-6xl">
                  Learn the systems
                  <br />
                  <span className="text-gradient">behind modern software.</span>
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                  {courses.length} structured paths across Linux, containers, cloud and
                  delivery. Diagrams, real commands, hands-on labs and quizzes —
                  built to turn reading into working knowledge.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/learn"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                  >
                    Browse learning paths
                    <Icon name="arrow-right" size={16} />
                  </Link>
                  <Link
                    href="/learn/linux/introduction"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    <Icon name="play" size={15} />
                    Start with Linux
                  </Link>
                </div>

                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                  {[
                    { label: "Learning paths", value: courses.length },
                    { label: "Lessons", value: totalLessons },
                    { label: "Labs & projects", value: totalLabs },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3 backdrop-blur"
                    >
                      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
                        {stat.label}
                      </dt>
                      <dd className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Terminal preview */}
              <div className="relative">
                <div className="rounded-2xl border border-slate-800 bg-slate-950 shadow-[0_40px_100px_-40px_rgba(15,23,42,0.7)]">
                  <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-3 font-mono text-[0.68rem] text-slate-500">
                      learner@lab: ~
                    </span>
                  </div>
                  <pre className="overflow-x-auto px-5 py-5 font-mono text-[0.78rem] leading-6 text-slate-300">
                    <code>
                      <span className="text-slate-500">$</span> whoami{"\n"}
                      learner{"\n\n"}
                      <span className="text-slate-500">$</span> docker run -d
                      --name web -p 8080:80 nginx{"\n"}
                      <span className="text-emerald-400">
                        3f1c9a... container started
                      </span>
                      {"\n\n"}
                      <span className="text-slate-500">$</span> curl -I
                      http://localhost:8080{"\n"}
                      HTTP/1.1 <span className="text-amber-300">200 OK</span>
                      {"\n"}
                      Server: nginx{"\n\n"}
                      <span className="text-slate-500">$</span> kubectl get pods
                      -n demo{"\n"}
                      NAME READY STATUS RESTARTS{"\n"}
                      web-7d9f8c6b5 1/1{" "}
                      <span className="text-emerald-400">Running</span> 0
                    </code>
                  </pre>
                  <div className="flex items-center justify-between border-t border-slate-800 px-5 py-3">
                    <span className="text-[0.68rem] text-slate-500">
                      Every command is explained, not just listed.
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.62rem] font-semibold text-emerald-400">
                      hands-on
                    </span>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:block">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-wide text-slate-400">
                    Built for recall
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                    <Icon name="chart" size={15} className="text-blue-600" />
                    Concept → lab → quiz
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Suggested route */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name="route" size={16} />
                </span>
                <p className="text-sm font-semibold text-slate-900">
                  Not sure where to start?
                </p>
                <p className="hidden text-sm text-slate-500 sm:block">
                  Follow the suggested route from fundamentals to operations.
                </p>
              </div>

              <ol className="flex flex-1 flex-wrap items-stretch gap-2 lg:max-w-3xl lg:justify-end">
                {paths.map((path, index) => (
                  <li key={path.title} className="flex items-center gap-2">
                    <Link
                      href={path.href}
                      className="group rounded-xl border border-slate-200 px-3.5 py-2.5 transition hover:border-blue-200 hover:bg-blue-50/50"
                    >
                      <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
                        {path.label}
                      </span>
                      <span className="block text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                        {path.title}
                      </span>
                    </Link>
                    {index < paths.length - 1 && (
                      <Icon
                        name="chevron-right"
                        size={14}
                        className="shrink-0 text-slate-300"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Courses */}
        <section id="learn" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                Learning paths
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                From first command to production systems.
              </h2>
              <p className="mt-4 text-slate-600">
                Each path is a sequence, not a pile of articles. Start at the
                beginning, or jump to the skill you need right now.
              </p>
            </div>
            <Link
              href="/learn"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              All learning paths
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </section>

        {/* Method */}
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                How you learn
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Understand it. Run it. Prove it.
              </h2>
              <p className="mt-4 text-slate-600">
                The same four-step rhythm in every lesson, so you spend your time
                learning instead of figuring out how to learn.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {learningLoop.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span className="text-xs font-semibold text-slate-300">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                Built for real work
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                No hand-waving. No copy-paste without context.
              </h2>
              <p className="mt-4 text-slate-600">
                Most tutorials stop at a working example. These lessons explain
                why it works, what breaks at scale and how to diagnose it when it
                does.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  {
                    title: "Diagrams before details",
                    body: "Architecture you can hold in your head, not a wall of YAML.",
                  },
                  {
                    title: "Failure modes included",
                    body: "The error messages, exit codes and debugging steps you will actually meet.",
                  },
                  {
                    title: "Decision frameworks",
                    body: "When to choose one tool or strategy over another, with honest trade-offs.",
                  },
                  {
                    title: "Progress that persists",
                    body: "Track completed lessons in your browser — no account needed to start.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <Icon
                      name="check-circle"
                      size={19}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-6 text-slate-600">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Inside a lesson
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    Networking &amp; SSH
                  </p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                  Linux · 25 min
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <Icon name="terminal" size={14} />
                  Check what is listening
                </p>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 px-4 py-3 font-mono text-[0.72rem] leading-6 text-slate-300">
                  <code>
                    <span className="text-slate-500">$</span> ss -tulpn{"\n"}
                    Netid State Local Address:Port{"\n"}
                    tcp LISTEN 0.0.0.0:22{"\n"}
                    tcp LISTEN 127.0.0.1:5432
                  </code>
                </pre>
                <div className="mt-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                  <Icon
                    name="alert"
                    size={17}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />
                  <p className="text-xs leading-5 text-amber-900">
                    <span className="font-semibold">Connection refused</span>{" "}
                    means the host responded but nothing is listening. A timeout
                    points to a dropped packet or wrong address.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Diagram", "Commands", "Quiz"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-center text-[0.68rem] font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Premium */}
        <section className="border-y border-slate-200 bg-slate-950">
          <div className="relative mx-auto max-w-7xl overflow-hidden px-4 py-16 sm:px-6 lg:py-20">
            <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
            <div
              className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                  Go further
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Learn free. Go deeper with Premium.
                </h2>
                <p className="mt-4 text-slate-300">
                  Preview lessons are free forever. Premium adds complete paths,
                  advanced labs, interview drills and downloadable references.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Compare plans
                  <Icon name="arrow-right" size={15} />
                </Link>
                <Link
                  href="/premium"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  See what is included
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* YouTube + resources */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Icon name="youtube" size={21} />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">
                Prefer to watch?
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Practical walkthroughs and explanations on The Learning Tree
                YouTube channel — the same topics, demonstrated on screen.
              </p>
              <a
                href="https://www.youtube.com/@TheLearning_Tree"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
              >
                Visit the channel
                <Icon name="arrow-up-right" size={15} />
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon name="download" size={21} />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">
                Free cheat sheets &amp; references
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Command references, checklists and diagrams you can keep next to
                your terminal while you work.
              </p>
              <Link
                href="/resources"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Browse resources
                <Icon name="arrow-right" size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Pick a path. Build something real.
            </h2>
            <p className="mt-4 text-slate-600">
              Start with Linux or jump straight into containers and cloud. Your
              progress is saved in your browser as you go.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Explore all paths
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link
                href="/learn/linux/introduction"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
              >
                <Icon name="play" size={15} />
                First lesson
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
