// export default function Customers() {
// 	return (
// 		<div className='space-y-4'>
// 			<h1 className='text-2xl font-bold'>Customers</h1>
// 			<div className='bg-slate-900 border border-slate-800 rounded-xl p-6'>
// 				Customer list, KYC status, account controls, risk flags.
// 			</div>
// 		</div>
// 	);
// }

import {
	Search,
	Filter,
	MoreHorizontal,
	UserCheck,
	ShieldAlert,
} from "lucide-react";

export default function Customers() {
	return (
		<div className='space-y-6'>
			<div className='flex justify-between items-center'>
				<h1 className='text-2xl font-bold'>Customer Management</h1>
				<div className='flex gap-2'>
					<button className='bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-700 transition'>
						Export CSV
					</button>
					<button className='bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-emerald-500 transition'>
						Add User
					</button>
				</div>
			</div>

			<div className='bg-slate-900 border border-white/5 rounded-2xl overflow-hidden'>
				<div className='p-4 border-b border-white/5 flex gap-4'>
					<div className='flex-1 bg-slate-950 px-4 py-2 rounded-xl flex items-center gap-2 border border-white/5'>
						<Search size={18} className='text-slate-500' />
						<input
							className='bg-transparent outline-none w-full text-sm'
							placeholder='Search by name, email, or account number...'
						/>
					</div>
					<button className='bg-slate-800 p-2 rounded-xl text-slate-400 hover:text-white'>
						<Filter size={20} />
					</button>
				</div>

				<table className='w-full text-sm text-left'>
					<thead className='bg-slate-800/50 text-slate-400'>
						<tr>
							<th className='p-4 font-medium'>Customer</th>
							<th className='p-4 font-medium'>Account Info</th>
							<th className='p-4 font-medium'>KYC Status</th>
							<th className='p-4 font-medium'>Risk Level</th>
							<th className='p-4 text-right'>Actions</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-white/5'>
						{[1, 2, 3, 4, 5].map((u) => (
							<tr key={u} className='hover:bg-white/[0.02] transition-colors'>
								<td className='p-4'>
									<div className='flex items-center gap-3'>
										<div className='w-10 h-10 rounded-full bg-slate-800 border border-white/10' />
										<div>
											<p className='font-bold text-white'>Bello Olamiji</p>
											<p className='text-xs text-slate-500 font-mono'>
												ID: 88210493
											</p>
										</div>
									</div>
								</td>
								<td className='p-4'>
									<p className='text-white'>0123456789</p>
									<p className='text-xs text-slate-500 font-mono'>
										₦1,240,000.00
									</p>
								</td>
								<td className='p-4'>
									<span
										className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
											u % 2 === 0
												? "bg-emerald-500/10 text-emerald-400"
												: "bg-orange-500/10 text-orange-400"
										}`}>
										{u % 2 === 0 ? "Verified" : "Pending"}
									</span>
								</td>
								<td className='p-4'>
									<div className='flex items-center gap-1 text-emerald-400'>
										<div className='w-2 h-2 rounded-full bg-emerald-400' />
										<span className='text-xs'>Low Risk</span>
									</div>
								</td>
								<td className='p-4 text-right'>
									<button className='p-2 hover:bg-slate-800 rounded-lg text-slate-400'>
										<MoreHorizontal size={18} />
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
