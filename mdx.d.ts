// Augment MDX module typing: `remark-mdx-frontmatter` exposes parsed
// frontmatter as a named `frontmatter` export on every .mdx file.
declare module "*.mdx" {
  const MDXComponent: import("react").ComponentType<Record<string, unknown>>;
  export default MDXComponent;

  export const frontmatter: {
    title?: string;
    description?: string;
    category?: string;
    level?: string;
    access?: "free" | "premium";
    duration?: string;
    [key: string]: unknown;
  };
}
