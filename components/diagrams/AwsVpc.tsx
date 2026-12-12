import DiagramFrame from "./DiagramFrame";

export default function AwsVpc() {
  return (
    <DiagramFrame
      title="A typical production VPC"
      caption="Public subnets hold internet-facing load balancers and NAT gateways. Application servers and databases live in private subnets with no inbound route from the internet."
    >
      <svg viewBox="0 0 780 440" className="h-auto w-full" role="img" aria-label="AWS VPC with public and private subnets across two availability zones">
        <defs>
          <marker id="aws-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#fdba74" />
          </marker>
        </defs>

        <rect x="18" y="16" width="744" height="408" rx="18" fill="#fff7ed" stroke="#fed7aa" />
        <text x="38" y="42" fontSize="12" fontWeight="700" fill="#9a3412">AWS REGION</text>

        <rect x="38" y="56" width="150" height="46" rx="10" fill="#ffffff" stroke="#fdba74" />
        <text x="113" y="76" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9a3412">Internet</text>
        <text x="113" y="91" textAnchor="middle" fontSize="9" fill="#c2410c">users &amp; clients</text>
        <line x1="188" y1="79" x2="232" y2="79" stroke="#fdba74" strokeWidth="1.5" markerEnd="url(#aws-arrow)" />

        <rect x="236" y="58" width="96" height="42" rx="9" fill="#ffedd5" stroke="#fdba74" />
        <text x="284" y="84" textAnchor="middle" fontSize="10" fontWeight="600" fill="#9a3412">Internet Gateway</text>

        {[348, 570].map((x, index) => (
          <g key={x}>
            <rect x={x} y="56" width="196" height="352" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeDasharray="4 4" />
            <text x={x + 98} y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
              AZ {index === 0 ? "A" : "B"}
            </text>

            <rect x={x + 14} y="94" width="168" height="78" rx="10" fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={x + 98} y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">Public subnet</text>
            <rect x={x + 28} y="124" width="60" height="34" rx="6" fill="#ffffff" stroke="#34d399" />
            <text x={x + 58} y="145" textAnchor="middle" fontSize="9" fill="#065f46">ALB</text>
            <rect x={x + 100} y="124" width="68" height="34" rx="6" fill="#ffffff" stroke="#34d399" />
            <text x={x + 134} y="145" textAnchor="middle" fontSize="9" fill="#065f46">NAT GW</text>

            <rect x={x + 14} y="188" width="168" height="94" rx="10" fill="#eff6ff" stroke="#93c5fd" />
            <text x={x + 98} y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">Private app subnet</text>
            <rect x={x + 28} y="218" width="60" height="46" rx="6" fill="#ffffff" stroke="#60a5fa" />
            <text x={x + 58} y="238" textAnchor="middle" fontSize="9" fill="#1e40af">EC2</text>
            <text x={x + 58} y="252" textAnchor="middle" fontSize="8" fill="#3b82f6">app</text>
            <rect x={x + 100} y="218" width="68" height="46" rx="6" fill="#ffffff" stroke="#60a5fa" />
            <text x={x + 134} y="238" textAnchor="middle" fontSize="9" fill="#1e40af">EC2</text>
            <text x={x + 134} y="252" textAnchor="middle" fontSize="8" fill="#3b82f6">app</text>

            <rect x={x + 14} y="298" width="168" height="90" rx="10" fill="#faf5ff" stroke="#d8b4fe" />
            <text x={x + 98} y="318" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6b21a8">Private data subnet</text>
            <rect x={x + 28} y="328" width="140" height="42" rx="6" fill="#ffffff" stroke="#c084fc" />
            <text x={x + 98} y="347" textAnchor="middle" fontSize="9" fill="#6b21a8">RDS instance</text>
            <text x={x + 98} y="360" textAnchor="middle" fontSize="8" fill="#9333ea">no public route</text>
          </g>
        ))}

        <line x1="334" y1="79" x2="348" y2="79" stroke="#fdba74" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="544" y1="79" x2="570" y2="79" stroke="#fdba74" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="446" y1="173" x2="446" y2="218" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#aws-arrow)" />
        <line x1="668" y1="173" x2="668" y2="218" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#aws-arrow)" />
        <line x1="446" y1="282" x2="446" y2="328" stroke="#c084fc" strokeWidth="1.5" markerEnd="url(#aws-arrow)" />
        <line x1="668" y1="282" x2="668" y2="328" stroke="#c084fc" strokeWidth="1.5" markerEnd="url(#aws-arrow)" />

        <text x="460" y="404" textAnchor="middle" fontSize="9" fill="#c2410c">
          Cross-AZ traffic stays inside the region
        </text>
      </svg>
    </DiagramFrame>
  );
}
