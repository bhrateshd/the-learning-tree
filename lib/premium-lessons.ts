export const premiumLessons: Record<string, () => Promise<{ default: import("react").ComponentType<Record<string, unknown>> }>> = {
  "kubernetes-gitops/release-contract": () => import("@/content/premium/kubernetes-gitops/release-contract.mdx"),
  "kubernetes-gitops/delivery-lab": () => import("@/content/premium/kubernetes-gitops/delivery-lab.mdx"),
  "kubernetes-gitops/recovery-project": () => import("@/content/premium/kubernetes-gitops/recovery-project.mdx"),
  "aws-terraform/network-design": () => import("@/content/premium/aws-terraform/network-design.mdx"),
  "aws-terraform/network-lab": () => import("@/content/premium/aws-terraform/network-lab.mdx"),
  "aws-terraform/state-change-project": () => import("@/content/premium/aws-terraform/state-change-project.mdx"),
  "release-engineering/artifact-contract": () => import("@/content/premium/release-engineering/artifact-contract.mdx"),
  "release-engineering/github-release-lab": () => import("@/content/premium/release-engineering/github-release-lab.mdx"),
  "release-engineering/jenkins-release-project": () => import("@/content/premium/release-engineering/jenkins-release-project.mdx"),
};
