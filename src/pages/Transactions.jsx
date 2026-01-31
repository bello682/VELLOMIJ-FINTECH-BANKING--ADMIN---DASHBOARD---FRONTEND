import { ArrowUpRight, ArrowDownLeft, RefreshCcw } from "lucide-react";

export default function Transactions() {
	return (
		<div className='space-y-6'>
			<div className='flex justify-between items-center'>
				<h1 className='text-2xl font-bold'>Global Transactions</h1>
				<div className='flex gap-2'>
					<input
						type='date'
						className='bg-slate-900 border border-white/5 rounded-lg px-3 py-2 text-sm outline-none'
					/>
					<button className='bg-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-500 transition'>
						Export Audit
					</button>
				</div>
			</div>

			<div className='bg-slate-900 border border-white/5 rounded-2xl overflow-hidden'>
				<table className='w-full text-left text-sm'>
					<thead className='bg-slate-800/50 text-slate-400'>
						<tr>
							<th className='p-4'>Reference</th>
							<th className='p-4'>Type</th>
							<th className='p-4'>Amount</th>
							<th className='p-4'>Status</th>
							<th className='p-4 text-right'>Action</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-white/5'>
						{[1, 2, 3].map((i) => (
							<tr key={i} className='hover:bg-white/[0.01]'>
								<td className='p-4 font-mono text-xs text-slate-400'>
									FTX-8829-00{i}
								</td>
								<td className='p-4'>
									<div className='flex items-center gap-2'>
										{i % 2 === 0 ? (
											<ArrowUpRight size={14} className='text-red-400' />
										) : (
											<ArrowDownLeft size={14} className='text-emerald-400' />
										)}
										<span>{i % 2 === 0 ? "Withdrawal" : "Deposit"}</span>
									</div>
								</td>
								<td className='p-4 font-bold text-white'>₦{i * 15000},000</td>
								<td className='p-4'>
									<span className='bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-[10px] font-bold'>
										SUCCESS
									</span>
								</td>
								<td className='p-4 text-right'>
									<button className='text-slate-400 hover:text-orange-400 flex items-center gap-1 ml-auto text-xs'>
										<RefreshCcw size={12} /> Reverse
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
