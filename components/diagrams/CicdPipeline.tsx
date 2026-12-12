import DiagramFrame from "./DiagramFrame";

export default function CicdPipeline() {
  return (
    <DiagramFrame
      title="A production delivery pipeline"
      caption="Every stage produces evidence: test results, a signed image digest and deployment records. A failure should stop the line before it reaches users."
    >
      <svg viewBox="0 0 760 350" className="h-auto w-full" role="img" aria-label="CI/CD pipeline from commit through build, test, scan, deploy and monitor">
        <defs>
          <marker id="cicd-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#10b981" />
          </marker>
          <marker id="cicd-warn" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#f43f5e" />
          </marker>
        </defs>

        {[
          { x: 18, title: "Commit", sub: "push / PR", fill: "#ecfdf5", stroke: "#6ee7b7" },
          { x: 146, title: "Build", sub: "compile + image", fill: "#d1fae5", stroke: "#34d399" },
          { x: 274, title: "Test", sub: "unit + integration", fill: "#a7f3d0", stroke: "#10b981" },
          { x: 402, title: "Scan", sub: "deps + image", fill: "#6ee7b7", stroke: "#059669" },
          { x: 530, title: "Deploy", sub: "canary → prod", fill: "#34d399", stroke: "#047857" },
          { x: 658, title: "Observe", sub: "metrics + logs", fill: "#10b981", stroke: "#065f46" },
        ].map((stage, index) => (
          <g key={stage.title}>
            <rect x={stage.x} y="52" width="86" height="92" rx="12" fill={stage.fill} stroke={stage.stroke} />
            <text x={stage.x + 43} y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#064e3b">
              {index + 1}
            </text>
            <text x={stage.x + 43} y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#064e3b">
              {stage.title}
            </text>
            <text x={stage.x + 43} y="118" textAnchor="middle" fontSize="8" fill="#047857">
              {stage.sub.split(" ")[0]}
            </text>
            <text x={stage.x + 43} y="130" textAnchor="middle" fontSize="8" fill="#047857">
              {stage.sub.split(" ").slice(1).join(" ")}
            </text>
          </g>
        ))}

        {[104, 232, 360, 488, 616].map((x) => (
          <line key={x} x1={x} y1="98" x2={x + 34} y2="98" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#cicd-arrow)" />
        ))}

        <rect x="146" y="172" width="270" height="42" rx="9" fill="#ffffff" stroke="#a7f3d0" />
        <text x="281" y="190" textAnchor="middle" fontSize="9" fontWeight="600" fill="#065f46">
          artifact: versioned, immutable image digest
        </text>
        <text x="281" y="204" textAnchor="middle" fontSize="8" fill="#059669">
          promoted between environments — never rebuilt
        </text>

        <path d="M700 154 v62 H420 v-26" fill="none" stroke="#f43f5e" strokeWidth="1.6" strokeDasharray="5 5" markerEnd="url(#cicd-warn)" />
        <text x="560" y="232" textAnchor="middle" fontSize="9" fill="#be123c">
          failed checks block promotion
        </text>

        <path d="M700 98 C748 98 748 300 701 300 H108 C64 300 64 174 101 174" fill="none" stroke="#6ee7b7" strokeWidth="1.4" strokeDasharray="4 6" />
        <text x="380" y="326" textAnchor="middle" fontSize="9" fill="#059669">
          observability feeds the next commit
        </text>
      </svg>
    </DiagramFrame>
  );
}
