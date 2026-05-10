"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Download, FileEdit, Eye, Plus, Calendar } from "lucide-react";
import Link from "next/link";

import { useLang } from "@/context/LangContext";

export default function DashboardPage() {
  const { t, lang } = useLang();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const stats = [
    { label: t("total_orders"), value: "1,284", unit: t("unit_item") },
    { label: t("pending"), value: "45", unit: t("unit_item") },
    { label: t("revenue"), value: "845,000", unit: t("unit_baht") },
  ];

  // Editable Mock Data State
  const [dataList, setDataList] = useState([
    { id: "PH-2605-001", type: "ป้ายไวนิล", name: "ป้ายหน้าร้านกาแฟ", date: "2026-05-15", status: "กำลังผลิต" },
    { id: "PH-2605-002", type: "สติ๊กเกอร์", name: "ฉลากสินค้าขวดน้ำ", date: "2026-05-18", status: "รอแบบ" },
    { id: "PH-2605-003", type: "นามบัตร", name: "นามบัตรผู้บริหาร", date: "2026-05-20", status: "รอส่งมอบ" },
    { id: "PH-2605-004", type: "ตรายาง", name: "ตรายางบริษัท", date: "2026-05-22", status: "เสร็จสิ้น" },
  ]);

  const [graphData, setGraphData] = useState([
    { month: "Jan", value: 40 },
    { month: "Feb", value: 65 },
    { month: "Mar", value: 55 },
    { month: "Apr", value: 80 },
    { month: "May", value: 95 },
  ]);

  const categoryData = [
    { name: "ป้ายไวนิล", percent: 45, color: "bg-bubble" },
    { name: "สติ๊กเกอร์", percent: 30, color: "bg-aqua" },
    { name: "นามบัตร", percent: 15, color: "bg-sky" },
    { name: "อื่นๆ", percent: 10, color: "bg-snow" },
  ];

  // Apply filters
  const filteredData = useMemo(() => {
    return dataList.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStart = startDate ? new Date(item.date) >= new Date(startDate) : true;
      const matchEnd = endDate ? new Date(item.date) <= new Date(endDate) : true;
      return matchSearch && matchStart && matchEnd;
    });
  }, [dataList, searchTerm, startDate, endDate]);

  const handleStatusChange = (id: string, newStatus: string) => {
    setDataList(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  const exportToCSV = () => {
    const headers = [t("col_id"), t("col_type"), t("col_name"), t("col_date"), t("col_status")];
    const rows = filteredData.map(item => [item.id, item.type, item.name, item.date, item.status]);
    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `PH_Working_Export_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isCn = lang === "cn";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto space-y-8 pb-12"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-sky">{t("overview")}</h1>
          <p className="text-sky/70 mt-1">{t("overview_desc")}</p>
        </div>
        <Link href="/dashboard/form">
          <button className="glow-effect flex items-center gap-2 bg-bubble text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all shadow-sm">
            <Plus className="w-5 h-5" />
            <span className="font-bold">{t("create_new")}</span>
          </button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-white/60 shadow-sm relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-bubble/10 rounded-full blur-2xl group-hover:bg-bubble/20 transition-all"></div>
            <h3 className="text-sky/80 text-sm font-medium">{stat.label}</h3>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold text-bubble drop-shadow-sm">{stat.value}</span>
              <span className="text-sky text-sm">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        {/* CSS Bar Chart for Statistics */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col shadow-sm border border-white/60"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-sky">{t("stats_monthly")}</h2>
            {/* Simple date indicator mock for the graph */}
            {(startDate || endDate) && (
              <span className="text-xs bg-bubble/10 text-bubble px-3 py-1 rounded-full font-bold">
                {startDate || "Start"} - {endDate || "End"}
              </span>
            )}
          </div>
          <div className="flex-1 flex items-end justify-around gap-2 pt-4">
            {graphData.map((data, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group w-full">
                <div className="w-full flex justify-center h-48 relative">
                  <div 
                    className="absolute bottom-0 w-12 bg-gradient-to-t from-aqua to-bubble rounded-t-xl opacity-80 group-hover:opacity-100 transition-all cursor-pointer shadow-md"
                    style={{ height: `${data.value}%` }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-sky text-xs py-1 px-2 rounded-lg font-bold shadow-md transition-all">
                      {data.value}%
                    </div>
                  </div>
                </div>
                <span className="text-sky/70 text-sm font-medium">{data.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Comparison Graph */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-1 glass-panel p-6 rounded-2xl flex flex-col shadow-sm border border-white/60"
        >
          <h2 className="text-lg font-bold text-sky mb-6">{t("compare_category")}</h2>
          <div className="flex-1 flex flex-col justify-center gap-6">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex flex-col gap-2 w-full">
                <div className="flex justify-between text-sm font-bold text-sky">
                  <span>{cat.name}</span>
                  <span>{cat.percent}%</span>
                </div>
                <div className="w-full bg-white/50 h-3 rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percent}%` }}
                    transition={{ duration: 1, delay: 0.6 + (i * 0.1) }}
                    className={`h-full ${cat.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Data Table Section */}
      <div className="glass-panel rounded-2xl p-6 shadow-sm border border-white/60">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          <h2 className="text-xl font-bold text-sky">{t("latest_orders")}</h2>
          
          {/* Filters Area */}
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-sky/50" />
              <input
                type="text"
                placeholder={t("search_placeholder")}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-sky/20 bg-white/50 focus:outline-none focus:ring-2 focus:ring-bubble/50 transition-all text-sky font-medium shadow-inner"
              />
            </div>
            
            {/* Date Filters */}
            <div className="flex items-center gap-2 bg-white/50 border border-sky/20 rounded-xl px-3 py-1.5 shadow-inner">
              <Calendar className="w-4 h-4 text-sky/60" />
              <input 
                type="date" 
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="bg-transparent text-sm text-sky font-medium focus:outline-none w-[110px]" 
              />
              <span className="text-sky/40">-</span>
              <input 
                type="date" 
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="bg-transparent text-sm text-sky font-medium focus:outline-none w-[110px]" 
              />
            </div>

            <button 
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 bg-white/50 border border-sky/20 rounded-xl text-sky font-bold hover:bg-white hover:text-bubble hover:shadow-sm transition-all shrink-0"
            >
              <Download className="w-4 h-4" />
              <span className="hidden md:inline">{t("export")}</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="minimal-table">
            <thead>
              <tr className="text-sky/80 text-sm border-b border-sky/20">
                <th className="py-3 px-4">{t("col_id")}</th>
                <th className="py-3 px-4">{t("col_type")}</th>
                <th className="py-3 px-4">{t("col_name")}</th>
                <th className="py-3 px-4">{t("col_date")}</th>
                <th className="py-3 px-4">{t("col_status")}</th>
                <th className="py-3 px-4 text-right">{t("col_action")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? filteredData.map((item, i) => (
                <tr key={i} className="hover:bg-white/40 transition-colors border-b border-sky/10">
                  <td className="font-bold text-sky py-3 px-4">{item.id}</td>
                  <td className="text-sky font-medium py-3 px-4">{item.type}</td>
                  <td className="text-sky font-medium py-3 px-4">{item.name}</td>
                  <td className="text-sky/80 py-3 px-4 text-sm">{new Date(item.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  <td className="py-3 px-4">
                    {/* Editable Status */}
                    <select 
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      className={`px-2 py-1.5 rounded-full text-xs font-bold appearance-none cursor-pointer outline-none border border-transparent hover:border-sky/20 shadow-sm ${
                        item.status === 'เสร็จสิ้น' ? 'bg-green-100 text-green-700' :
                        item.status === 'รอส่งมอบ' ? 'bg-bubble/20 text-bubble' :
                        item.status === 'รอแบบ' ? 'bg-orange-100 text-orange-600' :
                        'bg-aqua/20 text-sky'
                      }`}
                    >
                      <option value="รอแบบ" className="text-gray-900">รอแบบ</option>
                      <option value="กำลังผลิต" className="text-gray-900">กำลังผลิต</option>
                      <option value="รอส่งมอบ" className="text-gray-900">รอส่งมอบ</option>
                      <option value="เสร็จสิ้น" className="text-gray-900">เสร็จสิ้น</option>
                    </select>
                  </td>
                  <td className="text-right py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-white rounded-lg text-sky hover:text-bubble transition-colors"><Eye className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-white rounded-lg text-sky hover:text-bubble transition-colors"><FileEdit className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-sky/60 font-medium">
                    {isCn ? "未找到结果" : "ไม่พบข้อมูลที่ค้นหา"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
