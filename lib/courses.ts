// Central course catalogue.
//
// Everything on /learn, the course pages and the lesson pages is generated
// from this file. To add a lesson: add its metadata here, create the matching
// .mdx file under content/<course>/<lesson>.mdx, then register the import in
// lib/lesson-registry.ts.

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type LessonType = "lesson" | "lab" | "project" | "quiz";

export interface LessonMeta {
  slug: string;
  title: string;
  summary: string;
  duration: string;
  type: LessonType;
  /** Preview lessons are visible without an account. */
  free?: boolean;
}

export interface CourseModule {
  title: string;
  summary: string;
  lessons: LessonMeta[];
}

export interface CourseColor {
  text: string;
  bg: string;
  border: string;
  soft: string;
  gradient: string;
  ring: string;
  hex: string;
}

export interface Course {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: string;
  level: CourseLevel;
  duration: string;
  updated: string;
  icon:
    | "terminal"
    | "container"
    | "kubernetes"
    | "cloud"
    | "layers"
    | "git"
    | "pipeline"
    | "infinity";
  color: CourseColor;
  tools: string[];
  outcomes: string[];
  prerequisites: string[];
  modules: CourseModule[];
}

const colors = {
  amber: {
    text: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    soft: "bg-amber-500/10",
    gradient: "from-amber-500 to-orange-600",
    ring: "ring-amber-500/20",
    hex: "#d97706",
  },
  sky: {
    text: "text-sky-600",
    bg: "bg-sky-50",
    border: "border-sky-200",
    soft: "bg-sky-500/10",
    gradient: "from-sky-500 to-blue-600",
    ring: "ring-sky-500/20",
    hex: "#0284c7",
  },
  indigo: {
    text: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    soft: "bg-indigo-500/10",
    gradient: "from-indigo-500 to-violet-600",
    ring: "ring-indigo-500/20",
    hex: "#4f46e5",
  },
  orange: {
    text: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    soft: "bg-orange-500/10",
    gradient: "from-orange-500 to-red-500",
    ring: "ring-orange-500/20",
    hex: "#ea580c",
  },
  violet: {
    text: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
    soft: "bg-violet-500/10",
    gradient: "from-violet-500 to-purple-600",
    ring: "ring-violet-500/20",
    hex: "#7c3aed",
  },
  rose: {
    text: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    soft: "bg-rose-500/10",
    gradient: "from-rose-500 to-pink-600",
    ring: "ring-rose-500/20",
    hex: "#e11d48",
  },
  emerald: {
    text: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    soft: "bg-emerald-500/10",
    gradient: "from-emerald-500 to-teal-600",
    ring: "ring-emerald-500/20",
    hex: "#059669",
  },
  cyan: {
    text: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
    soft: "bg-cyan-500/10",
    gradient: "from-cyan-500 to-blue-600",
    ring: "ring-cyan-500/20",
    hex: "#0891b2",
  },
} satisfies Record<string, CourseColor>;

export const courses: Course[] = [
  {
    slug: "linux",
    name: "Linux for Engineers",
    shortName: "Linux",
    tagline:
      "The operating system behind containers, cloud servers and almost everything you deploy.",
    description:
      "Go from your first terminal session to confidently running, debugging and automating Linux systems. This path focuses on the commands and mental models you use every day in DevOps, SRE and cloud roles.",
    category: "Operating Systems",
    level: "Beginner",
    duration: "10 lessons · 4h 3m",
    updated: "December 2026",
    icon: "terminal",
    color: colors.amber,
    tools: ["Bash", "systemd", "SSH", "journalctl", "cron"],
    outcomes: [
      "Explain how the kernel, shell and filesystem fit together",
      "Navigate and manage files with confidence",
      "Debug processes, services and logs on a live server",
      "Connect to and secure machines over SSH",
      "Automate repeatable tasks with Bash and cron",
    ],
    prerequisites: [
      "No prior Linux experience required",
      "A terminal (local, WSL or a free cloud VM)",
    ],
    modules: [
      {
        title: "Getting started",
        summary: "Build a solid mental model of Linux and the command line.",
        lessons: [
          {
            slug: "introduction",
            title: "What is Linux?",
            summary:
              "Kernel, distributions, the shell and why Linux runs the modern internet.",
            duration: "18 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "filesystem",
            title: "The Linux filesystem",
            summary:
              "Understand the filesystem hierarchy, absolute and relative paths, and where things live.",
            duration: "22 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "essential-commands",
            title: "Essential commands",
            summary:
              "Navigate, inspect and manipulate files with the commands used every day.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
        ],
      },
      {
        title: "Running real systems",
        summary: "Processes, services, networking and automation on a live machine.",
        lessons: [
          {
            slug: "processes-and-services",
            title: "Processes & systemd",
            summary:
              "Inspect running processes, send signals and manage services with systemd.",
            duration: "23 min",
            type: "lesson",
          },
          {
            slug: "networking-and-ssh",
            title: "Networking & SSH",
            summary:
              "Ports, DNS, sockets and secure remote administration with SSH keys.",
            duration: "25 min",
            type: "lesson",
          },
          {
            slug: "bash-scripting",
            title: "Bash scripting & cron",
            summary:
              "Turn manual steps into reliable scripts and schedule them with cron.",
            duration: "28 min",
            type: "project",
          },
        ],
      },
      {
        title: "Linux administration and diagnostics",
        summary: "Users, groups, ACLs and file permissions. Block devices, mounts, disk usage and backups. CPU, memory, I/O and service logs. Packages, boot services and scheduled jobs.",
        lessons: [
          {
            slug: "identity-and-permissions",
            title: "Users, groups, ACLs and file permissions",
            summary: "Trace access from a process identity through directory traversal, ownership, mode bits and access control lists.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "storage-and-backups",
            title: "Block devices, mounts, disk usage and backups",
            summary: "Use the block-device, mount and filesystem views together, then verify a restore in a temporary workspace.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
          {
            slug: "performance-and-logs",
            title: "CPU, memory, I/O and service logs",
            summary: "Diagnose a slow Linux host by aligning resource counters, process observations and recent service events.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
          {
            slug: "packages-and-scheduling",
            title: "Packages, boot services and scheduled jobs",
            summary: "Identify the source of installed software and distinguish persistent service configuration from a scheduled one-shot job.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "docker",
    name: "Docker & Containers",
    shortName: "Docker",
    tagline:
      "Package any application once and run it identically on your laptop, CI and production.",
    description:
      "Learn containers from the ground up: images, layers, Dockerfiles, networking, volumes and production-ready Compose stacks. Every lesson ends with commands you can run against a real project.",
    category: "Containers",
    level: "Beginner",
    duration: "8 lessons · 3h 17m",
    updated: "December 2026",
    icon: "container",
    color: colors.sky,
    tools: ["Docker", "Docker Compose", "BuildKit", "containerd"],
    outcomes: [
      "Explain how containers differ from virtual machines",
      "Write lean, secure Dockerfiles with multi-stage builds",
      "Connect containers with networks and persist data with volumes",
      "Run a multi-service stack with Docker Compose",
      "Troubleshoot image, network and storage problems",
    ],
    prerequisites: [
      "Comfort with a terminal",
      "Basic understanding of Linux files and processes",
    ],
    modules: [
      {
        title: "Core concepts",
        summary: "Images, containers and the build workflow.",
        lessons: [
          {
            slug: "introduction",
            title: "Containers from first principles",
            summary:
              "How containers work, why they are not tiny VMs, and your first container lifecycle.",
            duration: "20 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "images-and-dockerfiles",
            title: "Images & Dockerfiles",
            summary:
              "Layer caching, multi-stage builds, small images and security defaults.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
        ],
      },
      {
        title: "Real-world Docker",
        summary: "Networking, persistence and running applications in production.",
        lessons: [
          {
            slug: "networking-and-storage",
            title: "Networking & storage",
            summary:
              "Bridge networks, port publishing, volumes, bind mounts and Compose.",
            duration: "24 min",
            type: "lesson",
          },
          {
            slug: "production-workflows",
            title: "Production workflows",
            summary:
              "Health checks, log management, image security and a complete Compose project.",
            duration: "25 min",
            type: "project",
          },
        ],
      },
      {
        title: "Container builds, storage and operations",
        summary: "BuildKit, cache boundaries and multi-platform images. Compose readiness, service discovery and persistent data. Container health, limits and troubleshooting. Image promotion and container hardening.",
        lessons: [
          {
            slug: "buildkit-and-platforms",
            title: "BuildKit, cache boundaries and multi-platform images",
            summary: "Design layers that cache efficiently, and inspect what a build actually publishes for each architecture.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "compose-and-data",
            title: "Compose readiness, service discovery and persistent data",
            summary: "Run a Compose application with a named volume and verify that recreating a container preserves its data.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
          {
            slug: "container-troubleshooting",
            title: "Container health, limits and troubleshooting",
            summary: "Use state, logs, events and resource measurements to tell an application crash apart from an unhealthy process.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "registries-and-hardening",
            title: "Image promotion and container hardening",
            summary: "Pin base images, separate registry identity from runtime configuration, and run the application with minimal privileges.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes in Practice",
    shortName: "Kubernetes",
    tagline:
      "Run containers reliably at scale with the orchestration platform used by modern platform teams.",
    description:
      "Build a working mental model of Kubernetes: the control plane, workloads, networking and storage. Then learn the operational habits that keep clusters healthy: probes, resource limits, scaling and debugging.",
    category: "Orchestration",
    level: "Intermediate",
    duration: "8 lessons · 3h 32m",
    updated: "December 2026",
    icon: "kubernetes",
    color: colors.indigo,
    tools: ["kubectl", "kind", "Helm", "Ingress", "Metrics Server"],
    outcomes: [
      "Describe how the control plane and kubelet cooperate",
      "Deploy and update applications with Deployments and Services",
      "Expose applications with Ingress and manage configuration",
      "Persist data with PersistentVolumes and Claims",
      "Debug failing pods with events, logs and probes",
    ],
    prerequisites: [
      "Docker basics (images, containers, registries)",
      "Basic networking concepts (DNS, ports, HTTP)",
    ],
    modules: [
      {
        title: "Foundations",
        summary: "The cluster architecture and the objects you deploy.",
        lessons: [
          {
            slug: "architecture",
            title: "Cluster architecture",
            summary:
              "API server, etcd, scheduler, controller manager and the kubelet explained.",
            duration: "22 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "workloads",
            title: "Pods & workloads",
            summary:
              "Pods, ReplicaSets, Deployments, Jobs and how rolling updates really work.",
            duration: "28 min",
            type: "lab",
            free: true,
          },
        ],
      },
      {
        title: "Production",
        summary: "Networking, storage and day-two operations.",
        lessons: [
          {
            slug: "networking-and-storage",
            title: "Networking & storage",
            summary:
              "Services, DNS, Ingress, CNI, PersistentVolumes and StatefulSets.",
            duration: "27 min",
            type: "lesson",
          },
          {
            slug: "operations",
            title: "Operating a cluster",
            summary:
              "Probes, requests and limits, autoscaling, logs and a debugging playbook.",
            duration: "28 min",
            type: "project",
          },
        ],
      },
      {
        title: "Cluster policy, traffic and resilience",
        summary: "Namespaces, service accounts and RBAC. NetworkPolicy, selectors and DNS. Scheduling, topology and disruption budgets. Resource quotas, diagnostics and workload recovery.",
        lessons: [
          {
            slug: "rbac-and-namespaces",
            title: "Namespaces, service accounts and RBAC",
            summary: "Give a workload only the Kubernetes API permissions it needs and verify its allowed and denied actions.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "network-policy",
            title: "NetworkPolicy, selectors and DNS",
            summary: "Model allowed Pod-to-Pod traffic with a namespace-scoped policy and verify connectivity from an allowed and a blocked client.",
            duration: "30 min",
            type: "lab",
            free: true,
          },
          {
            slug: "scheduling-and-disruption",
            title: "Scheduling, topology and disruption budgets",
            summary: "Connect a workload's placement requirements to safe maintenance and explain why a pending Pod needs evidence before changing capacity.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
          {
            slug: "quotas-and-debugging",
            title: "Resource quotas, diagnostics and workload recovery",
            summary: "Distinguish a rejected resource from a scheduled Pod that cannot start, and capture the evidence before retrying a deploy.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "aws",
    name: "AWS Cloud Foundations",
    shortName: "AWS",
    tagline:
      "Design and operate real workloads on the cloud platform that powers a large share of the internet.",
    description:
      "Learn the core AWS building blocks without drowning in service names. Regions, IAM, EC2, S3, VPC networking, monitoring and cost control — mapped to the architecture decisions you actually make.",
    category: "Cloud",
    level: "Beginner",
    duration: "8 lessons · 3h 22m",
    updated: "December 2026",
    icon: "cloud",
    color: colors.orange,
    tools: ["AWS CLI", "EC2", "S3", "VPC", "CloudWatch", "IAM"],
    outcomes: [
      "Choose the right compute and storage service for a workload",
      "Design a VPC with public and private subnets",
      "Apply least-privilege IAM policies safely",
      "Expose an application with an Application Load Balancer",
      "Monitor, secure and optimize AWS spend",
    ],
    prerequisites: [
      "Basic Linux command line",
      "General understanding of IP addresses and HTTP",
    ],
    modules: [
      {
        title: "Cloud fundamentals",
        summary: "The AWS model, identity and core services.",
        lessons: [
          {
            slug: "cloud-foundations",
            title: "Cloud foundations & IAM",
            summary:
              "Regions, availability zones, the shared responsibility model and IAM.",
            duration: "23 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "compute-and-storage",
            title: "Compute & storage",
            summary:
              "EC2, Lambda, S3, EBS and EFS — with a decision framework for each.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
        ],
      },
      {
        title: "Architecture & operations",
        summary: "Networking, observability and cost control.",
        lessons: [
          {
            slug: "networking",
            title: "VPC networking",
            summary:
              "Subnets, route tables, security groups, NAT gateways and load balancers.",
            duration: "27 min",
            type: "lesson",
          },
          {
            slug: "operations-and-cost",
            title: "Operations & cost",
            summary:
              "CloudWatch, backups, the Well-Architected Framework and FinOps habits.",
            duration: "24 min",
            type: "project",
          },
        ],
      },
      {
        title: "AWS identity, private access and recovery",
        summary: "IAM roles, policy evaluation and session identity. VPC endpoints, service routing and private DNS. CloudTrail, recovery evidence and backup readiness. Availability design, capacity and cost trade-offs.",
        lessons: [
          {
            slug: "iam-role-boundaries",
            title: "IAM roles, policy evaluation and session identity",
            summary: "Identify the AWS caller before investigating permission failures and trace the limits placed on short-lived credentials.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
          {
            slug: "private-connectivity",
            title: "VPC endpoints, service routing and private DNS",
            summary: "Choose between gateway and interface endpoints and inspect the route, DNS and authorization layers involved.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "cloudtrail-and-recovery",
            title: "CloudTrail, recovery evidence and backup readiness",
            summary: "Build an audit timeline from management events and translate backup requirements into a restore drill.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "availability-and-cost",
            title: "Availability design, capacity and cost trade-offs",
            summary: "Compare deployment shapes for steady workloads and practice an evidence-based cost and availability review.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "terraform",
    name: "Terraform & IaC",
    shortName: "Terraform",
    tagline:
      "Define infrastructure as code, review it like software and change it safely.",
    description:
      "Move from clicking in consoles to versioned, repeatable infrastructure. Learn HCL, providers, state, modules and the team workflows that make Terraform safe at scale.",
    category: "Infrastructure as Code",
    level: "Intermediate",
    duration: "8 lessons · 3h 28m",
    updated: "December 2026",
    icon: "layers",
    color: colors.violet,
    tools: ["Terraform", "HCL", "AWS provider", "Terraform Cloud", "tflint"],
    outcomes: [
      "Explain the plan → apply lifecycle and why state matters",
      "Write reusable configurations with variables and outputs",
      "Manage remote state with locking and workspaces",
      "Structure modules that other teams can consume",
      "Review, test and automate Terraform changes in CI",
    ],
    prerequisites: [
      "Basic cloud knowledge (AWS or similar)",
      "Familiarity with Git and a terminal",
    ],
    modules: [
      {
        title: "Foundations",
        summary: "The language, lifecycle and your first deployment.",
        lessons: [
          {
            slug: "introduction",
            title: "Why infrastructure as code?",
            summary:
              "The Terraform workflow, desired state and your first provider configuration.",
            duration: "22 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "configuration",
            title: "Configuration language",
            summary:
              "Resources, data sources, variables, locals, outputs and expressions.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
        ],
      },
      {
        title: "Team workflows",
        summary: "State, modules and safe production changes.",
        lessons: [
          {
            slug: "state-and-modules",
            title: "State & modules",
            summary:
              "Remote backends, locking, drift, module design and versioning.",
            duration: "28 min",
            type: "lesson",
          },
          {
            slug: "production-workflows",
            title: "Production workflows",
            summary:
              "Plan reviews, CI pipelines, policy checks, testing and incident recovery.",
            duration: "28 min",
            type: "project",
          },
        ],
      },
      {
        title: "Refactoring, validation and production changes",
        summary: "Reusable modules, typed inputs and validation. State addresses, moved blocks and import planning. Saved plans, drift and CI change control. Terraform tests, provider mocks and policy checks.",
        lessons: [
          {
            slug: "module-contracts",
            title: "Reusable modules, typed inputs and validation",
            summary: "Protect module callers with explicit inputs, stable output contracts and tests that run without cloud credentials.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
          {
            slug: "refactoring-and-import",
            title: "State addresses, moved blocks and import planning",
            summary: "Refactor a resource address without replacing its real object, and distinguish a move from adoption of unmanaged infrastructure.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "plan-review-and-drift",
            title: "Saved plans, drift and CI change control",
            summary: "Design a Terraform review flow that treats plans and state as sensitive artifacts and serializes writes to the same environment.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
          {
            slug: "testing-and-policy",
            title: "Terraform tests, provider mocks and policy checks",
            summary: "Test an infrastructure contract before a review and separate formatting, assertions and policy enforcement.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "git",
    name: "Git & Collaboration",
    shortName: "Git",
    tagline:
      "Understand version control deeply, so branching and recovering from mistakes stops being scary.",
    description:
      "Learn what Git actually stores, how branches work, and the workflows engineering teams use to review and ship code. Includes the recovery commands that save you when something goes wrong.",
    category: "Version Control",
    level: "Beginner",
    duration: "8 lessons · 3h 6m",
    updated: "December 2026",
    icon: "git",
    color: colors.rose,
    tools: ["Git", "GitHub", "SSH keys", "reflog", "bisect"],
    outcomes: [
      "Explain commits, trees, refs and the three Git areas",
      "Create branches and choose between merge and rebase",
      "Resolve conflicts without panic",
      "Collaborate through remotes, pull requests and tags",
      "Recover lost work with reflog, revert and reset",
    ],
    prerequisites: ["Comfort using a terminal"],
    modules: [
      {
        title: "Essentials",
        summary: "The object model and everyday commands.",
        lessons: [
          {
            slug: "fundamentals",
            title: "Git fundamentals",
            summary:
              "Repositories, commits, the three trees and your first clean workflow.",
            duration: "21 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "branching-and-merging",
            title: "Branching, merging & rebasing",
            summary:
              "How branches really work, fast-forwards, merge commits and rebase discipline.",
            duration: "24 min",
            type: "lesson",
            free: true,
          },
        ],
      },
      {
        title: "Teams & recovery",
        summary: "Collaboration workflows and getting out of trouble.",
        lessons: [
          {
            slug: "collaboration",
            title: "Collaboration workflows",
            summary:
              "Remotes, pull requests, conventional commits, tags and release branches.",
            duration: "22 min",
            type: "lab",
          },
          {
            slug: "advanced-recovery",
            title: "Advanced recovery",
            summary:
              "Stash, cherry-pick, reset vs revert, reflog and finding bugs with bisect.",
            duration: "25 min",
            type: "project",
          },
        ],
      },
      {
        title: "Repository maintenance and diagnosis",
        summary: "History inspection, refs and reflog recovery. Worktrees, release tags and maintenance branches. Automated bisect, blame and change review. Submodules, large assets and release integrity.",
        lessons: [
          {
            slug: "history-and-reflog",
            title: "History inspection, refs and reflog recovery",
            summary: "Locate work after a branch moves and recover it under a new branch without rewriting other developers' history.",
            duration: "22 min",
            type: "lab",
            free: true,
          },
          {
            slug: "worktrees-and-releases",
            title: "Worktrees, release tags and maintenance branches",
            summary: "Keep two release lines available in parallel and verify the exact commit selected by an annotated tag.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
          {
            slug: "bisect-and-review",
            title: "Automated bisect, blame and change review",
            summary: "Find the first commit that makes a repeatable test fail and write a review that cites evidence.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
          {
            slug: "submodules-and-integrity",
            title: "Submodules, large assets and release integrity",
            summary: "Choose how to reference a dependency and verify the repository state a build actually receives.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "cicd",
    name: "CI/CD Engineering",
    shortName: "CI/CD",
    tagline:
      "Turn every commit into a tested, secure and deployable artifact — automatically.",
    description:
      "Design pipelines that developers trust. Build with GitHub Actions, cache dependencies, manage secrets, choose a deployment strategy and add the security checks that stop bad releases.",
    category: "Automation",
    level: "Intermediate",
    duration: "8 lessons · 3h 18m",
    updated: "December 2026",
    icon: "pipeline",
    color: colors.emerald,
    tools: ["GitHub Actions", "Docker", "Trivy", "GHCR", "Slack"],
    outcomes: [
      "Describe CI, continuous delivery and continuous deployment",
      "Write a reliable multi-stage GitHub Actions workflow",
      "Cache builds and safely use secrets and matrices",
      "Compare rolling, blue/green and canary releases",
      "Add supply-chain scanning and rollback plans",
    ],
    prerequisites: [
      "Git basics",
      "Docker basics",
      "A GitHub account (free)",
    ],
    modules: [
      {
        title: "Fundamentals",
        summary: "Pipeline design and your first workflow.",
        lessons: [
          {
            slug: "introduction",
            title: "CI/CD foundations",
            summary:
              "The delivery pipeline, feedback loops and the metrics that matter.",
            duration: "21 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "pipelines",
            title: "Building pipelines",
            summary:
              "Jobs, steps, runners, matrices, caching and secrets in GitHub Actions.",
            duration: "29 min",
            type: "lab",
            free: true,
          },
        ],
      },
      {
        title: "Production delivery",
        summary: "Release strategies and secure operations.",
        lessons: [
          {
            slug: "deployment-strategies",
            title: "Deployment strategies",
            summary:
              "Rolling, blue/green and canary deployments with rollback plans.",
            duration: "24 min",
            type: "lesson",
          },
          {
            slug: "security-and-operations",
            title: "Security & operations",
            summary:
              "Supply-chain security, artifact promotion, observability and incident response.",
            duration: "26 min",
            type: "project",
          },
        ],
      },
      {
        title: "Build verification and release control",
        summary: "Test stages, parallelism and release evidence. Artifact identity, promotion and retention. Release gates, approvals and database migrations. Pipeline telemetry, bottlenecks and flaky runs.",
        lessons: [
          {
            slug: "pipeline-test-design",
            title: "Test stages, parallelism and release evidence",
            summary: "Design a pipeline that gives fast feedback while preserving stronger checks for release promotion.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
          {
            slug: "artifact-lifecycle",
            title: "Artifact identity, promotion and retention",
            summary: "Create a verifiable release bundle and decide how long artifacts must remain available for rollback.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
          {
            slug: "release-gates",
            title: "Release gates, approvals and database migrations",
            summary: "Coordinate deployment approvals with database changes, smoke checks and rollback decisions.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
          {
            slug: "delivery-metrics",
            title: "Pipeline telemetry, bottlenecks and flaky runs",
            summary: "Use queue time, execution time and retry rate to decide where pipeline improvement will affect delivery.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "devops",
    name: "DevOps & Platform Engineering",
    shortName: "DevOps",
    tagline:
      "Connect culture, automation and observability into a system that ships safely.",
    description:
      "DevOps is more than a toolchain. Learn the principles behind high-performing teams, the delivery metrics they use, and how platform engineering creates golden paths without becoming a bottleneck.",
    category: "Culture & Operations",
    level: "Intermediate",
    duration: "9 lessons · 4h 8m",
    updated: "December 2026",
    icon: "infinity",
    color: colors.cyan,
    tools: ["DORA metrics", "SLOs", "GitOps", "OpenTelemetry", "Backstage"],
    outcomes: [
      "Apply the CALMS framework to real team problems",
      "Map a delivery toolchain from commit to production",
      "Define SLIs, SLOs and useful error budgets",
      "Design golden paths with platform engineering",
      "Measure delivery performance without vanity metrics",
    ],
    prerequisites: [
      "Some experience on a software or operations team",
      "Basic familiarity with Git and CI/CD",
    ],
    modules: [
      {
        title: "Principles",
        summary: "The ideas and the toolchain.",
        lessons: [
          {
            slug: "culture-and-calms",
            title: "DevOps culture & CALMS",
            summary:
              "Why DevOps exists, the CALMS model and DORA metrics that actually predict performance.",
            duration: "24 min",
            type: "lesson",
            free: true,
          },
          {
            slug: "toolchain",
            title: "The delivery toolchain",
            summary:
              "Source, build, test, release, deploy, operate and observe — connected.",
            duration: "25 min",
            type: "lesson",
            free: true,
          },
        ],
      },
      {
        title: "Operating at scale",
        summary: "Reliability and platform thinking.",
        lessons: [
          {
            slug: "sre-and-observability",
            title: "SRE & observability",
            summary:
              "Golden signals, SLIs/SLOs, error budgets, dashboards and actionable alerts.",
            duration: "28 min",
            type: "lab",
          },
          {
            slug: "platform-engineering",
            title: "Platform engineering",
            summary:
              "Golden paths, internal developer platforms, GitOps and maturity models.",
            duration: "28 min",
            type: "project",
          },
          {
            slug: "delivery-capstone",
            title: "Capstone: from commit to Kubernetes",
            summary: "Build a container, validate its chart, sync through Argo CD and recover a known release.",
            duration: "45 min",
            type: "project",
            free: true,
          },
        ],
      },
      {
        title: "Service ownership, incident response and automation",
        summary: "Service ownership, dependencies and operational readiness. SLIs, error budgets and burn-rate alerts. Incident command, timelines and corrective action. Platform templates, adoption and safe upgrades.",
        lessons: [
          {
            slug: "service-ownership",
            title: "Service ownership, dependencies and operational readiness",
            summary: "Define who operates a service and what evidence it needs before it can receive real traffic.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
          {
            slug: "slo-and-burn-rate",
            title: "SLIs, error budgets and burn-rate alerts",
            summary: "Turn user-visible request outcomes into a measurable objective and interpret error-budget burn without relying on averages alone.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "incidents-and-learning",
            title: "Incident command, timelines and corrective action",
            summary: "Run a lightweight incident response drill and turn observations into actionable follow-up work.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "platform-automation",
            title: "Platform templates, adoption and safe upgrades",
            summary: "Treat a starter template as a product with an owner, a versioning policy and a feedback loop.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "github-actions",
    name: "GitHub Actions",
    shortName: "GitHub Actions",
    tagline: "Run repeatable tests with scoped workflow permissions.",
    description: "Run repeatable tests with scoped workflow permissions. Pass build outputs between jobs and inspect run evidence.",
    category: "Automation",
    level: "Intermediate",
    duration: "6 lessons · 2h 20m",
    updated: "December 2026",
    icon: "pipeline",
    color: colors.indigo,
    tools: [
      "GitHub Actions",
      "GitHub",
      "GitHub CLI"
    ],
    outcomes: [
      "Automate checks on pull requests",
      "Build and retain versioned artifacts"
    ],
    prerequisites: [
      "Git and pull requests",
      "A GitHub repository with Actions enabled"
    ],
    modules: [
      {
        title: "Architecture and practice",
        summary: "Automate checks on pull requests. Build and retain versioned artifacts.",
        lessons: [
          {
            slug: "pull-request-ci",
            title: "Pull request checks",
            summary: "Run repeatable tests with scoped workflow permissions.",
            duration: "18 min",
            type: "lab",
            free: true
          },
          {
            slug: "release-artifacts",
            title: "Build and retain release artifacts",
            summary: "Pass build outputs between jobs and inspect run evidence.",
            duration: "22 min",
            type: "project",
            free: true
          }
        ]
      },
      {
        title: "Reusable and governed automation",
        summary: "Reusable workflows, composite actions and versioning. Matrices, cache keys and runner behavior. Environments, protected deployments and OIDC. Runner selection and workflow diagnostics.",
        lessons: [
          {
            slug: "workflow-reuse",
            title: "Reusable workflows, composite actions and versioning",
            summary: "Share a repeatable workflow across repositories while keeping input types, permissions and version pins visible.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "matrix-and-caching",
            title: "Matrices, cache keys and runner behavior",
            summary: "Select a useful set of runner combinations and design a cache key with a fallback that preserves correctness.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "environments-and-oidc",
            title: "Environments, protected deployments and OIDC",
            summary: "Gate deployment with environment rules and document the trust controls needed for short-lived cloud credentials.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
          {
            slug: "runner-diagnostics",
            title: "Runner selection and workflow diagnostics",
            summary: "Diagnose workflow queues, cancellation and differences between hosted and self-hosted runners.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "jenkins",
    name: "Jenkins Pipelines",
    shortName: "Jenkins",
    tagline: "Trace a build from the Jenkins queue to an agent workspace.",
    description: "Trace a build from the Jenkins queue to an agent workspace. Test, package and archive a release with a Jenkinsfile.",
    category: "Automation",
    level: "Intermediate",
    duration: "6 lessons · 2h 22m",
    updated: "December 2026",
    icon: "pipeline",
    color: colors.orange,
    tools: [
      "Jenkins",
      "Jenkinsfile",
      "Git"
    ],
    outcomes: [
      "Explain the controller and agent architecture",
      "Write a declarative Jenkinsfile and archive build evidence"
    ],
    prerequisites: [
      "Git basics",
      "A Jenkins sandbox with a Linux agent"
    ],
    modules: [
      {
        title: "Architecture and practice",
        summary: "Explain the controller and agent architecture. Write a declarative Jenkinsfile and archive build evidence.",
        lessons: [
          {
            slug: "controller-and-agents",
            title: "Controllers, agents and executors",
            summary: "Trace a build from the Jenkins queue to an agent workspace.",
            duration: "18 min",
            type: "lab",
            free: true
          },
          {
            slug: "declarative-pipeline",
            title: "Declarative pipelines",
            summary: "Test, package and archive a release with a Jenkinsfile.",
            duration: "24 min",
            type: "project",
            free: true
          }
        ]
      },
      {
        title: "Jenkins pipelines at team scale",
        summary: "Multibranch jobs, SCM discovery and branch policies. Parallel stages, JUnit reports and artifact retention. Shared libraries, parameters and credential scope. Controller maintenance, backups and upgrade planning.",
        lessons: [
          {
            slug: "multibranch-pipelines",
            title: "Multibranch jobs, SCM discovery and branch policies",
            summary: "Use branch indexing to find Jenkinsfiles and keep publish privileges scoped to an approved branch.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "pipeline-reports",
            title: "Parallel stages, JUnit reports and artifact retention",
            summary: "Collect test evidence reliably and keep binaries separate from ephemeral workspace files.",
            duration: "24 min",
            type: "lab",
            free: true,
          },
          {
            slug: "shared-libraries",
            title: "Shared libraries, parameters and credential scope",
            summary: "Create one small reusable pipeline step and decide where secrets belong when teams share automation.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
          {
            slug: "jenkins-operations",
            title: "Controller maintenance, backups and upgrade planning",
            summary: "Plan an upgrade with explicit recovery evidence for the controller and separate maintenance controls for agents.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "helm",
    name: "Helm for Kubernetes",
    shortName: "Helm",
    tagline: "Build a small chart and preview its Kubernetes manifests.",
    description: "Build a small chart and preview its Kubernetes manifests. Operate a release and diagnose rollout failures.",
    category: "Orchestration",
    level: "Intermediate",
    duration: "6 lessons · 2h 26m",
    updated: "December 2026",
    icon: "layers",
    color: colors.violet,
    tools: [
      "Helm",
      "Kubernetes",
      "kubectl"
    ],
    outcomes: [
      "Create and render a reusable chart",
      "Upgrade, verify and roll back a release"
    ],
    prerequisites: [
      "Kubernetes Deployments and Services",
      "Helm CLI and a disposable Kubernetes cluster"
    ],
    modules: [
      {
        title: "Architecture and practice",
        summary: "Create and render a reusable chart. Upgrade, verify and roll back a release.",
        lessons: [
          {
            slug: "charts-and-values",
            title: "Charts, templates and values",
            summary: "Build a small chart and preview its Kubernetes manifests.",
            duration: "20 min",
            type: "lab",
            free: true
          },
          {
            slug: "release-operations",
            title: "Upgrade and rollback",
            summary: "Operate a release and diagnose rollout failures.",
            duration: "24 min",
            type: "project",
            free: true
          }
        ]
      },
      {
        title: "Chart engineering, testing and distribution",
        summary: "Helm helpers, named templates and reusable manifests. Values precedence, JSON Schema and environment overrides. Chart smoke tests and Helm hooks. Chart dependencies, package locks and OCI registries.",
        lessons: [
          {
            slug: "template-composition",
            title: "Helm helpers, named templates and reusable manifests",
            summary: "Build a reusable labels helper and see how template scope and indentation affect Kubernetes YAML.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "values-schema",
            title: "Values precedence, JSON Schema and environment overrides",
            summary: "Keep a chart's options predictable and reject bad inputs before your resources reach the cluster.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "chart-tests-and-hooks",
            title: "Chart smoke tests and Helm hooks",
            summary: "Add a release test that validates deployed behavior and choose when a hook is appropriate.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
          {
            slug: "dependencies-and-oci",
            title: "Chart dependencies, package locks and OCI registries",
            summary: "Package a chart reproducibly and trace the chart version separately from the application's version.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
  {
    slug: "argo-cd",
    name: "Argo CD & GitOps",
    shortName: "Argo CD",
    tagline: "Deploy a Helm chart from Git with an Argo CD Application.",
    description: "Deploy a Helm chart from Git with an Argo CD Application. Diagnose drift, reconcile changes and recover through Git.",
    category: "Automation",
    level: "Intermediate",
    duration: "6 lessons · 2h 33m",
    updated: "December 2026",
    icon: "git",
    color: colors.rose,
    tools: [
      "Argo CD",
      "Kubernetes",
      "Helm"
    ],
    outcomes: [
      "Connect a Git repository to a Kubernetes destination",
      "Explain sync, health, drift and Git-based rollback"
    ],
    prerequisites: [
      "Kubernetes and Git fundamentals",
      "An Argo CD sandbox and a Git repository"
    ],
    modules: [
      {
        title: "Architecture and practice",
        summary: "Connect a Git repository to a Kubernetes destination. Explain sync, health, drift and Git-based rollback.",
        lessons: [
          {
            slug: "reconciliation",
            title: "GitOps reconciliation",
            summary: "Deploy a Helm chart from Git with an Argo CD Application.",
            duration: "22 min",
            type: "lab",
            free: true
          },
          {
            slug: "sync-and-recovery",
            title: "Sync policies and recovery",
            summary: "Diagnose drift, reconcile changes and recover through Git.",
            duration: "24 min",
            type: "project",
            free: true
          }
        ]
      },
      {
        title: "GitOps management at scale",
        summary: "AppProjects, destination restrictions and teams. ApplicationSet, list generators and templating. Sync waves, hooks and deployment verification. Diff diagnosis, controller health and GitOps recovery.",
        lessons: [
          {
            slug: "appproject-tenancy",
            title: "AppProjects, destination restrictions and teams",
            summary: "Define a GitOps tenant boundary around trusted sources, destinations and allowed kinds.",
            duration: "25 min",
            type: "lab",
            free: true,
          },
          {
            slug: "applicationsets",
            title: "ApplicationSet, list generators and templating",
            summary: "Generate separate Applications from an explicit environment list and inspect the resulting ownership before synchronization.",
            duration: "29 min",
            type: "lab",
            free: true,
          },
          {
            slug: "sync-waves-and-hooks",
            title: "Sync waves, hooks and deployment verification",
            summary: "Order application resources intentionally and separate resource readiness from post-deploy verification.",
            duration: "27 min",
            type: "lab",
            free: true,
          },
          {
            slug: "diffs-and-operations",
            title: "Diff diagnosis, controller health and GitOps recovery",
            summary: "Distinguish missing source, render failures, action errors and live drift using the controller's evidence.",
            duration: "26 min",
            type: "lab",
            free: true,
          },
        ],
      },
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getLesson(
  course: Course,
  lessonSlug: string,
): LessonMeta | undefined {
  return course.modules
    .flatMap((module) => module.lessons)
    .find((lesson) => lesson.slug === lessonSlug);
}

export function courseLessons(course: Course): LessonMeta[] {
  return course.modules.flatMap((module) => module.lessons);
}

export function lessonCount(course: Course): number {
  return courseLessons(course).length;
}

export function courseHref(course: Course): string {
  return `/learn/${course.slug}`;
}

export function lessonHref(course: Course, lesson: LessonMeta): string {
  return `/learn/${course.slug}/${lesson.slug}`;
}

export function getLessonNeighbours(
  course: Course,
  lessonSlug: string,
): { previous?: LessonMeta; next?: LessonMeta; index: number } {
  const lessons = courseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.slug === lessonSlug);

  return {
    previous: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined,
    index,
  };
}

export const courseCategories = Array.from(
  new Set(courses.map((course) => course.category)),
);

export const courseLevels: CourseLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];
