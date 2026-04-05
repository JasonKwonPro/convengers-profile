"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PROFILE_DATA } from "@/config/profile";

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center pt-16 pb-8 relative z-10"
    >
      {/* 둥근 발광 효과가 들어간 아바타 주변부 */}
      <div className="relative w-28 h-28 mb-4">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0052FF] to-[#BC00FF] rounded-full blur-md opacity-70 animate-pulse"></div>
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/20 p-1 bg-black/50 backdrop-blur-md">
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-black overflow-hidden">
            <Image src={PROFILE_DATA.avatarImage} alt={`${PROFILE_DATA.name} 프로필`} fill className="object-cover" priority />
          </div>
        </div>
      </div>

      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white tracking-tight mb-1"
      >
        {PROFILE_DATA.name}
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-white/60 font-medium tracking-wide text-sm mb-3"
      >
        {PROFILE_DATA.role}
      </motion.p>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-white/80 text-center px-6 font-light text-[13px] leading-relaxed mb-5 whitespace-pre-line"
      >
        {PROFILE_DATA.bio}
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-[#0052FF] tracking-wider uppercase mb-5 shadow-[0_0_15px_rgba(0,82,255,0.3)]"
      >
        {PROFILE_DATA.badges.join(" · ")}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="text-[#BC00FF] font-semibold text-[11px] tracking-widest uppercase opacity-90 text-center"
      >
        {PROFILE_DATA.catchphrase}
      </motion.p>
    </motion.div>
  );
}
