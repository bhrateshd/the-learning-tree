"use client";

import {
  Children,
  isValidElement,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import Icon from "@/components/Icon";

const labels: Record<string, string> = {
  bash: "Bash",
  sh: "Shell",
  shell: "Shell",
  zsh: "Zsh",
  yaml: "YAML",
  yml: "YAML",
  json: "JSON",
  hcl: "HCL",
  tf: "HCL",
  dockerfile: "Dockerfile",
  docker: "Dockerfile",
  nginx: "Nginx",
  ini: "INI",
  conf: "Config",
  toml: "TOML",
  js: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  tsx: "TSX",
  go: "Go",
  python: "Python",
  py: "Python",
  sql: "SQL",
  html: "HTML",
  css: "CSS",
  text: "Text",
  output: "Output",
};

function findLanguage(children: ReactNode): string {
  const first = Children.toArray(children)[0];
  if (isValidElement<{ className?: string }>(first)) {
    const match = /language-([\w-]+)/.exec(first.props.className ?? "");
    if (match) return match[1];
  }
  return "text";
}

export default function CodeBlock({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const language = findLanguage(children);
  const label = labels[language.toLowerCase()] ?? language.toUpperCase();

  async function copy() {
    const text = preRef.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block group my-7 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220] shadow-[0_18px_50px_-24px_rgba(15,23,42,0.7)]">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </span>
          <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-slate-400">
            {label}
          </span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1 text-[0.7rem] font-medium text-slate-300 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
          aria-label={copied ? "Copied" : "Copy code"}
        >
          <Icon name={copied ? "check" : "copy"} size={13} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={preRef}
        className={`code-block-pre ${className ?? ""}`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
