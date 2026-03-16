'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Share, Download } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function OpenEnvelope() {
  const { id } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Mock data based on ID
  const amount = 500;
  const sender = "Uncle Rafiq";
  const message = "Eid Mubarak! Have fun!";

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => setShowContent(true), 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#004d40] relative overflow-hidden">
        {/* Confetti/Sparkles when opened */}
        {showContent && (
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 1, y: 0, x: Math.random() * 300 - 150 }}
                        animate={{ opacity: 0, y: 500 }}
                        transition={{ duration: 2, delay: Math.random() * 0.5 }}
                        className="absolute top-0 left-1/2 w-2 h-2 bg-[#FFD700] rounded-full"
                    />
                ))}
            </div>
        )}

      {!showContent ? (
        <div className="cursor-pointer group" onClick={handleOpen}>
            <motion.div 
                animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 20 }}
                transition={{ duration: 0.8 }}
                className="relative w-80 h-48 bg-[#047857] rounded-b-lg shadow-2xl flex items-center justify-center border-t-8 border-[#FFD700] origin-top"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Envelope Flap */}
                 <motion.div 
                    initial={{ rotateX: 0 }}
                    animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="absolute top-0 left-0 w-full h-1/2 bg-[#059669] origin-top clip-path-polygon-[0%_0%,_50%_100%,_100%_0%] z-30 shadow-md" 
                    style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
                 />
                 
                 <div className="text-center z-10 pt-10">
                    <p className="text-[#FFFDD0]/60 text-xs font-serif uppercase tracking-widest mb-1">From</p>
                    <h2 className="text-[#FFD700] text-xl font-bold font-serif">{sender}</h2>
                    <p className="text-[#FFFDD0]/40 text-[10px] mt-4 animate-pulse">Tap to Open</p>
                 </div>
            </motion.div>
        </div>
      ) : (
        <motion.div 
            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="bg-[#FFFDD0] w-full max-w-sm p-8 rounded-lg shadow-2xl text-center relative border-4 border-[#FFD700] m-4"
        >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg border-4 border-[#FFFDD0]">
                <span className="font-bold text-[#004d40]">Eid</span>
            </div>

            <h1 className="text-4xl font-bold text-[#047857] mt-6 mb-2">৳ {amount}</h1>
            <p className="text-[#047857]/60 italic mb-8">"{message}"</p>
            
            <div className="flex gap-2 justify-center">
                 <Link href="/dashboard" className="bg-[#047857] text-[#FFFDD0] px-6 py-3 rounded-full font-bold shadow-lg hover:bg-[#065f46] transition flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Collect
                 </Link>
                 <button className="bg-[#FFD700] text-[#047857] p-3 rounded-full font-bold shadow-lg hover:bg-[#ffe066] transition">
                    <Share className="w-5 h-5" />
                 </button>
            </div>
        </motion.div>
      )}
    </div>
  );
}

