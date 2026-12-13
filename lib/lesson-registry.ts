// Static lesson registry.
//
// The dynamic lesson route looks up the MDX module here. Keeping the imports
// explicit (instead of a fully dynamic import path) gives us type safety and
// lets the bundler split each lesson into its own chunk.

import type { ComponentType } from "react";

export type LessonModule = {
  default: ComponentType<Record<string, unknown>>;
};

type LessonLoader = () => Promise<LessonModule>;

export const lessonRegistry: Record<string, LessonLoader> = {
  // Linux administration and diagnostics
  "linux/identity-and-permissions": () => import("@/content/linux/identity-and-permissions.mdx"),
  "linux/storage-and-backups": () => import("@/content/linux/storage-and-backups.mdx"),
  "linux/performance-and-logs": () => import("@/content/linux/performance-and-logs.mdx"),
  "linux/packages-and-scheduling": () => import("@/content/linux/packages-and-scheduling.mdx"),

  // Container builds, storage and operations
  "docker/buildkit-and-platforms": () => import("@/content/docker/buildkit-and-platforms.mdx"),
  "docker/compose-and-data": () => import("@/content/docker/compose-and-data.mdx"),
  "docker/container-troubleshooting": () => import("@/content/docker/container-troubleshooting.mdx"),
  "docker/registries-and-hardening": () => import("@/content/docker/registries-and-hardening.mdx"),

  // Cluster policy, traffic and resilience
  "kubernetes/rbac-and-namespaces": () => import("@/content/kubernetes/rbac-and-namespaces.mdx"),
  "kubernetes/network-policy": () => import("@/content/kubernetes/network-policy.mdx"),
  "kubernetes/scheduling-and-disruption": () => import("@/content/kubernetes/scheduling-and-disruption.mdx"),
  "kubernetes/quotas-and-debugging": () => import("@/content/kubernetes/quotas-and-debugging.mdx"),

  // AWS identity, private access and recovery
  "aws/iam-role-boundaries": () => import("@/content/aws/iam-role-boundaries.mdx"),
  "aws/private-connectivity": () => import("@/content/aws/private-connectivity.mdx"),
  "aws/cloudtrail-and-recovery": () => import("@/content/aws/cloudtrail-and-recovery.mdx"),
  "aws/availability-and-cost": () => import("@/content/aws/availability-and-cost.mdx"),

  // Refactoring, validation and production changes
  "terraform/module-contracts": () => import("@/content/terraform/module-contracts.mdx"),
  "terraform/refactoring-and-import": () => import("@/content/terraform/refactoring-and-import.mdx"),
  "terraform/plan-review-and-drift": () => import("@/content/terraform/plan-review-and-drift.mdx"),
  "terraform/testing-and-policy": () => import("@/content/terraform/testing-and-policy.mdx"),

  // Repository maintenance and diagnosis
  "git/history-and-reflog": () => import("@/content/git/history-and-reflog.mdx"),
  "git/worktrees-and-releases": () => import("@/content/git/worktrees-and-releases.mdx"),
  "git/bisect-and-review": () => import("@/content/git/bisect-and-review.mdx"),
  "git/submodules-and-integrity": () => import("@/content/git/submodules-and-integrity.mdx"),

  // Build verification and release control
  "cicd/pipeline-test-design": () => import("@/content/cicd/pipeline-test-design.mdx"),
  "cicd/artifact-lifecycle": () => import("@/content/cicd/artifact-lifecycle.mdx"),
  "cicd/release-gates": () => import("@/content/cicd/release-gates.mdx"),
  "cicd/delivery-metrics": () => import("@/content/cicd/delivery-metrics.mdx"),

  // Service ownership, incident response and automation
  "devops/service-ownership": () => import("@/content/devops/service-ownership.mdx"),
  "devops/slo-and-burn-rate": () => import("@/content/devops/slo-and-burn-rate.mdx"),
  "devops/incidents-and-learning": () => import("@/content/devops/incidents-and-learning.mdx"),
  "devops/platform-automation": () => import("@/content/devops/platform-automation.mdx"),

  // Reusable and governed automation
  "github-actions/workflow-reuse": () => import("@/content/github-actions/workflow-reuse.mdx"),
  "github-actions/matrix-and-caching": () => import("@/content/github-actions/matrix-and-caching.mdx"),
  "github-actions/environments-and-oidc": () => import("@/content/github-actions/environments-and-oidc.mdx"),
  "github-actions/runner-diagnostics": () => import("@/content/github-actions/runner-diagnostics.mdx"),

  // Jenkins pipelines at team scale
  "jenkins/multibranch-pipelines": () => import("@/content/jenkins/multibranch-pipelines.mdx"),
  "jenkins/pipeline-reports": () => import("@/content/jenkins/pipeline-reports.mdx"),
  "jenkins/shared-libraries": () => import("@/content/jenkins/shared-libraries.mdx"),
  "jenkins/jenkins-operations": () => import("@/content/jenkins/jenkins-operations.mdx"),

  // Chart engineering, testing and distribution
  "helm/template-composition": () => import("@/content/helm/template-composition.mdx"),
  "helm/values-schema": () => import("@/content/helm/values-schema.mdx"),
  "helm/chart-tests-and-hooks": () => import("@/content/helm/chart-tests-and-hooks.mdx"),
  "helm/dependencies-and-oci": () => import("@/content/helm/dependencies-and-oci.mdx"),

  // GitOps management at scale
  "argo-cd/appproject-tenancy": () => import("@/content/argo-cd/appproject-tenancy.mdx"),
  "argo-cd/applicationsets": () => import("@/content/argo-cd/applicationsets.mdx"),
  "argo-cd/sync-waves-and-hooks": () => import("@/content/argo-cd/sync-waves-and-hooks.mdx"),
  "argo-cd/diffs-and-operations": () => import("@/content/argo-cd/diffs-and-operations.mdx"),

  "github-actions/pull-request-ci": () => import("@/content/github-actions/pull-request-ci.mdx"),
  "github-actions/release-artifacts": () => import("@/content/github-actions/release-artifacts.mdx"),
  "jenkins/controller-and-agents": () => import("@/content/jenkins/controller-and-agents.mdx"),
  "jenkins/declarative-pipeline": () => import("@/content/jenkins/declarative-pipeline.mdx"),
  "helm/charts-and-values": () => import("@/content/helm/charts-and-values.mdx"),
  "helm/release-operations": () => import("@/content/helm/release-operations.mdx"),
  "argo-cd/reconciliation": () => import("@/content/argo-cd/reconciliation.mdx"),
  "argo-cd/sync-and-recovery": () => import("@/content/argo-cd/sync-and-recovery.mdx"),
  // Linux
  "linux/introduction": () => import("@/content/linux/introduction.mdx"),
  "linux/filesystem": () => import("@/content/linux/filesystem.mdx"),
  "linux/essential-commands": () =>
    import("@/content/linux/essential-commands.mdx"),
  "linux/processes-and-services": () =>
    import("@/content/linux/processes-and-services.mdx"),
  "linux/networking-and-ssh": () =>
    import("@/content/linux/networking-and-ssh.mdx"),
  "linux/bash-scripting": () => import("@/content/linux/bash-scripting.mdx"),

  // Docker
  "docker/introduction": () => import("@/content/docker/introduction.mdx"),
  "docker/images-and-dockerfiles": () =>
    import("@/content/docker/images-and-dockerfiles.mdx"),
  "docker/networking-and-storage": () =>
    import("@/content/docker/networking-and-storage.mdx"),
  "docker/production-workflows": () =>
    import("@/content/docker/production-workflows.mdx"),

  // Kubernetes
  "kubernetes/architecture": () =>
    import("@/content/kubernetes/architecture.mdx"),
  "kubernetes/workloads": () => import("@/content/kubernetes/workloads.mdx"),
  "kubernetes/networking-and-storage": () =>
    import("@/content/kubernetes/networking-and-storage.mdx"),
  "kubernetes/operations": () => import("@/content/kubernetes/operations.mdx"),

  // AWS
  "aws/cloud-foundations": () => import("@/content/aws/cloud-foundations.mdx"),
  "aws/compute-and-storage": () =>
    import("@/content/aws/compute-and-storage.mdx"),
  "aws/networking": () => import("@/content/aws/networking.mdx"),
  "aws/operations-and-cost": () =>
    import("@/content/aws/operations-and-cost.mdx"),

  // Terraform
  "terraform/introduction": () =>
    import("@/content/terraform/introduction.mdx"),
  "terraform/configuration": () =>
    import("@/content/terraform/configuration.mdx"),
  "terraform/state-and-modules": () =>
    import("@/content/terraform/state-and-modules.mdx"),
  "terraform/production-workflows": () =>
    import("@/content/terraform/production-workflows.mdx"),

  // Git
  "git/fundamentals": () => import("@/content/git/fundamentals.mdx"),
  "git/branching-and-merging": () =>
    import("@/content/git/branching-and-merging.mdx"),
  "git/collaboration": () => import("@/content/git/collaboration.mdx"),
  "git/advanced-recovery": () =>
    import("@/content/git/advanced-recovery.mdx"),

  // CI/CD
  "cicd/introduction": () => import("@/content/cicd/introduction.mdx"),
  "cicd/pipelines": () => import("@/content/cicd/pipelines.mdx"),
  "cicd/deployment-strategies": () =>
    import("@/content/cicd/deployment-strategies.mdx"),
  "cicd/security-and-operations": () =>
    import("@/content/cicd/security-and-operations.mdx"),

  // DevOps
  "devops/delivery-capstone": () => import("@/content/devops/delivery-capstone.mdx"),
  "devops/culture-and-calms": () =>
    import("@/content/devops/culture-and-calms.mdx"),
  "devops/toolchain": () => import("@/content/devops/toolchain.mdx"),
  "devops/sre-and-observability": () =>
    import("@/content/devops/sre-and-observability.mdx"),
  "devops/platform-engineering": () =>
    import("@/content/devops/platform-engineering.mdx"),
};

export function hasLesson(course: string, lesson: string): boolean {
  return `${course}/${lesson}` in lessonRegistry;
}

export async function loadLesson(
  course: string,
  lesson: string,
): Promise<LessonModule | null> {
  const loader = lessonRegistry[`${course}/${lesson}`];
  if (!loader) return null;
  return loader();
}
