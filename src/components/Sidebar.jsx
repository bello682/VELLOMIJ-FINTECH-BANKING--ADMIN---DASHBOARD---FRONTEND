import { NavLink, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  LayoutDashboard,
  Users,
  ArrowLeftRight,
  ShieldCheck,
  LifeBuoy,
  LogOut,
  X,
  Zap,
} from "lucide-react";
import { logoutAdmin } from "../store/slices/Authslice ";
import { selectAdmin } from "../store/slices/Authslice ";

const NAV_LINKS = [
  { name: "Overview", icon: LayoutDashboard, to: "/" },
  { name: "Customers", icon: Users, to: "/customers" },
  { name: "Transactions", icon: ArrowLeftRight, to: "/transactions" },
  { name: "Compliance", icon: ShieldCheck, to: "/compliance" },
  { name: "Support Hub", icon: LifeBuoy, to: "/support" },
];

export default function Sidebar({ isOpen, toggleSidebar }) {
  const dispatch = useDispatch();
  const admin = useSelector(selectAdmin);
  const location = useLocation();

  const handleLogout = () => dispatch(logoutAdmin());

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50 h-screen w-64 flex flex-col
          transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        style={{
          background: "var(--sidebar-bg)",
          borderRight: "1px solid var(--border)",
        }}
      >
        {/* Ambient glow — signature element */}
        <div
          className="absolute top-0 left-0 w-full h-48 pointer-events-none opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(109,40,217,0.35) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div className="relative flex items-center justify-between p-5 pb-4">
          <div className="flex items-center gap-3">
            <div
              className="relative w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
              style={{
                background: "linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)",
              }}
            >
              <Zap size={18} className="text-white" />
              {/* Inner glow */}
              <div
                className="absolute inset-0 rounded-xl opacity-60"
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)" }}
              />
            </div>
            <div>
              <p
                className="text-sm font-bold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                Fintch
              </p>
              <p className="text-[10px] font-medium text-brand-400 tracking-widest uppercase">
                Admin Panel
              </p>
            </div>
          </div>
          <button
            onClick={toggleSidebar}
            className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
            style={{ color: "var(--text-muted)" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="relative flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          <p
            className="px-3 mb-3 text-[10px] font-semibold tracking-widest uppercase"
            style={{ color: "var(--text-hint)" }}
          >
            Navigation
          </p>

          {NAV_LINKS.map(({ name, icon: Icon, to }) => {
            const isActive =
              to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(to);

            return (
              <NavLink
                key={name}
                to={to}
                onClick={() => window.innerWidth < 768 && toggleSidebar()}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative"
                style={
                  isActive
                    ? {
                        background: "rgba(109, 40, 217, 0.12)",
                        color: "#A78BFA",
                      }
                    : {
                        color: "var(--text-muted)",
                      }
                }
              >
                {/* Active left bar */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-brand-400" />
                )}

                <div
                  className={`transition-transform duration-200 ${!isActive ? "group-hover:scale-110" : ""}`}
                >
                  <Icon size={18} />
                </div>
                <span>{name}</span>

                {/* Hover bg */}
                {!isActive && (
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "var(--bg-tertiary)" }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom: admin info + logout */}
        <div
          className="relative p-3 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            className="flex items-center gap-3 p-2 rounded-xl mb-1"
            style={{ background: "var(--bg-tertiary)" }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{
                background: "linear-gradient(135deg, #6D28D9, #4C1D95)",
              }}
            >
              {admin?.fullName?.[0]?.toUpperCase() || "A"}
            </div>
            <div className="min-w-0 flex-1">
              <p
                className="text-xs font-semibold truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {admin?.fullName || "Admin User"}
              </p>
              <p className="text-[10px] truncate text-brand-400">Super Admin</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#EF4444")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-muted)")
            }
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
