"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { LayoutDashboard, FileText, Settings, Languages, Box, Sparkles, Circle } from "lucide-react";
import Link from "next/link";
import { useLang } from "@/context/LangContext";

const floatingVariants: Variants = {
  animate: {
    y: [0, -20, 0],
    rotate: [0, 10, -10, 0],
    transition: {
      duration: 6,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const links = [
    { name: t("dashboard"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("form"), href: "/dashboard/form", icon: FileText },
    { name: t("settings"), href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center">
      
      {/* Language Switcher */}
      <div className="absolute top-8 right-8 z-50">
        <button
          onClick={() => setLang(lang === "th" ? "cn" : "th")}
          className="glass-panel flex items-center gap-3 px-6 py-3 rounded-full hover:bg-white/60 hover:shadow-lg hover:border-bubble transition-all cursor-pointer border border-sky/30 bg-white/40 shadow-sm"
        >
          <Languages className="w-6 h-6 text-bubble" />
          <span className="text-lg font-bold text-sky">{lang === "th" ? "中文 (Chinese)" : "ภาษาไทย (Thai)"}</span>
        </button>
      </div>

      {/* Floating Background Elements (Darker as requested) */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-32 left-32 opacity-20 text-sky"
      >
        <Box size={100} strokeWidth={1} />
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: "1.5s" }}
        className="absolute bottom-32 right-32 opacity-30 text-bubble"
      >
        <Sparkles size={120} strokeWidth={1} />
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: "3s" }}
        className="absolute top-40 right-1/4 opacity-15 text-indigo-900"
      >
        <Circle size={80} strokeWidth={1} />
      </motion.div>

      {/* Interactive Dot Pattern */}
      <motion.div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, var(--color-bubble) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
        animate={{
          backgroundPosition: `${mousePosition.x / 10}px ${mousePosition.y / 10}px`,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.2 }}
      />
      
      {/* Soft Glow cursor follower */}
      <motion.div
        className="absolute w-[40rem] h-[40rem] bg-aqua/30 rounded-full blur-[120px] pointer-events-none"
        animate={{
          x: mousePosition.x - 320,
          y: mousePosition.y - 320,
        }}
        transition={{ type: "spring", stiffness: 30, damping: 20 }}
      />

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-bubble tracking-tight text-center drop-shadow-sm">
          PH Working
        </h1>
      </motion.div>

      {/* Links Grid */}
      <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-16 px-6">
        <AnimatePresence mode="wait">
          {links.map((item, i) => (
            <Link key={`${lang}-${item.name}`} href={item.href}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass-panel p-10 md:p-14 rounded-[3rem] flex flex-col items-center justify-center gap-6 group hover:border-bubble transition-colors shadow-2xl hover:shadow-aqua/50"
              >
                <div className="w-24 h-24 rounded-full bg-white/70 flex items-center justify-center group-hover:bg-bubble transition-colors duration-500 shadow-inner">
                  <item.icon className="w-12 h-12 text-bubble group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                </div>
                <span className="text-xl font-bold text-sky group-hover:text-bubble transition-colors">
                  {item.name}
                </span>
              </motion.div>
            </Link>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}
