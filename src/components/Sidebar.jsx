// import { NavLink } from "react-router-dom";
// import {
// 	LayoutDashboard,
// 	Users,
// 	ArrowLeftRight,
// 	ShieldCheck,
// } from "lucide-react";

// const links = [
// 	{ name: "Dashboard", icon: LayoutDashboard, to: "/" },
// 	{ name: "Customers", icon: Users, to: "/customers" },
// 	{ name: "Transactions", icon: ArrowLeftRight, to: "/transactions" },
// 	{ name: "Compliance", icon: ShieldCheck, to: "/compliance" },
// ];

// export default function Sidebar() {
// 	return (
// 		<aside className='hidden md:flex w-64 bg-slate-900 border-r border-slate-800 flex-col'>
// 			<div className='p-5 text-xl font-bold text-emerald-400'>
// 				Fintech Admin
// 			</div>

// 			<nav className='flex-1 px-3 space-y-1'>
// 				{links.map(({ name, icon: Icon, to }) => (
// 					<NavLink
// 						key={name}
// 						to={to}
// 						className={({ isActive }) =>
// 							`flex items-center gap-3 px-4 py-3 rounded-lg transition
//                ${
// 									isActive
// 										? "bg-emerald-500/10 text-emerald-400"
// 										: "text-slate-300 hover:bg-slate-800 hover:text-white"
// 								}`
// 						}>
// 						<Icon size={18} />
// 						{name}
// 					</NavLink>
// 				))}
// 			</nav>
// 		</aside>
// 	);
// }

// import { NavLink } from "react-router-dom";
// import {
// 	LayoutDashboard,
// 	Users,
// 	ArrowLeftRight,
// 	ShieldCheck,
// 	Settings,
// 	LogOut,
// } from "lucide-react";

// const links = [
// 	{ name: "Overview", icon: LayoutDashboard, to: "/" },
// 	{ name: "Customers", icon: Users, to: "/customers" },
// 	{ name: "Transactions", icon: ArrowLeftRight, to: "/transactions" },
// 	{ name: "Compliance", icon: ShieldCheck, to: "/compliance" },
// ];

// export default function Sidebar() {
// 	return (
// 		<aside className='hidden md:flex w-68 bg-slate-900 border-r border-white/5 flex-col sticky top-0 h-screen'>
// 			<div className='p-6 flex items-center gap-3'>
// 				<div className='w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-slate-900'>
// 					F
// 				</div>
// 				<span className='text-xl font-bold tracking-tight text-white'>
// 					Fintech<span className='text-emerald-400'>HQ</span>
// 				</span>
// 			</div>

// 			<nav className='flex-1 px-4 space-y-1 mt-4'>
// 				{links.map(({ name, icon: Icon, to }) => (
// 					<NavLink
// 						key={name}
// 						to={to}
// 						className={({ isActive }) =>
// 							`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
//                ${
// 									isActive
// 										? "bg-emerald-500/10 text-emerald-400 shadow-[inset_0_0_12px_rgba(16,185,129,0.05)]"
// 										: "text-slate-400 hover:bg-slate-800 hover:text-white"
// 								}`
// 						}>
// 						<Icon
// 							size={20}
// 							className='transition-transform group-hover:scale-110'
// 						/>
// 						<span className='font-medium'>{name}</span>
// 					</NavLink>
// 				))}
// 			</nav>

// 			<div className='p-4 border-t border-white/5'>
// 				<div className='bg-slate-800/50 p-3 rounded-2xl flex items-center gap-3 mb-2'>
// 					<div className='w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 border-2 border-slate-900' />
// 					<div className='overflow-hidden text-ellipsis'>
// 						<p className='text-sm font-bold text-white truncate'>
// 							Adetayo Admin
// 						</p>
// 						<p className='text-xs text-slate-500 truncate'>Super Admin</p>
// 					</div>
// 				</div>
// 				<button className='w-full flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-red-400 transition-colors'>
// 					<LogOut size={18} />
// 					<span className='text-sm font-medium'>Logout</span>
// 				</button>
// 			</div>
// 		</aside>
// 	);
// }

import { NavLink } from "react-router-dom";
import {
	LayoutDashboard,
	Users,
	ArrowLeftRight,
	ShieldCheck,
	LifeBuoy,
	Settings,
	X,
} from "lucide-react";

const links = [
	{ name: "Overview", icon: LayoutDashboard, to: "/" },
	{ name: "Customers", icon: Users, to: "/customers" },
	{ name: "Transactions", icon: ArrowLeftRight, to: "/transactions" },
	{ name: "Compliance", icon: ShieldCheck, to: "/compliance" },
	{ name: "Support Hub", icon: LifeBuoy, to: "/support" }, // Added Support
];

export default function Sidebar({ isOpen, toggleSidebar }) {
	return (
		<>
			{/* Mobile Overlay */}
			{isOpen && (
				<div
					className='fixed inset-0 bg-black/60 z-40 md:hidden'
					onClick={toggleSidebar}
				/>
			)}

			<aside
				className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900 border-r border-white/5 flex flex-col transition-transform duration-300 ${
					isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
				}`}>
				<div className='p-6 flex items-center justify-between'>
					<div className='flex items-center gap-3'>
						<div className='w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-slate-900'>
							F
						</div>
						<span className='text-xl font-bold text-white'>
							Fintech<span className='text-emerald-400'>HQ</span>
						</span>
					</div>
					<button onClick={toggleSidebar} className='md:hidden text-slate-400'>
						<X />
					</button>
				</div>

				<nav className='flex-1 px-4 space-y-1 mt-4'>
					{links.map(({ name, icon: Icon, to }) => (
						<NavLink
							key={name}
							to={to}
							onClick={() => window.innerWidth < 768 && toggleSidebar()}
							className={({ isActive }) =>
								`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
									isActive
										? "bg-emerald-500/10 text-emerald-400"
										: "text-slate-400 hover:bg-slate-800"
								}`
							}>
							<Icon size={20} />
							<span className='font-medium'>{name}</span>
						</NavLink>
					))}
				</nav>
			</aside>
		</>
	);
}
