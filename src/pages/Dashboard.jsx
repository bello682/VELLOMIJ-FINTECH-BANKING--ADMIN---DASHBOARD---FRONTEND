import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  TrendingUp,
  Users,
  ShieldAlert,
  Wallet,
  RefreshCw,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  fetchDashboardStats,
  selectDashboardStats,
  selectDashboardLoading,
} from "../store/slices/dashboardSlice ";
import { StatCardSkeleton } from "../components/Loaders ";
import { useToast } from "../components/Toast ";

// Static chart data (replace with API data when your backend supports it)
const weeklyData = [
  { day: "Mon", volume: 4200000, txns: 142 },
  { day: "Tue", volume: 3800000, txns: 121 },
  { day: "Wed", volume: 5100000, txns: 198 },
  { day: "Thu", volume: 2900000, txns: 87 },
  { day: "Fri", volume: 6400000, txns: 231 },
  { day: "Sat", volume: 3200000, txns: 104 },
  { day: "Sun", volume: 4800000, txns: 163 },
];

const recentActivity = [
  {
    type: "KYC",
    action: "KYC Approved",
    user: "Bello Olamiji",
    time: "2m ago",
    color: "text-brand-400  bg-brand-600/10",
  },
  {
    type: "CREDIT",
    action: "Large Transfer",
    user: "Amaka Nwosu",
    time: "8m ago",
    color: "text-emerald-400 bg-emerald-500/10",
  },
  {
    type: "FREEZE",
    action: "Account Frozen",
    user: "User #8821",
    time: "14m ago",
    color: "text-red-400     bg-red-500/10",
  },
  {
    type: "KYC",
    action: "KYC Submitted",
    user: "Tunde Adeyemi",
    time: "31m ago",
    color: "text-amber-400   bg-amber-500/10",
  },
  {
    type: "SYSTEM",
    action: "Daily Limit Updated",
    user: "User #3302",
    time: "1h ago",
    color: "text-sky-400     bg-sky-500/10",
  },
];

function fmt(n) {
  if (!n && n !== 0) return "—";
  if (n >= 1_000_000_000) return `₦${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `₦${(n / 1_000).toFixed(1)}K`;
  return `₦${n}`;
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const stats = useSelector(selectDashboardStats);
  const loading = useSelector(selectDashboardLoading);
  const toast = useToast();

  useEffect(() => {
    dispatch(fetchDashboardStats())
      .unwrap()
      .catch(() => {
        toast.error("Failed to load", "Could not fetch dashboard stats.");
      });
  }, [dispatch]);

  const STAT_CARDS = [
    {
      label: "Total Liquidity",
      value: fmt(stats?.totalSystemLiquidity),
      sub: "All wallets combined",
      icon: Wallet,
      color: "text-brand-400 bg-brand-600/10",
      trend: "+2.4%",
      up: true,
    },
    {
      label: "Platform Users",
      value: stats?.platformUsers?.toLocaleString() ?? "—",
      sub: "Registered accounts",
      icon: Users,
      color: "text-sky-400 bg-sky-500/10",
      trend: "+12%",
      up: true,
    },
    {
      label: "Daily Volume",
      value: fmt(stats?.transactionVolumeToday),
      sub: "Today's transfers",
      icon: TrendingUp,
      color: "text-emerald-400 bg-emerald-500/10",
      trend: "+1.2%",
      up: true,
    },
    {
      label: "Pending KYC",
      value: stats?.pendingKyc ?? "—",
      sub: "Awaiting review",
      icon: ShieldAlert,
      color: "text-amber-400 bg-amber-500/10",
      trend: null,
      up: false,
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div
        className="rounded-xl p-3 text-xs shadow-xl"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
        }}
      >
        <p
          className="font-semibold mb-1"
          style={{ color: "var(--text-primary)" }}
        >
          {label}
        </p>
        <p style={{ color: "#A78BFA" }}>Volume: {fmt(payload[0]?.value)}</p>
      </div>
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
            System Overview
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Real-time performance and audit metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(fetchDashboardStats())}
            disabled={loading}
            className="btn-secondary text-xs gap-1.5"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium"
            style={{
              background: "var(--bg-tertiary)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}
          >
            <Clock size={12} />
            Updated just now
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading
          ? Array(4)
              .fill(0)
              .map((_, i) => <StatCardSkeleton key={i} />)
          : STAT_CARDS.map((s) => (
              <div key={s.label} className="card p-5 group cursor-default">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${s.color}`}
                >
                  <s.icon size={20} />
                </div>
                <p
                  className="text-xs font-medium mb-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {s.label}
                </p>
                <div className="flex items-baseline gap-2">
                  <p
                    className="text-2xl font-bold mono"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {s.value}
                  </p>
                  {s.trend && (
                    <span
                      className={`text-xs font-semibold ${s.up ? "text-emerald-400" : "text-red-400"}`}
                    >
                      {s.trend}
                    </span>
                  )}
                </div>
                <p
                  className="text-[11px] mt-1"
                  style={{ color: "var(--text-hint)" }}
                >
                  {s.sub}
                </p>
              </div>
            ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Area chart */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3
              className="text-sm font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              Transaction Volume — 7 Days
            </h3>
            <span className="badge badge-info">This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart
              data={weeklyData}
              margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6D28D9" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6D28D9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                stroke="var(--text-hint)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--text-hint)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₦${(v / 1_000_000).toFixed(1)}M`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#6D28D9"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#volGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Live audit log */}
        <div className="card p-5 flex flex-col">
          <h3
            className="text-sm font-semibold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Live Audit Log
          </h3>
          <div className="flex-1 space-y-3 overflow-y-auto">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 ${item.color}`}
                >
                  {item.type[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className="text-xs font-semibold truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.action}
                  </p>
                  <p
                    className="text-[11px] truncate"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.user}
                  </p>
                </div>
                <span
                  className="text-[10px] shrink-0 mt-0.5"
                  style={{ color: "var(--text-hint)" }}
                >
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Txns bar chart */}
      <div className="card p-6">
        <h3
          className="text-sm font-semibold mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          Daily Transaction Count
        </h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={weeklyData}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              stroke="var(--text-hint)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="var(--text-hint)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--bg-card)",
                borderColor: "var(--border)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            />
            <Bar
              dataKey="txns"
              fill="#6D28D9"
              fillOpacity={0.8}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
