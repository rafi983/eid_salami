'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Moon, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[url('/noise.png')] relative overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black pointer-events-none"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10 relative px-6 mt-[-10vh]"
      >
        <div className="flex justify-center mb-6 relative">
            <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full"></div>
            <Moon className="w-16 h-16 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)] relative z-10" strokeWidth={1.5} />
            <Star className="w-6 h-6 text-white absolute top-0 right-10 animate-pulse" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-3 font-serif bg-gradient-to-b from-white via-gray-200 to-gray-500 bg-clip-text text-transparent drop-shadow-sm">
          Eid Salami
        </h1>
        <p className="text-base md:text-lg text-gray-400 mb-8 font-light tracking-wide max-w-sm mx-auto leading-relaxed">
          The modern tradition. Send, receive, and celebrate with digital Eidi envelopes.
        </p>
        
        <Link href="/dashboard" className="group relative inline-flex items-center gap-3 px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/10 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(251,191,36,0.2)]">
          <span className="font-medium text-amber-400 group-hover:text-amber-300">Start Collecting</span>
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-black group-hover:rotate-[-45deg] transition-transform duration-300">
             <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </motion.div>

      <div className="absolute bottom-10 flex gap-4 opacity-30">
        <div className="w-1 h-12 bg-gradient-to-b from-transparent via-gray-600 to-transparent"></div>
        <div className="w-1 h-8 bg-gradient-to-b from-transparent via-gray-600 to-transparent mt-2"></div>
      </div>
    </div>
  );
}
