import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Mail, ArrowLeft, ArrowRight } from "lucide-react";
import {
  forgotPassword,
  clearError,
  setFlowEmail,
  selectAuthLoading,
  selectAuthError,
} from "../../store/slices/Authslice ";
import { useToast } from "../../components/Toast ";
import AuthLayout from "../auth/Authlayout ";

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const [email, setEmail] = useState("");

  useEffect(() => {
    if (error) {
      toast.error("Request Failed", error);
      dispatch(clearError());
    }
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(forgotPassword(email));
    if (forgotPassword.fulfilled.match(result)) {
      dispatch(setFlowEmail(email));
      toast.success("OTP Sent", "Check your email for the verification code.");
      navigate("/verify-otp");
    }
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your admin email and we'll send you a one-time code."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Admin Email
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-hint)" }}
            />
            <input
              type="email"
              required
              placeholder="admin@fintch.com"
              value={email}
              className="input-base pl-11"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3.5"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span>Send Reset Code</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-sm transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={14} /> Back to login
        </Link>
      </form>
    </AuthLayout>
  );
}
