import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShieldCheck,
  Eye,
  FileText,
  UserCheck,
  XCircle,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import {
  fetchPendingKYCs,
  updateKYCStatus,
  selectPendingKYCs,
  selectKycLoading,
  selectKycActionLoading,
} from "../store/slices/Kycslice ";
import { TableSkeleton, EmptyState } from "../components/Loaders ";
import Modal from "../components/Modal ";
import ConfirmDialog from "../components/ConfirmDialog ";
import { useToast } from "../components/Toast ";

// ── KYC Detail Modal ──────────────────────────────────────────────
function KycDetailModal({
  kyc,
  isOpen,
  onClose,
  onApprove,
  onReject,
  loading,
}) {
  const [rejectReason, setRejectReason] = useState("");
  const [showReject, setShowReject] = useState(false);

  if (!kyc) return null;

  const infoRows = [
    { label: "Full Name", value: kyc.user?.fullName },
    { label: "Email", value: kyc.user?.email },
    { label: "Phone", value: kyc.phoneNumber },
    { label: "Occupation", value: kyc.occupation },
    { label: "Place of Work", value: kyc.placeOfWork },
    { label: "Address", value: kyc.address },
    {
      label: "Date of Birth",
      value: kyc.dateOfBirth
        ? new Date(kyc.dateOfBirth).toLocaleDateString()
        : "—",
    },
    { label: "Document Type", value: kyc.documentType },
    { label: "BVN", value: kyc.bvn ? `****${kyc.bvn.slice(-4)}` : "—" },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="KYC Review" size="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: info */}
        <div className="space-y-3">
          <p
            className="text-xs font-semibold uppercase tracking-wide mb-3"
            style={{ color: "var(--text-muted)" }}
          >
            Applicant Details
          </p>
          {infoRows.map((r) => (
            <div
              key={r.label}
              className="flex justify-between items-start gap-2"
            >
              <span
                className="text-xs shrink-0"
                style={{ color: "var(--text-muted)" }}
              >
                {r.label}
              </span>
              <span
                className="text-xs font-medium text-right"
                style={{ color: "var(--text-primary)" }}
              >
                {r.value || "—"}
              </span>
            </div>
          ))}
        </div>

        {/* Right: document image */}
        <div className="space-y-3">
          <p
            className="text-xs font-semibold uppercase tracking-wide mb-3"
            style={{ color: "var(--text-muted)" }}
          >
            Submitted Document
          </p>
          {kyc.documentImage ? (
            <a
              href={kyc.documentImage}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={kyc.documentImage}
                alt="KYC Document"
                className="w-full rounded-xl object-cover border"
                style={{ borderColor: "var(--border)", maxHeight: "200px" }}
              />
              <p className="text-[11px] mt-2 text-center text-brand-400">
                Click to view full image ↗
              </p>
            </a>
          ) : (
            <div
              className="w-full h-40 rounded-xl flex items-center justify-center"
              style={{
                background: "var(--bg-tertiary)",
                border: "1px dashed var(--border)",
              }}
            >
              <div className="text-center">
                <FileText
                  size={24}
                  className="mx-auto mb-2"
                  style={{ color: "var(--text-hint)" }}
                />
                <p className="text-xs" style={{ color: "var(--text-hint)" }}>
                  No document uploaded
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reject reason input */}
      {showReject && (
        <div
          className="mt-5 space-y-2 p-4 rounded-xl"
          style={{
            background: "rgba(239,68,68,0.05)",
            border: "1px solid rgba(239,68,68,0.15)",
          }}
        >
          <label className="text-xs font-semibold text-red-400 uppercase tracking-wide">
            Rejection Reason (required)
          </label>
          <textarea
            rows={3}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Explain why this KYC is being rejected…"
            className="input-base resize-none"
          />
        </div>
      )}

      {/* Actions */}
      <div
        className="flex gap-3 mt-6 border-t pt-5"
        style={{ borderColor: "var(--border)" }}
      >
        {!showReject ? (
          <>
            <button
              onClick={() => setShowReject(true)}
              className="btn-danger flex-1 gap-2"
            >
              <XCircle size={15} /> Reject KYC
            </button>
            <button
              onClick={() => onApprove(kyc.id)}
              disabled={loading}
              className="btn-primary flex-1 gap-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserCheck size={15} /> Approve KYC
                </>
              )}
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setShowReject(false)}
              className="btn-secondary flex-1"
            >
              Back
            </button>
            <button
              onClick={() => onReject(kyc.id, rejectReason)}
              disabled={loading || !rejectReason.trim()}
              className="btn-danger flex-1 gap-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
              ) : (
                <>
                  <XCircle size={15} /> Confirm Rejection
                </>
              )}
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}

export default function Compliance() {
  const dispatch = useDispatch();
  const kycList = useSelector(selectPendingKYCs);
  const loading = useSelector(selectKycLoading);
  const actLoading = useSelector(selectKycActionLoading);
  const toast = useToast();

  const [selected, setSelected] = useState(null);

  useEffect(() => {
    dispatch(fetchPendingKYCs());
  }, [dispatch]);

  const handleApprove = async (kycId) => {
    const res = await dispatch(updateKYCStatus({ kycId, status: "VERIFIED" }));
    if (updateKYCStatus.fulfilled.match(res)) {
      toast.success("KYC Approved", "User has been notified and verified.");
      setSelected(null);
    } else {
      toast.error("Approval Failed", "Could not approve KYC at this time.");
    }
  };

  const handleReject = async (kycId, reason) => {
    if (!reason?.trim()) {
      toast.warning("Reason Required", "Please provide a rejection reason.");
      return;
    }
    const res = await dispatch(
      updateKYCStatus({ kycId, status: "REJECTED", reason }),
    );
    if (updateKYCStatus.fulfilled.match(res)) {
      toast.warning("KYC Rejected", "User has been notified.");
      setSelected(null);
    } else {
      toast.error("Rejection Failed", "Could not reject KYC at this time.");
    }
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
            Compliance & KYC
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Review and action identity verification requests.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(fetchPendingKYCs())}
            className="btn-secondary text-xs gap-1.5"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />{" "}
            Refresh
          </button>
          <span className="badge badge-danger gap-1.5">
            <AlertTriangle size={11} /> AML: ACTIVE
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-5">
          <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
            Pending Review
          </p>
          <p className="text-3xl font-bold text-amber-400 mono">
            {loading ? "—" : kycList.length}
          </p>
          <div
            className="mt-3 h-1 rounded-full overflow-hidden"
            style={{ background: "var(--bg-tertiary)" }}
          >
            <div
              className="h-full bg-amber-400 rounded-full transition-all"
              style={{
                width: `${Math.min((kycList.length / 20) * 100, 100)}%`,
              }}
            />
          </div>
        </div>
        <div className="card p-5">
          <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
            KYC Pass Rate
          </p>
          <p className="text-3xl font-bold text-emerald-400 mono">92.4%</p>
          <div
            className="mt-3 h-1 rounded-full overflow-hidden"
            style={{ background: "var(--bg-tertiary)" }}
          >
            <div className="w-[92%] h-full bg-emerald-400 rounded-full" />
          </div>
        </div>
        <div className="card p-5">
          <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
            Risk Flagged Users
          </p>
          <p className="text-3xl font-bold text-red-400 mono">14</p>
          <div
            className="mt-3 h-1 rounded-full overflow-hidden"
            style={{ background: "var(--bg-tertiary)" }}
          >
            <div className="w-1/4 h-full bg-red-400 rounded-full" />
          </div>
        </div>
      </div>

      {/* KYC Table */}
      <div className="card overflow-hidden">
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: "var(--border)" }}
        >
          <h3
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Pending KYC Requests
          </h3>
          <span className="badge badge-warning">{kycList.length} pending</span>
        </div>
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
                  "Applicant",
                  "Document Type",
                  "BVN",
                  "Submitted",
                  "Action",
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
              <TableSkeleton rows={4} cols={5} />
            ) : kycList.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={5}>
                    <EmptyState
                      icon={ShieldCheck}
                      title="All caught up"
                      description="No pending KYC requests at this time."
                    />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody
                className="divide-y"
                style={{ divideColor: "var(--border)" }}
              >
                {kycList.map((kyc) => (
                  <tr key={kyc.id} className="table-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                          style={{
                            background:
                              "linear-gradient(135deg, #6D28D9, #4C1D95)",
                          }}
                        >
                          {kyc.user?.fullName?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div>
                          <p
                            className="text-xs font-semibold"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {kyc.user?.fullName || "—"}
                          </p>
                          <p
                            className="text-[11px]"
                            style={{ color: "var(--text-hint)" }}
                          >
                            {kyc.user?.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge badge-info capitalize">
                        {kyc.documentType?.replace(/([A-Z])/g, " $1")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="mono text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        ****{kyc.bvn?.slice(-4) || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {kyc.createdAt
                          ? new Date(kyc.createdAt).toLocaleDateString()
                          : "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelected(kyc)}
                        className="btn-primary px-3 py-1.5 text-xs gap-1.5"
                      >
                        <Eye size={12} /> Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>

      {/* KYC Detail Modal */}
      <KycDetailModal
        kyc={selected}
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        onApprove={handleApprove}
        onReject={handleReject}
        loading={actLoading}
      />
    </div>
  );
}
