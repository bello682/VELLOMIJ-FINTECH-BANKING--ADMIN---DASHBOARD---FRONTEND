import Modal from "./Modal ";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description = "This action cannot be undone.",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger", // "danger" | "warning" | "primary"
  loading = false,
}) {
  const variantStyles = {
    danger: {
      bg: "bg-red-500",
      hover: "hover:bg-red-600",
      shadow: "shadow-red-500/20",
    },
    warning: {
      bg: "bg-amber-500",
      hover: "hover:bg-amber-600",
      shadow: "shadow-amber-500/20",
    },
    primary: {
      bg: "bg-brand-600",
      hover: "hover:bg-brand-700",
      shadow: "shadow-brand-600/20",
    },
  };

  const { bg, hover, shadow } = variantStyles[variant] || variantStyles.danger;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="flex flex-col items-center text-center gap-4 py-2">
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center
          ${variant === "danger" ? "bg-red-500/10   text-red-400" : ""}
          ${variant === "warning" ? "bg-amber-500/10 text-amber-400" : ""}
          ${variant === "primary" ? "bg-brand-600/10 text-brand-400" : ""}
        `}
        >
          <AlertTriangle size={28} />
        </div>

        <div>
          <h3
            className="text-lg font-bold mb-1"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            {description}
          </p>
        </div>

        <div className="flex gap-3 w-full mt-2">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 btn-secondary"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 shadow-lg ${bg} ${hover} ${shadow} active:scale-[0.97] disabled:opacity-60`}
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
