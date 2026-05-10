"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Home, LayoutDashboard, FileText, Settings, LogOut, Languages } from "lucide-react";
import { useLang } from "@/context/LangContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { lang, setLang, t, companyLogo, isPreviewMode } = useLang();

  const navItems = [
    { name: t("home"), href: "/", icon: Home },
    { name: t("dashboard"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("form"), href: "/dashboard/form", icon: FileText },
    { name: t("settings"), href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      
      {/* Top Navbar */}
      <motion.header 
        initial={{ y: 0 }}
        animate={{ y: isPreviewMode ? -100 : 0 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0 }}
        className="glass-panel mx-4 mt-4 rounded-3xl z-20 flex items-center justify-between px-6 py-4 shadow-sm"
      >
        {/* Left: Logo & Company Name */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-bubble flex items-center justify-center shadow-inner overflow-hidden">
            {companyLogo ? (
              <img src={companyLogo} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <span className="text-white font-bold text-xl">PH</span>
            )}
          </div>
          <span className="font-bold text-xl text-bubble hidden md:block tracking-wide">PH Working</span>
        </div>

        {/* Middle: Navigation */}
        <nav className="flex items-center gap-2 md:gap-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href) && item.href !== "/dashboard");
            const isDashboardExact = item.href === "/dashboard" && pathname === "/dashboard";
            const isReallyActive = item.href === "/dashboard" ? isDashboardExact : isActive;

            return (
              <Link key={item.name} href={item.href}>
                <div
                  className={`flex items-center gap-2 px-4 py-2 md:py-3 rounded-2xl transition-all duration-300 relative ${
                    isReallyActive
                      ? "text-bubble font-bold bg-white/60 shadow-sm"
                      : "text-sky hover:bg-white/40 hover:text-bubble font-medium"
                  }`}
                >
                  {isReallyActive && (
                    <motion.div
                      layoutId="activeTopNavTab"
                      className="absolute inset-0 bg-white/60 rounded-2xl -z-10 shadow-sm border border-white"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon className={`w-5 h-5 ${isReallyActive ? "text-bubble" : "text-sky"}`} strokeWidth={isReallyActive ? 2.5 : 2} />
                  <span className="hidden sm:block">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setLang(lang === "th" ? "cn" : "th")}
            className="flex items-center gap-2 px-4 py-2 text-sky font-medium hover:bg-white/40 hover:text-bubble rounded-2xl transition-all border border-transparent hover:border-sky/20"
            title={t("switch_lang")}
          >
            <Languages className="w-5 h-5" />
            <span className="hidden md:inline text-sm">{lang === "th" ? "中文" : "ไทย"}</span>
          </button>
          <button 
            className="flex items-center gap-2 px-4 py-2 text-red-400 font-medium hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all"
            title={t("logout")}
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </motion.header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative z-10 overflow-hidden mx-4 mb-4 mt-4 rounded-3xl glass-panel shadow-sm">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

    </div>
  );
}
