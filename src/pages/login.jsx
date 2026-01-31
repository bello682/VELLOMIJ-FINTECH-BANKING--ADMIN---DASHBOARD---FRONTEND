import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function Login() {
	const [showPassword, setShowPassword] = useState(false);
	const [formData, setFormData] = useState({ email: "", password: "" });

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Admin Login Attempt:", formData);
		// Tomorrow we connect this to your /api/auth/login endpoint
	};

	return (
		<div className='min-h-screen bg-slate-950 flex items-center justify-center p-4'>
			{/* Background Glows */}
			<div className='fixed top-0 left-0 w-full h-full overflow-hidden -z-10'>
				<div className='absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full' />
				<div className='absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full' />
			</div>

			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				className='max-w-[1000px] w-full bg-slate-900 border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row shadow-emerald-500/5'>
				{/* LEFT SIDE: Branding */}
				<div className='md:w-1/2 bg-gradient-to-br from-slate-800 to-slate-900 p-12 flex flex-col justify-between border-r border-white/5'>
					<div>
						<div className='flex items-center gap-3 mb-8'>
							<div className='w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20'>
								<ShieldCheck className='text-slate-900' size={24} />
							</div>
							<span className='text-2xl font-bold text-white tracking-tight'>
								Fintech<span className='text-emerald-400'>HQ</span>
							</span>
						</div>
						<h2 className='text-4xl font-bold text-white leading-tight mb-4'>
							Secure Admin <br />{" "}
							<span className='text-slate-500'>Terminal Access</span>
						</h2>
						<p className='text-slate-400 text-lg'>
							Monitor global transactions, manage compliance, and oversee
							banking operations in real-time.
						</p>
					</div>

					<div className='hidden md:block'>
						<div className='flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm'>
							<div className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
							<p className='text-xs text-slate-300 font-medium uppercase tracking-widest'>
								System Status: Fully Operational
							</p>
						</div>
					</div>
				</div>

				{/* RIGHT SIDE: Form */}
				<div className='md:w-1/2 p-12 flex flex-col justify-center bg-slate-900'>
					<div className='mb-8'>
						<h3 className='text-2xl font-bold text-white mb-2'>Welcome Back</h3>
						<p className='text-slate-500'>
							Enter your credentials to access the vault.
						</p>
					</div>

					<form onSubmit={handleSubmit} className='space-y-6'>
						<div className='space-y-2'>
							<label className='text-sm font-medium text-slate-300'>
								Work Email
							</label>
							<div className='relative group'>
								<Mail
									className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors'
									size={18}
								/>
								<input
									type='email'
									required
									placeholder='admin@fintechhq.com'
									className='w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white'
									onChange={(e) =>
										setFormData({ ...formData, email: e.target.value })
									}
								/>
							</div>
						</div>

						<div className='space-y-2'>
							<div className='flex justify-between items-center'>
								<label className='text-sm font-medium text-slate-300'>
									Master Password
								</label>
								<a
									href='#'
									className='text-xs text-emerald-400 hover:text-emerald-300 transition-colors'>
									Forgot Access?
								</a>
							</div>
							<div className='relative group'>
								<Lock
									className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors'
									size={18}
								/>
								<input
									type={showPassword ? "text" : "password"}
									required
									placeholder='••••••••••••'
									className='w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white'
									onChange={(e) =>
										setFormData({ ...formData, password: e.target.value })
									}
								/>
								<button
									type='button'
									onClick={() => setShowPassword(!showPassword)}
									className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors'>
									{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
								</button>
							</div>
						</div>

						<button
							type='submit'
							className='w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2'>
							Authorize Access
						</button>
					</form>

					<p className='mt-8 text-center text-xs text-slate-600'>
						Protected by hardware-level encryption and 256-bit SSL. <br />
						Unauthorized access attempts are logged and reported.
					</p>
				</div>
			</motion.div>
		</div>
	);
}
