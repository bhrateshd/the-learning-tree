import DiagramFrame from "./DiagramFrame";

export default function GitWorkflow() {
  return (
    <DiagramFrame
      title="The three trees of Git"
      caption="git add stages changes, git commit writes a snapshot to the local repository, and git push shares commits with a remote."
    >
      <svg viewBox="0 0 760 330" className="h-auto w-full" role="img" aria-label="Git workflow from working directory to staging area to local repository to remote">
        <defs>
          <marker id="git-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#f43f5e" />
          </marker>
        </defs>

        {[
          { x: 16, label: "Working directory", sub: "files you edit", fill: "#fff1f2", stroke: "#fda4af" },
          { x: 208, label: "Staging area", sub: "index of next commit", fill: "#ffe4e6", stroke: "#fb7185" },
          { x: 400, label: "Local repository", sub: "commits + refs", fill: "#fecdd3", stroke: "#f43f5e" },
          { x: 592, label: "Remote", sub: "GitHub / GitLab", fill: "#fda4af", stroke: "#e11d48" },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y="58" width="152" height="96" rx="14" fill={box.fill} stroke={box.stroke} />
            <text x={box.x + 76} y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#881337">
              {box.label}
            </text>
            <text x={box.x + 76} y="108" textAnchor="middle" fontSize="9" fill="#9f1239">
              {box.sub}
            </text>
          </g>
        ))}

        {[
          { x1: 168, label: "git add" },
          { x1: 360, label: "git commit" },
          { x1: 552, label: "git push" },
        ].map((arrow) => (
          <g key={arrow.label}>
            <line x1={arrow.x1} y1="106" x2={arrow.x1 + 36} y2="106" stroke="#f43f5e" strokeWidth="1.8" markerEnd="url(#git-arrow)" />
            <text x={arrow.x1 + 18} y="96" textAnchor="middle" fontSize="9" fill="#be123c">
              {arrow.label}
            </text>
          </g>
        ))}

        <path d="M628 154 v44 H132 v-44" fill="none" stroke="#fb7185" strokeWidth="1.6" strokeDasharray="5 5" markerEnd="url(#git-arrow)" />
        <text x="380" y="218" textAnchor="middle" fontSize="10" fill="#be123c">
          git pull / fetch brings remote commits back
        </text>

        <g>
          <text x="20" y="258" fontSize="10" fontWeight="700" fill="#881337">BRANCHES ARE POINTERS TO COMMITS</text>
          <line x1="30" y1="292" x2="730" y2="292" stroke="#e2e8f0" strokeWidth="2" />
          {[
            { x: 60, label: "c1" },
            { x: 170, label: "c2" },
            { x: 280, label: "c3" },
            { x: 390, label: "c4" },
            { x: 500, label: "c5" },
          ].map((commit) => (
            <g key={commit.label}>
              <circle cx={commit.x} cy="292" r="9" fill="#f43f5e" />
              <text x={commit.x} y="296" textAnchor="middle" fontSize="8" fill="#ffffff">{commit.label}</text>
            </g>
          ))}
          <rect x="515" y="276" width="52" height="18" rx="5" fill="#fff1f2" stroke="#fb7185" />
          <text x="541" y="289" textAnchor="middle" fontSize="9" fill="#be123c">main</text>
          <path d="M330 292 C360 250, 420 250, 450 292" fill="none" stroke="#f43f5e" strokeWidth="1.6" />
          <rect x="444" y="246" width="76" height="18" rx="5" fill="#fff1f2" stroke="#fb7185" />
          <text x="482" y="259" textAnchor="middle" fontSize="9" fill="#be123c">feature/x</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}
