import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  Filter,
  Snowflake,
  Flame,
  Settings2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  UserCog,
  X,
} from "lucide-react";
import {
  searchCustomers,
  toggleFreezeUser,
  updateLimit,
  promoteToAdmin,
  selectCustomers,
  selectCustomersPaging,
  selectCustomersLoading,
  selectCustomersActionLoading,
  setQuery,
  setPage,
} from "../store/slices/customersSlice ";
import { TableSkeleton, EmptyState } from "../components/Loaders ";
import ConfirmDialog from "../components/ConfirmDialog ";
import Modal from "../components/Modal ";
import { useToast } from "../components/Toast ";

// ── Limit Modal ───────────────────────────────────────────────────
function LimitModal({ user, isOpen, onClose, onSave, loading }) {
  const [val, setVal] = useState(user?.bankInfo?.balance || "");
  useEffect(() => setVal(""), [isOpen]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Update Daily Transfer Limit"
      size="sm"
    >
      <div className="space-y-4">
        <div>
          <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
            Customer:{" "}
            <span
              style={{ color: "var(--text-primary)" }}
              className="font-semibold"
            >
              {user?.fullName}
            </span>
          </p>
        </div>
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--text-muted)" }}
          >
            New Limit (NGN)
          </label>
          <div className="relative">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold"
              style={{ color: "var(--text-muted)" }}
            >
              ₦
            </span>
            <input
              type="number"
              min="0"
              placeholder="e.g. 500000"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              className="input-base pl-8"
            />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={() => onSave(val)}
            disabled={loading || !val}
            className="btn-primary flex-1"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Update Limit"
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default function Customers() {
  const dispatch = useDispatch();
  const customers = useSelector(selectCustomers);
  const pagination = useSelector(selectCustomersPaging);
  const loading = useSelector(selectCustomersLoading);
  const actLoading = useSelector(selectCustomersActionLoading);
  const toast = useToast();

  const [searchVal, setSearchVal] = useState("");
  const [freezeTarget, setFreezeTarget] = useState(null);
  const [limitTarget, setLimitTarget] = useState(null);
  const [page, setPageLocal] = useState(1);

  // Debounced search
  useEffect(() => {
    if (!searchVal.trim()) return;
    const t = setTimeout(() => {
      dispatch(searchCustomers({ query: searchVal, page }));
    }, 400);
    return () => clearTimeout(t);
  }, [searchVal, page]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim())
      dispatch(searchCustomers({ query: searchVal, page: 1 }));
  };

  const handleFreeze = async () => {
    const res = await dispatch(toggleFreezeUser(freezeTarget.id));
    if (toggleFreezeUser.fulfilled.match(res)) {
      toast.success(
        res.payload.isFrozen ? "Account Frozen" : "Account Activated",
        `${freezeTarget.fullName}'s account has been updated.`,
      );
    } else {
      toast.error("Action Failed", "Could not update account status.");
    }
    setFreezeTarget(null);
  };

  const handleLimitSave = async (newLimit) => {
    const res = await dispatch(
      updateLimit({ userId: limitTarget.id, limit: newLimit }),
    );
    if (updateLimit.fulfilled.match(res)) {
      toast.success(
        "Limit Updated",
        `Daily limit set to ₦${Number(newLimit).toLocaleString()}`,
      );
      setLimitTarget(null);
    } else {
      toast.error("Update Failed", "Could not update the transfer limit.");
    }
  };

  const kycBadge = (status) => {
    const map = {
      VERIFIED: "badge-success",
      PENDING: "badge-warning",
      REJECTED: "badge-danger",
    };
    return (
      <span className={`badge ${map[status] || "badge-neutral"}`}>
        {status || "N/A"}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Customers
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            {pagination?.totalItems
              ? `${pagination.totalItems.toLocaleString()} registered accounts`
              : "Search to find customers"}
          </p>
        </div>
        <button className="btn-secondary text-xs">Export CSV</button>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch}>
        <div className="card flex items-center gap-3 p-3">
          <Search
            size={16}
            style={{ color: "var(--text-hint)" }}
            className="shrink-0 ml-1"
          />
          <input
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
            placeholder="Search by name, email, or account number…"
            style={{ color: "var(--text-primary)" }}
          />
          {searchVal && (
            <button
              type="button"
              onClick={() => setSearchVal("")}
              style={{ color: "var(--text-hint)" }}
            >
              <X size={14} />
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
                  "Customer",
                  "Account",
                  "Balance",
                  "KYC Status",
                  "Status",
                  "Actions",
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
              <TableSkeleton rows={6} cols={6} />
            ) : customers.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      icon={Search}
                      title="No customers found"
                      description="Try searching by name, email address, or account number."
                    />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody
                className="divide-y"
                style={{ divideColor: "var(--border)" }}
              >
                {customers.map((u) => (
                  <tr key={u.id} className="table-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                          style={{
                            background:
                              "linear-gradient(135deg, #6D28D9, #4C1D95)",
                          }}
                        >
                          {u.fullName?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div>
                          <p
                            className="font-semibold text-xs"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {u.fullName}
                          </p>
                          <p
                            className="text-[11px] mono"
                            style={{ color: "var(--text-hint)" }}
                          >
                            {u.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p
                        className="mono text-xs"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {u.bankInfo?.accountNumber || "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p
                        className="mono text-xs font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        ₦
                        {Number(u.bankInfo?.balance || 0).toLocaleString(
                          "en-NG",
                          { minimumFractionDigits: 2 },
                        )}
                      </p>
                    </td>
                    <td className="px-4 py-3">{kycBadge(u.kyc?.status)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge ${u.isFrozen ? "badge-danger" : "badge-success"}`}
                      >
                        {u.isFrozen ? "Frozen" : "Active"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 justify-end">
                        {/* Freeze/Unfreeze */}
                        <button
                          onClick={() => setFreezeTarget(u)}
                          title={
                            u.isFrozen ? "Unfreeze account" : "Freeze account"
                          }
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                          style={{
                            background: u.isFrozen
                              ? "rgba(16,185,129,0.1)"
                              : "rgba(239,68,68,0.1)",
                            color: u.isFrozen ? "#10B981" : "#EF4444",
                          }}
                        >
                          {u.isFrozen ? (
                            <Flame size={14} />
                          ) : (
                            <Snowflake size={14} />
                          )}
                        </button>
                        {/* Update limit */}
                        <button
                          onClick={() => setLimitTarget(u)}
                          title="Update transfer limit"
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                          style={{
                            background: "var(--bg-tertiary)",
                            color: "var(--text-muted)",
                          }}
                        >
                          <Settings2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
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
              Page {pagination.currentPage} of {pagination.totalPages}
            </p>
            <div className="flex gap-2">
              <button
                disabled={pagination.currentPage <= 1}
                onClick={() => {
                  setPageLocal((p) => p - 1);
                  dispatch(
                    searchCustomers({ query: searchVal, page: page - 1 }),
                  );
                }}
                className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                disabled={pagination.currentPage >= pagination.totalPages}
                onClick={() => {
                  setPageLocal((p) => p + 1);
                  dispatch(
                    searchCustomers({ query: searchVal, page: page + 1 }),
                  );
                }}
                className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Confirm freeze dialog */}
      <ConfirmDialog
        isOpen={!!freezeTarget}
        onClose={() => setFreezeTarget(null)}
        onConfirm={handleFreeze}
        loading={actLoading}
        variant={freezeTarget?.isFrozen ? "primary" : "danger"}
        title={freezeTarget?.isFrozen ? "Unfreeze Account?" : "Freeze Account?"}
        description={`This will ${freezeTarget?.isFrozen ? "restore access for" : "immediately lock"} ${freezeTarget?.fullName}'s account.`}
        confirmLabel={freezeTarget?.isFrozen ? "Yes, Unfreeze" : "Yes, Freeze"}
      />

      {/* Limit modal */}
      <LimitModal
        user={limitTarget}
        isOpen={!!limitTarget}
        onClose={() => setLimitTarget(null)}
        onSave={handleLimitSave}
        loading={actLoading}
      />
    </div>
  );
}
