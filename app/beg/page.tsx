'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Share2, Smile, Frown, Meh, ArrowLeft, CreditCard, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AskSalami() {
  const [level, setLevel] = useState(1); // 1 = Polite, 2 = Casual, 3 = Desperate
  const [copied, setCopied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'default' | 'bkash' | 'nagad' | 'card'>('default');

  const getMessage = () => {
    if (level === 1) return "Eid Mubarak! Wishing you joy and blessings. (Eidi accepted here 👇)";
    if (level === 2) return "Hey! Don't forget my Eidi this year! QR below.";
    if (level === 3) return "BROKE STUDENT NEEDS SALAMI. PLS HELP. 😭💸";
    return "";
  };

  const getQrColor = () => {
    if (paymentMethod === 'bkash') return 'bg-[#E2136E]/20 border-[#E2136E]'; 
    if (paymentMethod === 'nagad') return 'bg-[#F7931E]/20 border-[#F7931E]'; 
    if (paymentMethod === 'card') return 'bg-[#1A1F71]/30 border-[#1A1F71]';  
    return 'bg-amber-500/10 border-amber-500/50'; // Default
  };
  
  const getQrTextColor = () => {
    if (paymentMethod === 'bkash') return 'text-[#E2136E]';
    if (paymentMethod === 'nagad') return 'text-[#F7931E]';
    if (paymentMethod === 'card') return 'text-indigo-400';
    return 'text-amber-400';
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(`${getMessage()} https://salami.app/pay/ahmed123`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 pb-32 min-h-screen flex flex-col items-center relative bg-[url('/noise.png')]">
       {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black pointer-events-none opacity-80"></div>

      <header className="mb-8 w-full flex items-center gap-4 relative z-10">
        <Link href="/dashboard" className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition backdrop-blur-md">
            <ArrowLeft className="w-5 h-5 text-amber-400" />
        </Link>
        <h1 className="text-2xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Request Eidi</h1>
      </header>
      
      {/* Payment Method Selector */}
      <div className="w-full mb-8 relative z-10">
         <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">Receive via</p>
         <div className="flex justify-center gap-4">
            <button 
                onClick={() => setPaymentMethod('bkash')}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all hover:scale-105 border ${paymentMethod === 'bkash' ? 'bg-[#E2136E] border-[#E2136E] shadow-lg shadow-[#E2136E]/20 scale-110' : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'}`}
                title="bkash"
            >
                <span className="text-white font-bold text-[10px]">bKash</span>
            </button>
            <button 
                onClick={() => setPaymentMethod('nagad')}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all hover:scale-105 border ${paymentMethod === 'nagad' ? 'bg-[#F7931E] border-[#F7931E] shadow-lg shadow-[#F7931E]/20 scale-110' : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'}`}
                title="Nagad"
            >
                 <span className="text-white font-bold text-[10px]">Nagad</span>
            </button>
            <button 
                onClick={() => setPaymentMethod('card')}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all hover:scale-105 border ${paymentMethod === 'card' ? 'bg-[#1A1F71] border-[#1A1F71] shadow-lg shadow-[#1A1F71]/20 scale-110' : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'}`}
                title="Card"
            >
                 <CreditCard className="w-6 h-6 text-white" />
            </button>
         </div>
      </div>

      <motion.div 
        layout
        className={`w-full bg-white/5 p-8 rounded-[2rem] border border-white/10 mb-8 text-center transition-colors duration-500 backdrop-blur-xl relative z-10 overflow-hidden shadow-2xl`}
      >
         <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <motion.div 
            layoutId="qrCode"
            className={`w-52 h-52 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-500 border-2 ${getQrColor()}`}
        >
             {/* Mock QR Code Pattern */}
             <div className="relative w-44 h-44 bg-white/5 p-3 rounded-2xl flex flex-col items-center justify-center border border-white/5">
                <div className={`absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 ${getQrTextColor()} rounded-tl-lg`} />
                <div className={`absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 ${getQrTextColor()} rounded-tr-lg`} />
                <div className={`absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 ${getQrTextColor()} rounded-bl-lg`} />
                <div className={`absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 ${getQrTextColor()} rounded-br-lg`} />
                
                <p className={`font-mono text-xl font-bold tracking-[0.2em] ${getQrTextColor()}`}>SCAN ME</p>
                <p className={`text-[10px] mt-2 opacity-60 uppercase tracking-wider text-gray-400`}>
                    {paymentMethod === 'default' ? 'Salami Pay' : 
                     paymentMethod === 'bkash' ? 'bKash Pay' :
                     paymentMethod === 'nagad' ? 'Nagad Pay' : 'Card Accept'}
                </p>
             </div>
        </motion.div>
        
        <div className="flex items-center justify-center gap-2 mb-2">
            <p className="font-mono text-amber-400 text-sm tracking-wider">@ahmed_salami</p>
            {paymentMethod !== 'default' && (
                <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                    <CheckCircleIcon className="w-3 h-3 text-white" />
                </div>
            )}
        </div>
        <p className="text-xs text-gray-500">Scan to pay instantly</p>
      </motion.div>

      <div className="w-full mb-8 relative z-10">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">Urgency Level</label>
        <div className="flex justify-between bg-white/5 p-1.5 rounded-full relative border border-white/10 backdrop-blur-md">
            <motion.div 
                layoutId="levelIndicator"
                className="absolute top-1.5 bottom-1.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-lg shadow-amber-500/20"
                style={{ 
                    left: level === 1 ? '6px' : level === 2 ? '33.3%' : '66.6%',
                    width: '32%'
                }}
            />
            
            <button onClick={() => setLevel(1)} className={`flex-1 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition relative z-10 flex justify-center gap-1.5 ${level === 1 ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                <Smile className="w-4 h-4" /> Polite
            </button>
            <button onClick={() => setLevel(2)} className={`flex-1 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition relative z-10 flex justify-center gap-1.5 ${level === 2 ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                <Meh className="w-4 h-4" /> Casual
            </button>
            <button onClick={() => setLevel(3)} className={`flex-1 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition relative z-10 flex justify-center gap-1.5 ${level === 3 ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                <Frown className="w-4 h-4" /> Urgent
            </button>
        </div>
      </div>

      <motion.div 
        key={level}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-white/5 p-4 rounded-xl mb-6 relative z-10 border border-white/5"
      >
        <p className="text-gray-300 italic font-serif text-center text-sm">&quot;{getMessage()}&quot;</p>
      </motion.div>
      
      <div className="w-full flex gap-3 relative z-10">
        <button 
            onClick={handleCopy}
            className="flex-1 bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition shadow-lg shadow-white/10"
        >
            {copied ? (
                <> <span className="text-emerald-600">Copied!</span> </>
            ) : (
                <> <Copy className="w-5 h-5" /> Copy Link </>
            )}
        </button>
        <Link href="/pay/ahmed" className="bg-white/10 text-white border border-white/10 p-4 rounded-xl hover:bg-white/20 transition flex items-center justify-center backdrop-blur-md">
            <ExternalLink className="w-6 h-6" />
        </Link>
        <button className="bg-white/10 text-white border border-white/10 p-4 rounded-xl hover:bg-white/20 transition backdrop-blur-md">
            <Share2 className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="m9 11 3 3L22 4" />
      </svg>
    )
  }
