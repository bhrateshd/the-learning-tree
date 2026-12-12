import DiagramFrame from "./DiagramFrame";

export default function DevOpsLifecycle() {
  return (
    <DiagramFrame
      title="The DevOps feedback loop"
      caption="DevOps is a loop, not a hand-off. Monitoring and incident learning feed directly back into planning and code."
    >
      <svg viewBox="0 0 760 340" className="h-auto w-full" role="img" aria-label="DevOps lifecycle loop from plan and code through build, test, release, deploy and operate back to plan">
        <defs>
          <marker id="devops-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#0891b2" />
          </marker>
          <marker id="devops-return" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#22d3ee" />
          </marker>
        </defs>

        {[
          { x: 20, label: "Plan", sub: "backlog + SLOs", fill: "#ecfeff", stroke: "#67e8f9" },
          { x: 150, label: "Code", sub: "review + tests", fill: "#cffafe", stroke: "#22d3ee" },
          { x: 280, label: "Build", sub: "artifact", fill: "#a5f3fc", stroke: "#06b6d4" },
          { x: 410, label: "Test", sub: "quality gates", fill: "#67e8f9", stroke: "#0891b2" },
          { x: 540, label: "Release", sub: "deploy", fill: "#22d3ee", stroke: "#0e7490" },
          { x: 670, label: "Operate", sub: "observe", fill: "#06b6d4", stroke: "#155e75" },
        ].map((step, index) => (
          <g key={step.label}>
            <rect x={step.x} y="66" width="70" height="92" rx="12" fill={step.fill} stroke={step.stroke} />
            <text x={step.x + 35} y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#164e63">
              {index + 1}
            </text>
            <text x={step.x + 35} y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#164e63">
              {step.label}
            </text>
            <text x={step.x + 35} y="132" textAnchor="middle" fontSize="8" fill="#155e75">
              {step.sub.split(" ")[0]}
            </text>
            <text x={step.x + 35} y="144" textAnchor="middle" fontSize="8" fill="#155e75">
              {step.sub.split(" ").slice(1).join(" ")}
            </text>
          </g>
        ))}

        {[90, 220, 350, 480, 610].map((x) => (
          <line key={x} x1={x} y1="112" x2={x + 28} y2="112" stroke="#0891b2" strokeWidth="1.7" markerEnd="url(#devops-arrow)" />
        ))}

        <path d="M705 158 v48 H55 v-48" fill="none" stroke="#22d3ee" strokeWidth="1.7" strokeDasharray="5 5" markerEnd="url(#devops-return)" />
        <text x="380" y="230" textAnchor="middle" fontSize="9" fill="#0e7490">
          feedback: incidents, metrics, user behaviour
        </text>

        <rect x="210" y="266" width="340" height="52" rx="12" fill="#ffffff" stroke="#a5f3fc" />
        <text x="380" y="287" textAnchor="middle" fontSize="10" fontWeight="700" fill="#155e75">
          CALMS
        </text>
        <text x="380" y="303" textAnchor="middle" fontSize="9" fill="#0e7490">
          Culture · Automation · Lean · Measurement · Sharing
        </text>
      </svg>
    </DiagramFrame>
  );
}
