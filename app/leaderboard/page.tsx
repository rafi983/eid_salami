'use client';
import { motion } from 'framer-motion';
import { Trophy, Crown, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { clsx } from 'clsx';

const LEADERS = [
	{ rank: 1, name: 'Cousin Zara', amount: 15400, title: 'Salami Queen' },
	{ rank: 2, name: 'Ahmed', amount: 2540, title: 'Rising Star' }, // Current User
	{ rank: 3, name: 'Little Zaid', amount: 1200, title: 'Rookie' },
	{ rank: 4, name: 'Fatima', amount: 800, title: 'Baby Saving' },
	{ rank: 5, name: 'Omar', amount: 500, title: 'Just Started' },
];

export default function Leaderboard() {
	return (
		<div className="min-h-screen p-6 pb-24 relative">
			<header className="mb-8 flex items-center gap-4">
				<Link
					href="/dashboard"
					className="p-2 bg-[#FFFDD0]/10 rounded-full hover:bg-[#FFFDD0]/20 transition"
				>
					<ArrowLeft className="w-6 h-6 text-[#FFD700]" />
				</Link>
				<h1 className="text-2xl font-bold font-serif text-[#FFD700]">
					Top Collectors
				</h1>
			</header>

			<div className="bg-[#FFFDD0]/5 p-6 rounded-2xl border border-[#FFD700]/10 mb-8 flex items-center justify-between">
				<div className="flex items-center gap-4">
					<div className="w-12 h-12 bg-[#FFD700]/20 rounded-full flex items-center justify-center text-[#FFD700] font-bold text-xl">
						#2
					</div>
					<div>
						<p className="font-bold text-[#FFFDD0]">You (Ahmed)</p>
						<p className="text-xs opacity-60">৳ 2,540 Collected</p>
					</div>
				</div>
				<Trophy className="w-6 h-6 text-[#FFD700]" />
			</div>

			<div className="space-y-4">
				{LEADERS.map((user, index) => (
					<motion.div
						key={user.rank}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: index * 0.1 }}
						className={clsx(
							'p-4 rounded-xl flex items-center justify-between transition-all',
							user.rank === 1
								? 'bg-gradient-to-r from-[#FFD700]/20 to-[#FFD700]/5 border border-[#FFD700]/30'
								: 'bg-[#FFFDD0]/5'
						)}
					>
						<div className="flex items-center gap-4">
							<div
								className={clsx(
									'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
									user.rank === 1
										? 'bg-[#FFD700] text-[#004d40]'
										: user.rank === 2
										? 'bg-[#C0C0C0] text-[#004d40]'
										: user.rank === 3
										? 'bg-[#CD7F32] text-[#004d40]'
										: 'text-[#FFFDD0]/50'
								)}
							>
								{user.rank}
							</div>
							<div>
								<div className="flex items-center gap-2">
									<p className="font-bold text-[#FFFDD0]">{user.name}</p>
									{user.rank === 1 && (
										<Crown className="w-3 h-3 text-[#FFD700]" />
									)}
								</div>
								<p className="text-[10px] text-[#FFFDD0]/50 uppercase tracking-widest">
									{user.title}
								</p>
							</div>
						</div>
						<p className="font-mono font-bold text-[#FFD700]">
							৳{user.amount.toLocaleString()}
						</p>
					</motion.div>
				))}
			</div>
		</div>
	);
}
