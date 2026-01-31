import { Bell, Search } from "lucide-react";

export default function Topbar() {
	return (
		<header className='h-16 border-b border-slate-800 flex items-center justify-between px-4 md:px-6'>
			<div className='flex items-center gap-2 bg-slate-900 px-3 py-2 rounded-lg'>
				<Search size={16} />
				<input
					className='bg-transparent outline-none text-sm'
					placeholder='Search customers, txns...'
				/>
			</div>

			<div className='flex items-center gap-4'>
				<Bell />
				<div className='w-8 h-8 rounded-full bg-emerald-500' />
			</div>
		</header>
	);
}
