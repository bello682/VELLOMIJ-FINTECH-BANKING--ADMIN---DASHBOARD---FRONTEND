// ── Spinner ──────────────────────────────────────────────────────
export function Spinner({ size = "md", className = "" }) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-10 h-10",
    xl: "w-14 h-14",
  };
  return (
    <div
      className={`${sizes[size]} border-2 border-brand-600/20 border-t-brand-600 rounded-full animate-spin ${className}`}
    />
  );
}

// ── Page-level loading skeleton ───────────────────────────────────
export function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <div className="relative">
        <div className="w-16 h-16 border-2 border-brand-600/10 rounded-full" />
        <div className="absolute inset-0 w-16 h-16 border-2 border-transparent border-t-brand-600 rounded-full animate-spin" />
        <div
          className="absolute inset-2 w-12 h-12 border-2 border-transparent border-t-brand-400/50 rounded-full animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "0.8s" }}
        />
      </div>
      <p
        className="text-sm animate-pulse"
        style={{ color: "var(--text-muted)" }}
      >
        Loading…
      </p>
    </div>
  );
}

// ── Table skeleton rows ───────────────────────────────────────────
export function TableSkeleton({ rows = 5, cols = 5 }) {
  return (
    <tbody>
      {Array.from({ length: rows }).map((_, i) => (
        <tr
          key={i}
          className="border-b"
          style={{ borderColor: "var(--border)" }}
        >
          {Array.from({ length: cols }).map((_, j) => (
            <td key={j} className="p-4">
              <div
                className="h-4 rounded-lg animate-pulse"
                style={{
                  background: "var(--bg-tertiary)",
                  width: j === 0 ? "60%" : j === cols - 1 ? "40%" : "75%",
                }}
              />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

// ── Empty State ───────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-brand-600/10 flex items-center justify-center mb-4 text-brand-400">
          <Icon size={28} />
        </div>
      )}
      <h3
        className="text-base font-semibold mb-1"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h3>
      <p
        className="text-sm max-w-xs leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

// ── Stat Card skeleton ────────────────────────────────────────────
export function StatCardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div
        className="w-10 h-10 rounded-xl animate-pulse"
        style={{ background: "var(--bg-tertiary)" }}
      />
      <div
        className="h-3 w-24 rounded animate-pulse"
        style={{ background: "var(--bg-tertiary)" }}
      />
      <div
        className="h-7 w-32 rounded animate-pulse"
        style={{ background: "var(--bg-tertiary)" }}
      />
    </div>
  );
}
