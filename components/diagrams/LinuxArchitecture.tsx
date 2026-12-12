import DiagramFrame from "./DiagramFrame";

export default function LinuxArchitecture() {
  return (
    <DiagramFrame
      title="Linux architecture"
      caption="Applications talk to the kernel through system calls. The shell is just another user-space program that makes those calls easier to invoke."
    >
      <svg viewBox="0 0 720 390" className="h-auto w-full" role="img" aria-label="Layered Linux architecture: applications, shell, system libraries, kernel and hardware">
        <defs>
          <marker id="linux-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#94a3b8" />
          </marker>
        </defs>

        <rect x="18" y="16" width="684" height="58" rx="14" fill="#fffbeb" stroke="#fcd34d" />
        <text x="36" y="40" fontSize="12" fontWeight="700" fill="#92400e">USER SPACE</text>
        {[36, 266, 496].map((x, i) => (
          <g key={x}>
            <rect x={x} y="46" width="188" height="22" rx="6" fill="#ffffff" stroke="#fbbf24" />
            <text x={x + 94} y="61" textAnchor="middle" fontSize="11" fill="#78350f">
              {["Web server", "Database", "Bash script"][i]}
            </text>
          </g>
        ))}

        <line x1="360" y1="74" x2="360" y2="96" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#linux-arrow)" />

        <rect x="18" y="98" width="684" height="52" rx="14" fill="#f0f9ff" stroke="#7dd3fc" />
        <text x="36" y="120" fontSize="12" fontWeight="700" fill="#075985">SHELL</text>
        <text x="36" y="138" fontSize="11" fill="#0c4a6e">
          bash / zsh — parses commands, expands variables and launches programs
        </text>
        <rect x="540" y="108" width="144" height="32" rx="8" fill="#e0f2fe" stroke="#38bdf8" />
        <text x="612" y="128" textAnchor="middle" fontSize="11" fill="#075985">stdin · stdout · stderr</text>

        <line x1="360" y1="150" x2="360" y2="172" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#linux-arrow)" />

        <rect x="18" y="174" width="684" height="44" rx="14" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="36" y="195" fontSize="12" fontWeight="700" fill="#475569">SYSTEM LIBRARIES &amp; SYSTEM CALLS</text>
        <text x="36" y="210" fontSize="11" fill="#64748b">
          glibc, syscall interface — the boundary between user programs and the kernel
        </text>

        <line x1="360" y1="218" x2="360" y2="240" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#linux-arrow)" />

        <rect x="18" y="242" width="684" height="88" rx="16" fill="#1e293b" />
        <text x="36" y="266" fontSize="12" fontWeight="700" fill="#fbbf24">LINUX KERNEL</text>
        {[
          ["Process scheduler", 36],
          ["Memory manager", 208],
          ["Network stack", 380],
          ["Virtual filesystem", 552],
        ].map(([label, x]) => (
          <g key={label}>
            <rect x={Number(x)} y="278" width="156" height="36" rx="8" fill="#334155" stroke="#475569" />
            <text x={Number(x) + 78} y="300" textAnchor="middle" fontSize="11" fill="#e2e8f0">
              {label}
            </text>
          </g>
        ))}

        <line x1="360" y1="330" x2="360" y2="350" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#linux-arrow)" />

        <rect x="18" y="352" width="684" height="24" rx="8" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="360" y="368" textAnchor="middle" fontSize="11" fill="#475569">
          CPU · memory · disks · network interfaces
        </text>
      </svg>
    </DiagramFrame>
  );
}
