import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import {
  resetPassword,
  clearError,
  selectAuthLoading,
  selectAuthError,
  selectFlowEmail,
  selectOtpVerified,
} from "../../store/slices/Authslice ";
import { useSelector as useSel } from "react-redux";
// Pull resetToken from store (set when OTP is verified)
import { createSelector } from "@reduxjs/toolkit";
const selectResetToken = (state) => state.auth.resetToken;
import { useToast } from "../../components/Toast ";
import AuthLayout from "../auth/Authlayout ";

const RULES = [
  { label: "At least 8 characters", test: (v) => v.length >= 8 },
  { label: "Contains uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "Contains number", test: (v) => /\d/.test(v) },
  { label: "Contains special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export default function ResetPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const flowEmail = useSelector(selectFlowEmail);
  const otpVerified = useSelector(selectOtpVerified);
  const resetToken = useSelector(selectResetToken);

  const [form, setForm] = useState({ password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Redirect guards
  useEffect(() => {
    if (!flowEmail || !otpVerified) navigate("/forgot-password");
  }, [flowEmail, otpVerified]);

  useEffect(() => {
    if (error) {
      toast.error("Reset Failed", error);
      dispatch(clearError());
    }
  }, [error]);

  const strength = RULES.filter((r) => r.test(form.password)).length;

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#EF4444", "#F59E0B", "#10B981", "#6D28D9"][
    strength
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.warning("Mismatch", "Passwords do not match.");
      return;
    }
    if (strength < 3) {
      toast.warning(
        "Weak Password",
        "Please meet at least 3 password requirements.",
      );
      return;
    }
    const result = await dispatch(
      resetPassword({ email: flowEmail, password: form.password, resetToken }),
    );
    if (resetPassword.fulfilled.match(result)) {
      toast.success(
        "Password Reset",
        "You can now log in with your new password.",
      );
      navigate("/login");
    }
  };

  return (
    <AuthLayout
      title="Set New Password"
      subtitle="Choose a strong password to secure your admin account."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* New password */}
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            New Password
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-hint)" }}
            />
            <input
              type={showPass ? "text" : "password"}
              required
              placeholder="••••••••••••"
              value={form.password}
              className="input-base pl-11 pr-11"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-hint)" }}
            >
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {/* Strength bar */}
          {form.password && (
            <div className="space-y-2 mt-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-1 flex-1 rounded-full transition-all duration-300"
                    style={{
                      background:
                        n <= strength ? strengthColor : "var(--bg-tertiary)",
                    }}
                  />
                ))}
              </div>
              <p
                className="text-xs font-medium"
                style={{ color: strengthColor }}
              >
                {strengthLabel}
              </p>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Confirm Password
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-hint)" }}
            />
            <input
              type={showConfirm ? "text" : "password"}
              required
              placeholder="••••••••••••"
              value={form.confirm}
              className="input-base pl-11 pr-11"
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-hint)" }}
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Password rules */}
        <div
          className="space-y-1.5 p-4 rounded-xl"
          style={{ background: "var(--bg-tertiary)" }}
        >
          {RULES.map((rule) => {
            const passed = rule.test(form.password);
            return (
              <div key={rule.label} className="flex items-center gap-2">
                <CheckCircle2
                  size={13}
                  style={{ color: passed ? "#10B981" : "var(--text-hint)" }}
                />
                <span
                  className="text-xs"
                  style={{
                    color: passed ? "var(--text-primary)" : "var(--text-hint)",
                  }}
                >
                  {rule.label}
                </span>
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3.5"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Reset Password"
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
