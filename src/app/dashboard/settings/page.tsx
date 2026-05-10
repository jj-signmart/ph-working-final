"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Building2, Package, Users, Upload, Image as ImageIcon, UserCircle } from "lucide-react";
import { useLang } from "@/context/LangContext";

export default function SettingsPage() {
  const { 
    lang, t, user, setUser, 
    companyLogo, setCompanyLogo,
    salespersons, setSalespersons,
    categories, setCategories 
  } = useLang();
  
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  const [nickname, setNickname] = useState(user.nickname);
  const [fullName, setFullName] = useState(user.fullName);

  // Temp state for new items
  const [newSalesperson, setNewSalesperson] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCompanyLogo(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleCategoryUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const imgUrl = URL.createObjectURL(e.target.files[0]);
      setCategories(categories.map(c => c.id === id ? { ...c, image: imgUrl } : c));
    }
  };

  const handleSaveUser = () => {
    setUser({ nickname, fullName });
  };

  // Add/Delete Salesperson
  const handleAddSalesperson = () => {
    if (newSalesperson.trim()) {
      setSalespersons([...salespersons, newSalesperson.trim()]);
      setNewSalesperson("");
    }
  };
  const handleDeleteSalesperson = (index: number) => {
    setSalespersons(salespersons.filter((_, i) => i !== index));
  };

  // Add/Delete Category
  const handleAddCategory = () => {
    if (newCategory.trim()) {
      setCategories([...categories, { id: Date.now().toString(), name: newCategory.trim(), image: null }]);
      setNewCategory("");
    }
  };
  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div>
        <h1 className="text-3xl font-bold text-bubble">{t("settings")}</h1>
        <p className="text-sky mt-1">{t("settings_desc")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-8">
          {/* User Settings */}
          <div className="glass-panel p-6 rounded-3xl space-y-6 border border-white/60 shadow-sm">
            <div className="flex items-center gap-3 border-b border-sky/20 pb-4">
              <UserCircle className="w-5 h-5 text-bubble" />
              <h2 className="text-xl font-semibold text-sky">{t("user_profile")}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-bubble">{t("nickname")}</label>
                <input 
                  type="text" 
                  value={nickname} 
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2 focus:outline-none focus:border-bubble text-sky font-medium" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bubble">{t("fullname")}</label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)} 
                  className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2 focus:outline-none focus:border-bubble text-sky font-medium" 
                />
              </div>
              <button 
                onClick={handleSaveUser}
                className="w-full py-2 bg-bubble text-white rounded-xl text-sm font-bold shadow-md hover:bg-aqua transition-colors"
              >
                {lang === "th" ? "บันทึกข้อมูลผู้ใช้" : "保存用户信息"}
              </button>
            </div>
          </div>

          {/* Company Settings */}
          <div className="glass-panel p-6 rounded-3xl space-y-6 border border-white/60 shadow-sm">
            <div className="flex items-center gap-3 border-b border-sky/20 pb-4">
              <Building2 className="w-5 h-5 text-bubble" />
              <h2 className="text-xl font-semibold text-sky">{t("company_info")}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-center mb-6">
                <div 
                  onClick={() => logoInputRef.current?.click()}
                  className="w-24 h-24 rounded-full border-2 border-dashed border-sky/40 flex flex-col items-center justify-center text-sky hover:bg-white/70 hover:border-bubble transition-all cursor-pointer relative overflow-hidden group shadow-inner"
                >
                  <input type="file" ref={logoInputRef} onChange={handleLogoUpload} accept="image/*" className="hidden" />
                  {companyLogo ? (
                    <img src={companyLogo} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <Upload className="w-6 h-6 mb-1 group-hover:text-bubble transition-colors" />
                      <span className="text-[10px] font-medium text-center px-1 group-hover:text-bubble transition-colors">{t("upload_logo")}</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-bubble">{t("company_name")}</label>
                <input type="text" defaultValue="PH Working Co., Ltd." className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2 focus:outline-none focus:border-bubble text-sky font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bubble">{t("phone")}</label>
                <input type="text" defaultValue="02-XXX-XXXX" className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2 focus:outline-none focus:border-bubble text-sky font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-bubble">{t("address")}</label>
                <textarea defaultValue="123 ถนนสุขุมวิท กรุงเทพฯ 10110" className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-3 focus:outline-none focus:border-bubble h-24 resize-none text-sky font-medium" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Staff & Categories Settings */}
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-3xl space-y-6 border border-white/60 shadow-sm">
            <div className="flex items-center gap-3 border-b border-sky/20 pb-4">
              <Package className="w-5 h-5 text-bubble" />
              <h2 className="text-xl font-semibold text-sky">{t("product_category")}</h2>
            </div>
            <div className="space-y-3">
              {categories.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-white/50 px-3 py-2 rounded-xl border border-sky/10">
                  <div className="flex items-center gap-3">
                    {/* Category Image Upload */}
                    <div className="relative">
                      <input 
                        type="file" 
                        id={`cat-img-${item.id}`} 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleCategoryUpload(item.id, e)}
                      />
                      <label 
                        htmlFor={`cat-img-${item.id}`}
                        className="w-10 h-10 rounded-lg bg-white border border-sky/30 flex items-center justify-center cursor-pointer hover:border-bubble overflow-hidden group shadow-sm"
                      >
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-4 h-4 text-sky group-hover:text-bubble" />
                        )}
                      </label>
                    </div>
                    <span className="font-bold text-sky">{item.name}</span>
                  </div>
                  <button onClick={() => handleDeleteCategory(item.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-white/50 rounded-lg transition-colors text-sm font-medium">{t("delete")}</button>
                </div>
              ))}
              
              <div className="flex gap-2 mt-2">
                <input 
                  type="text" 
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder={lang === "th" ? "ชื่อประเภทสินค้าใหม่..." : "新类别名称..."}
                  className="flex-1 bg-white/60 border border-sky/30 rounded-xl px-4 py-2 focus:outline-none focus:border-bubble text-sm text-sky font-medium" 
                />
                <button onClick={handleAddCategory} className="px-4 py-2 bg-bubble text-white rounded-xl text-sm font-bold shadow-md hover:bg-aqua transition-colors">
                  {lang === "th" ? "เพิ่ม" : "添加"}
                </button>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl space-y-6 border border-white/60 shadow-sm">
            <div className="flex items-center gap-3 border-b border-sky/20 pb-4">
              <Users className="w-5 h-5 text-bubble" />
              <h2 className="text-xl font-semibold text-sky">{t("salesperson")}</h2>
            </div>
            <div className="space-y-3">
              {salespersons.map((item, i) => (
                <div key={i} className="flex justify-between items-center bg-white/50 px-4 py-3 rounded-xl border border-sky/10 text-sky font-bold">
                  <span>{item}</span>
                  <button onClick={() => handleDeleteSalesperson(i)} className="p-1 text-red-400 hover:text-red-600 hover:bg-white/50 rounded-lg transition-colors text-sm font-medium">{t("delete")}</button>
                </div>
              ))}

              <div className="flex gap-2 mt-2">
                <input 
                  type="text" 
                  value={newSalesperson}
                  onChange={(e) => setNewSalesperson(e.target.value)}
                  placeholder={lang === "th" ? "ชื่อพนักงานขายใหม่..." : "新销售员名称..."}
                  className="flex-1 bg-white/60 border border-sky/30 rounded-xl px-4 py-2 focus:outline-none focus:border-bubble text-sm text-sky font-medium" 
                />
                <button onClick={handleAddSalesperson} className="px-4 py-2 bg-bubble text-white rounded-xl text-sm font-bold shadow-md hover:bg-aqua transition-colors">
                  {lang === "th" ? "เพิ่ม" : "添加"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end pt-4">
        <button className="glow-effect bg-bubble text-white px-10 py-4 rounded-xl shadow-lg font-bold text-lg hover:shadow-aqua/50 transition-shadow">
          {t("save_settings")}
        </button>
      </div>
    </motion.div>
  );
}
