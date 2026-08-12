import { Zap } from "lucide-react";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Ambient orb */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-[-20%] left-[30%] w-[40%] h-[40%] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(109,40,217,0.6) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div
        className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl p-10"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          animation: "fadeUp 0.35s ease",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #6D28D9, #4C1D95)" }}
          >
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-bold" style={{ color: "var(--text-primary)" }}>
            Fintch <span className="text-brand-400">Admin</span>
          </span>
        </div>

        <h2
          className="text-2xl font-bold mb-1"
          style={{ color: "var(--text-primary)" }}
        >
          {title}
        </h2>
        <p
          className="text-sm mb-8 leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {subtitle}
        </p>

        {children}
      </div>
    </div>
  );
}
