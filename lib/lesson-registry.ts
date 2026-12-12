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
