import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { isValidElement } from "react";
import type { MDXComponents } from "mdx/types";

import BarChart from "@/components/content/BarChart";
import Callout from "@/components/content/Callout";
import CodeBlock from "@/components/content/CodeBlock";
import Compare from "@/components/content/Compare";
import DataTable from "@/components/content/DataTable";
import DonutChart from "@/components/content/DonutChart";
import KeyTakeaways from "@/components/content/KeyTakeaways";
import Lab from "@/components/content/Lab";
import LineChart from "@/components/content/LineChart";
import MetricGrid from "@/components/content/MetricGrid";
import Quiz from "@/components/content/Quiz";
import Steps from "@/components/content/Steps";
import ArchitectureFlow from "@/components/diagrams/ArchitectureFlow";

import {
  AwsVpc,
  CicdPipeline,
  ContainerVsVm,
  DevOpsLifecycle,
  GitWorkflow,
  KubernetesArchitecture,
  LinuxArchitecture,
  TerraformWorkflow,
} from "@/components/diagrams";

function textOf(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(textOf).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(children)) {
    return textOf(children.props.children);
  }
  return "";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const components: MDXComponents = {
  h2: ({ children, id, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2 id={id ?? slugify(textOf(children))} {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, id, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3 id={id ?? slugify(textOf(children))} {...props}>
      {children}
    </h3>
  ),
  pre: CodeBlock,
  Callout,
  KeyTakeaways,
  DataTable,
  MetricGrid,
  Steps,
  ArchitectureFlow,
  Compare,
  Lab,
  Quiz,
  BarChart,
  DonutChart,
  LineChart,
  LinuxArchitecture,
  ContainerVsVm,
  KubernetesArchitecture,
  AwsVpc,
  TerraformWorkflow,
  GitWorkflow,
  CicdPipeline,
  DevOpsLifecycle,
};

export function useMDXComponents(
  overrides: MDXComponents = {},
): MDXComponents {
  return {
    ...components,
    ...overrides,
  };
}
