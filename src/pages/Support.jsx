import { MessageSquare, Clock, CheckCircle2 } from "lucide-react";

export default function Support() {
	const tickets = [
		{
			id: "TK-992",
			user: "Bello Olamiji",
			subject: "Failed Transfer",
			status: "Open",
			time: "10m ago",
		},
		{
			id: "TK-981",
			user: "John Doe",
			subject: "KYC Verification delay",
			status: "Resolved",
			time: "2h ago",
		},
	];

	return (
		<div className='space-y-6'>
			<h1 className='text-2xl font-bold'>Support Hub</h1>
			<div className='grid grid-cols-1 gap-4'>
				{tickets.map((ticket) => (
					<div
						key={ticket.id}
						className='bg-slate-900 border border-white/5 p-5 rounded-2xl flex items-center justify-between hover:border-emerald-500/30 transition'>
						<div className='flex items-center gap-4'>
							<div
								className={`p-3 rounded-full ${
									ticket.status === "Open"
										? "bg-orange-500/10 text-orange-400"
										: "bg-emerald-500/10 text-emerald-400"
								}`}>
								<MessageSquare size={20} />
							</div>
							<div>
								<p className='font-bold text-white'>{ticket.subject}</p>
								<p className='text-xs text-slate-500'>
									From: {ticket.user} • {ticket.id}
								</p>
							</div>
						</div>
						<div className='flex items-center gap-6'>
							<div className='text-right'>
								<p
									className={`text-xs font-bold uppercase ${
										ticket.status === "Open"
											? "text-orange-400"
											: "text-emerald-400"
									}`}>
									{ticket.status}
								</p>
								<p className='text-[10px] text-slate-500'>{ticket.time}</p>
							</div>
							<button className='bg-slate-800 px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition'>
								View Chat
							</button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
