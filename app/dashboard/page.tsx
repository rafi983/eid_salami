'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownLeft, Wallet, Bell, Sparkles, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useTransactions } from '@/context/TransactionContext';

export default function Dashboard() {
  const { transactions, balance } = useTransactions();

  return (
    <div className="p-6 pb-32 min-h-screen bg-[url('/noise.png')]">
      {/* Header */}
      <header className="flex justify-between items-center mb-8 pt-4">
        <div className="space-y-1">
           <p className="text-sm font-light text-gray-400">Welcome Back,</p>
           <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">Ahmed</h1>
        </div>
        <div className="relative group">
            <div className="absolute inset-0 bg-amber-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative bg-white/5 border border-white/10 p-3 rounded-full cursor-pointer hover:bg-white/10 transition">
                <Bell className="w-5 h-5 text-amber-400" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-black"></span>
            </div>
        </div>
      </header>

      {/* Main Balance Card - Glassmorphism */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative mb-10 group"
      >
         <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-purple-600 rounded-[2rem] blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
         <div className="relative bg-[#0F0F1A]/80 backdrop-blur-xl border border-white/10 p-8 rounded-[1.8rem] shadow-2xl overflow-hidden">
             
             {/* Abstract Background Shapes */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
             
             <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-amber-500/10 rounded-lg">
                    <Wallet className="w-4 h-4 text-amber-400" />
                </div>
                <span className="text-gray-400 text-sm font-medium tracking-wide">Total Balance</span>
             </div>
             
             <div className="flex items-baseline gap-1 mb-8">
                <span className="text-2xl font-light text-gray-400">৳</span>
                <h2 className="text-5xl font-bold text-white tracking-tight">{balance.toLocaleString()}</h2>
             </div>
             
             <div className="flex gap-4">
                <Link href="/beg" className="flex-1 group/btn relative overflow-hidden bg-white/5 hover:bg-white/10 border border-white/10 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all">
                    <ArrowDownLeft className="w-4 h-4 text-purple-400 group-hover/btn:scale-110 transition-transform" /> 
                    <span className="text-sm font-medium text-gray-200">Request</span>
                </Link>
                <Link href="/send" className="flex-1 group/btn relative overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-900/20 transition-all">
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                    <ArrowUpRight className="w-4 h-4 text-black font-bold group-hover/btn:rotate-45 transition-transform" /> 
                    <span className="text-sm font-bold text-black relative z-10">Send Eidi</span>
                </Link>
             </div>
         </div>
      </motion.div>

      {/* Transactions Section */}
      <div>
        <div className="flex justify-between items-end mb-6">
            <h3 className="font-bold text-lg text-gray-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Recent Activity
            </h3>
            <Link href="#" className="text-xs text-purple-400 hover:text-purple-300 transition">View All</Link>
        </div>
        
        <div className="space-y-3">
            {transactions.map((tx, i) => (
                <motion.div 
                    key={tx.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="group bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 p-4 rounded-2xl flex items-center justify-between transition-all hover:border-white/10 hover:shadow-lg hover:shadow-amber-500/5 cursor-pointer"
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                            tx.type === 'receive' 
                            ? 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20' 
                            : 'bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20'
                        }`}>
                            {tx.type === 'receive' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                        </div>
                        <div>
                            <p className="font-bold text-gray-200 text-sm mb-0.5">{tx.from || tx.to}</p>
                            <p className="text-xs text-gray-500 truncate max-w-[140px]">{tx.message}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className={`font-bold font-mono ${tx.type === 'receive' ? 'text-emerald-400' : 'text-gray-300'}`}>
                            {tx.type === 'receive' ? '+' : '-'}৳{tx.amount}
                        </p>
                        <p className="text-[10px] text-gray-600 mt-1">{tx.date}</p>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
}
