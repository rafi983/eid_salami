'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send as SendIcon, CheckCircle, ChevronDown, CreditCard, Banknote } from 'lucide-react';
import Link from 'next/link';
import { useTransactions } from '@/context/TransactionContext';

// Keep existing ENVELOPES config but we will restyle the selection UI
const ENVELOPES = [
	{ id: 'gold', name: 'Royal Gold', color: 'bg-[#FFD700]', accent: 'border-[#FFFDD0]' },
	{ id: 'classic', name: 'Classic Green', color: 'bg-[#047857]', accent: 'border-[#FFD700]' },
	{ id: 'modern', name: 'Modern Cream', color: 'bg-[#FFFDD0]', accent: 'border-[#047857]', text: 'text-[#047857]' },
];

export default function SendSalami() {
	const [step, setStep] = useState(1);
	const [amount, setAmount] = useState('');
	const [recipient, setRecipient] = useState('');
	const [message, setMessage] = useState('');
	const [selectedEnvelope, setSelectedEnvelope] = useState(ENVELOPES[0]);
    const [selectedPayment, setSelectedPayment] = useState<'bkash' | 'nagad' | 'card' | 'balance'>('balance');
    const [pin, setPin] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
	const { addTransaction, balance } = useTransactions();

	const handleSend = () => {
        setIsProcessing(true);
        setTimeout(() => {
            addTransaction({
                type: 'send',
                to: recipient,
                amount: Number(amount),
                message: message,
            });
            setIsProcessing(false);
            setStep(4);
        }, 2000);
	};

	return (
		<div className="min-h-screen p-6 pb-32 relative bg-[url('/noise.png')]">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black pointer-events-none opacity-80"></div>

			<header className="mb-8 flex items-center gap-4 relative z-10">
				<Link href="/dashboard" className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition backdrop-blur-md">
					<ArrowLeft className="w-5 h-5 text-amber-400" />
				</Link>
				<h1 className="text-2xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Send Eidi</h1>
			</header>

			<AnimatePresence mode="wait">
				{step === 1 && (
					<motion.div
						key="step1"
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						className="space-y-6 relative z-10"
					>
						{/* Amount Input */}
						<div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
							<label className="block text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">Amount (৳)</label>
							<input
								type="number"
								value={amount}
								onChange={(e) => setAmount(e.target.value)}
								placeholder="500"
								className="w-full bg-transparent text-5xl font-bold text-white placeholder-white/20 outline-none transition-colors border-b border-white/10 focus:border-amber-500 pb-2 font-mono"
							/>
						</div>

						{/* Recipient Input */}
						<div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
							<label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Recipient Name</label>
							<input
								type="text"
								value={recipient}
								onChange={(e) => setRecipient(e.target.value)}
								placeholder="e.g. Little Zaid"
								className="w-full bg-transparent text-xl font-medium text-white placeholder-white/20 outline-none border-b border-white/10 focus:border-amber-500 transition-colors pb-2"
							/>
						</div>

						{/* Envelope Selection */}
						<div>
							<label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Choose Style</label>
							<div className="grid grid-cols-2 gap-4">
								{ENVELOPES.map((env) => (
									<div
										key={env.id}
										onClick={() => setSelectedEnvelope(env)}
										className={`relative aspect-[4/3] rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden group ${selectedEnvelope.id === env.id ? 'ring-2 ring-amber-500 shadow-xl shadow-amber-500/20 scale-[1.02]' : 'opacity-80 hover:opacity-100 hover:scale-[1.02]'}`}
									>
                                        <div className={`absolute inset-0 ${env.color} transition-all duration-300`}></div>
                                        <div className={`absolute inset-0 border-[6px] ${env.accent} opacity-20`}></div>
                                        
                                        {/* Envelope Flap Design */}
                                        <div className="absolute top-0 left-0 right-0 h-1/2 bg-black/10 origin-top transform skew-y-6 scale-[1.2] opacity-20"></div>

										<div className={`absolute bottom-3 left-3 right-3 bg-black/20 backdrop-blur-md rounded-xl p-3 flex justify-between items-center`}>
											<span className={`text-[10px] font-bold uppercase tracking-wider ${env.text || 'text-[#FFFDD0]'}`}>{env.name}</span>
                                            {selectedEnvelope.id === env.id && <div className="w-2 h-2 rounded-full bg-amber-500"></div>}
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Message */}
						<div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
							<label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Personal Note</label>
							<textarea
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								placeholder="Eid Mubarak! Enjoy..."
								rows={2}
								className="w-full bg-transparent text-base text-white placeholder-white/20 outline-none resize-none"
							/>
						</div>

						<button
							onClick={() => setStep(2)}
							disabled={!amount || !recipient}
							className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2 mt-4"
						>
							Preview Envelope <ChevronDown className="w-5 h-5" />
						</button>
					</motion.div>
				)}

				{step === 2 && (
					<motion.div
						key="step2"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 1.1 }}
						className="flex flex-col items-center justify-center py-10 relative z-10"
					>
						<div className={`w-72 h-44 ${selectedEnvelope.color} rounded-lg shadow-2xl shadow-amber-500/10 relative mb-10 transform rotate-1 border-4 ${selectedEnvelope.accent}`}>
							<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4">
								<p className={`font-serif text-sm opacity-80 ${selectedEnvelope.text || 'text-[#FFFDD0]'}`}>Specially for</p>
								<h2 className={`font-serif text-3xl font-bold ${selectedEnvelope.text || 'text-[#FFFDD0]'} truncate mt-1`}>{recipient}</h2>
							</div>
							<div className="absolute top-4 right-4 w-12 h-12 border-2 border-dashed border-white/30 rounded-full flex items-center justify-center opacity-50">
								<span className="text-[10px] font-bold rotate-12">STAMP</span>
							</div>
						</div>

						<div className="text-center mb-10 space-y-2">
							<p className="text-gray-400 text-sm uppercase tracking-widest">Amount</p>
							<h1 className="text-5xl font-bold text-white tracking-tight">৳ {amount}</h1>
							<p className="text-gray-400 text-sm italic mt-2">&quot;{message}&quot;</p>
						</div>

						<div className="w-full space-y-3">
							<button
								onClick={() => setStep(3)}
								className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/20 transition-all flex justify-center items-center gap-2"
							>
								Proceed to Pay <ChevronDown className="w-5 h-5" />
							</button>
							<button
								onClick={() => setStep(1)}
								className="w-full text-gray-400 py-3 text-sm hover:text-white transition"
							>
								Edit Details
							</button>
						</div>
					</motion.div>
				)}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6 pt-4 relative z-10"
                    >
                         <div className="text-center mb-8">
                            <h2 className="text-xl font-bold text-white mb-1">Select Payment Method</h2>
                            <p className="text-gray-400 text-sm">How would you like to pay ৳{amount}?</p>
                         </div>

                         {/* Payment Options */}
                         <div className="space-y-3">
                            <div 
                                onClick={() => setSelectedPayment('balance')}
                                className={`p-4 rounded-2xl border flex items-center gap-4 cursor-pointer transition-all ${selectedPayment === 'balance' ? 'bg-amber-500/10 border-amber-500 ring-1 ring-amber-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                            >
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg">
                                    <Banknote className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-200">Salami Balance</p>
                                    <p className="text-xs text-emerald-400">Available: ৳{balance.toLocaleString()}</p>
                                </div>
                                {selectedPayment === 'balance' && (
                                    <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                                        <div className="w-2 h-2 bg-black rounded-full" />
                                    </div>
                                )}
                            </div>

                            <div 
                                onClick={() => setSelectedPayment('bkash')}
                                className={`p-4 rounded-2xl border flex items-center gap-4 cursor-pointer transition-all ${selectedPayment === 'bkash' ? 'bg-[#E2136E]/10 border-[#E2136E]' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                            >
                                <div className="w-10 h-10 rounded-full bg-[#E2136E] flex items-center justify-center text-white font-bold text-[10px] shadow-lg">bkash</div>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-200">bKash</p>
                                    <p className="text-xs text-gray-500">Personal Account</p>
                                </div>
                                {selectedPayment === 'bkash' && <div className="w-5 h-5 border-4 border-[#E2136E] rounded-full" />}
                            </div>

                            <div 
                                onClick={() => setSelectedPayment('nagad')}
                                className={`p-4 rounded-2xl border flex items-center gap-4 cursor-pointer transition-all ${selectedPayment === 'nagad' ? 'bg-[#F7931E]/10 border-[#F7931E]' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                            >
                                <div className="w-10 h-10 rounded-full bg-[#F7931E] flex items-center justify-center text-white font-bold text-[10px] shadow-lg">Nagad</div>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-200">Nagad</p>
                                    <p className="text-xs text-gray-500">Personal Account</p>
                                </div>
                                {selectedPayment === 'nagad' && <div className="w-5 h-5 border-4 border-[#F7931E] rounded-full" />}
                            </div>
                            
                            <div 
                                onClick={() => setSelectedPayment('card')}
                                className={`p-4 rounded-2xl border flex items-center gap-4 cursor-pointer transition-all ${selectedPayment === 'card' ? 'bg-[#1A1F71]/20 border-[#1A1F71]' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                            >
                                <div className="w-10 h-10 rounded-full bg-[#1A1F71] flex items-center justify-center shadow-lg">
                                    <CreditCard className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-200">Visa / Mastercard</p>
                                    <p className="text-xs text-gray-500">**** 4242</p>
                                </div>
                                {selectedPayment === 'card' && <div className="w-5 h-5 border-4 border-[#1A1F71] rounded-full" />}
                            </div>
                         </div>

                         {/* PIN Input Simulation */}
                         <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mt-6 backdrop-blur-xl">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">Confirm with PIN</label>
                            <input 
                                type="password" 
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                                maxLength={5}
                                placeholder="•••••"
                                className="w-full bg-transparent text-center text-3xl font-bold text-white tracking-[1em] placeholder-white/10 outline-none transition-colors border-b border-white/10 focus:border-amber-500 pb-2"
                            />
                        </div>

                        <div className="w-full space-y-3 pt-2">
							<button
								onClick={handleSend}
                                disabled={!pin || pin.length < 4 || isProcessing}
                                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2"
							>
								{isProcessing ? 'Processing...' : (
                                    <> <SendIcon className="w-5 h-5" /> Pay ৳{amount} </>
                                )}
							</button>
                            <button
								onClick={() => setStep(2)}
                                disabled={isProcessing}
								className="w-full text-gray-500 py-3 text-sm hover:text-white transition"
							>
								Back to Review
							</button>
                        </div>
                    </motion.div>
                )}

				{step === 4 && (
					<motion.div
						key="step4"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="flex flex-col items-center justify-center py-20 text-center relative z-10"
					>
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1, rotate: 360 }}
							transition={{ type: "spring", duration: 0.8 }}
							className="w-24 h-24 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-amber-500/30"
						>
							<CheckCircle className="w-12 h-12 text-black" />
						</motion.div>
						<h2 className="text-3xl font-bold text-white mb-2">Sent Successfully!</h2>
						<p className="text-gray-400 mb-10 max-w-xs mx-auto">Your Salami of ৳{amount} has been instantaneously transferred to {recipient}.</p>

						<Link href="/dashboard" className="w-full max-w-xs bg-white/10 hover:bg-white/15 border border-white/10 py-4 rounded-xl font-bold text-white transition text-center block mx-auto">
							Return Home
						</Link>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
