import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free cheat sheets, checklists and templates for Linux, Git, Docker, Kubernetes and DevOps.",
};

const resources = [
  {
    title: "Linux Commands Cheat Sheet",
    description:
      "The essential Linux commands for navigating, managing files, permissions, processes, networking and troubleshooting.",
    href: "/downloads/linux-commands-cheatsheet.md",
    file: "linux-commands-cheatsheet.md",
    category: "Linux",
  },
  {
    title: "Git Commands Cheat Sheet",
    description:
      "Everyday Git workflows: branching, merging, rebasing, stashing, undoing and collaboration.",
    href: "/downloads/git-commands-cheatsheet.md",
    file: "git-commands-cheatsheet.md",
    category: "Git",
  },
  {
    title: "Docker Compose Template",
    description:
      "A production-ready docker-compose.yml starter with health checks, networks, volumes and env files.",
    href: "/downloads/docker-compose-template.yml",
    file: "docker-compose-template.yml",
    category: "Docker",
  },
  {
    title: "Kubernetes Glossary",
    description:
      "Key Kubernetes concepts and resources explained simply: Pods, Deployments, Services, Ingress and more.",
    href: "/downloads/kubernetes-glossary.md",
    file: "kubernetes-glossary.md",
    category: "Kubernetes",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        {/* Hero */}
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-4xl px-6 py-20">
            <p className="font-semibold text-blue-600">RESOURCES</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Free resources to learn and ship faster.
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Cheat sheets, checklists and templates you can download and
              keep. Premium members get access to our full resource
              library.
            </p>
          </div>
        </section>

        {/* Downloads */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 sm:grid-cols-2">
            {resources.map((resource) => (
              <div
                key={resource.title}
                className="flex flex-col rounded-xl border border-slate-200 p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {resource.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {resource.file}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-semibold">
                  {resource.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {resource.description}
                </p>
                <a
                  href={resource.href}
                  download
                  className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Download →
                </a>
              </div>
            ))}
          </div>

          {/* Premium CTA */}
          <div className="mt-14 rounded-2xl bg-slate-900 px-8 py-12 text-center text-white">
            <h2 className="text-2xl font-bold">
              Want the full resource library?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Premium members get advanced checklists, templates, project
              assets, interview packs and every new resource we release.
            </p>
            <Link
              href="/pricing"
              className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Explore Premium
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
