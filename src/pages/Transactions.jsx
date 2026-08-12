import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Zap,
  Wallet,
  Search,
  Filter,
  X,
  RefreshCw,
  Eye,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import {
  fetchTransactions,
  selectTransactions,
  selectTransactionsPaging,
  selectTransactionsLoading,
  selectTransactionFilters,
  setFilters,
  setPage,
} from "../store/slices/Transactionsslice ";
import { adminAPI } from "../hooks/Endpoints ";
import { TableSkeleton, EmptyState } from "../components/Loaders ";
import Modal from "../components/Modal ";
import { useToast } from "../components/Toast ";

// ── Type config ───────────────────────────────────────────────────
const TYPE_META = {
  TRANSFER: {
    label: "Transfer",
    icon: ArrowUpRight,
    cls: "text-brand-400  bg-brand-600/10",
  },
  DEPOSIT: {
    label: "Deposit",
    icon: ArrowDownLeft,
    cls: "text-emerald-400 bg-emerald-500/10",
  },
  AIRTIME: {
    label: "Airtime",
    icon: Zap,
    cls: "text-amber-400   bg-amber-500/10",
  },
  ELECTRICITY: {
    label: "Electricity",
    icon: Wallet,
    cls: "text-sky-400     bg-sky-500/10",
  },
};

const STATUS_META = {
  COMPLETED: "badge-success",
  PENDING: "badge-warning",
  FAILED: "badge-danger",
  REVERSED: "badge-neutral",
};

// ── Transaction Detail Modal ──────────────────────────────────────
function TxDetailModal({ txId, isOpen, onClose }) {
  const [tx, setTx] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !txId) return;
    setLoading(true);
    adminAPI
      .getTransactionById(txId)
      .then(({ data }) => setTx(data.data))
      .catch(() => setTx(null))
      .finally(() => setLoading(false));
  }, [txId, isOpen]);

  const rows = tx
    ? [
        { label: "Transaction ID", value: tx.id, mono: true },
        { label: "Type", value: tx.type },
        { label: "Status", value: tx.status },
        {
          label: "Amount",
          value: `₦${Number(tx.amount).toLocaleString("en-NG", { minimumFractionDigits: 2 })}`,
          mono: true,
        },
        { label: "Currency", value: tx.currency },
        { label: "Description", value: tx.description || "—" },
        {
          label: "Sender Name",
          value: tx.senderName || tx.sender?.fullName || "—",
        },
        { label: "Sender Bank", value: tx.senderBank || "—" },
        { label: "Sender Account", value: tx.senderAccount || "—", mono: true },
        {
          label: "Recipient Name",
          value: tx.recipientName || tx.receiver?.fullName || "—",
        },
        { label: "Recipient Bank", value: tx.recipientBank || "—" },
        {
          label: "Recipient Acct",
          value: tx.recipientAccount || "—",
          mono: true,
        },
        {
          label: "Date",
          value: tx.createdAt ? new Date(tx.createdAt).toLocaleString() : "—",
        },
      ]
    : [];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Transaction Detail"
      size="md"
    >
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <span className="w-8 h-8 border-2 border-brand-600/20 border-t-brand-600 rounded-full animate-spin" />
        </div>
      ) : !tx ? (
        <p
          className="text-center py-8 text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          Could not load transaction.
        </p>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex justify-between items-start gap-4 py-2 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <span
                className="text-xs shrink-0"
                style={{ color: "var(--text-muted)" }}
              >
                {r.label}
              </span>
              <span
                className={`text-xs font-medium text-right break-all ${r.mono ? "mono" : ""}`}
                style={{ color: "var(--text-primary)" }}
              >
                {r.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

// ── Filter Bar ────────────────────────────────────────────────────
function FilterBar({ filters, onChange, onClear }) {
  return (
    <div className="card p-4 flex flex-wrap items-center gap-3">
      <Filter size={15} style={{ color: "var(--text-hint)" }} />

      <select
        value={filters.type}
        onChange={(e) => onChange({ type: e.target.value })}
        className="input-base py-2 px-3 text-xs w-36"
      >
        <option value="">All Types</option>
        {Object.keys(TYPE_META).map((t) => (
          <option key={t} value={t}>
            {TYPE_META[t].label}
          </option>
        ))}
      </select>

      <select
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value })}
        className="input-base py-2 px-3 text-xs w-36"
      >
        <option value="">All Statuses</option>
        <option value="COMPLETED">Completed</option>
        <option value="PENDING">Pending</option>
        <option value="FAILED">Failed</option>
        <option value="REVERSED">Reversed</option>
      </select>

      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => onChange({ dateFrom: e.target.value })}
        className="input-base py-2 px-3 text-xs w-40"
        title="Date from"
      />
      <span className="text-xs" style={{ color: "var(--text-hint)" }}>
        to
      </span>
      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => onChange({ dateTo: e.target.value })}
        className="input-base py-2 px-3 text-xs w-40"
        title="Date to"
      />

      {(filters.type ||
        filters.status ||
        filters.dateFrom ||
        filters.dateTo) && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
        >
          <X size={12} /> Clear filters
        </button>
      )}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────
export default function Transactions() {
  const dispatch = useDispatch();
  const txns = useSelector(selectTransactions);
  const pagination = useSelector(selectTransactionsPaging);
  const loading = useSelector(selectTransactionsLoading);
  const filters = useSelector(selectTransactionFilters);
  const toast = useToast();

  const [searchVal, setSearchVal] = useState("");
  const [detailId, setDetailId] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const load = (overrides = {}) => {
    const params = { ...filters, ...overrides };
    if (searchVal.trim()) params.query = searchVal.trim();
    dispatch(fetchTransactions(params));
  };

  useEffect(() => {
    load();
  }, [filters]);

  const handleFilterChange = (updates) => dispatch(setFilters(updates));

  const handleClearFilters = () => {
    dispatch(setFilters({ type: "", status: "", dateFrom: "", dateTo: "" }));
    setSearchVal("");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    load({ page: 1 });
  };

  const handlePage = (newPage) => {
    dispatch(setPage(newPage));
    load({ page: newPage });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Transactions
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            {pagination?.totalItems
              ? `${pagination.totalItems.toLocaleString()} total transactions`
              : "All platform transactions"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`btn-secondary text-xs gap-1.5 ${showFilters ? "border-brand-600/40" : ""}`}
          >
            <Filter size={13} /> Filters
          </button>
          <button
            onClick={() => load()}
            className="btn-secondary text-xs gap-1.5"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />{" "}
            Refresh
          </button>
          <button className="btn-primary text-xs gap-1.5">
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch}>
        <div className="card flex items-center gap-3 p-3">
          <Search
            size={15}
            style={{ color: "var(--text-hint)" }}
            className="shrink-0 ml-1"
          />
          <input
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
            placeholder="Search by reference ID, sender, or recipient…"
            style={{ color: "var(--text-primary)" }}
          />
          {searchVal && (
            <button
              type="button"
              onClick={() => {
                setSearchVal("");
                load({ query: "" });
              }}
            >
              <X size={14} style={{ color: "var(--text-hint)" }} />
            </button>
          )}
          <button
            type="submit"
            className="btn-primary px-4 py-2 text-xs shrink-0"
          >
            Search
          </button>
        </div>
      </form>

      {/* Filters */}
      {showFilters && (
        <FilterBar
          filters={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      )}

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr
                style={{
                  background: "var(--bg-tertiary)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {[
                  "Reference",
                  "Type",
                  "Amount",
                  "Sender → Recipient",
                  "Status",
                  "Date",
                  "",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            {loading ? (
              <TableSkeleton rows={8} cols={7} />
            ) : txns.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={7}>
                    <EmptyState
                      icon={Search}
                      title="No transactions found"
                      description="Try adjusting your search or filter criteria."
                    />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody
                className="divide-y"
                style={{ divideColor: "var(--border)" }}
              >
                {txns.map((tx) => {
                  const meta = TYPE_META[tx.type] || TYPE_META.TRANSFER;
                  const Icon = meta.icon;
                  return (
                    <tr key={tx.id} className="table-row">
                      {/* Reference */}
                      <td className="px-4 py-3">
                        <span
                          className="mono text-[11px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {tx.id.slice(0, 8).toUpperCase()}…
                        </span>
                      </td>

                      {/* Type */}
                      <td className="px-4 py-3">
                        <div
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold ${meta.cls}`}
                        >
                          <Icon size={12} />
                          {meta.label}
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-4 py-3">
                        <span
                          className="mono text-sm font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          ₦
                          {Number(tx.amount).toLocaleString("en-NG", {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </td>

                      {/* Sender → Recipient */}
                      <td className="px-4 py-3">
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {tx.senderName || tx.sender?.fullName || "—"}
                        </p>
                        <p
                          className="text-[11px]"
                          style={{ color: "var(--text-hint)" }}
                        >
                          →{" "}
                          {tx.recipientName ||
                            tx.receiver?.fullName ||
                            "System"}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span
                          className={`badge ${STATUS_META[tx.status] || "badge-neutral"}`}
                        >
                          {tx.status}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3">
                        <span
                          className="text-[11px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {new Date(tx.createdAt).toLocaleDateString("en-NG", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setDetailId(tx.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                          style={{
                            background: "var(--bg-tertiary)",
                            color: "var(--text-muted)",
                          }}
                          title="View details"
                        >
                          <Eye size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            )}
          </table>
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div
            className="flex items-center justify-between px-4 py-3 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Showing {(pagination.currentPage - 1) * pagination.limit + 1}–
              {Math.min(
                pagination.currentPage * pagination.limit,
                pagination.totalItems,
              )}{" "}
              of {pagination.totalItems.toLocaleString()}
            </p>
            <div className="flex items-center gap-2">
              <button
                disabled={pagination.currentPage <= 1}
                onClick={() => handlePage(pagination.currentPage - 1)}
                className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
              >
                <ChevronLeft size={14} />
              </button>
              <span
                className="text-xs font-medium px-2"
                style={{ color: "var(--text-primary)" }}
              >
                {pagination.currentPage} / {pagination.totalPages}
              </span>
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
      </div>

      {/* Detail modal */}
      <TxDetailModal
        txId={detailId}
        isOpen={!!detailId}
        onClose={() => setDetailId(null)}
      />
    </div>
  );
}
