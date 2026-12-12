import DiagramFrame from "./DiagramFrame";

export default function ContainerVsVm() {
  return (
    <DiagramFrame
      title="Virtual machines vs containers"
      caption="VMs virtualise hardware and each run a full OS. Containers share the host kernel and isolate processes, which makes them smaller and faster to start."
    >
      <svg viewBox="0 0 760 400" className="h-auto w-full" role="img" aria-label="Comparison of virtual machine and container stacks">
        <rect x="16" y="16" width="352" height="368" rx="18" fill="#f8fafc" stroke="#cbd5e1" />
        <rect x="392" y="16" width="352" height="368" rx="18" fill="#f0fdfa" stroke="#99f6e4" />

        <text x="36" y="46" fontSize="13" fontWeight="700" fill="#334155">VIRTUAL MACHINES</text>
        <text x="412" y="46" fontSize="13" fontWeight="700" fill="#115e59">CONTAINERS</text>

        {[
          { x: 36, label: "App A", color: "#e2e8f0", stroke: "#94a3b8" },
          { x: 148, label: "App B", color: "#e2e8f0", stroke: "#94a3b8" },
          { x: 260, label: "App C", color: "#e2e8f0", stroke: "#94a3b8" },
        ].map((app) => (
          <g key={app.label}>
            <rect x={app.x} y="64" width="92" height="34" rx="8" fill={app.color} stroke={app.stroke} />
            <text x={app.x + 46} y="85" textAnchor="middle" fontSize="11" fill="#334155">{app.label}</text>
          </g>
        ))}

        {[36, 148, 260].map((x) => (
          <g key={x}>
            <rect x={x} y="108" width="92" height="48" rx="8" fill="#dbeafe" stroke="#93c5fd" />
            <text x={x + 46} y="127" textAnchor="middle" fontSize="10" fill="#1e40af">Guest OS</text>
            <text x={x + 46} y="142" textAnchor="middle" fontSize="9" fill="#3b82f6">kernel + libs</text>
            <rect x={x} y="166" width="92" height="40" rx="8" fill="#e0e7ff" stroke="#a5b4fc" />
            <text x={x + 46} y="190" textAnchor="middle" fontSize="10" fill="#3730a3">Hypervisor</text>
          </g>
        ))}

        <rect x="36" y="282" width="316" height="56" rx="10" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="194" y="306" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Physical host</text>
        <text x="194" y="323" textAnchor="middle" fontSize="10" fill="#64748b">CPU · RAM · disk</text>

        <rect x="412" y="64" width="312" height="50" rx="8" fill="#ccfbf1" stroke="#5eead4" />
        <text x="568" y="84" textAnchor="middle" fontSize="11" fontWeight="600" fill="#115e59">Shared host kernel</text>
        <text x="568" y="100" textAnchor="middle" fontSize="10" fill="#0f766e">one kernel, many isolated processes</text>

        {[
          { x: 412, label: "App A" },
          { x: 524, label: "App B" },
          { x: 636, label: "App C" },
        ].map((app) => (
          <g key={app.label}>
            <rect x={app.x} y="132" width="88" height="42" rx="8" fill="#ffffff" stroke="#14b8a6" />
            <text x={app.x + 44} y="150" textAnchor="middle" fontSize="10" fontWeight="600" fill="#115e59">{app.label}</text>
            <text x={app.x + 44} y="164" textAnchor="middle" fontSize="9" fill="#0f766e">bin / libs</text>
          </g>
        ))}

        <rect x="412" y="190" width="312" height="48" rx="8" fill="#ecfeff" stroke="#67e8f9" />
        <text x="568" y="211" textAnchor="middle" fontSize="11" fontWeight="600" fill="#155e75">Container runtime</text>
        <text x="568" y="226" textAnchor="middle" fontSize="10" fill="#0891b2">containerd / Docker Engine</text>

        <rect x="412" y="282" width="312" height="56" rx="10" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="568" y="306" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Physical host</text>
        <text x="568" y="323" textAnchor="middle" fontSize="10" fill="#64748b">same hardware, same OS</text>
      </svg>
    </DiagramFrame>
  );
}
