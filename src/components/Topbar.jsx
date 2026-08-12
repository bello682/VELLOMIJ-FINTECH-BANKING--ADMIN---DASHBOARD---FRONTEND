import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Menu, Search, Bell, Sun, Moon, Check, CheckCheck } from "lucide-react";
import { useTheme } from "../context/Themecontext ";
import {
  selectNotifications,
  selectUnreadCount,
  markNotificationRead,
  markAllNotificationsRead,
  fetchNotifications,
} from "../store/slices/notificationsSlice ";
import { selectAdmin } from "../store/slices/authSlice ";

export default function Topbar({ onMenuClick }) {
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();
  const admin = useSelector(selectAdmin);

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header
      className="h-16 sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 gap-4"
      style={{
        background: "var(--topbar-bg)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Left: hamburger */}
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={onMenuClick}
          className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
          style={{
            color: "var(--text-muted)",
            background: "var(--bg-tertiary)",
          }}
        >
          <Menu size={18} />
        </button>

        {/* Search — cosmetic, real search is per-page */}
        <div
          className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl flex-1 max-w-xs"
          style={{
            background: "var(--bg-tertiary)",
            border: "1px solid var(--border)",
          }}
        >
          <Search size={14} style={{ color: "var(--text-hint)" }} />
          <span className="text-sm" style={{ color: "var(--text-hint)" }}>
            Search customers, transactions…
          </span>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Dark / Light toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
          style={{
            background: "var(--bg-tertiary)",
            border: "1px solid var(--border)",
            color: "var(--text-muted)",
          }}
          title={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {theme === "dark" ? (
            <Sun size={16} className="text-amber-400" />
          ) : (
            <Moon size={16} className="text-brand-400" />
          )}
        </button>

        {/* Notifications placeholder */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              background: "var(--bg-tertiary)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Bell size={16} />
          </button>

          {notifOpen && (
            <div
              className="absolute right-0 top-12 w-72 rounded-2xl shadow-2xl overflow-hidden z-50"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                animation: "fadeUp 0.2s ease",
              }}
            >
              <div
                className="flex items-center justify-between px-4 py-3 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <p
                  className="text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Notifications
                </p>
              </div>
              <div className="py-8 text-center">
                <Bell
                  size={22}
                  className="mx-auto mb-2 opacity-20"
                  style={{ color: "var(--text-muted)" }}
                />
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  No notifications
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Admin avatar + info */}
        <div className="flex items-center gap-2 pl-2">
          <div className="hidden sm:block text-right">
            <p
              className="text-xs font-semibold leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {admin?.fullName || "Admin"}
            </p>
            <p className="text-[10px] text-brand-400 font-medium">
              Super Admin
            </p>
          </div>
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg"
            style={{ background: "linear-gradient(135deg, #6D28D9, #4C1D95)" }}
          >
            {admin?.fullName?.[0]?.toUpperCase() || "A"}
          </div>
        </div>
      </div>
    </header>
  );
}
