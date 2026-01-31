// import { motion } from "framer-motion";

// const stats = [
// 	{ label: "Total Balance", value: "₦8.42B", color: "text-emerald-400" },
// 	{ label: "Daily Volume", value: "₦124.6M", color: "text-sky-400" },
// 	{ label: "Active Users", value: "38,219", color: "text-purple-400" },
// 	{ label: "Flagged Accounts", value: "27", color: "text-red-400" },
// ];

// export default function Dashboard() {
// 	return (
// 		<motion.div
// 			initial={{ opacity: 0, y: 10 }}
// 			animate={{ opacity: 1, y: 0 }}
// 			className='space-y-6'>
// 			{/* Stats */}
// 			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
// 				{stats.map((s) => (
// 					<div
// 						key={s.label}
// 						className='bg-slate-900 border border-slate-800 rounded-xl p-5'>
// 						<p className='text-sm text-slate-400'>{s.label}</p>
// 						<p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
// 					</div>
// 				))}
// 			</div>

// 			{/* Transactions Table */}
// 			<div className='bg-slate-900 border border-slate-800 rounded-xl overflow-hidden'>
// 				<div className='p-4 font-semibold'>Recent Transactions</div>

// 				<table className='w-full text-sm'>
// 					<thead className='bg-slate-800 text-slate-400'>
// 						<tr>
// 							<th className='p-3 text-left'>User</th>
// 							<th className='p-3 text-left'>Amount</th>
// 							<th className='p-3 text-left'>Type</th>
// 							<th className='p-3 text-left'>Status</th>
// 						</tr>
// 					</thead>
// 					<tbody>
// 						{["Success", "Pending", "Failed"].map((status, i) => (
// 							<tr
// 								key={i}
// 								className='border-t border-slate-800 hover:bg-slate-800/40'>
// 								<td className='p-3'>User #{i + 2041}</td>
// 								<td className='p-3'>₦45,000</td>
// 								<td className='p-3'>Transfer</td>
// 								<td
// 									className={`p-3 ${
// 										status === "Success"
// 											? "text-emerald-400"
// 											: status === "Pending"
// 											? "text-yellow-400"
// 											: "text-red-400"
// 									}`}>
// 									{status}
// 								</td>
// 							</tr>
// 						))}
// 					</tbody>
// 				</table>
// 			</div>
// 		</motion.div>
// 	);
// }

import { motion } from "framer-motion";
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from "recharts";
import { TrendingUp, Users, AlertCircle, Wallet } from "lucide-react";

const chartData = [
	{ name: "Mon", vol: 4000 },
	{ name: "Tue", vol: 3000 },
	{ name: "Wed", vol: 5000 },
	{ name: "Thu", vol: 2780 },
	{ name: "Fri", vol: 1890 },
	{ name: "Sat", vol: 2390 },
	{ name: "Sun", vol: 3490 },
];

const stats = [
	{
		label: "Total Liquidity",
		value: "₦8.42B",
		trend: "+2.4%",
		icon: Wallet,
		color: "emerald",
	},
	{
		label: "Active Users",
		value: "38,219",
		trend: "+12%",
		icon: Users,
		color: "sky",
	},
	{
		label: "Flagged",
		value: "27",
		trend: "-5%",
		icon: AlertCircle,
		color: "red",
	},
	{
		label: "Daily Volume",
		value: "₦124.6M",
		trend: "+1.2%",
		icon: TrendingUp,
		color: "purple",
	},
];

export default function Dashboard() {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			className='space-y-6'>
			<div className='flex justify-between items-end'>
				<div>
					<h1 className='text-3xl font-bold text-white'>System Overview</h1>
					<p className='text-slate-500 text-sm'>
						Real-time performance and audit metrics.
					</p>
				</div>
				<div className='text-xs text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-white/5'>
					Updated: Just now
				</div>
			</div>

			{/* STATS GRID */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
				{stats.map((s, i) => (
					<motion.div
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: i * 0.1 }}
						key={s.label}
						className='bg-slate-900 border border-white/5 rounded-2xl p-5 hover:border-emerald-500/30 transition-all cursor-default'>
						<div
							className={`w-10 h-10 rounded-xl bg-${s.color}-500/10 flex items-center justify-center mb-4 text-${s.color}-400`}>
							<s.icon size={20} />
						</div>
						<p className='text-sm text-slate-400'>{s.label}</p>
						<div className='flex items-baseline gap-2'>
							<p className='text-2xl font-bold text-white'>{s.value}</p>
							<span
								className={`text-xs font-medium ${
									s.trend.startsWith("+") ? "text-emerald-400" : "text-red-400"
								}`}>
								{s.trend}
							</span>
						</div>
					</motion.div>
				))}
			</div>

			{/* CHART SECTION */}
			<div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
				<div className='lg:col-span-2 bg-slate-900 border border-white/5 rounded-2xl p-6'>
					<h3 className='font-bold mb-6'>Transaction Volume (7 Days)</h3>
					<div className='h-[300px] w-full'>
						<ResponsiveContainer width='100%' height='100%'>
							<AreaChart data={chartData}>
								<defs>
									<linearGradient id='colorVol' x1='0' y1='0' x2='0' y2='1'>
										<stop offset='5%' stopColor='#10b981' stopOpacity={0.3} />
										<stop offset='95%' stopColor='#10b981' stopOpacity={0} />
									</linearGradient>
								</defs>
								<CartesianGrid
									strokeDasharray='3 3'
									stroke='#1e293b'
									vertical={false}
								/>
								<XAxis
									dataKey='name'
									stroke='#64748b'
									fontSize={12}
									tickLine={false}
									axisLine={false}
								/>
								<YAxis
									stroke='#64748b'
									fontSize={12}
									tickLine={false}
									axisLine={false}
									tickFormatter={(v) => `₦${v}`}
								/>
								<Tooltip
									contentStyle={{
										backgroundColor: "#0f172a",
										borderColor: "#1e293b",
										color: "#fff",
									}}
								/>
								<Area
									type='monotone'
									dataKey='vol'
									stroke='#10b981'
									fillOpacity={1}
									fill='url(#colorVol)'
									strokeWidth={2}
								/>
							</AreaChart>
						</ResponsiveContainer>
					</div>
				</div>

				{/* RECENT ACTIVITY SIDEBAR */}
				<div className='bg-slate-900 border border-white/5 rounded-2xl p-6'>
					<h3 className='font-bold mb-4'>Live Audit Log</h3>
					<div className='space-y-4'>
						{[1, 2, 3, 4].map((i) => (
							<div
								key={i}
								className='flex gap-3 text-sm border-l-2 border-emerald-500 pl-3 py-1'>
								<div>
									<p className='text-white font-medium'>KYC Approved</p>
									<p className='text-slate-500 text-xs'>User #4921 • 2m ago</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</motion.div>
	);
}
