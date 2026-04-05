"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PROFILE_DATA } from "@/config/profile";

export default function GoldenCTA() {
  const { cta } = PROFILE_DATA;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
      className="w-full max-w-sm px-5 mx-auto relative z-10 mb-10 group"
    >
      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-white/90 text-black text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
          참여코드: AI Insight!
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white/90"></div>
        </div>
      </div>

      {/* Glowing background behind button */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#0052FF] via-[#BC00FF] to-[#0052FF] rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-gradient-xy"></div>
      
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute h-full w-12 bg-white/20 skew-x-[30deg] animate-shimmer"></div>
        </div>

        {/* The Button */}
        <a 
          href={cta.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/20 transition-transform duration-300 transform group-hover:scale-[1.02] active:scale-95"
        >
          {cta.iconImage && (
            <Image src={cta.iconImage} alt="CTA Icon" width={28} height={28} className="mr-3 rounded-md" />
          )}
          <span className="text-lg font-bold text-white tracking-wide">
            {cta.title}
          </span>
        </a>
      </div>
    </motion.div>
  );
}
