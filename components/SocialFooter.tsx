"use client";

import { motion } from "framer-motion";

const socials = [
  { name: "Instagram", icon: ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className || "w-5 h-5"}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>, href: "https://www.instagram.com/Convengers" },
  { name: "Threads", icon: ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className || "w-5 h-5"}><path d="M12.012 3c-5.006 0-8.995 3.99-8.995 8.994s3.989 8.995 8.995 8.995c5.006 0 8.994-3.991 8.994-8.995S17.018 3 12.012 3zm0 15.86c-3.791 0-6.866-3.076-6.866-6.866 0-3.79 3.075-6.865 6.866-6.865 3.79 0 6.865 3.075 6.865 6.865 0 3.79-3.075 6.866-6.865 6.866zm1.182-3.15c-1.464 0-2.648-1.183-2.648-2.648 0-1.464 1.184-2.647 2.648-2.647 1.464 0 2.647 1.183 2.647 2.647 0 1.465-1.183 2.648-2.647 2.648zm4.721-3.64c0 3.256-2.64 5.897-5.897 5.897-3.256 0-5.897-2.641-5.897-5.897 0-3.257 2.641-5.898 5.897-5.898 2.062 0 3.864 1.054 4.887 2.648.243-.377.387-.822.387-1.294 0-1.332-1.079-2.411-2.41-2.411-1.331 0-2.41 1.08-2.41 2.41h-1.895c0-2.378 1.927-4.306 4.305-4.306 2.379 0 4.306 1.928 4.306 4.306 0 .848-.252 1.645-.688 2.316.594-1.073.931-2.314.931-3.626h-1.895c0 .356-.039.7-.113 1.033z"/></svg>, href: "https://threads.com/Convengers" },
  { name: "YouTube", icon: ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className || "w-5 h-5"}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>, href: "https://www.youtube.com/@Convengers" },
  { name: "LinkedIn", icon: ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className || "w-5 h-5"}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>, href: "https://www.linkedin.com/in/convengers" },
];

export default function SocialFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="w-full max-w-sm mx-auto flex flex-col items-center gap-6 pb-12 relative z-10"
    >
      <div className="flex items-center gap-6">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/15 hover:border-white/30 transition-all duration-300 transform hover:scale-110"
            aria-label={social.name}
          >
            <social.icon className="w-5 h-5" />
          </a>
        ))}
      </div>
      
      <a href="https://www.convenger.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white hover:underline text-xs font-medium tracking-wide transition-colors">
        Copyright © Convengers. All rights reserved.
      </a>
    </motion.footer>
  );
}
