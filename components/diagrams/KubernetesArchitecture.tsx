import DiagramFrame from "./DiagramFrame";

export default function KubernetesArchitecture() {
  return (
    <DiagramFrame
      title="Kubernetes cluster architecture"
      caption="The control plane stores desired state in etcd and reconciles it. Each worker runs a kubelet that asks the container runtime to run Pods."
    >
      <svg viewBox="0 0 780 440" className="h-auto w-full" role="img" aria-label="Kubernetes control plane and worker node architecture">
        <defs>
          <marker id="k8s-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#818cf8" />
          </marker>
        </defs>

        <rect x="18" y="18" width="128" height="54" rx="12" fill="#eef2ff" stroke="#a5b4fc" />
        <text x="82" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730a3">kubectl / CI</text>
        <text x="82" y="56" textAnchor="middle" fontSize="9" fill="#4f46e5">REST over HTTPS</text>
        <line x1="146" y1="45" x2="182" y2="45" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#k8s-arrow)" />

        <rect x="186" y="18" width="576" height="218" rx="18" fill="#eef2ff" stroke="#a5b4fc" />
        <text x="206" y="42" fontSize="11" fontWeight="700" fill="#3730a3">CONTROL PLANE</text>

        <rect x="206" y="56" width="156" height="66" rx="10" fill="#4f46e5" />
        <text x="284" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">kube-apiserver</text>
        <text x="284" y="99" textAnchor="middle" fontSize="9" fill="#c7d2fe">the front door for all requests</text>

        <rect x="386" y="56" width="140" height="66" rx="10" fill="#ffffff" stroke="#c7d2fe" />
        <text x="456" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#3730a3">etcd</text>
        <text x="456" y="99" textAnchor="middle" fontSize="9" fill="#6366f1">cluster state</text>

        <rect x="550" y="56" width="192" height="66" rx="10" fill="#ffffff" stroke="#c7d2fe" />
        <text x="646" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#3730a3">scheduler</text>
        <text x="646" y="99" textAnchor="middle" fontSize="9" fill="#6366f1">picks a node for each Pod</text>

        <rect x="206" y="140" width="536" height="72" rx="10" fill="#ffffff" stroke="#c7d2fe" />
        <text x="226" y="164" fontSize="11" fontWeight="600" fill="#3730a3">controller manager</text>
        <text x="226" y="182" fontSize="9" fill="#6366f1">
          watches desired state and drives the cluster toward it
        </text>
        <rect x="226" y="190" width="116" height="14" rx="4" fill="#e0e7ff" />
        <rect x="350" y="190" width="116" height="14" rx="4" fill="#e0e7ff" />
        <rect x="474" y="190" width="116" height="14" rx="4" fill="#e0e7ff" />
        <rect x="598" y="190" width="116" height="14" rx="4" fill="#e0e7ff" />

        <line x1="284" y1="236" x2="284" y2="282" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#k8s-arrow)" />
        <line x1="620" y1="236" x2="620" y2="282" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#k8s-arrow)" />
        <text x="300" y="266" fontSize="9" fill="#6366f1">watch / reconcile</text>

        {[18, 400].map((x, nodeIndex) => (
          <g key={x}>
            <rect x={x} y="286" width="362" height="136" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
            <text x={x + 18} y="310" fontSize="11" fontWeight="700" fill="#334155">
              WORKER NODE {nodeIndex + 1}
            </text>

            <rect x={x + 18} y="322" width="100" height="46" rx="8" fill="#e0e7ff" stroke="#a5b4fc" />
            <text x={x + 68} y="341" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3730a3">kubelet</text>
            <text x={x + 68} y="356" textAnchor="middle" fontSize="9" fill="#6366f1">node agent</text>

            <rect x={x + 130} y="322" width="100" height="46" rx="8" fill="#e0e7ff" stroke="#a5b4fc" />
            <text x={x + 180} y="341" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3730a3">kube-proxy</text>
            <text x={x + 180} y="356" textAnchor="middle" fontSize="9" fill="#6366f1">service routing</text>

            <rect x={x + 242} y="322" width="100" height="46" rx="8" fill="#e0e7ff" stroke="#a5b4fc" />
            <text x={x + 292} y="341" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3730a3">runtime</text>
            <text x={x + 292} y="356" textAnchor="middle" fontSize="9" fill="#6366f1">containerd</text>

            <rect x={x + 18} y="380" width="324" height="30" rx="8" fill="#ede9fe" stroke="#c4b5fd" />
            <text x={x + 180} y="400" textAnchor="middle" fontSize="10" fill="#5b21b6">
              Pod · Pod · Pod  (shared network namespace per Pod)
            </text>
          </g>
        ))}
      </svg>
    </DiagramFrame>
  );
}
