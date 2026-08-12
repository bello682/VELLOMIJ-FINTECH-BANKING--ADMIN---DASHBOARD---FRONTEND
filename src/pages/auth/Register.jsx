import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  User,
  ShieldCheck,
  ArrowRight,
  KeyRound,
} from "lucide-react";
import { useToast } from "../../components/Toast ";
import { authAPI } from "../../hooks/Endpoints ";
import AuthLayout from "./AuthLayout ";

const RULES = [
  { label: "At least 8 characters", test: (v) => v.length >= 8 },
  { label: "Contains uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "Contains number", test: (v) => /\d/.test(v) },
  { label: "Contains special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export default function Register() {
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    superAdminSecret: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState("");

  const strength = RULES.filter((r) => r.test(form.password)).length;
  const strengthColor = ["", "#EF4444", "#F59E0B", "#10B981", "#6D28D9"][
    strength
  ];
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (strength < 3) {
      toast.warning(
        "Weak Password",
        "Please meet at least 3 password requirements.",
      );
      return;
    }
    if (!form.superAdminSecret.trim()) {
      toast.warning(
        "Secret Required",
        "Enter the super admin registration secret.",
      );
      return;
    }

    setLoading(true);
    try {
      const { data } = await authAPI.register(form);

      // Store token just like login does
      if (data.token) {
        localStorage.setItem("fintch_token", data.token);
        // Force a page reload so Redux picks up the token from localStorage
        window.location.href = "/";
      }

      toast.success("Account Created", `Welcome, ${data.admin?.fullName}.`);
    } catch (err) {
      toast.error(
        "Registration Failed",
        err.message || "Could not create admin account.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputCls = (field) =>
    `input-base pl-11 pr-4 ${focused === field ? "ring-2 ring-brand-600/20 border-brand-600/50" : ""}`;

  return (
    <AuthLayout
      title="Create Admin Account"
      subtitle="First-time setup. You will need the super admin secret from your server environment."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Full Name
          </label>
          <div className="relative">
            <User
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{
                color: focused === "name" ? "#A78BFA" : "var(--text-hint)",
              }}
            />
            <input
              type="text"
              required
              placeholder="Your full name"
              value={form.fullName}
              className={inputCls("name")}
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused("")}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
        </div>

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
          <label
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Password
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{
                color: focused === "pass" ? "#A78BFA" : "var(--text-hint)",
              }}
            />
            <input
              type={showPass ? "text" : "password"}
              required
              placeholder="••••••••••••"
              value={form.password}
              className={`${inputCls("pass")} pr-12`}
              onFocus={() => setFocused("pass")}
              onBlur={() => setFocused("")}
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
            <div className="space-y-1.5">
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
              <div className="flex items-center justify-between">
                <p
                  className="text-[11px] font-medium"
                  style={{ color: strengthColor }}
                >
                  {strengthLabel}
                </p>
                <div className="flex gap-3">
                  {RULES.map((r) => (
                    <span
                      key={r.label}
                      className="text-[10px]"
                      style={{
                        color: r.test(form.password)
                          ? "#10B981"
                          : "var(--text-hint)",
                      }}
                    >
                      ✓
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Super Admin Secret */}
        <div className="space-y-1.5">
          <label
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            Registration Secret
          </label>
          <div className="relative">
            <KeyRound
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{
                color: focused === "secret" ? "#A78BFA" : "var(--text-hint)",
              }}
            />
            <input
              type={showSecret ? "text" : "password"}
              required
              placeholder="SUPER_ADMIN_SECRET from .env"
              value={form.superAdminSecret}
              className={`${inputCls("secret")} pr-12`}
              onFocus={() => setFocused("secret")}
              onBlur={() => setFocused("")}
              onChange={(e) =>
                setForm({ ...form, superAdminSecret: e.target.value })
              }
            />
            <button
              type="button"
              onClick={() => setShowSecret((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-hint)" }}
            >
              {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <p
            className="text-[11px] leading-relaxed"
            style={{ color: "var(--text-hint)" }}
          >
            This is the <span className="mono">SUPER_ADMIN_SECRET</span> value
            set in your server's <span className="mono">.env</span> file.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3.5 mt-2"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span>Create Admin Account</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>

        <Link
          to="/login"
          className="flex items-center justify-center text-sm gap-1.5 transition-colors mt-2"
          style={{ color: "var(--text-muted)" }}
        >
          Already have an account?{" "}
          <span className="text-brand-400 font-medium">Sign in</span>
        </Link>
      </form>
    </AuthLayout>
  );
}
