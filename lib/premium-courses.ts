export const premiumCourses = [
  {
    slug: "kubernetes-gitops",
    title: "Kubernetes GitOps Engineering",
    outcome: "Recover a stalled release using Helm, Argo CD and Kubernetes rollout evidence.",
    prerequisites: "Kubernetes Deployments and Services, Helm, Git, and a disposable cluster with Argo CD.",
    lessons: [
      {
        slug: "release-contract",
        title: "Design a release contract",
        description: "Define ownership, immutable image promotion, health checks and rollback evidence.",
        minutes: 35,
        preview: true
      },
      {
        slug: "delivery-lab",
        title: "Build the GitOps deployment",
        description: "Author a small Helm chart and reconcile it with a namespace-scoped Argo CD project.",
        minutes: 75,
        preview: false
      },
      {
        slug: "recovery-project",
        title: "Restore a failed release",
        description: "Diagnose a failed readiness check and recover the last healthy revision through Git.",
        minutes: 55,
        preview: false
      }
    ]
  },
  {
    slug: "aws-terraform",
    title: "AWS Infrastructure with Terraform",
    outcome: "Build a reviewable AWS network with isolated subnets, encrypted state and a repeatable cleanup plan.",
    prerequisites: "Terraform CLI, AWS CLI, Bash, and a disposable AWS account with an authorized provisioning role.",
    lessons: [
      {
        slug: "network-design",
        title: "Design a private network",
        description: "Plan CIDR allocations, subnet roles, route boundaries and operational evidence.",
        minutes: 35,
        preview: true
      },
      {
        slug: "network-lab",
        title: "Build a two-zone VPC",
        description: "Use Terraform to create and validate a two-zone network without launching paid compute.",
        minutes: 75,
        preview: false
      },
      {
        slug: "state-change-project",
        title: "Operate state and review drift",
        description: "Migrate lab state to S3, inspect drift and retire resources through a reviewed plan.",
        minutes: 65,
        preview: false
      }
    ]
  },
  {
    slug: "release-engineering",
    title: "Release Engineering with GitHub Actions & Jenkins",
    outcome: "Build a release package once and verify the same bytes before promotion in either CI system.",
    prerequisites: "Bash, Git, a GitHub sandbox, and a Jenkins sandbox with a Linux agent.",
    lessons: [
      {
        slug: "artifact-contract",
        title: "Design an artifact contract",
        description: "Define reproducible packaging, integrity checks, traceability and promotion gates.",
        minutes: 35,
        preview: true
      },
      {
        slug: "github-release-lab",
        title: "Build a GitHub Actions pipeline",
        description: "Test, package and verify a versioned artifact across isolated jobs.",
        minutes: 60,
        preview: false
      },
      {
        slug: "jenkins-release-project",
        title: "Port the release to Jenkins",
        description: "Reuse the same build contract and prove the release gate blocks a damaged package.",
        minutes: 65,
        preview: false
      }
    ]
  }
] as const;
