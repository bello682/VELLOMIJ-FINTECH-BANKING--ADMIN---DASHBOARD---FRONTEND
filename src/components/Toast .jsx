import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

const ICONS = {
  success: { icon: CheckCircle2, cls: "text-emerald-400" },
  error: { icon: XCircle, cls: "text-red-400" },
  warning: { icon: AlertTriangle, cls: "text-amber-400" },
  info: { icon: Info, cls: "text-brand-400" },
};

// ── Single Toast ─────────────────────────────────────────────────
function Toast({ id, type = "info", title, message, onRemove }) {
  const [visible, setVisible] = useState(false);
  const { icon: Icon, cls } = ICONS[type] || ICONS.info;

  useEffect(() => {
    // Animate in
    const t1 = setTimeout(() => setVisible(true), 10);
    // Auto-dismiss after 4s
    const t2 = setTimeout(() => handleClose(), 4200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => onRemove(id), 350);
  };

  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-2xl shadow-2xl border
        min-w-[320px] max-w-[400px] cursor-pointer select-none
        transition-all duration-350
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
      }}
      onClick={handleClose}
    >
      {/* Left accent bar */}
      <div className={`mt-0.5 shrink-0 ${cls}`}>
        <Icon size={18} />
      </div>

      <div className="flex-1 min-w-0">
        {title && (
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </p>
        )}
        {message && (
          <p
            className="text-xs mt-0.5 leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            {message}
          </p>
        )}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleClose();
        }}
        className="shrink-0 mt-0.5 transition-colors"
        style={{ color: "var(--text-hint)" }}
      >
        <X size={14} />
      </button>
    </div>
  );
}

// ── Toast Container + Context ────────────────────────────────────
import { createContext, useContext, useCallback } from "react";

const ToastContext = createContext(null);

let _toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type, title, message }) => {
    const id = ++_toastId;
    setToasts((prev) => [...prev, { id, type, title, message }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Portal-style fixed container */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 items-end">
        {toasts.map((t) => (
          <Toast key={t.id} {...t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be inside ToastProvider");

  return {
    success: (title, message) =>
      ctx.addToast({ type: "success", title, message }),
    error: (title, message) => ctx.addToast({ type: "error", title, message }),
    warning: (title, message) =>
      ctx.addToast({ type: "warning", title, message }),
    info: (title, message) => ctx.addToast({ type: "info", title, message }),
  };
};
