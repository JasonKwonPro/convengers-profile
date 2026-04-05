"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center pt-12 pb-8 z-10 relative w-full"
    >
      <div className="relative w-28 h-28 mb-4">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0052FF] to-[#BC00FF] rounded-full blur-md opacity-70 animate-pulse"></div>
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/20 p-1 bg-black/50 backdrop-blur-md">
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-black overflow-hidden">
            <Image src="/profile.png" alt="권중우 프로필" fill className="object-cover" priority />
          </div>
        </div>
      </div>

      <motion.h1 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-3xl font-bold tracking-tight text-white mb-1"
      >
        권중우
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-white/60 font-medium tracking-wide text-sm mb-3"
      >
        CEO of Convengers
      </motion.p>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-white/80 text-center px-6 font-light text-[13px] leading-relaxed mb-5"
      >
        Building AI ecosystems that connect <br /> people, business, and cities.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-[#0052FF] tracking-wider uppercase mb-5 shadow-[0_0_15px_rgba(0,82,255,0.3)]"
      >
        AI · COMMUNITY · B2B
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="text-[#BC00FF] font-semibold text-[11px] tracking-widest uppercase opacity-90 text-center"
      >
        Save the Job. Save the Asset. Save the World.
      </motion.p>
    </motion.div>
  );
}
