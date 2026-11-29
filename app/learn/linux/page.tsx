import Link from "next/link";

const topics = [
  {
    number: "01",
    title: "Linux Fundamentals",
    description:
      "Understand Linux from the ground up, including distributions, architecture, the kernel, shell and essential concepts.",
    href: "/learn/linux/fundamentals",
  },
  {
    number: "02",
    title: "Filesystem",
    description:
      "Understand the Linux filesystem hierarchy, paths, directories, files and important system locations.",
    href: "#",
  },
  {
    number: "03",
    title: "Linux Commands",
    description:
      "Learn essential Linux commands for navigating, managing and troubleshooting Linux systems.",
    href: "#",
  },
  {
    number: "04",
    title: "Users & Groups",
    description:
      "Learn how Linux manages users, groups, identities and access.",
    href: "#",
  },
  {
    number: "05",
    title: "File Permissions",
    description:
      "Understand ownership, permissions, chmod, chown, umask and access control.",
    href: "#",
  },
  {
    number: "06",
    title: "Processes",
    description:
      "Learn process management, signals, jobs, ps, top, kill and system resource usage.",
    href: "#",
  },
  {
    number: "07",
    title: "Services & systemd",
    description:
      "Understand Linux services, systemd, service management, startup and troubleshooting.",
    href: "#",
  },
  {
    number: "08",
    title: "Networking",
    description:
      "Learn IP configuration, ports, DNS, routing, sockets and essential networking commands.",
    href: "#",
  },
  {
    number: "09",
    title: "SSH",
    description:
      "Understand SSH authentication, keys, configuration and secure remote administration.",
    href: "#",
  },
  {
    number: "10",
    title: "Storage",
    description:
      "Learn disks, partitions, filesystems, mounts, LVM and disk troubleshooting.",
    href: "#",
  },
  {
    number: "11",
    title: "Logs & Troubleshooting",
    description:
      "Learn where Linux logs live and how to investigate real system problems.",
    href: "#",
  },
  {
    number: "12",
    title: "Bash & Shell Scripting",
    description:
      "Build automation skills with Bash variables, conditions, loops, functions and scripts.",
    href: "#",
  },
  {
    number: "13",
    title: "Cron Jobs",
    description:
      "Automate recurring tasks using cron and understand scheduling in Linux.",
    href: "#",
  },
  {
    number: "14",
    title: "Linux Security",
    description:
      "Learn practical Linux security concepts, SSH hardening, permissions and system protection.",
    href: "#",
  },
  {
    number: "15",
    title: "Linux for DevOps",
    description:
      "Understand the Linux skills used daily by DevOps and cloud engineers.",
    href: "#",
  },
  {
    number: "16",
    title: "Linux Projects",
    description:
      "Apply your Linux knowledge through practical projects and guided exercises.",
    href: "#",
  },
  {
    number: "17",
    title: "Linux Interview Preparation",
    description:
      "Prepare for Linux questions commonly asked in DevOps and infrastructure interviews.",
    href: "#",
  },
];

export default function LinuxPage() {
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
            href="/"
            className="text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            ← Back to Home
          </Link>

        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <div className="max-w-4xl">

            <p className="font-semibold text-blue-600">
              LEARNING PATH
            </p>

            <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">
              Linux
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              Learn Linux from fundamentals to advanced administration,
              troubleshooting and DevOps usage through structured
              documentation, examples and guided practice.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm">

              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                17 Topics
              </span>

              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                Beginner → Advanced
              </span>

              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                Documentation + Video
              </span>

              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                Practical Learning
              </span>

            </div>

          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-12">

          <p className="font-semibold text-blue-600">
            CURRICULUM
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Linux learning path
          </h2>

          <p className="mt-4 max-w-2xl text-slate-600">
            Follow the topics in order or jump directly to the area
            you want to learn.
          </p>

        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {topics.map((topic) => {

            const available = topic.href !== "#";

            if (available) {
              return (
                <Link
                  key={topic.number}
                  href={topic.href}
                  className="group rounded-xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >

                  <div className="flex items-start gap-5">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                      {topic.number}
                    </div>

                    <div>

                      <h3 className="text-xl font-semibold group-hover:text-blue-600">
                        {topic.title}
                      </h3>

                      <p className="mt-3 leading-7 text-slate-600">
                        {topic.description}
                      </p>

                      <div className="mt-5 text-sm font-semibold text-blue-600">
                        Start learning →
                      </div>

                    </div>

                  </div>

                </Link>
              );
            }

            return (
              <div
                key={topic.number}
                className="relative rounded-xl border border-slate-200 p-6"
              >

                <span className="absolute right-5 top-5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                  Coming Soon
                </span>

                <div className="flex items-start gap-5">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-400">
                    {topic.number}
                  </div>

                  <div>

                    <h3 className="pr-24 text-xl font-semibold">
                      {topic.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-600">
                      {topic.description}
                    </p>

                  </div>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-slate-50">

        <div className="mx-auto max-w-4xl px-6 py-20 text-center">

          <h2 className="text-3xl font-bold">
            Ready to start learning Linux?
          </h2>

          <p className="mt-4 text-slate-600">
            Start with the fundamentals and gradually build the skills
            needed to work with Linux in real engineering environments.
          </p>

          <Link
            href="/learn/linux/fundamentals"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white hover:bg-blue-700"
          >
            Start with Linux Fundamentals
          </Link>

        </div>
      </section>

    </main>
  );
}