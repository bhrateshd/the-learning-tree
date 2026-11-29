import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const technologies = [
  {
    name: "Linux",
    description:
      "Learn Linux from fundamentals to administration, networking, automation and troubleshooting.",
    href: "/learn/linux",
    available: true,
  },
  {
    name: "Docker",
    description:
      "Learn containers, images, Dockerfiles, networking, volumes and Docker Compose.",
    href: "/learn/docker",
    available: false,
  },
  {
    name: "Kubernetes",
    description:
      "Learn Kubernetes architecture, workloads, networking, storage and troubleshooting.",
    href: "/learn/kubernetes",
    available: false,
  },
  {
    name: "AWS",
    description:
      "Learn AWS services, cloud architecture, security and practical infrastructure.",
    href: "/learn/aws",
    available: false,
  },
  {
    name: "Terraform",
    description:
      "Learn Infrastructure as Code, modules, state, providers and real-world usage.",
    href: "/learn/terraform",
    available: false,
  },
  {
    name: "Git",
    description:
      "Learn Git fundamentals, branching, merging, rebasing and collaboration.",
    href: "/learn/git",
    available: false,
  },
  {
    name: "CI/CD",
    description:
      "Learn continuous integration, delivery, pipelines, automation and deployment.",
    href: "/learn/devops",
    available: false,
  },
  {
    name: "DevOps",
    description:
      "Learn the complete DevOps ecosystem and how modern engineering teams work.",
    href: "/learn/devops",
    available: false,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">

      {/* Hero */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center md:py-32">

          <div className="mx-auto mb-6 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            Practical Technology Learning
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Learn Technology.
            <br />
            <span className="text-blue-600">
              Build Real Skills.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            Learn Linux, DevOps, Cloud, Kubernetes and modern engineering
            technologies through structured documentation, practical examples,
            videos and guided practice.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/learn/linux"
              className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Start Learning
            </Link>

            <a
              href="https://www.youtube.com/@TheLearning_Tree"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 px-7 py-3.5 font-semibold transition hover:bg-slate-50"
            >
              Watch on YouTube
            </a>

          </div>
        </div>
      </section>

      {/* Technologies */}
      <section
        id="learn"
        className="mx-auto max-w-7xl px-6 py-24"
      >

        <div className="max-w-2xl">

          <p className="font-semibold text-blue-600">
            EXPLORE
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Learn the technologies that power modern engineering.
          </h2>

          <p className="mt-5 text-slate-600">
            Structured learning paths designed to take you from
            fundamentals to practical implementation.
          </p>

        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {technologies.map((technology) => {

            if (technology.available) {
              return (
                <Link
                  key={technology.name}
                  href={technology.href}
                  className="group rounded-xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <h3 className="text-lg font-semibold transition group-hover:text-blue-600">
                    {technology.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {technology.description}
                  </p>

                  <div className="mt-5 text-sm font-semibold text-blue-600">
                    Explore →
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={technology.name}
                className="relative rounded-xl border border-slate-200 p-6"
              >

                <span className="absolute right-4 top-4 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                  Coming Soon
                </span>

                <h3 className="pr-24 text-lg font-semibold">
                  {technology.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {technology.description}
                </p>

                <div className="mt-5 text-sm font-semibold text-slate-400">
                  Coming soon
                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Learning model */}
      <section
        id="resources"
        className="bg-slate-50"
      >
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="text-center">

            <p className="font-semibold text-blue-600">
              HOW YOU LEARN
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              One topic. Everything you need.
            </h2>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-4">

            {[
              [
                "01",
                "Understand",
                "Learn the concepts and understand how the technology works.",
              ],
              [
                "02",
                "Watch",
                "Follow practical demonstrations through The Learning Tree videos.",
              ],
              [
                "03",
                "Practice",
                "Build and practice everything yourself using guided exercises.",
              ],
              [
                "04",
                "Master",
                "Use troubleshooting, projects and interview preparation to deepen your skills.",
              ],
            ].map(([number, title, description]) => (

              <div
                key={number}
                className="rounded-xl bg-white p-7 shadow-sm"
              >

                <div className="text-sm font-bold text-blue-600">
                  {number}
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* Premium */}
      <section
        id="premium"
        className="mx-auto max-w-7xl px-6 py-24"
      >

        <div className="rounded-2xl bg-slate-900 px-8 py-16 text-white md:px-16">

          <div className="max-w-3xl">

            <p className="font-semibold text-blue-400">
              PREMIUM LEARNING
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Go deeper with premium learning resources.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Access comprehensive guides, structured learning paths,
              advanced troubleshooting, projects, interview preparation
              and downloadable resources.
            </p>

            <Link
              href="/pricing"
              className="mt-8 inline-block rounded-lg bg-white px-7 py-3.5 font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Explore Premium
            </Link>

          </div>
        </div>
      </section>

      {/* YouTube */}
      <section
        id="youtube"
        className="border-t border-slate-200"
      >

        <div className="mx-auto max-w-7xl px-6 py-24 text-center">

          <p className="font-semibold text-red-600">
            THE LEARNING TREE
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Learn with us on YouTube.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-600">
            Watch practical technology tutorials, DevOps guides and
            implementation walkthroughs.
          </p>

          <a
            href="https://www.youtube.com/@TheLearning_Tree"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg bg-red-600 px-7 py-3.5 font-semibold text-white transition hover:bg-red-700"
          >
            Visit The Learning Tree on YouTube
          </a>

        </div>
      </section>

      </main>
      <SiteFooter />
    </>
  );
}