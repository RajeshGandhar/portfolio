"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Box,
  ClipboardList,
  CreditCard,
  Package,
  RotateCcw,
  Search,
  Settings,
  Shield,
  ShoppingCart,
  Tag,
  User,
  Wallet,
  Warehouse,
  X,
  type LucideProps,
} from "lucide-react";
import {
  COMMERCE_MODULES,
  MODULE_STATUS_CONFIG,
  type CommerceModule,
} from "@/data/commerce-stack";

// ── Layout positions for the system map (desktop) ───────────
// Normalized 0–1 coordinates, mapped to container size

interface NodePosition {
  id: string;
  x: number; // 0–1
  y: number; // 0–1
  col: number; // grid column for mobile fallback
}

const NODE_POSITIONS: NodePosition[] = [
  { id: "product-catalog", x: 0.5, y: 0.02, col: 0 },
  { id: "search-discovery", x: 0.22, y: 0.12, col: 0 },
  { id: "pricing-engine", x: 0.78, y: 0.12, col: 1 },
  { id: "cart-engine", x: 0.5, y: 0.22, col: 0 },
  { id: "auth", x: 0.12, y: 0.32, col: 1 },
  { id: "checkout-flow", x: 0.5, y: 0.38, col: 0 },
  { id: "customer-accounts", x: 0.12, y: 0.48, col: 1 },
  { id: "payment-gateway", x: 0.5, y: 0.54, col: 0 },
  { id: "order-management", x: 0.5, y: 0.68, col: 0 },
  { id: "notifications", x: 0.82, y: 0.62, col: 1 },
  { id: "inventory-system", x: 0.22, y: 0.78, col: 0 },
  { id: "returns-refunds", x: 0.78, y: 0.78, col: 1 },
  { id: "admin-operations", x: 0.5, y: 0.88, col: 0 },
  { id: "analytics", x: 0.82, y: 0.92, col: 1 },
];

// ── Connection type ─────────────────────────────────────────

interface Connection {
  from: string;
  to: string;
}

function buildConnections(): Connection[] {
  const conns: Connection[] = [];
  const seen = new Set<string>();

  for (const mod of COMMERCE_MODULES) {
    for (const targetId of mod.connectedTo) {
      const key = [mod.id, targetId].sort().join("|");
      if (!seen.has(key)) {
        seen.add(key);
        conns.push({ from: mod.id, to: targetId });
      }
    }
  }
  return conns;
}

// ── Icon registry ───────────────────────────────────────────
// CommerceModule.icon holds a Lucide icon *name* as a string, so the mapping
// from name → icon has to happen at runtime. Each entry is a render function
// rather than a bare component reference: that keeps the JSX element type
// statically known (no component is derived during render) and keeps the
// import list explicit, so only these 14 icons are bundled.

type IconRenderer = (props: LucideProps) => React.ReactElement;

const ICON_RENDERERS: Record<string, IconRenderer> = {
  Package: (props) => <Package {...props} />,
  Search: (props) => <Search {...props} />,
  ShoppingCart: (props) => <ShoppingCart {...props} />,
  CreditCard: (props) => <CreditCard {...props} />,
  Wallet: (props) => <Wallet {...props} />,
  ClipboardList: (props) => <ClipboardList {...props} />,
  Warehouse: (props) => <Warehouse {...props} />,
  Tag: (props) => <Tag {...props} />,
  Settings: (props) => <Settings {...props} />,
  Shield: (props) => <Shield {...props} />,
  User: (props) => <User {...props} />,
  Bell: (props) => <Bell {...props} />,
  RotateCcw: (props) => <RotateCcw {...props} />,
  BarChart3: (props) => <BarChart3 {...props} />,
};

const FALLBACK_ICON: IconRenderer = (props) => <Box {...props} />;

/** Renders the Lucide icon named by `name`, falling back to a generic box. */
function ModuleIcon({ name, ...props }: { name: string } & LucideProps) {
  return (ICON_RENDERERS[name] ?? FALLBACK_ICON)(props);
}

// ── Module Card ─────────────────────────────────────────────

interface ModuleCardProps {
  module: CommerceModule;
  isHighlighted: boolean;
  isDimmed: boolean;
  onHover: (id: string | null) => void;
  onClick: (module: CommerceModule) => void;
}

function ModuleCard({ module, isHighlighted, isDimmed, onHover, onClick }: ModuleCardProps) {
  const status = MODULE_STATUS_CONFIG[module.status];

  return (
    <motion.button
      className="relative text-left w-full rounded-xl p-3 sm:p-4 transition-all duration-300 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8ff3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080b0f]"
      style={{
        background: isHighlighted
          ? "rgba(168,255,62,0.06)"
          : "rgba(255,255,255,0.03)",
        borderColor: isHighlighted
          ? "rgba(168,255,62,0.25)"
          : "rgba(255,255,255,0.06)",
        opacity: isDimmed ? 0.35 : 1,
        boxShadow: isHighlighted
          ? "0 0 24px rgba(168,255,62,0.08)"
          : "none",
      }}
      onMouseEnter={() => onHover(module.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(module.id)}
      onBlur={() => onHover(null)}
      onClick={() => onClick(module)}
      aria-label={`${module.name} — ${module.shortDescription}`}
    >
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: status.bg, border: `1px solid ${status.border}` }}
        >
          <ModuleIcon name={module.icon} size={14} className="text-current" style={{ color: status.color }} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-[#f0f4f8] truncate">{module.name}</span>
            <span
              className="shrink-0 w-1.5 h-1.5 rounded-full"
              style={{ background: status.color }}
              title={status.label}
            />
          </div>
          <p className="text-xs text-[#4a5568] leading-relaxed line-clamp-2">
            {module.shortDescription}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

// ── Detail Panel ────────────────────────────────────────────

interface DetailPanelProps {
  module: CommerceModule;
  onClose: () => void;
}

function DetailPanel({ module, onClose }: DetailPanelProps) {
  const status = MODULE_STATUS_CONFIG[module.status];
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const connectedModules = COMMERCE_MODULES.filter((m) =>
    module.connectedTo.includes(m.id)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[rgba(8,11,15,0.85)] backdrop-blur-sm" />

      {/* Panel */}
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0f1318] p-6 sm:p-8 focus-visible:outline-none"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${module.name} details`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-[#4a5568] hover:text-[#f0f4f8] hover:bg-[rgba(255,255,255,0.06)] transition-colors"
          aria-label="Close detail panel"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div
            className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: status.bg, border: `1px solid ${status.border}` }}
          >
            <ModuleIcon name={module.icon} size={20} style={{ color: status.color }} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#f0f4f8] mb-1 font-[family-name:var(--font-display)]">
              {module.name}
            </h3>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ background: status.bg, color: status.color, border: `1px solid ${status.border}` }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: status.color }} />
                {status.label}
              </span>
              {module.builtIn && (
                <span className="text-xs font-mono text-[#8b95a1]">
                  in {module.builtIn}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#8b95a1] leading-relaxed mb-6">
          {module.description}
        </p>

        {/* Responsibilities */}
        <div className="mb-6">
          <h4 className="text-xs font-mono text-[#a8ff3e] uppercase tracking-widest mb-3">
            Responsibilities
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {module.responsibilities.map((r) => (
              <li key={r} className="flex items-center gap-2 text-sm text-[#f0f4f8]">
                <span className="w-1 h-1 rounded-full bg-[#a8ff3e] shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Engineering Considerations */}
        <div className="mb-6">
          <h4 className="text-xs font-mono text-[#a8ff3e] uppercase tracking-widest mb-3">
            Engineering Considerations
          </h4>
          <ul className="space-y-2">
            {module.engineeringConsiderations.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-[#8b95a1]">
                <span className="w-1 h-1 rounded-full bg-[#4a5568] shrink-0 mt-2" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        {module.technologies && module.technologies.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs font-mono text-[#a8ff3e] uppercase tracking-widest mb-3">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {module.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-xs font-mono text-[#8b95a1] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Connected Systems */}
        <div>
          <h4 className="text-xs font-mono text-[#a8ff3e] uppercase tracking-widest mb-3">
            Connected Systems
          </h4>
          <div className="flex flex-wrap gap-2">
            {connectedModules.map((m) => {
              const s = MODULE_STATUS_CONFIG[m.status];
              return (
                <span
                  key={m.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border"
                  style={{ background: s.bg, borderColor: s.border, color: s.color }}
                >
                  <span className="w-1 h-1 rounded-full" style={{ background: s.color }} />
                  {m.name}
                </span>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── SVG Connection Lines ────────────────────────────────────

interface ConnectionLinesProps {
  connections: Connection[];
  positions: Map<string, { cx: number; cy: number }>;
  hoveredId: string | null;
  reducedMotion: boolean | null;
}

function ConnectionLines({
  connections,
  positions,
  hoveredId,
  reducedMotion,
}: ConnectionLinesProps) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <defs>
        <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a8ff3e" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#39ff8e" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {connections.map(({ from, to }) => {
        const a = positions.get(from);
        const b = positions.get(to);
        if (!a || !b) return null;

        const isActive =
          hoveredId !== null &&
          (from === hoveredId || to === hoveredId);
        const isDimmed =
          hoveredId !== null && !isActive;

        // Curved path
        const midY = (a.cy + b.cy) / 2;
        const dx = b.cx - a.cx;
        const curveOffset = Math.abs(dx) < 40 ? 0 : dx * 0.15;
        const d = `M ${a.cx} ${a.cy} C ${a.cx + curveOffset} ${midY}, ${b.cx - curveOffset} ${midY}, ${b.cx} ${b.cy}`;

        return (
          <g key={`${from}-${to}`}>
            <path
              d={d}
              fill="none"
              stroke={isActive ? "rgba(168,255,62,0.3)" : "rgba(255,255,255,0.04)"}
              strokeWidth={isActive ? 1.5 : 1}
              style={{
                opacity: isDimmed ? 0.2 : 1,
                transition: "all 0.3s ease",
              }}
            />
            {/* Animated particle along path */}
            {isActive && !reducedMotion && (
              <circle r="2" fill="#a8ff3e" opacity="0.8">
                <animateMotion dur="2s" repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ── System Map (main export) ────────────────────────────────

export function SystemMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<CommerceModule | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 0, h: 0 });
  const reducedMotion = useReducedMotion();

  const connections = useMemo(() => buildConnections(), []);
  const moduleMap = useMemo(
    () => new Map(COMMERCE_MODULES.map((m) => [m.id, m])),
    []
  );

  // Highlighted IDs = hovered module + its connections
  const highlightedIds = useMemo(() => {
    if (!hoveredId) return new Set<string>();
    const mod = moduleMap.get(hoveredId);
    if (!mod) return new Set<string>();
    return new Set([hoveredId, ...mod.connectedTo]);
  }, [hoveredId, moduleMap]);

  // Track container size for SVG positioning
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setContainerSize({
          w: entry.contentRect.width,
          h: entry.contentRect.height,
        });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Compute absolute pixel positions for SVG
  const pixelPositions = useMemo(() => {
    const map = new Map<string, { cx: number; cy: number }>();
    const cardW = 220;
    const cardH = 72;
    for (const pos of NODE_POSITIONS) {
      map.set(pos.id, {
        cx: pos.x * containerSize.w + cardW / 2,
        cy: pos.y * containerSize.h + cardH / 2,
      });
    }
    return map;
  }, [containerSize]);

  const handleClose = useCallback(() => setSelectedModule(null), []);

  // ── Mobile: vertical flow ─────────────────────────────────
  // ── Desktop: absolute positioned map ──────────────────────

  // Order modules for mobile (follows the main commerce flow)
  const mobileOrder = [
    "product-catalog",
    "search-discovery",
    "pricing-engine",
    "cart-engine",
    "auth",
    "checkout-flow",
    "customer-accounts",
    "payment-gateway",
    "order-management",
    "notifications",
    "inventory-system",
    "returns-refunds",
    "admin-operations",
    "analytics",
  ];

  return (
    <>
      {/* ── Desktop Map ──────────────────────────────────── */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: "1100px" }}
      >
        {/* SVG connection lines */}
        {containerSize.w > 0 && (
          <ConnectionLines
            connections={connections}
            positions={pixelPositions}
            hoveredId={hoveredId}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Module cards */}
        {NODE_POSITIONS.map((pos) => {
          const mod = moduleMap.get(pos.id);
          if (!mod) return null;

          return (
            <div
              key={pos.id}
              className="absolute"
              style={{
                left: `${pos.x * 100}%`,
                top: `${pos.y * 100}%`,
                transform: "translateX(-50%)",
                width: "220px",
                zIndex: hoveredId === pos.id ? 10 : 1,
              }}
            >
              <ModuleCard
                module={mod}
                isHighlighted={highlightedIds.has(pos.id)}
                isDimmed={hoveredId !== null && !highlightedIds.has(pos.id)}
                onHover={setHoveredId}
                onClick={setSelectedModule}
              />
            </div>
          );
        })}
      </div>

      {/* ── Tablet: 2-column grid ────────────────────────── */}
      <div className="hidden md:grid lg:hidden grid-cols-2 gap-3">
        {mobileOrder.map((id) => {
          const mod = moduleMap.get(id);
          if (!mod) return null;
          return (
            <ModuleCard
              key={id}
              module={mod}
              isHighlighted={highlightedIds.has(id)}
              isDimmed={hoveredId !== null && !highlightedIds.has(id)}
              onHover={setHoveredId}
              onClick={setSelectedModule}
            />
          );
        })}
      </div>

      {/* ── Mobile: vertical flow ────────────────────────── */}
      <div className="md:hidden space-y-2">
        {mobileOrder.map((id, i) => {
          const mod = moduleMap.get(id);
          if (!mod) return null;
          const isMainFlow = [
            "product-catalog", "search-discovery", "cart-engine",
            "checkout-flow", "payment-gateway", "order-management",
            "inventory-system", "admin-operations",
          ].includes(id);

          return (
            <div key={id}>
              <ModuleCard
                module={mod}
                isHighlighted={highlightedIds.has(id)}
                isDimmed={hoveredId !== null && !highlightedIds.has(id)}
                onHover={setHoveredId}
                onClick={setSelectedModule}
              />
              {/* Flow arrow between main flow items */}
              {isMainFlow && i < mobileOrder.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className="w-px h-4 bg-gradient-to-b from-[rgba(168,255,62,0.2)] to-transparent" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Detail Modal ─────────────────────────────────── */}
      <AnimatePresence>
        {selectedModule && (
          <DetailPanel module={selectedModule} onClose={handleClose} />
        )}
      </AnimatePresence>
    </>
  );
}
