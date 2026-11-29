// Augment MDX module typing: `remark-mdx-frontmatter` exposes parsed
// frontmatter as a named `frontmatter` export on every .mdx file.
declare module "*.mdx" {
  export const frontmatter: {
    title?: string;
    description?: string;
    category?: string;
    level?: string;
    access?: "free" | "premium";
    [key: string]: unknown;
  };
}
