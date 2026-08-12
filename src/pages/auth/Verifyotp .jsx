import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  verifyOtp,
  resendOtp,
  clearError,
  selectAuthLoading,
  selectAuthError,
  selectFlowEmail,
} from "../../store/slices/Authslice ";
import { useToast } from "../../components/Toast ";
import AuthLayout from "./Authlayout ";

const OTP_LENGTH = 6;

export default function VerifyOTP() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const flowEmail = useSelector(selectFlowEmail);

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputs = useRef([]);

  // Redirect guard
  useEffect(() => {
    if (!flowEmail) navigate("/forgot-password");
  }, [flowEmail]);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  useEffect(() => {
    if (error) {
      toast.error("Verification Failed", error);
      dispatch(clearError());
    }
  }, [error]);

  const handleChange = (value, idx) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const next = [...otp];
    next[idx] = value.slice(-1);
    setOtp(next);
    // Auto-advance
    if (value && idx < OTP_LENGTH - 1) inputs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      inputs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (pasted.length === OTP_LENGTH) {
      setOtp(pasted.split(""));
      inputs.current[OTP_LENGTH - 1]?.focus();
    }
    e.preventDefault();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      toast.warning("Incomplete", "Please enter all 6 digits.");
      return;
    }
    const result = await dispatch(verifyOtp({ email: flowEmail, otp: code }));
    if (verifyOtp.fulfilled.match(result)) {
      toast.success("Verified!", "Proceed to set your new password.");
      navigate("/reset-password");
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    const result = await dispatch(resendOtp(flowEmail));
    if (resendOtp.fulfilled.match(result)) {
      toast.info("Code Resent", "A new OTP has been sent to your email.");
      setCountdown(60);
      setCanResend(false);
      setOtp(Array(OTP_LENGTH).fill(""));
    }
  };

  return (
    <AuthLayout
      title="Verify Your Identity"
      subtitle={`Enter the 6-digit code sent to ${flowEmail || "your email"}.`}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* OTP Boxes */}
        <div className="flex gap-2.5 justify-center" onPaste={handlePaste}>
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="w-12 h-14 text-center text-xl font-bold rounded-xl outline-none transition-all duration-200"
              style={{
                background: "var(--bg-tertiary)",
                border: `2px solid ${digit ? "rgba(109,40,217,0.6)" : "var(--border)"}`,
                color: "var(--text-primary)",
                boxShadow: digit ? "0 0 0 3px rgba(109,40,217,0.1)" : "none",
              }}
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3.5"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Confirm Code"
          )}
        </button>

        {/* Resend */}
        <div className="text-center">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              disabled={loading}
              className="text-sm text-brand-400 hover:text-brand-300 transition-colors font-medium"
            >
              Resend code
            </button>
          ) : (
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Resend code in{" "}
              <span className="font-mono font-semibold text-brand-400">
                0:{String(countdown).padStart(2, "0")}
              </span>
            </p>
          )}
        </div>
      </form>
    </AuthLayout>
  );
}
