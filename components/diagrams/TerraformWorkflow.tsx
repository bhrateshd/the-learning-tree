import DiagramFrame from "./DiagramFrame";

export default function TerraformWorkflow() {
  return (
    <DiagramFrame
      title="The Terraform core workflow"
      caption="Terraform compares your configuration with the stored state and the real infrastructure, then proposes the smallest set of changes needed."
    >
      <svg viewBox="0 0 760 320" className="h-auto w-full" role="img" aria-label="Terraform workflow: write, plan, apply and state">
        <defs>
          <marker id="tf-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#8b5cf6" />
          </marker>
          <marker id="tf-arrow-muted" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#a78bfa" />
          </marker>
        </defs>

        {[
          {
            x: 20,
            title: "1 · Write",
            body: "Describe resources in HCL",
            color: "#f5f3ff",
            stroke: "#c4b5fd",
            text: "#5b21b6",
          },
          {
            x: 210,
            title: "2 · Plan",
            body: "Preview create / update / destroy",
            color: "#ede9fe",
            stroke: "#a78bfa",
            text: "#6d28d9",
          },
          {
            x: 400,
            title: "3 · Apply",
            body: "Call provider APIs",
            color: "#ddd6fe",
            stroke: "#8b5cf6",
            text: "#5b21b6",
          },
          {
            x: 590,
            title: "4 · State",
            body: "Record what now exists",
            color: "#c4b5fd",
            stroke: "#7c3aed",
            text: "#4c1d95",
          },
        ].map((step) => (
          <g key={step.title}>
            <rect x={step.x} y="52" width="150" height="106" rx="14" fill={step.color} stroke={step.stroke} />
            <text x={step.x + 75} y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill={step.text}>
              {step.title}
            </text>
            <text x={step.x + 75} y="106" textAnchor="middle" fontSize="10" fill={step.text}>
              {step.body.split(" / ")[0]}
            </text>
            {step.body.includes(" / ") && (
              <text x={step.x + 75} y="122" textAnchor="middle" fontSize="10" fill={step.text}>
                {step.body.split(" / ")[1]}
              </text>
            )}
          </g>
        ))}

        {[170, 360, 550].map((x) => (
          <line key={x} x1={x} y1="105" x2={x + 36} y2="105" stroke="#8b5cf6" strokeWidth="1.8" markerEnd="url(#tf-arrow)" />
        ))}

        <path d="M665 166 v54 H95 v-54" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeDasharray="5 5" markerEnd="url(#tf-arrow-muted)" />
        <text x="380" y="244" textAnchor="middle" fontSize="10" fill="#7c3aed">
          state is refreshed before each plan
        </text>

        <rect x="290" y="270" width="180" height="30" rx="8" fill="#ffffff" stroke="#ddd6fe" />
        <text x="380" y="290" textAnchor="middle" fontSize="10" fill="#6d28d9">
          remote backend + locking
        </text>
      </svg>
    </DiagramFrame>
  );
}
