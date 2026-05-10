"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, Printer, PlusCircle, Image as ImageIcon, X, Languages, Trash2 } from "lucide-react";
import { useLang } from "@/context/LangContext";

export default function FormPage() {
  const { lang, t, user, salespersons, companyLogo, categories, setIsPreviewMode } = useLang();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  
  // Form States - Now supporting multiple items
  const [items, setItems] = useState([
    { id: 1, type: categories[0]?.name || "ป้ายไวนิล", name: "", width: "", height: "", price: 0, qty: 1 }
  ]);
  const [customerName, setCustomerName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [selectedSales, setSelectedSales] = useState(salespersons[0] || "");
  const [hasDeposit, setHasDeposit] = useState(false);
  
  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), type: categories[0]?.name || "ป้ายไวนิล", name: "", width: "", height: "", price: 0, qty: 1 }]);
  };

  const handleRemoveItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: number, field: string, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const vat = subtotal * 0.07;
  const grandTotal = subtotal + vat;
  const deposit = hasDeposit ? grandTotal * 0.5 : 0;
  
  // Preview States
  const [showPreview, setShowPreview] = useState(false);
  const [previewType, setPreviewType] = useState<"production" | "invoice" | "receipt" | "print">("production");
  const [showChinese, setShowChinese] = useState(false);

  const openPreview = () => {
    setShowPreview(true);
    setIsPreviewMode(true);
  };

  const closePreview = () => {
    setShowPreview(false);
    setIsPreviewMode(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newImages = Array.from(e.target.files).map(file => URL.createObjectURL(file));
      setUploadedImages(prev => [...prev, ...newImages]);
    }
  };

  const isCn = lang === "cn";

  // Document Signatures logic
  const preparedByName = 
    (previewType === "invoice" || previewType === "receipt") 
      ? user.fullName 
      : user.nickname;

  // We only show category image of the first item for simplicity, or based on majority
  const firstCategory = items[0]?.type;
  const categoryImage = categories.find(c => c.name === firstCategory)?.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-bubble">{isCn ? "创建生产表单" : "สร้างใบสั่งผลิต"}</h1>
          <p className="text-sky mt-1">{isCn ? "填写新工作单的信息" : "กรอกข้อมูลสำหรับใบงานใหม่"}</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={openPreview}
            className="flex items-center gap-2 px-4 py-2 glass-panel rounded-xl text-bubble hover:bg-white/50 transition-all font-bold shadow-sm hover:shadow-md"
          >
            <Printer className="w-5 h-5" />
            <span>{isCn ? "预览 / 打印" : "พรีวิว / พิมพ์"}</span>
          </button>
          <button className="glow-effect flex items-center gap-2 bg-bubble text-white px-6 py-2 rounded-xl shadow-lg font-bold hover:shadow-aqua/50 transition-shadow">
            <Save className="w-5 h-5" />
            <span>{isCn ? "保存" : "บันทึกข้อมูล"}</span>
          </button>
        </div>
      </div>

      {/* Main Form Fields */}
      <div className="glass-panel p-8 rounded-3xl space-y-8 shadow-sm">
        {/* Company Info Header */}
        <div className="flex justify-between items-start border-b border-sky/20 pb-6">
          <div className="flex gap-4 items-center">
            {/* Logo placeholder */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-bubble to-aqua flex items-center justify-center text-white font-bold text-2xl shadow-lg overflow-hidden">
              {companyLogo ? <img src={companyLogo} alt="Logo" className="w-full h-full object-cover" /> : "PH"}
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-bubble">PH Working Co., Ltd.</h2>
              <p className="text-sm text-sky font-medium">123 ถนนสุขุมวิท กรุงเทพฯ 10110</p>
            </div>
          </div>
          <div className="text-right space-y-3">
            <div className="flex items-center justify-end gap-2 text-bubble">
              <span className="font-bold">{isCn ? "订单号:" : "เลขที่สั่งผลิต:"}</span>
              <input type="text" placeholder={isCn ? "输入号码" : "ระบุตัวเลข"} className="w-32 bg-white/60 border border-sky/30 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-bubble text-sky font-bold shadow-inner" />
            </div>
            <div className="flex items-center justify-end gap-2 text-sky text-sm font-medium">
              <span>{isCn ? "日期:" : "วันที่:"}</span>
              <input type="date" className="bg-transparent border-b border-sky/30 focus:outline-none focus:border-bubble text-sky font-bold" />
            </div>
          </div>
        </div>

        {/* Customer & Sales Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-bubble">{isCn ? "客户名称" : "ชื่อลูกค้า"}</label>
            <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2.5 focus:outline-none focus:border-bubble transition-all text-sky font-bold shadow-inner" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-bubble">{isCn ? "交货日期" : "กำหนดส่งมอบ"}</label>
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2.5 focus:outline-none focus:border-bubble transition-all text-sky font-bold shadow-inner" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-bubble">{isCn ? "销售员" : "พนักงานขาย"}</label>
            <select 
              value={selectedSales} 
              onChange={e => setSelectedSales(e.target.value)} 
              className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-2.5 focus:outline-none focus:border-bubble transition-all text-sky font-bold shadow-inner"
            >
              {salespersons.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Form Items Table */}
        <div className="mt-8">
          <div className="overflow-hidden border border-sky/20 rounded-2xl bg-white/40 shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="text-bubble font-bold text-sm bg-white/60 border-b border-sky/20">
                  <th className="py-3 px-4 w-48">{isCn ? "产品类型" : "ประเภทสินค้า"}</th>
                  <th className="py-3 px-4">{isCn ? "作品名称" : "ชื่อชิ้นงาน"}</th>
                  <th className="py-3 px-4 w-32">{isCn ? "尺寸 (宽x高)" : "ขนาด (W x H)"}</th>
                  <th className="py-3 px-4 w-24">{isCn ? "单价" : "ราคา/หน่วย"}</th>
                  <th className="py-3 px-4 w-20 text-center">{isCn ? "数量" : "จำนวน"}</th>
                  <th className="py-3 px-4 w-32 text-right">{isCn ? "总计" : "รวม"}</th>
                  <th className="py-3 px-2 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-sky/10 hover:bg-white/30 transition-colors">
                    <td className="align-top py-3 px-4">
                      <select 
                        value={item.type}
                        onChange={(e) => updateItem(item.id, 'type', e.target.value)}
                        className="w-full bg-white/60 border border-sky/30 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-bubble text-sky font-bold"
                      >
                        {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                      </select>
                    </td>
                    <td className="align-top py-3 px-4">
                      <input type="text" value={item.name} onChange={e => updateItem(item.id, 'name', e.target.value)} className="w-full bg-white/40 border border-sky/20 rounded-lg focus:border-bubble focus:outline-none px-2 py-1.5 text-sky font-bold" placeholder={isCn ? "输入名称" : "ระบุชื่อชิ้นงาน"} />
                    </td>
                    <td className="align-top py-3 px-4">
                      <div className="flex items-center gap-1 bg-white/40 border border-sky/20 rounded-lg px-2 py-1.5 focus-within:border-bubble">
                        <input type="text" value={item.width} onChange={e => updateItem(item.id, 'width', e.target.value)} className="w-8 bg-transparent focus:outline-none text-center text-sky font-bold" placeholder="W" />
                        <span className="text-sky/50 text-xs font-bold">x</span>
                        <input type="text" value={item.height} onChange={e => updateItem(item.id, 'height', e.target.value)} className="w-8 bg-transparent focus:outline-none text-center text-sky font-bold" placeholder="H" />
                      </div>
                    </td>
                    <td className="align-top py-3 px-4">
                      <input type="number" value={item.price || ''} onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))} className="w-full bg-white/40 border border-sky/20 rounded-lg focus:border-bubble focus:outline-none px-2 py-1.5 text-sky font-bold" placeholder="0.00" />
                    </td>
                    <td className="align-top py-3 px-4">
                      <input type="number" value={item.qty || ''} onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))} className="w-full bg-white/40 border border-sky/20 rounded-lg focus:border-bubble focus:outline-none px-2 py-1.5 text-sky font-bold text-center" placeholder="1" />
                    </td>
                    <td className="text-right font-bold text-bubble align-middle py-3 px-4 text-base">
                      {(item.price * item.qty).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="align-middle py-3 px-2">
                      {items.length > 1 && (
                        <button onClick={() => handleRemoveItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={handleAddItem} className="mt-4 flex items-center gap-2 text-bubble hover:text-white hover:bg-bubble transition-all text-sm font-bold bg-white/60 border border-bubble/30 px-5 py-2 rounded-xl shadow-sm">
            <PlusCircle className="w-4 h-4" />
            {isCn ? "添加项目" : "เพิ่มรายการใหม่"}
          </button>
        </div>

        {/* Summary & Uploads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          
          {/* Images & Details */}
          <div className="border border-sky/30 rounded-2xl p-6 bg-white/40 relative shadow-sm">
            <h3 className="absolute -top-3 left-4 bg-snow px-3 text-sm font-bold text-bubble rounded-full border border-sky/20 shadow-sm">
              {isCn ? "插图和详细信息" : "ภาพประกอบ & รายละเอียด"}
            </h3>
            
            <textarea placeholder={isCn ? "更多详情..." : "รายละเอียดเพิ่มเติม..."} className="w-full bg-white/60 border border-sky/30 rounded-xl px-4 py-3 focus:outline-none focus:border-bubble h-24 resize-none text-sky font-medium mb-4 shadow-inner"></textarea>

            <div className="flex gap-4">
              {/* Category Mock Image */}
              <div className="flex-shrink-0 w-32 h-32 rounded-xl bg-white/50 border border-sky/20 flex flex-col items-center justify-center overflow-hidden shadow-sm">
                {categoryImage ? (
                  <img src={categoryImage} className="w-full h-full object-cover" alt="category" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-bubble/10 to-aqua/10 flex items-center justify-center text-xs text-bubble text-center p-2 font-bold leading-relaxed">
                    ไม่มีรูป<br/>{firstCategory}
                  </div>
                )}
                <div className="absolute bottom-1 bg-white/80 px-2 rounded text-[10px] text-sky font-bold shadow-sm">{isCn ? "类型图" : "รูปประเภท"}</div>
              </div>

              {/* Graphic Upload */}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 border-2 border-dashed border-sky/40 rounded-xl flex flex-col items-center justify-center text-sky hover:bg-white/70 hover:border-bubble transition-all cursor-pointer relative overflow-hidden group min-h-[8rem] shadow-sm bg-white/20"
              >
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} multiple accept="image/*" className="hidden" />
                
                {uploadedImages.length > 0 ? (
                  <div className="flex flex-wrap gap-2 justify-center p-2 pointer-events-none">
                    {uploadedImages.map((src, i) => (
                      <div key={i} className="w-12 h-12 rounded-lg overflow-hidden border border-bubble/30 shadow-sm">
                        <img src={src} alt="preview" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                      <PlusCircle className="w-6 h-6 mb-1 text-bubble" />
                      <span className="text-xs font-bold text-bubble">{isCn ? "添加更多" : "เพิ่มภาพอีก"}</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-8 h-8 mb-2 text-sky group-hover:text-bubble transition-colors" />
                    <span className="text-sm font-bold group-hover:text-bubble transition-colors text-center px-2">
                      {isCn ? "点击上传图形" : "คลิกเพื่ออัปโหลดภาพกราฟิก"}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Totals Box Layout like in Form */}
          <div className="border border-sky/30 rounded-2xl p-6 bg-white/40 relative flex flex-col justify-between shadow-sm">
             <h3 className="absolute -top-3 left-4 bg-snow px-3 text-sm font-bold text-bubble rounded-full border border-sky/20 shadow-sm">
               {isCn ? "总计" : "สรุปยอดรวม"}
             </h3>
             <div className="space-y-4 mt-2 text-sky font-bold">
                <div className="flex justify-between">
                  <span>{isCn ? "总额" : "ยอดรวม (Subtotal)"}</span>
                  <span className="text-lg">{subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>VAT 7%</span>
                  <span>{vat.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-y border-sky/20 py-4 my-4 bg-white/30 px-4 rounded-xl">
                  <span>{isCn ? "50% 订金" : "มัดจำ 50%"}</span>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer hover:text-bubble">
                      <input type="radio" checked={hasDeposit} onChange={() => setHasDeposit(true)} className="accent-bubble w-4 h-4" /> Yes
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer hover:text-bubble">
                      <input type="radio" checked={!hasDeposit} onChange={() => setHasDeposit(false)} className="accent-bubble w-4 h-4" /> No
                    </label>
                  </div>
                </div>
                {hasDeposit && (
                  <div className="flex justify-between text-sm text-red-500 bg-red-50 px-4 py-2 rounded-lg">
                    <span>ยอดมัดจำ (Deposit):</span>
                    <span>{deposit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                )}
                <div className="flex justify-between text-2xl font-black text-bubble pt-2 border-t border-sky/20">
                  <span>{isCn ? "总计" : "ยอดสุทธิ (Grand Total)"}</span>
                  <span>{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
             </div>
          </div>
        </div>

        {/* Footer Remark */}
        <div className="bg-red-50 p-4 rounded-xl text-center border border-red-200 shadow-sm">
           <p className="text-sm text-red-600 font-bold">
             หมายเหตุ : ตรวจสอบใบงานก่อนผลิตงานทุกครั้ง หลังยืนยันการผลิต และมัดจำ 50% แล้ว ทางบริษัทไม่คืนเงินทุกกรณี
           </p>
        </div>

      </div>

      {/* Complex Print Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 print:p-0 print:bg-white print:block"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-gray-200 w-full max-w-[297mm] h-[210mm] max-h-[95vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col print:shadow-none print:h-auto print:max-h-none print:rounded-none print:w-full"
            >
              {/* Header & Controls (HIDDEN ON PRINT) */}
              <div className="flex items-center justify-between p-4 border-b bg-white shrink-0 print:hidden shadow-sm z-10">
                <div className="flex gap-2">
                  {[
                    { id: "production", name: "ใบผลิต" },
                    { id: "invoice", name: "ใบแจ้งหนี้" },
                    { id: "receipt", name: "ใบเสร็จรับเงิน" },
                    { id: "print", name: "ใบสั่งพิมพ์งาน" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setPreviewType(tab.id as any)}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                        previewType === tab.id ? "bg-bubble text-white shadow-md" : "bg-gray-100 border text-gray-500 hover:bg-gray-200 hover:text-bubble"
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
                
                <div className="flex items-center gap-4">
                  {(previewType === "production" || previewType === "print") && (
                    <button 
                      onClick={() => setShowChinese(!showChinese)}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-bubble bg-gray-50 border px-3 py-2 rounded-lg font-bold shadow-sm transition-colors"
                    >
                      <Languages className="w-4 h-4" />
                      {showChinese ? "ซ่อนภาษาจีน" : "เพิ่มภาษาจีน"}
                    </button>
                  )}
                  <button 
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-6 py-2 bg-bubble text-white rounded-lg hover:bg-aqua transition-colors text-sm font-bold shadow-md"
                  >
                    <Printer className="w-4 h-4" /> พิมพ์ (ตั้งค่าแนวนอน)
                  </button>
                  <button onClick={closePreview} className="p-2 hover:bg-red-100 hover:text-red-600 rounded-full text-gray-400 transition-colors bg-gray-100">
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Preview Content Area */}
              <div className="flex-1 overflow-auto flex justify-center print:overflow-visible relative">
                {/* Document Paper - Tight A4 fit with text-[14px] base */}
                <div className="bg-white p-6 w-[297mm] min-h-[210mm] print:w-full print:h-auto print:min-h-0 relative flex flex-col mx-auto shadow-2xl print:shadow-none text-[14px] leading-tight font-medium text-gray-900">
                  
                  {/* CSS filter applied to specific elements if Grayscale is needed, but REMARK MUST BE RED */}
                  <style>{`
                    @media print {
                      @page { size: A4 landscape; margin: 0; }
                      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    }
                    ${(previewType === 'invoice' || previewType === 'receipt') ? `
                      .grayscale-doc { filter: grayscale(100%); }
                      .keep-red { filter: none !important; color: #dc2626 !important; background-color: #fef2f2 !important; border-color: #fecaca !important; }
                    ` : ''}
                    .blue-title { color: #006ad4 !important; }
                  `}</style>

                  <div className={(previewType === 'invoice' || previewType === 'receipt') ? "grayscale-doc flex-1 flex flex-col" : "flex-1 flex flex-col"}>
                    {/* Header */}
                    <div className="flex justify-between items-start border-b-2 border-[#006ad4] pb-4 mb-4">
                      <div className="flex gap-4 items-center">
                        <div className="w-16 h-16 flex items-center justify-center font-bold text-xl overflow-hidden shrink-0">
                          {companyLogo ? <img src={companyLogo} alt="Logo" className="w-full h-full object-contain" /> : <span className="text-gray-800 font-black text-2xl">PH</span>}
                        </div>
                        <div>
                          <h1 className="text-xl font-black blue-title mb-0.5">
                            PH Working Co., Ltd.
                          </h1>
                          <p className="text-[13px] text-gray-800 font-bold mb-1">123 ถนนสุขุมวิท กรุงเทพฯ 10110 โทร. 02-XXX-XXXX</p>
                          <p className="text-[13px] text-gray-900 font-black">เลขที่ (No.): PH-2605-999</p>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <h2 className="text-2xl font-black mb-4 tracking-wide blue-title">
                          {previewType === "production" && (showChinese ? "ใบผลิต / 生产单" : "ใบผลิต")}
                          {previewType === "invoice" && "ใบแจ้งหนี้ / INVOICE"}
                          {previewType === "receipt" && "ใบเสร็จรับเงิน / RECEIPT"}
                          {previewType === "print" && (showChinese ? "ใบสั่งพิมพ์งาน / 打印单" : "ใบสั่งพิมพ์งาน")}
                        </h2>
                        {/* Dates in minimal horizontal layout */}
                        <div className="text-[13px] text-gray-900 flex gap-6 text-left">
                          <div>
                            <span className="font-bold">{showChinese ? "วันที่ / 日期:" : "วันที่จัดทำ:"}</span> 
                            <span className="font-bold ml-2">10 พ.ค. 2026</span>
                          </div>
                          {previewType !== "print" && (
                            <div>
                              <span className="font-bold">{showChinese ? "กำหนดส่ง / 交期:" : "กำหนดส่งมอบ:"}</span> 
                              <span className="font-black ml-2 text-red-600 keep-red">{dueDate || "-"}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Body Content based on Type */}
                    {previewType === "production" ? (
                      <div className="flex-1 flex flex-col">
                        {/* Customer Info Row - Minimal */}
                        <div className="flex items-center gap-8 mb-4 px-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-black blue-title">{showChinese ? "ลูกค้า / 客户:" : "ลูกค้า:"}</span>
                            <span className="font-bold text-[14px] text-gray-900">{customerName || "ไม่ระบุชื่อ"}</span>
                          </div>
                        </div>

                        {/* Production Table - Clean Table */}
                        <table className="w-full text-left border-collapse text-[14px] mb-4">
                          <thead className="bg-[#e6f0fa]">
                            <tr className="text-[#006ad4]">
                              <th className="py-2 px-2 font-black text-center w-12">ลำดับ</th>
                              <th className="py-2 px-2 font-black">{showChinese ? "ประเภท / 类型" : "ประเภท"}</th>
                              <th className="py-2 px-2 font-black">{showChinese ? "ชื่อชิ้นงาน / 作品名称" : "ชื่อชิ้นงาน"}</th>
                              <th className="py-2 px-2 text-center font-black">{showChinese ? "ขนาด / 尺寸" : "ขนาด (W x H)"}</th>
                              <th className="py-2 px-2 text-center font-black">{showChinese ? "จำนวน / 数量" : "จำนวน"}</th>
                              <th className="py-2 px-2 text-right font-black">ราคา/หน่วย</th>
                              <th className="py-2 px-2 text-right font-black">จำนวนเงิน</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item, idx) => (
                              <tr key={item.id} className="border-b border-[#e6f0fa]">
                                <td className="py-2 px-2 font-bold text-center text-gray-900">{idx + 1}</td>
                                <td className="py-2 px-2 font-bold text-gray-900 break-words">{item.type}</td>
                                <td className="py-2 px-2 font-bold text-gray-900 break-words">{item.name || '-'}</td>
                                <td className="py-2 px-2 text-center font-bold text-gray-900">{item.width || '-'} x {item.height || '-'}</td>
                                <td className="py-2 px-2 text-center font-black text-gray-900">{item.qty}</td>
                                <td className="py-2 px-2 text-right font-bold text-gray-900">{item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                <td className="py-2 px-2 text-right font-black text-gray-900">{(item.price * item.qty).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        {/* Summary Box - Clean */}
                        <div className="flex justify-end mb-6">
                          <div className="w-72 space-y-1.5 text-right text-gray-900 text-[13px] font-bold">
                            <div className="flex justify-between px-2"><span>ยอดรวม (Subtotal):</span> <span>{subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                            <div className="flex justify-between px-2"><span>VAT 7%:</span> <span>{vat.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                            {hasDeposit && (
                              <div className="flex justify-between px-2 text-red-600 keep-red"><span>มัดจำ 50% (Deposit):</span> <span>{deposit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                            )}
                            <div className="flex justify-between font-black text-[15px] text-red-600 keep-red bg-red-50 border border-red-200 py-2 px-2 mt-2"><span>ยอดสุทธิ (Grand Total):</span> <span>{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                          </div>
                        </div>

                        {/* Images - Clean Layout */}
                        <div className="flex gap-8 mb-2 flex-1">
                          <div className="w-40 flex flex-col shrink-0">
                            <h3 className="font-black blue-title border-b border-[#006ad4] pb-1 mb-2 text-[14px]">{showChinese ? "รูปประเภท / 类型图" : "รูปประเภท"}</h3>
                            <div className="w-full h-32 flex items-center justify-center overflow-hidden">
                              {categoryImage ? <img src={categoryImage} className="w-full h-full object-contain" /> : <span className="text-gray-400 font-bold">ไม่มีรูป</span>}
                            </div>
                          </div>
                          <div className="flex-1 flex flex-col overflow-hidden">
                            <h3 className="font-black blue-title border-b border-[#006ad4] pb-1 mb-2 text-[14px]">{showChinese ? "กราฟฟิกประกอบ / 图形" : "กราฟฟิกประกอบ"}</h3>
                            <div className="flex gap-4 flex-wrap items-start">
                              {uploadedImages.length > 0 ? uploadedImages.slice(0, 4).map((src, i) => (
                                <img key={i} src={src} className="w-[120px] h-[120px] object-contain" alt="graphic" />
                              )) : (
                                <div className="text-gray-400 font-bold h-full flex items-center">ไม่มีภาพกราฟิกแนบมา</div>
                              )}
                            </div>
                          </div>
                        </div>

                      </div>
                    ) : previewType === "print" ? (
                      <div className="flex-1 flex flex-col">
                        <div className="flex items-center gap-8 mb-4 px-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-black blue-title">{showChinese ? "เลขที่ใบสั่งผลิต / 生产单号:" : "เลขที่ใบสั่งผลิต:"}</span>
                            <span className="font-bold text-[15px] text-gray-900">PH-2605-999</span>
                          </div>
                        </div>

                        {/* Print Items Table */}
                        <table className="w-full text-left border-collapse text-[14px] mb-6">
                          <thead className="bg-[#e6f0fa]">
                            <tr className="text-[#006ad4]">
                              <th className="py-2 px-2 font-black text-center w-16">ลำดับ</th>
                              <th className="py-2 px-2 font-black">{showChinese ? "ประเภท / 类型" : "ประเภท"}</th>
                              <th className="py-2 px-2 text-center font-black">{showChinese ? "ขนาด / 尺寸" : "ขนาด (W x H)"}</th>
                              <th className="py-2 px-2 text-center font-black">{showChinese ? "จำนวน / 数量" : "จำนวน"}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item, idx) => (
                              <tr key={item.id} className="border-b border-[#e6f0fa]">
                                <td className="py-2 px-2 font-bold text-center text-gray-900">{idx + 1}</td>
                                <td className="py-2 px-2 font-bold text-gray-900 break-words">{item.type} {item.name ? `- ${item.name}` : ''}</td>
                                <td className="py-2 px-2 text-center font-bold text-gray-900">{item.width || '-'} x {item.height || '-'}</td>
                                <td className="py-2 px-2 text-center font-black text-gray-900">{item.qty}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        
                        <div className="pt-2 flex-1 flex flex-col">
                          <h3 className="font-black text-[15px] mb-2 blue-title border-b border-[#006ad4] pb-1 flex items-center gap-1">
                            <ImageIcon className="w-4 h-4 text-[#006ad4]" />
                            {showChinese ? "กราฟฟิคประกอบ / 图形" : "กราฟฟิคประกอบ"}
                          </h3>
                          <div className="flex flex-wrap gap-2 flex-1 overflow-hidden h-[180px]">
                            {uploadedImages.length > 0 ? uploadedImages.map((src, i) => (
                              <img key={i} src={src} className="w-[180px] h-[180px] object-contain" alt="graphic" />
                            )) : (
                              <div className="text-gray-400 font-bold">
                                ไม่มีภาพกราฟิกแนบมาในระบบ
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col">
                        {/* Invoice/Receipt - Customer Row - Minimal */}
                        <div className="flex items-center gap-8 mb-4 px-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-black blue-title">ลูกค้า:</span>
                            <span className="font-bold text-[14px] text-gray-900">{customerName || "ไม่ระบุชื่อ"}</span>
                          </div>
                        </div>

                        {/* Horizontal Lines Only Table - Minimal */}
                        <table className="w-full text-left border-collapse text-[14px] mb-4">
                          <thead className="bg-[#e6f0fa]">
                            <tr className="text-[#006ad4]">
                              <th className="py-2 px-2 font-black w-12 text-center">ลำดับ</th>
                              <th className="py-2 px-2 font-black">รายการ</th>
                              <th className="py-2 px-2 text-center font-black w-32">ขนาด (W x H)</th>
                              <th className="py-2 px-2 text-center font-black w-20">จำนวน</th>
                              <th className="py-2 px-2 text-right font-black w-28">ราคา/หน่วย</th>
                              <th className="py-2 px-2 text-right font-black w-32">จำนวนเงิน</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item, idx) => (
                              <tr key={item.id} className="border-b border-[#e6f0fa]">
                                <td className="py-2 px-2 font-bold text-center text-gray-900">{idx + 1}</td>
                                <td className="py-2 px-2 break-words text-gray-900">
                                  <div className="font-bold text-sm leading-tight">{item.type} {item.name ? `- ${item.name}` : ''}</div>
                                  <div className="text-[12px] text-gray-600 mt-0.5 font-bold line-clamp-2">รายละเอียดเพิ่มเติมของชิ้นงาน...</div>
                                </td>
                                <td className="py-2 px-2 text-center font-bold text-gray-900">{item.width || '-'} x {item.height || '-'}</td>
                                <td className="py-2 px-2 text-center font-black text-gray-900">{item.qty}</td>
                                <td className="py-2 px-2 text-right font-bold text-gray-900">{item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                <td className="py-2 px-2 text-right font-black text-gray-900">{(item.price * item.qty).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        {/* Summary Box for Invoice/Receipt - Minimal */}
                        <div className="flex justify-end mb-6">
                          <div className="w-72 space-y-1.5 text-right text-gray-900 text-[13px] font-bold">
                            <div className="flex justify-between px-2"><span>ยอดรวม (Subtotal):</span> <span>{subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                            <div className="flex justify-between px-2"><span>VAT 7%:</span> <span>{vat.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                            {hasDeposit && previewType === 'invoice' && (
                              <div className="flex justify-between px-2 text-red-600 keep-red"><span>มัดจำ 50% (Deposit):</span> <span>{deposit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                            )}
                            <div className="flex justify-between font-black text-[15px] text-red-600 keep-red bg-red-50 border border-red-200 py-2 px-2 mt-2"><span>ยอดสุทธิ (Grand Total):</span> <span>{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Global Footer (Signatures + Remark) */}
                  <div className="mt-auto pt-2 border-t border-transparent shrink-0">
                    
                    {/* Signatures logic - Clean underlines ABOVE Remark */}
                    <div className="mb-6">
                      {previewType === "production" ? (
                        // Production Signature (Sales + Prepared)
                        <div className="flex justify-end gap-16 px-8">
                          <div className="text-center">
                            <p className="text-[12px] text-gray-800 font-black mb-1">พนักงานขาย (Salesperson)</p>
                            <span className="text-[14px] text-gray-900 px-6 py-1 inline-block font-black border-b border-[#006ad4]">{selectedSales || "-"}</span>
                          </div>
                          <div className="text-center">
                            <p className="text-[12px] text-gray-800 font-black mb-1">ผู้จัดทำ (Prepared By)</p>
                            <span className="text-[14px] text-gray-900 px-6 py-1 inline-block font-black border-b border-[#006ad4]">{preparedByName}</span>
                          </div>
                        </div>
                      ) : previewType !== "print" ? (
                        // Invoice/Receipt Signatures (Sales + Prepared + Customer/Receiver)
                        <div className="grid grid-cols-3 gap-8 px-12 text-center">
                          <div>
                            <div className="border-b border-[#006ad4] h-10 mb-1 flex items-end justify-center pb-1 relative">
                              <span className="text-[14px] text-gray-900 font-black absolute bottom-1">{selectedSales || "-"}</span>
                            </div>
                            <p className="text-[12px] text-gray-900 font-black mb-0.5">({selectedSales || "-"})</p>
                            <p className="text-[12px] text-gray-800 font-black">พนักงานขาย (Salesperson)</p>
                          </div>
                          <div>
                            <div className="border-b border-[#006ad4] h-10 mb-1 flex items-end justify-center pb-1 relative">
                              <span className="text-[14px] text-gray-900 font-black absolute bottom-1">{preparedByName}</span>
                            </div>
                            <p className="text-[12px] text-gray-900 font-black mb-0.5">({preparedByName})</p>
                            <p className="text-[12px] text-gray-800 font-black">ผู้จัดทำ (Prepared By)</p>
                          </div>
                          <div>
                            <div className="border-b border-[#006ad4] h-10 mb-1"></div>
                            <p className="text-[12px] text-gray-900 font-black mb-0.5">(........................................................)</p>
                            <p className="text-[12px] text-gray-800 font-black">{previewType === "receipt" ? "ผู้รับเงิน (Receiver)" : "ลูกค้า (Customer)"}</p>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {/* The Remark must ALWAYS be RED. Minimal border, placed at the very bottom */}
                    <div className="text-[12px] p-2 border border-red-200 font-black text-red-600 keep-red bg-red-50">
                      <span className="underline mr-1 text-[13px]">หมายเหตุ (Remark):</span> ตรวจสอบใบงานก่อนผลิตงานทุกครั้ง หลังยืนยันการผลิต และมัดจำ 50% แล้ว ทางบริษัทไม่คืนเงินทุกกรณี
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
