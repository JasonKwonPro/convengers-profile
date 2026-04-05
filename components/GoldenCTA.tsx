"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function GoldenCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6, type: "spring", bounce: 0.4 }}
      className="w-full max-w-sm px-5 mx-auto relative z-10 mb-8"
    >
      <div className="relative group cursor-pointer">
        {/* Glow Background */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#0052FF] to-[#BC00FF] rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500 will-change-transform"></div>
        
        {/* Tooltip text - above button */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[240px] text-center">
          <p className="text-xs text-white/80 font-medium whitespace-nowrap animate-bounce drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
            매일 업데이트되는 AI 비즈니스 인사이트 받기 ✨
          </p>
        </div>

        {/* The Button */}
        <a 
          href="https://open.kakao.com/o/gaQPZryh"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/20 transition-transform duration-300 transform group-hover:scale-[1.02] active:scale-95"
        >
          <Image src="/kakao.png" alt="KakaoTalk" width={28} height={28} className="mr-3 rounded-md" />
          <span className="text-lg font-bold text-white tracking-wide">
            실시간 AI 인사이트 단톡방 입장
          </span>
          
          {/* Shimmer effect overlay */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <div className="absolute top-0 bottom-0 left-[-100%] w-[50%] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-30deg] animate-[shimmer_3s_infinite]" />
          </div>
        </a>
      </div>
    </motion.div>
  );
}
