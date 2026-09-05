"use client";

import { motion } from "framer-motion";

export type DiagramVariant = "fanout" | "storage" | "mesh";

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 1.2,
      delay: i * 0.15,
      ease: "easeInOut" as const,
      repeat: Infinity,
      repeatType: "loop" as const,
      repeatDelay: 2.5,
    },
  }),
};

const pop = {
  hidden: { scale: 0, opacity: 0 },
  show: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: 0.3 + i * 0.15,
      ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
      repeat: Infinity,
      repeatType: "reverse" as const,
      repeatDelay: 2.5,
    },
  }),
};

/* Lucide-compatible icon paths (viewBox 0 0 24 24, stroke-based) */
const nodeIcons: Record<string, string> = {
  Email:
    "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  SMS:
    "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  WhatsApp:
    "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
  Push:
    "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
};

const meshIcons: Record<string, string> = {
  "JWT · RS256":
    "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777Zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4",
  RBAC: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  "OTP Login":
    "M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z M12 18h.01",
  "Token Exchange": "M8 3 4 7l4 4 M4 7h16 M16 21l4-4-4-4 M20 17H4",
};

const hubIcons: Record<string, string> = {
  Kafka: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
};

const svgProps = {
  viewBox: "0 0 340 200",
  className: "h-auto w-full",
  fill: "none" as const,
  initial: "hidden" as const,
  whileInView: "show" as const,
  viewport: { once: true, margin: "0px 0px -10% 0px" },
};

/* ── 1. Hub fans out to nodes ────────────────────────────────────────────── */
function Fanout({
  labels,
  hub = "Kafka",
  source = "event",
}: {
  labels: string[];
  hub?: string;
  source?: string;
}) {
  const nodes = labels.slice(0, 4);
  return (
    <motion.svg {...svgProps}>
      <line x1="20" y1="100" x2="148" y2="100" stroke="var(--text)" strokeWidth="1.2" />
      <circle cx="20" cy="100" r="5" fill="var(--text)" />
      <text x="20" y="116" textAnchor="middle" className="font-mono" fontSize="8" fill="var(--muted)">
        {source}
      </text>

      {nodes.map((_, i) => {
        const y = 30 + i * 47;
        return (
          <motion.path
            key={`c-${i}`}
            custom={i}
            variants={draw}
            d={`M150 100 C 198 100, 206 ${y}, 244 ${y}`}
            stroke="var(--text)"
            strokeWidth="1.2"
          />
        );
      })}

      <motion.rect
        x="146" y="78" width="48" height="44" rx="10"
        fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        style={{ transformOrigin: "170px 100px" }}
      />
      <text x="170" y="104" textAnchor="middle" className="font-mono" fontSize="8" fill="var(--muted)">{hub}</text>

      {nodes.map((label, i) => {
        const y = 30 + i * 47;
        const icon = nodeIcons[label];
        return (
          <g key={`n-${i}`}>
            <motion.g
              custom={i}
              variants={pop}
              style={{ transformOrigin: `248px ${y}px` }}
            >
              {icon ? (
                <g transform={`translate(248, ${y}) scale(0.42) translate(-12, -12)`}>
                  <path d={icon} stroke="var(--muted)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : (
                <circle cx="248" cy={y} r="5" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.6" />
              )}
            </motion.g>
            <text x="248" y={y + 16} textAnchor="middle" fontSize="8" className="font-mono" fill="var(--muted)">{label}</text>
          </g>
        );
      })}
    </motion.svg>
  );
}

/* ── 2. File storage: caller → File Storage svc → S3 + DB ───────────────── */
function Storage() {
  return (
    <motion.svg {...svgProps}>
      <circle cx="26" cy="100" r="6" fill="var(--text)" />
      <text x="26" y="120" textAnchor="middle" className="font-mono" fontSize="8" fill="var(--muted)">
        service
      </text>

      <motion.path custom={0} variants={draw} d="M38 100 H100" stroke="var(--text)" strokeWidth="1.3" markerEnd="url(#arr)" />
      <text x="69" y="92" textAnchor="middle" className="font-mono" fontSize="7" fill="var(--muted)">
        REST / Feign
      </text>

      <motion.rect
        custom={0} variants={pop}
        x="102" y="80" width="72" height="40" rx="10"
        fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4"
        style={{ transformOrigin: "138px 100px" }}
      />
      <text x="138" y="98" textAnchor="middle" className="font-mono" fontSize="8" fill="var(--text)">File Storage</text>
      <text x="138" y="109" textAnchor="middle" className="font-mono" fontSize="7" fill="var(--muted)">service</text>

      <motion.path custom={1} variants={draw} d="M174 94 C 204 94, 210 56, 234 56" stroke="var(--text)" strokeWidth="1.3" markerEnd="url(#arr)" />
      <text x="208" y="46" textAnchor="middle" className="font-mono" fontSize="7" fill="var(--muted)">file</text>
      <motion.g custom={1} variants={pop} style={{ transformOrigin: "262px 56px" }}>
        <ellipse cx="262" cy="52" rx="24" ry="7" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4" />
        <path d="M238 52 v20 a24 7 0 0 0 48 0 v-20" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4" />
        <text x="262" y="68" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--muted)">AWS S3</text>
      </motion.g>

      <motion.path custom={1} variants={draw} d="M174 106 C 204 106, 210 146, 234 146" stroke="var(--text)" strokeWidth="1.3" markerEnd="url(#arr)" />
      <motion.g custom={2} variants={pop} style={{ transformOrigin: "262px 145px" }}>
        <ellipse cx="262" cy="128" rx="24" ry="7" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4" />
        <path d="M238 128 v30 a24 7 0 0 0 48 0 v-30" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4" />
        <path d="M238 138 a24 7 0 0 0 48 0" fill="none" stroke="var(--text)" strokeWidth="1.4" />
        <path d="M238 148 a24 7 0 0 0 48 0" fill="none" stroke="var(--text)" strokeWidth="1.4" />
        <text x="262" y="136" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--muted)">DB</text>
      </motion.g>
      <text x="262" y="174" textAnchor="middle" className="font-mono" fontSize="7.5" fill="var(--muted)">
        metadata + version
      </text>

      <defs>
        <marker id="arr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill="var(--text)" />
        </marker>
      </defs>
    </motion.svg>
  );
}

/* ── 3. Hub service → dependent concepts/services ────────────────────────── */
function Mesh({ labels, hub = "API Gateway" }: { labels: string[]; hub?: string }) {
  const services = labels.slice(0, 4);
  const sx = 250;
  const [hubLine1, ...hubRest] = hub.split(" ");
  const hubLine2 = hubRest.join(" ");
  return (
    <motion.svg {...svgProps}>
      <rect x="26" y="78" width="58" height="44" rx="10" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.4" />
      <text x="55" y="96" textAnchor="middle" className="font-mono" fontSize="8.5" fill="var(--text)">{hubLine1}</text>
      <text x="55" y="108" textAnchor="middle" className="font-mono" fontSize="8.5" fill="var(--muted)">{hubLine2}</text>

      {services.map((label, i) => {
        const y = 26 + i * 46;
        const icon = meshIcons[label];
        return (
          <g key={i}>
            <motion.path
              custom={i}
              variants={draw}
              d={`M84 100 C 150 100, 170 ${y}, ${sx - 8} ${y}`}
              stroke="var(--text)"
              strokeWidth="1.2"
            />
            <motion.g
              custom={6 + i}
              variants={pop}
              style={{ transformOrigin: `${sx}px ${y}px` }}
            >
              {icon ? (
                <g transform={`translate(${sx}, ${y}) scale(0.5) translate(-12, -12)`}>
                  <path d={icon} stroke="var(--muted)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : (
                <circle cx={sx} cy={y} r="6" fill="var(--bg)" stroke="var(--text)" strokeWidth="1.6" />
              )}
            </motion.g>
            <text x={sx + 12} y={y + 3.4} fontSize="8.5" className="font-mono" fill="var(--muted)">{label}</text>
          </g>
        );
      })}
    </motion.svg>
  );
}

export default function ProjectDiagram({
  variant,
  labels,
  hub,
  source,
}: {
  variant: DiagramVariant;
  labels: string[];
  hub?: string;
  source?: string;
}) {
  if (variant === "storage") return <Storage />;
  if (variant === "mesh") return <Mesh labels={labels} hub={hub} />;
  return <Fanout labels={labels} hub={hub} source={source} />;
}
