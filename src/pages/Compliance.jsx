import { ShieldCheck, Eye, Download, Search } from "lucide-react";

export default function Compliance() {
	const auditLogs = [
		{
			action: "Account Freeze",
			admin: "Adetayo (Super)",
			target: "User #9921",
			date: "2024-05-20 14:20",
		},
		{
			action: "Limit Increase",
			admin: "System Auto",
			target: "User #1022",
			date: "2024-05-20 12:10",
		},
	];

	return (
		<div className='space-y-6'>
			<div className='flex justify-between items-center'>
				<h1 className='text-2xl font-bold'>Compliance & Audit</h1>
				<div className='bg-red-500/10 text-red-400 px-4 py-2 rounded-xl text-xs font-bold border border-red-500/20'>
					AML System: ACTIVE
				</div>
			</div>

			<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
				{/* Risk Card */}
				<div className='bg-slate-900 p-6 rounded-2xl border border-white/5'>
					<p className='text-slate-500 text-sm mb-1'>Risk Flagged Users</p>
					<p className='text-3xl font-bold text-red-400'>14</p>
					<div className='mt-4 h-1 bg-slate-800 rounded-full overflow-hidden'>
						<div className='w-1/3 h-full bg-red-500' />
					</div>
				</div>
				{/* KYC Card */}
				<div className='bg-slate-900 p-6 rounded-2xl border border-white/5'>
					<p className='text-slate-500 text-sm mb-1'>KYC Pass Rate</p>
					<p className='text-3xl font-bold text-emerald-400'>92.4%</p>
					<div className='mt-4 h-1 bg-slate-800 rounded-full overflow-hidden'>
						<div className='w-[92%] h-full bg-emerald-500' />
					</div>
				</div>
			</div>

			{/* Audit Table */}
			<div className='bg-slate-900 border border-white/5 rounded-2xl overflow-hidden'>
				<div className='p-4 border-b border-white/5 font-bold'>
					Recent System Actions
				</div>
				<table className='w-full text-left text-sm'>
					<thead className='bg-slate-800 text-slate-400'>
						<tr>
							<th className='p-4 font-medium'>Action Event</th>
							<th className='p-4 font-medium'>Performed By</th>
							<th className='p-4 font-medium'>Date/Time</th>
							<th className='p-4 text-right'>Logs</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-white/5'>
						{auditLogs.map((log, i) => (
							<tr key={i} className='hover:bg-white/[0.01]'>
								<td className='p-4 flex items-center gap-2'>
									<ShieldCheck size={16} className='text-blue-400' />
									<span className='text-white font-medium'>{log.action}</span>
								</td>
								<td className='p-4 text-slate-300'>{log.admin}</td>
								<td className='p-4 text-slate-500 text-xs'>{log.date}</td>
								<td className='p-4 text-right'>
									<button className='text-emerald-400 hover:underline'>
										Download JSON
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
