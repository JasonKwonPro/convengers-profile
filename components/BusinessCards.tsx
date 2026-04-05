"use client";

import { motion, Variants } from "framer-motion";
import { Users, Zap, Briefcase } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { PROFILE_DATA } from "@/config/profile";

// 아이콘 매핑 테이블
const iconMap: Record<string, React.ElementType> = {
  Users: Users,
  Zap: Zap,
  Briefcase: Briefcase,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 1.0,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export default function BusinessCards() {
  const { businesses } = PROFILE_DATA;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full max-w-sm px-5 mx-auto relative z-10 flex flex-col gap-4 mb-24"
    >
      {businesses.map((biz) => {
        const link = {
          ...biz,
          icon: biz.iconName ? iconMap[biz.iconName] : undefined,
        };
        return <Card key={link.id} link={link} />;
      })}
    </motion.div>
  );
}

function Card({ link }: { link: any }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || link.disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPosition({ x, y });
  };

  return (
    <motion.a
      variants={itemVariants}
      href={link.disabled ? undefined : link.url}
      target={link.disabled ? undefined : "_blank"}
      rel={link.disabled ? undefined : "noopener noreferrer"}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 flex items-center justify-between ${
        link.disabled
          ? "border-white/5 bg-black/40 cursor-not-allowed opacity-70"
          : "border-white/10 bg-white/5 hover:bg-white/10 glass-card cursor-pointer transform hover:-translate-y-1"
      }`}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Spotlight effect */}
      {!link.disabled && isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-50 mix-blend-screen transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 40%)`,
          }}
        />
      )}

      <div className="flex items-center gap-4 relative z-10 w-full">
        <div className={`relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${link.color} shadow-lg overflow-hidden border border-white/20`}>
          {link.image ? (
            <div className={`absolute inset-0 flex items-center justify-center ${link.id === 'convengers' ? 'bg-white p-[4px]' : 'bg-white/10'}`}>
              <div className="relative w-full h-full">
                <Image src={link.image} alt={link.title} fill className="object-contain" sizes="48px" />
              </div>
            </div>
          ) : (
            link.icon && <link.icon className="w-6 h-6 text-white" />
          )}
        </div>
        <div className="flex-1 min-w-0 pr-4">
          <h2 className="text-lg font-bold text-white tracking-tight truncate flex items-center gap-2">
            {link.title}
          </h2>
          <p className="text-sm text-white/50 truncate min-w-0">{link.description}</p>
        </div>
      </div>

      {link.badge && (
        <div className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70 border border-white/5">
          {link.badge}
        </div>
      )}
    </motion.a>
  );
}
