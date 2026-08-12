import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";
import {
  loginAdmin,
  clearError,
  selectAuthLoading,
  selectAuthError,
} from "../../store/slices/Authslice ";
import { useToast } from "../../components/Toast ";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState("");

  useEffect(() => {
    if (error) {
      toast.error("Authentication Failed", error);
      dispatch(clearError());
    }
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginAdmin(form));
    if (loginAdmin.fulfilled.match(result)) {
      toast.success("Welcome back", "Signed in successfully.");
      navigate("/");
    }
  };

  const inputCls = (field) => `
    input-base pl-11 pr-4 transition-all duration-200
    ${focused === field ? "ring-2 ring-brand-600/20 border-brand-600/50" : ""}
  `;

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-30 animate-float"
          style={{
            background:
              "radial-gradient(circle, rgba(109,40,217,0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-[40%] right-[20%] w-[20%] h-[20%] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.5) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          boxShadow:
            "0 25px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(109,40,217,0.1)",
          animation: "fadeUp 0.4s ease",
        }}
      >
        {/* LEFT: Branding panel */}
        <div
          className="md:w-5/12 p-10 flex flex-col justify-between relative overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, rgba(109,40,217,0.15) 0%, rgba(76,29,149,0.08) 100%)",
          }}
        >
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(109,40,217,1) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #6D28D9, #4C1D95)",
                }}
              >
                <Zap size={20} className="text-white" />
              </div>
              <div>
                <span
                  className="text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Fintch
                </span>
                <span className="text-lg font-bold text-brand-400"> Admin</span>
              </div>
            </div>

            <h2
              className="text-3xl font-bold leading-tight mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Secure Admin
              <br />
              <span style={{ color: "var(--text-muted)" }}>Control Centre</span>
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Monitor transactions, manage compliance, verify KYC, and oversee
              banking operations in real-time.
            </p>

            {/* Feature pills */}
            <div className="flex flex-col gap-3 mt-8">
              {[
                { label: "Real-time transaction monitoring" },
                { label: "KYC verification & compliance" },
                { label: "Customer management & controls" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* System status */}
          <div className="relative mt-8">
            <div
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
              <p
                className="text-xs font-medium tracking-wide"
                style={{ color: "var(--text-muted)" }}
              >
                All systems operational
              </p>
              <span className="ml-auto text-[10px] font-mono text-emerald-400">
                99.9% uptime
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div
          className="md:w-7/12 p-10 flex flex-col justify-center"
          style={{ background: "var(--bg-card)" }}
        >
          <div className="mb-8">
            <h3
              className="text-2xl font-bold mb-1.5"
              style={{ color: "var(--text-primary)" }}
            >
              Welcome back
            </h3>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Enter your credentials to access the admin panel.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label
                className="text-xs font-semibold tracking-wide uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                Work Email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{
                    color: focused === "email" ? "#A78BFA" : "var(--text-hint)",
                  }}
                />
                <input
                  type="email"
                  required
                  placeholder="admin@fintch.com"
                  value={form.email}
                  className={inputCls("email")}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused("")}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label
                  className="text-xs font-semibold tracking-wide uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{
                    color:
                      focused === "password" ? "#A78BFA" : "var(--text-hint)",
                  }}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••••••"
                  value={form.password}
                  className={`${inputCls("password")} pr-12`}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused("")}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "var(--text-hint)" }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 text-base mt-2"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Authorize Access <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p
            className="mt-6 text-center text-[11px] leading-relaxed"
            style={{ color: "var(--text-hint)" }}
          >
            Protected by 256-bit SSL encryption. Unauthorized access attempts
            are logged and reported.
          </p>
          <p
            className="mt-3 text-center text-xs"
            style={{ color: "var(--text-hint)" }}
          >
            First time?{" "}
            <Link
              to="/register"
              className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
            >
              Create admin account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
