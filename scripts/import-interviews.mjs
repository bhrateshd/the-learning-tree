import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

if (!process.argv[2]) throw new Error("Usage: node scripts/import-interviews.mjs <Markdown source directory>");
const root = path.resolve(process.argv[2]);
const repo = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(repo, "content", "interviews");
const assets = path.join(repo, "public", "interview-diagrams");
const read = file => readFileSync(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
const id = text => text.normalize("NFKC").toLowerCase().replace(/k8s/g, "kubernetes").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const records = new Map();
const stats = new Map();
const labels = {
  aws: "AWS", kubernetes: "Kubernetes", devops: "DevOps & delivery", sre: "Site reliability engineering",
  linux: "Linux", docker: "Docker", ansible: "Ansible", terraform: "Terraform", git: "Git & GitHub",
  jenkins: "Jenkins", openshift: "OpenShift", helm: "Helm", argocd: "Argo CD", architecture: "Architecture",
  observability: "Prometheus & Grafana", actions: "GitHub Actions",
};
function category(name) {
  for (const [pattern, topic] of [[/GitHub_Actions/i,"actions"],[/GitGithub/i,"git"],[/Kuber/i,"kubernetes"],
    [/Prometheus/i,"observability"], [/SRE/i,"sre"]]) if (pattern.test(name)) return topic;
  return Object.keys(labels).find(key => name.toLowerCase().startsWith(key)) ?? "devops";
}
function redact(text) {
  return text.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[email redacted]")
    .replace(/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g, "[key redacted]")
    .replace(/(?<!\d)\d{12}(?!\d)/g, m => m === "123456789012" ? m : "000000000000")
    .replace(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w%-]+/gi, "[profile redacted]")
    .replace(/^.*\bI (?:have|started my career).*(?:years of experience|as a Technology Engineer).*$/gim, "[Personal background omitted.]");
}
function add(file, line, question, answer, topic, extra = {}) {
  question = redact(question.trim());
  answer = redact(answer.replace(/^\s*<a (?:id|name)="[^"]*"><\/a>\s*$/gm, "")
    .replace(/(?:\n\s*---\s*)+$/, "").trim());
  if (!question || !id(question)) throw new Error(`Empty question: ${file}:${line}`);
  const entry = { question, answer, file, line, topic, ...extra };
  stats.set(file, (stats.get(file) ?? 0) + 1);
  const prior = records.get(id(question));
  // Prefer answered, illustrated editions; otherwise retain the first source answer intact.
  const rank = item => (item.answer ? 4 : 0) + (item.file.includes("/") && /Illustrated\.md$/.test(item.file) ? 2 : 0)
    + (/DeepIntoDevOps_Answers/.test(item.file) ? 1 : 0);
  if (!prior || rank(entry) > rank(prior)) records.set(id(question), entry);
}
const files = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter(e => e.isFile() && /\.md$/i.test(e.name))
  .map(e => path.relative(root, path.join(e.parentPath, e.name)).split(path.sep).join("/")).sort();
const companion = "DeepIntoDevOps_Answers.md";
const headings = read(path.join(root, companion)).split("\n").filter((line, i, lines) =>
  /^\d+\. /.test(line) && !lines[i + 1]?.startsWith("Answer:"));
const paired = new Map();
const imagePattern = /<image\b[^>]*\bhref="data:image\/svg\+xml;base64,([A-Za-z0-9+/=\s]+)"[^>]*\/>/gi;
function validateSvg(svg, src, depth = 0) {
  if (depth > 2) throw new Error(`Unexpected nested SVG in ${src}`);
  const outer = svg.replace(imagePattern, (_, data) => {
    validateSvg(Buffer.from(data, "base64").toString("utf8"), src, depth + 1);
    return "";
  });
  if (/<(?:script|foreignObject|iframe|image|animate|set)\b|\son\w+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)|<!ENTITY|@import|url\(\s*["']?(?!#)[a-z]/i.test(outer)) throw new Error(`Unexpected active SVG: ${src}`);
}
for (const file of [companion, ...files.filter(f => f !== companion)]) {
  const name = path.basename(file);
  if (/^(?:Resume|README|ps|K8S)\.md$/i.test(name)) { stats.set(file, 0); continue; }
  const raw = read(path.join(root, file)).split("\n");
  const lines = [], sourceLines = [];
  raw.forEach((text, i) => {
    // Several AWS sections were exported with the paragraph separators escaped.
    const expanded = name === "AWS.md" && text.split("\\n").length > 15 ? text.split("\\n") : [text];
    for (const part of expanded) { lines.push(part); sourceLines.push(i + 1); }
  });
  const topic = category(name);
  let current, fence, section = 0, expected = 1, practiceList = false;
  const index = new Map(), seenNumbers = new Set();
  function flush() {
    if (current) add(file, current.line, current.title, current.body.join("\n"), topic);
    current = undefined;
  }
  for (let i = 0; i < lines.length; i++) {
    let s = lines[i], title;
    const n = sourceLines[i];
    const indexRow = /^\s*(\d+)\.\s+\[([^\]]+)\]\(#/.exec(s);
    if (indexRow) index.set(+indexRow[1], { title: indexRow[2], line: n });
    // These sources contain unmatched standalone fences. Their explicit question markers
    // are not examples and must still start a new record.
    if (/^### <a name="q\d+"|^\d+\. Question:/.test(s)) fence = undefined;
    const marker = /^\s{0,3}(`{3,}|~{3,})/.exec(s)?.[1];
    if (marker && (!fence || (marker[0] === fence[0] && marker.length >= fence.length))) {
      fence = fence ? undefined : marker;
      current?.body.push(s);
      continue;
    }
    if (fence) { current?.body.push(s); continue; }
    if (name === companion || name === "DeepIntoDevOps.md") {
      if (headings.includes(s.trim()) || /^={5,}/.test(s)) {
        flush();
        if (headings.includes(s.trim())) { section = Number.parseInt(s, 10); expected = 1; }
        continue;
      }
      const m = /^(\d+)\. (.+)/.exec(s);
      if (m && section && section !== 17 && (name === companion || +m[1] >= expected)) {
        expected = +m[1] + 1;
        const key = `${section}:${m[1]}`;
        if (name === companion) {
          if (!lines[i + 1]?.startsWith("Answer:")) throw new Error(`${file}:${n}: expected companion answer`);
          paired.set(key, { title: m[2], line: n });
          title = m[2];
        } else {
          // The numbered companion follows the original list, including its wrapped titles.
          const pair = paired.get(key);
          if (pair) {
            let original = m[2];
            while (lines[i + 1]?.trim() && !/^(?:\d+\.|[-•“"'=])/.test(lines[i + 1]) &&
              (!/[.?!]$/.test(original) || /^(What|How|Why|Which|Explain)\b/.test(lines[i + 1]))) original += " " + lines[++i].trim();
            const existing = records.get(id(pair.title));
            if (existing && existing.file === companion && existing.line === pair.line && id(original) !== id(pair.title)) {
              records.delete(id(pair.title));
              add(file, n, original, existing.answer, topic, { answerSource: `${companion}:${pair.line}` });
            }
            else stats.set(file, (stats.get(file) ?? 0) + 1);
            continue;
          }
          title = m[2];
        }
      }
    } else if (name === "devops300.md") {
      const m = /^\d+\.\s*Question:\s*(.*)/i.exec(s);
      if (m) {
        title = m[1].trim();
        while (lines[i + 1]?.trim() && !/^\s*(?:Answer:|#|\d+\. Question:)/i.test(lines[i + 1])) {
          title += " " + lines[++i].trim();
        }
      } else if (/^#/.test(s)) continue;
    } else if (name === "TCS.md") {
      if (s === "Most Important Thing for You") { flush(); continue; }
      if (s === "Questions You Should DEFINITELY Prepare") { practiceList = true; continue; }
      if (s === "How to use this document:") { practiceList = false; continue; }
      if ((practiceList && s.startsWith("- ")) || /^Explain Terraform state file\.$|^Difference between Security Group and NACL\.$|^Explain Docker networking\.$|^How Jenkins integrates with Kubernetes\.$|^Explain a production issue you solved\.$/.test(s)) {
        add(file, n, s.replace(/^- /, ""), "", topic);
        continue;
      }
      if (/^\d+\. /.test(s)) { flush(); if (s.startsWith("1. ")) title = s.slice(3); }
      else if (/^- /.test(s) && /^ {2,}- /.test(lines[i + 1] ?? "")) title = s.slice(2);
      else if (/^(?:Real question|Scenario): /i.test(s)) title = s.replace(/^[^:]+:\s*[“"]?|[”"]$/g, "");
      else if (/^- .*\?$/.test(s) && !current) title = s.slice(2);
    } else if (name === "deepintodev.md") {
      if (/SET \d/i.test(s) && !/^\d+\./.test(s)) { flush(); continue; }
      title = /^\d+\.\s+(.+)/.exec(s)?.[1];
    } else if (name === "Openshift.md") {
      title = /^\*\s+(.+)/.exec(s)?.[1];
    } else {
      const generic = s.replace(/<a (?:id|name)="[^"]*"><\/a>/g, "");
      title = /^(?:#{1,4}\s*)?Q[.:]\s*(.+)/i.exec(generic)?.[1]
        ?? /^🔹 “(.+\?)”$/.exec(generic)?.[1]
        ?? /^❓ (?:Interviewer|Q\d+): “(.+)”/.exec(generic)?.[1]
        ?? /^#{2,4}\s+(?:Q\d+\s*[-–—:.]\s*|Task \d+\s*—\s*)(.+)/i.exec(generic)?.[1];
      const numbered = /^(#{2,3})\s+(\d+)[.)]\s+(.+)/.exec(generic);
      if (!title && numbered && (numbered[1] === "###" || /^(Jenkins_|Prometheus_|Helm_|GitHub_Actions_)/.test(name))
        && !/^(AWS_Connect|Architecture)\.md$/.test(name)) title = numbered[3];
      if (numbered && title) seenNumbers.add(+numbered[2]);
      if (name === "AWS.md" && !title && /^[A-Z].{4,180}$/.test(s)) {
        const indexed = [...index.entries()].find(([, v]) => id(v.title) === id(s));
        if (indexed) { title = s; seenNumbers.add(indexed[0]); }
      }
      if (name === "DockerReal.md" && /Now I’ll act as the interviewer/.test(s)) { flush(); continue; }
      if (name === "Architecture.md" || name === "AWS.md") {
        title ??= /^\*\*(?:Interview Question:\s*")?(.+\?)"?\*\*$/.exec(s)?.[1];
      }
      if (/^Terraform-Scenario/.test(name) && /^## /.test(s) && /^#### Short answer:/im.test(lines.slice(i+1,i+5).join("\n"))) title ??= s.slice(3);
      if (!title && (/^#{1,2} /.test(s) && !/^(?:KubernetsInterviewQuestions)\.md$/.test(name)
        || /^## (?:Step-by-step etcd|Prometheus scrape example)/.test(s)
        || /Scenario-Based Questions \(Summary\)|^\*I removed duplicate topic entries/.test(s)
        || (name === "Architecture.md" && /^### /.test(s)))) { flush(); continue; }
    }
    if (title) { flush(); current = { title, line: n, body: [] }; }
    else current?.body.push(s);
  }
  flush();
  for (const [number, item] of index) {
    if (!seenNumbers.has(number) && !records.has(id(item.title))) add(file, item.line, item.title, "", topic);
  }
  if (!stats.has(file)) throw new Error(`No question format recognized: ${file}`);
}

mkdirSync(out, { recursive: true });
mkdirSync(assets, { recursive: true });
const catalog = [];
for (const [slug, title] of Object.entries(labels)) {
  const questions = [];
  for (const entry of records.values()) {
    if (entry.topic !== slug) continue;
    const answer = entry.answer.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const original = path.resolve(root, path.dirname(entry.file), src);
      if (!original.startsWith(root + path.sep) || !/\.svg$/i.test(original) || !existsSync(original)) throw new Error(`Unresolved diagram in ${entry.file}:${entry.line}: ${src}`);
      const svg = read(original);
      validateSvg(svg, src);
      const filename = `${createHash("sha256").update(svg).digest("hex").slice(0,20)}.svg`;
      writeFileSync(path.join(assets, filename), svg);
      return `![${alt}](/interview-diagrams/${filename})`;
    });
    questions.push({ question: entry.question, answer, source: `${entry.file}:${entry.line}`, ...(entry.answerSource && { answerSource: entry.answerSource }) });
  }
  if (questions.length) {
    writeFileSync(path.join(out, `${slug}.json`), JSON.stringify(questions, null, 2) + "\n");
    catalog.push({ slug, title, count: questions.length });
  }
}
writeFileSync(path.join(out, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
for (const [file, count] of stats) console.log(`${count}\t${file}`);
console.log(`${records.size} distinct prompts, ${[...records.values()].filter(r=>!r.answer).length} without a supplied answer, ${stats.size} files checked.`);
