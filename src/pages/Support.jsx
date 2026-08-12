import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Filter,
  X,
} from "lucide-react";
import {
  fetchTickets,
  sendTicketReply,
  changeTicketStatus,
  selectTickets,
  selectTicketsPagination,
  selectSupportLoading,
  selectSupportActionLoading,
  selectSupportFilters,
  setFilters,
} from "../store/slices/supportSlice ";
import { TableSkeleton, EmptyState } from "../components/Loaders ";
import Modal from "../components/Modal ";
import { useToast } from "../components/Toast ";

// ── Status config ─────────────────────────────────────────────────
const STATUS_META = {
  OPEN: { badge: "badge-danger", icon: AlertTriangle, label: "Open" },
  PENDING: { badge: "badge-warning", icon: Clock, label: "Pending" },
  RESOLVED: { badge: "badge-success", icon: CheckCircle2, label: "Resolved" },
  CLOSED: { badge: "badge-neutral", icon: XCircle, label: "Closed" },
};

const PRIORITY_META = {
  HIGH: "text-red-400   bg-red-500/10   border-red-500/20",
  MEDIUM: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  LOW: "text-sky-400   bg-sky-500/10   border-sky-500/20",
};

// ── Reply Modal ───────────────────────────────────────────────────
function ReplyModal({ ticket, isOpen, onClose, onSend, loading }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isOpen) setMessage("");
  }, [isOpen]);

  if (!ticket) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reply to Ticket" size="md">
      <div className="space-y-4">
        {/* Ticket summary */}
        <div
          className="p-4 rounded-xl space-y-2"
          style={{ background: "var(--bg-tertiary)" }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-mono"
              style={{ color: "var(--text-hint)" }}
            >
              #{ticket.id?.slice(0, 8).toUpperCase()}
            </span>
            <span
              className={`badge border ${PRIORITY_META[ticket.priority] || PRIORITY_META.MEDIUM}`}
            >
              {ticket.priority}
            </span>
          </div>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {ticket.subject}
          </p>
          <p
            className="text-xs leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            {ticket.message}
          </p>
          <p className="text-[11px]" style={{ color: "var(--text-hint)" }}>
            From: {ticket.user?.fullName} ({ticket.user?.email})
          </p>
        </div>

        {/* Previous admin reply if any */}
        {ticket.adminReply && (
          <div
            className="p-3 rounded-xl"
            style={{
              background: "rgba(109,40,217,0.08)",
              border: "1px solid rgba(109,40,217,0.15)",
            }}
          >
            <p className="text-[11px] font-semibold text-brand-400 mb-1">
              Previous reply:
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {ticket.adminReply}
            </p>
          </div>
        )}

        {/* Reply input */}
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--text-muted)" }}
          >
            Your Reply
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your reply to the customer…"
            className="input-base resize-none"
          />
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={() => onSend(message)}
            disabled={loading || !message.trim()}
            className="btn-primary flex-1 gap-2"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Send size={14} /> Send Reply
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}

// ── Status Change Dropdown ────────────────────────────────────────
function StatusDropdown({ ticket, onChange, loading }) {
  const statuses = ["OPEN", "PENDING", "RESOLVED", "CLOSED"];
  return (
    <select
      value={ticket.status}
      disabled={loading}
      onChange={(e) => onChange(ticket.id, e.target.value)}
      className="input-base py-1.5 px-2 text-xs w-32"
      onClick={(e) => e.stopPropagation()}
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {STATUS_META[s]?.label || s}
        </option>
      ))}
    </select>
  );
}

// ── Main Page ─────────────────────────────────────────────────────
export default function Support() {
  const dispatch = useDispatch();
  const tickets = useSelector(selectTickets);
  const pagination = useSelector(selectTicketsPagination);
  const loading = useSelector(selectSupportLoading);
  const actLoading = useSelector(selectSupportActionLoading);
  const filters = useSelector(selectSupportFilters);
  const toast = useToast();

  const [replyTarget, setReplyTarget] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const load = (overrides = {}) => {
    dispatch(fetchTickets({ ...filters, ...overrides }));
  };

  useEffect(() => {
    load();
  }, [filters]);

  const handleSendReply = async (message) => {
    const res = await dispatch(
      sendTicketReply({ ticketId: replyTarget.id, message }),
    );
    if (sendTicketReply.fulfilled.match(res)) {
      toast.success("Reply Sent", "Customer has been notified.");
      setReplyTarget(null);
    } else {
      toast.error("Failed", "Could not send reply.");
    }
  };

  const handleStatusChange = async (ticketId, status) => {
    const res = await dispatch(changeTicketStatus({ ticketId, status }));
    if (changeTicketStatus.fulfilled.match(res)) {
      toast.success("Status Updated", `Ticket marked as ${status}.`);
    } else {
      toast.error("Failed", "Could not update ticket status.");
    }
  };

  const handlePage = (page) => {
    dispatch(setFilters({ page }));
  };

  // Summary counts
  const counts = tickets.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Support Hub
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Manage and respond to customer tickets.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`btn-secondary text-xs gap-1.5 ${showFilters ? "border-brand-600/40" : ""}`}
          >
            <Filter size={13} /> Filter
          </button>
          <button
            onClick={() => load()}
            className="btn-secondary text-xs gap-1.5"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />{" "}
            Refresh
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(STATUS_META).map(([status, meta]) => {
          const Icon = meta.icon;
          return (
            <button
              key={status}
              onClick={() =>
                dispatch(
                  setFilters({
                    status: filters.status === status ? "" : status,
                  }),
                )
              }
              className={`card p-4 text-left transition-all ${filters.status === status ? "border-brand-600/40" : ""}`}
            >
              <div className={`badge mb-2 ${meta.badge}`}>
                <Icon size={11} /> {meta.label}
              </div>
              <p
                className="text-2xl font-bold mono"
                style={{ color: "var(--text-primary)" }}
              >
                {counts[status] || 0}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter bar */}
      {showFilters && (
        <div className="card p-4 flex flex-wrap items-center gap-3">
          <select
            value={filters.status}
            onChange={(e) => dispatch(setFilters({ status: e.target.value }))}
            className="input-base py-2 px-3 text-xs w-36"
          >
            <option value="">All Statuses</option>
            {Object.keys(STATUS_META).map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </select>

          <select
            value={filters.priority}
            onChange={(e) => dispatch(setFilters({ priority: e.target.value }))}
            className="input-base py-2 px-3 text-xs w-36"
          >
            <option value="">All Priorities</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>

          {(filters.status || filters.priority) && (
            <button
              onClick={() => dispatch(setFilters({ status: "", priority: "" }))}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>
      )}

      {/* Tickets */}
      <div className="space-y-3">
        {loading ? (
          <div className="card overflow-hidden">
            <table className="w-full">
              <TableSkeleton rows={5} cols={5} />
            </table>
          </div>
        ) : tickets.length === 0 ? (
          <div className="card">
            <EmptyState
              icon={MessageSquare}
              title="No tickets found"
              description="No support tickets match your current filters."
            />
          </div>
        ) : (
          tickets.map((ticket) => {
            const meta = STATUS_META[ticket.status] || STATUS_META.OPEN;
            const Icon = meta.icon;
            return (
              <div
                key={ticket.id}
                className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
              >
                {/* Left */}
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.badge === "badge-danger" ? "bg-red-500/10 text-red-400" : meta.badge === "badge-warning" ? "bg-amber-500/10 text-amber-400" : meta.badge === "badge-success" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-500/10 text-slate-400"}`}
                  >
                    <MessageSquare size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span
                        className="text-sm font-semibold truncate"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {ticket.subject}
                      </span>
                      <span
                        className={`badge border text-[10px] ${PRIORITY_META[ticket.priority] || PRIORITY_META.MEDIUM}`}
                      >
                        {ticket.priority}
                      </span>
                    </div>
                    <p
                      className="text-xs leading-relaxed line-clamp-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {ticket.message}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span
                        className="text-[11px]"
                        style={{ color: "var(--text-hint)" }}
                      >
                        {ticket.user?.fullName} ({ticket.user?.email})
                      </span>
                      <span
                        className="text-[11px] mono"
                        style={{ color: "var(--text-hint)" }}
                      >
                        #{ticket.id?.slice(0, 8).toUpperCase()}
                      </span>
                      <span
                        className="text-[11px]"
                        style={{ color: "var(--text-hint)" }}
                      >
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: status + actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <StatusDropdown
                    ticket={ticket}
                    onChange={handleStatusChange}
                    loading={actLoading}
                  />
                  <button
                    onClick={() => setReplyTarget(ticket)}
                    className="btn-primary text-xs px-4 py-2 gap-1.5"
                  >
                    <MessageSquare size={13} />
                    {ticket.adminReply ? "Update Reply" : "Reply"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Page {pagination.currentPage} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              disabled={pagination.currentPage <= 1}
              onClick={() => handlePage(pagination.currentPage - 1)}
              className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              disabled={pagination.currentPage >= pagination.totalPages}
              onClick={() => handlePage(pagination.currentPage + 1)}
              className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Reply modal */}
      <ReplyModal
        ticket={replyTarget}
        isOpen={!!replyTarget}
        onClose={() => setReplyTarget(null)}
        onSend={handleSendReply}
        loading={actLoading}
      />
    </div>
  );
}
