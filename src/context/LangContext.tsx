"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "th" | "cn";

interface Category {
  id: string;
  name: string;
  image: string | null;
}

interface AppContextProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  user: { nickname: string; fullName: string };
  setUser: (user: { nickname: string; fullName: string }) => void;
  companyLogo: string | null;
  setCompanyLogo: (url: string | null) => void;
  salespersons: string[];
  setSalespersons: (sp: string[]) => void;
  categories: Category[];
  setCategories: (cats: Category[]) => void;
  isPreviewMode: boolean;
  setIsPreviewMode: (val: boolean) => void;
}

const translations = {
  th: {
    dashboard: "แดชบอร์ด",
    form: "ฟอร์มใบผลิต",
    settings: "ตั้งค่าระบบ",
    home: "หน้าหลัก",
    logout: "ออกจากระบบ",
    switch_lang: "เปลี่ยนเป็นภาษาจีน",
    overview: "ภาพรวมระบบ",
    overview_desc: "สรุปข้อมูลการสั่งผลิตทั้งหมดของคุณ",
    create_new: "สร้างใบผลิตใหม่",
    total_orders: "ยอดผลิตทั้งหมด",
    pending: "รอส่งมอบ",
    revenue: "รายได้เดือนนี้",
    unit_item: "รายการ",
    unit_baht: "บาท",
    stats_monthly: "สถิติยอดการสั่งผลิตรายเดือน",
    compare_category: "เปรียบเทียบประเภทสินค้า",
    latest_orders: "รายการสั่งผลิตล่าสุด",
    search_placeholder: "ค้นหาชื่อ หรือ เลขใบผลิต...",
    export: "Export (Sheet)",
    col_id: "เลขใบผลิต",
    col_type: "ประเภท",
    col_name: "ชื่อชิ้นงาน",
    col_date: "กำหนดส่ง",
    col_status: "สถานะ",
    col_action: "จัดการ",
    settings_desc: "จัดการข้อมูลพื้นฐานของบริษัทและพนักงาน",
    company_info: "ข้อมูลบริษัท",
    upload_logo: "อัปโหลดโลโก้",
    company_name: "ชื่อบริษัท",
    phone: "เบอร์โทรศัพท์",
    address: "ที่อยู่",
    product_category: "ประเภทสินค้า",
    add_category: "+ เพิ่มประเภทสินค้า",
    salesperson: "พนักงานขาย",
    add_salesperson: "+ เพิ่มชื่อพนักงานขาย",
    user_profile: "ข้อมูลผู้ใช้งาน (User Profile)",
    nickname: "ชื่อเล่น (สำหรับใบผลิต)",
    fullname: "ชื่อ-นามสกุล (สำหรับใบแจ้งหนี้/ใบเสร็จ)",
    save_settings: "บันทึกการตั้งค่า",
    delete: "ลบ",
  },
  cn: {
    dashboard: "仪表板",
    form: "生产表单",
    settings: "系统设置",
    home: "主页",
    logout: "登出",
    switch_lang: "เปลี่ยนเป็นภาษาไทย",
    overview: "系统概览",
    overview_desc: "所有生产订单的摘要",
    create_new: "创建新订单",
    total_orders: "总生产量",
    pending: "待交付",
    revenue: "本月收入",
    unit_item: "项",
    unit_baht: "泰铢",
    stats_monthly: "每月生产统计",
    compare_category: "产品类别比较",
    latest_orders: "最新生产订单",
    search_placeholder: "搜索名称或订单号...",
    export: "导出 (表格)",
    col_id: "订单号",
    col_type: "类型",
    col_name: "作品名称",
    col_date: "交货日期",
    col_status: "状态",
    col_action: "管理",
    settings_desc: "管理公司和员工的基本信息",
    company_info: "公司信息",
    upload_logo: "上传标志",
    company_name: "公司名称",
    phone: "电话号码",
    address: "地址",
    product_category: "产品类别",
    add_category: "+ 添加产品类别",
    salesperson: "销售员",
    add_salesperson: "+ 添加销售员名称",
    user_profile: "用户信息 (User Profile)",
    nickname: "昵称 (用于生产单)",
    fullname: "全名 (用于发票/收据)",
    save_settings: "保存设置",
    delete: "删除",
  }
};

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("th");
  const [user, setUser] = useState({ nickname: "แอดมิน", fullName: "สมชาย ใจดี" });
  const [companyLogo, setCompanyLogo] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  
  const [salespersons, setSalespersons] = useState([
    'สมชาย ใจดี (เซลล์ 1)', 
    'สมหญิง รักงาน (เซลล์ 2)', 
    'น้องบี (เซลล์ 3)'
  ]);

  const [categories, setCategories] = useState<Category[]>([
    { id: '1', name: 'ป้ายไวนิล', image: null },
    { id: '2', name: 'สติ๊กเกอร์', image: null },
    { id: '3', name: 'นามบัตร', image: null },
    { id: '4', name: 'ตรายาง', image: null },
  ]);

  const t = (key: string) => {
    return translations[lang]?.[key as keyof typeof translations["th"]] || key;
  };

  return (
    <AppContext.Provider value={{ 
      lang, setLang, t, 
      user, setUser, 
      companyLogo, setCompanyLogo,
      salespersons, setSalespersons,
      categories, setCategories,
      isPreviewMode, setIsPreviewMode
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useLang() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return context;
}
