'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTransactions } from '@/context/TransactionContext';

export default function PaymentPage() {
  const { username } = useParams();
  const { addTransaction } = useTransactions();
  
  const [amount, setAmount] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Capitalize name for display
  const displayName = typeof username === 'string' 
    ? username.charAt(0).toUpperCase() + username.slice(1) 
    : 'User';

  const handlePay = () => {
    if (!amount) return;
    setIsProcessing(true);
    
    setTimeout(() => {
        // Add funds to current user's wallet (simulation)
        // In a real app, this would be authenticated user paying 'username'
        // For prototype: we're simulating someone paying YOU instantly.
        addTransaction({
            type: 'receive',
            from: sender || 'Anonymous Sender',
            amount: Number(amount),
            message: message || "Here's some Eidi for you!",
        });
        
        setIsProcessing(false);
        setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
     return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[url('/noise.png')] relative overflow-hidden text-center">
             <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black pointer-events-none opacity-90"></div>
             
             <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/20 relative z-10"
            >
                <CheckCircle className="w-12 h-12 text-black" />
            </motion.div>
            <h1 className="text-3xl font-bold text-white mb-2 relative z-10">Payment Sent!</h1>
            <p className="text-gray-400 mb-10 relative z-10">You sent <span className="text-emerald-400 font-bold">৳{amount}</span> to {displayName}.</p>
            <Link href="/dashboard" className="relative z-10 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-bold text-white transition backdrop-blur-md">
                Go to Dashboard
            </Link>
        </div>
     );
  }

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center bg-[url('/noise.png')] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black pointer-events-none opacity-90"></div>
        <div className="absolute top-0 w-full h-1/2 bg-amber-500/5 blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-sm relative z-10">
            {/* User Profile Header */}
            <div className="text-center mb-10">
                <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-4xl font-bold text-black mx-auto mb-4 border-4 border-black shadow-2xl shadow-amber-500/20 ring-4 ring-white/5">
                    {displayName.charAt(0)}
                </div>
                <h1 className="text-2xl font-bold text-white">Pay {displayName}</h1>
                <p className="text-sm text-gray-500 mt-1">@salami_{username}</p>
            </div>

            {/* Payment Card */}
            <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden group hover:border-white/20 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                
                <div className="space-y-8">
                    <div>
                         <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Enter Amount</label>
                         <div className="relative group-focus-within:scale-105 transition-transform duration-300">
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl font-light text-gray-500">৳</span>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full bg-transparent border-b border-white/10 py-2 pl-8 text-5xl font-bold text-white placeholder-white/10 outline-none focus:border-amber-500 transition-colors font-mono"
                                placeholder="0"
                                autoFocus
                            />
                         </div>
                    </div>
                   
                    <div className="space-y-4">
                        <div>
                            <input
                                type="text"
                                value={sender}
                                onChange={(e) => setSender(e.target.value)}
                                className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-amber-500 transition-colors"
                                placeholder="Your Name (Optional)"
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-amber-500 transition-colors"
                                placeholder="Add a note (Optional)"
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={handlePay}
                    disabled={!amount || isProcessing}
                    className="w-full mt-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 transform active:scale-95"
                >
                    {isProcessing ? (
                        <> <Loader2 className="w-5 h-5 animate-spin" /> Processing... </>
                    ) : (
                        `Send ৳${amount || '0'}`
                    )}
                </button>
            </div>
            
            <Link href="/dashboard" className="block text-center mt-8 text-xs font-bold text-gray-600 hover:text-white uppercase tracking-widest transition">
                Cancel Transaction
            </Link>
        </div>
    </div>
  );
}
