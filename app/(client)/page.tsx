"use client";

import { useState } from "react";
import { Phone, MapPin, Truck, FileText, UserCheck, ShieldCheck, Clock, HeartHandshake, Search, AlertCircle, Calculator, X, Skull } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "@/components/ContactModal";
import { searchGlobalByKeyword, type POI, GLOBAL_MOCK_POIS } from "@/lib/global-map";

// Detailed Content Data
const DETAILED_SERVICES: Record<string, { title: string; items: { name: string; price: number; desc: string }[] }> = {
  shrouds: {
    title: "殡仪用品（示例）",
    items: [
      { 
        name: "传统服装样例",
        price: 299, 
        desc: "演示条目，未核实商品或价格。"
      },
      { 
        name: "现代礼服样例",
        price: 499, 
        desc: "演示条目，未核实商品或价格。"
      },
      { 
        name: "刺绣礼服样例",
        price: 899, 
        desc: "演示条目，未核实商品或价格。"
      },
    ]
  },
  vehicles: {
    title: "车辆服务（示例）",
    items: [
      { 
        name: "普通服务车辆样例",
        price: 300, 
        desc: "演示条目，未核实车辆或价格。"
      },
      { 
        name: "礼仪车辆样例 A",
        price: 800, 
        desc: "演示条目，未核实车辆或价格。"
      },
      { 
        name: "礼仪车辆样例 B",
        price: 1200, 
        desc: "演示条目，未核实车辆或价格。"
      },
    ]
  },
  niches: {
    title: "纪念用品（示例）",
    items: [
      { 
        name: "木质骨灰盒样例",
        price: 150, 
        desc: "演示条目，未核实商品或价格。"
      },
      { 
        name: "石材骨灰盒样例",
        price: 450, 
        desc: "演示条目，未核实商品或价格。"
      },
      { 
        name: "纪念盒样例",
        price: 2000, 
        desc: "演示条目，未核实商品或价格。"
      },
    ]
  }
};

export default function Home() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [nearbyPois, setNearbyPois] = useState<POI[]>(GLOBAL_MOCK_POIS);
  const [isLoading, setIsLoading] = useState(false);
  const [searchMessage, setSearchMessage] = useState<string | null>(null);
  const [manualSearchQuery, setManualSearchQuery] = useState("");
  const [modalInitialData, setModalInitialData] = useState<{ services?: string[], price?: number }>({});
  
  // Detail Modal State
  const [activeDetailCategory, setActiveDetailCategory] = useState<string | null>(null);

  // Cost Estimator State
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  
  const estimateOptions = [
    { id: "car", label: "车辆服务（示例）", price: 800 },
    { id: "shroud", label: "服装用品（示例）", price: 500 },
    { id: "ceremony", label: "告别厅（示例）", price: 2000 },
    { id: "urn", label: "骨灰盒（示例）", price: 450 },
  ];

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const estimatedTotal = selectedServices.reduce((sum, id) => {
    const item = estimateOptions.find(opt => opt.id === id);
    return sum + (item ? item.price : 0);
  }, 0);

  const handleEstimateBook = () => {
    const serviceLabels = selectedServices.map(id => estimateOptions.find(opt => opt.id === id)?.label || "");
    setModalInitialData({
      services: serviceLabels,
      price: estimatedTotal
    });
    setModalOpen(true);
  };

  const openDefaultModal = () => {
    setModalInitialData({});
    setModalOpen(true);
  };

  const handleManualSearch = async () => {
    if (!manualSearchQuery.trim()) {
      setNearbyPois(GLOBAL_MOCK_POIS);
      setSearchMessage("请输入关键词；这里只筛选本地演示记录，不会查询真实服务点。");
      return;
    }
    setIsLoading(true);
    try {
      const pois = await searchGlobalByKeyword(manualSearchQuery);
      setNearbyPois(pois);
      setSearchMessage(pois.length ? "以下仅为本地演示记录，未连接真实地点服务。" : "没有匹配的演示记录；当前不会查询真实服务点。");
    } catch (error) {
      console.error("Manual search failed:", error);
      setSearchMessage("演示筛选失败，请清空关键词后重试。");
    } finally {
      setIsLoading(false);
    }
  };

  const prices = [
    { 
      title: "基础方案（示例）",
      price: "1,999", 
      desc: "仅用于展示套餐卡片；项目与金额均未核验。",
      features: ["车辆服务（示例）", "冷藏服务（示例）", "告别厅（示例）", "骨灰盒（示例）"]
    },
    { 
      title: "尊享方案（示例）",
      price: "4,999", 
      desc: "仅用于展示套餐卡片；不构成真实报价或服务承诺。",
      features: ["车辆服务（示例）", "冷藏服务（示例）", "鲜花布置（示例）", "服装用品（示例）", "流程协助（示例）"],
      recommend: true
    },
  ];

  const steps = [
    { icon: FileText, title: "选择演示项目", desc: "仅用于预览交互" },
    { icon: UserCheck, title: "查看样例结果", desc: "没有真实客服或服务商" },
    { icon: FileText, title: "核验实际信息", desc: "当前需要使用者自行核验" },
    { icon: HeartHandshake, title: "真实服务流程", desc: "本原型尚未提供" },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-slate-900 text-zinc-400 pb-24 font-sans">
      <ContactModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} initialData={modalInitialData} />

      {/* Detail Modal */}
      <AnimatePresence>
        {activeDetailCategory && DETAILED_SERVICES[activeDetailCategory] && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDetailCategory(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative bg-slate-800 rounded-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto shadow-2xl border border-slate-700"
            >
              <div className="sticky top-0 bg-slate-800/95 backdrop-blur z-10 p-4 border-b border-slate-700 flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">{DETAILED_SERVICES[activeDetailCategory].title}</h3>
                <button 
                  onClick={() => setActiveDetailCategory(null)}
                  className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-4 space-y-4">
                {DETAILED_SERVICES[activeDetailCategory].items.map((item, idx) => (
                  <div key={idx} className="bg-slate-700/30 rounded-xl overflow-hidden border border-slate-700/50">
                    <div className="flex h-28 w-full items-center justify-center bg-gradient-to-br from-slate-800 to-indigo-950/70 text-xs text-slate-400">
                      演示条目 · 未提供实物图片
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-white font-semibold text-lg">{item.name}</h4>
                        <span className="text-indigo-400 font-bold font-mono">${item.price}</span>
                      </div>
                      <p className="text-sm text-slate-400 mb-4">{item.desc}</p>
                      <button 
                        onClick={() => {
                          setActiveDetailCategory(null);
                          openDefaultModal();
                        }}
                        className="w-full bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        查看演示说明
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="fixed top-0 w-full p-4 flex justify-between items-center border-b border-slate-800/50 backdrop-blur-sm z-50 bg-slate-900/90">
        <div className="flex items-center gap-2">
          <Skull className="w-6 h-6 text-indigo-400" />
          <span className="text-white font-semibold text-lg tracking-tight">叠乐买</span>
        </div>
        <button type="button" onClick={openDefaultModal} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
          原型说明
        </button>
      </header>

      <aside role="note" className="mx-6 mt-20 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm leading-6 text-amber-100">
        <strong>原型演示：</strong>服务点、地址、电话和金额均为未经核验的示例；定位、预约、客服回拨及真实服务尚未接入。请勿用于真实安排或紧急求助。
      </aside>

      {/* Hero & Demo entry */}
      <section className="pt-10 pb-6 px-6 text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-indigo-500/5 blur-[100px] -z-10 pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            叠乐买 <span className="text-indigo-400">殡葬服务体验原型</span>
          </h1>
          <p className="text-slate-300 text-sm">演示地点列表、服务选项与费用计算界面；当前没有接入真实服务商。</p>
        </motion.div>

        {/* Demo status card */}
        <motion.button
          type="button"
          aria-label="查看原型演示边界"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full bg-gradient-to-br from-indigo-700 to-violet-800 p-6 rounded-2xl shadow-xl shadow-indigo-900/20 text-white relative overflow-hidden group cursor-pointer"
          onClick={openDefaultModal}
        >
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Phone size={120} />
          </div>
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-amber-100 text-sm font-medium bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <AlertCircle size={16} />
              联系与预约：尚未接入
            </div>
            <div className="text-xl font-bold tracking-wide mt-3">这是可交互的界面样稿</div>
            <p className="mt-2 max-w-md text-sm leading-6 text-indigo-100">按钮只展示原型说明，不会拨号、收集联系方式或创建预约。</p>
            <div className="mt-4 w-full bg-white text-indigo-600 font-semibold py-3 rounded-xl shadow-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
              <AlertCircle size={18} />
              查看演示边界
            </div>
          </div>
        </motion.button>
      </section>

      {/* Quick Actions / Catalog */}
      <section className="px-6 py-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: FileText, label: "殡仪用品", key: "shrouds", color: "text-amber-400", bg: "bg-amber-400/10" },
            { icon: Truck, label: "车辆样例", key: "vehicles", color: "text-blue-400", bg: "bg-blue-400/10" },
            { icon: UserCheck, label: "纪念用品", key: "niches", color: "text-emerald-400", bg: "bg-emerald-400/10" },
          ].map((item, idx) => (
            <motion.button
              type="button"
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              onClick={() => setActiveDetailCategory(item.key)}
              aria-label={`查看${item.label}演示内容`}
              className="bg-slate-800/50 p-4 rounded-xl flex flex-col items-center justify-center gap-3 hover:bg-slate-800 transition-colors cursor-pointer border border-slate-700/50 group"
            >
              <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <item.icon size={20} />
              </div>
              <span className="text-sm font-medium text-slate-300">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Process Steps */}
      <section className="px-6 py-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Clock size={18} className="text-indigo-500" />
          演示流程
        </h2>
        <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-800">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[19px] top-8 bottom-8 w-0.5 bg-slate-700" />
            
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 relative">
                  <div className="w-10 h-10 bg-slate-800 border border-slate-600 rounded-full flex items-center justify-center z-10 shrink-0 text-indigo-400">
                    <step.icon size={18} />
                  </div>
                  <div className="pt-1">
                    <h3 className="text-white font-medium text-base">{step.title}</h3>
                    <p className="text-slate-500 text-sm mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Synthetic demo locations */}
      <section className="px-6 py-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <MapPin size={18} className="text-indigo-500" />
          服务点列表（演示）
        </h2>

        <div className="mb-4 rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800 to-indigo-950/60 p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-white"><MapPin size={16} className="text-indigo-300" />地图服务未接入</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">列表由本地合成样例组成，不读取设备位置，也不连接地图或服务商数据。</p>
        </div>

        <div className="mb-4 flex gap-2">
          <input
            type="search"
            aria-label="筛选演示服务点"
            placeholder="筛选演示记录"
            value={manualSearchQuery}
            onChange={(e) => setManualSearchQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") void handleManualSearch(); }}
            className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => void handleManualSearch()}
            className="flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
          >
            <Search size={16} />
            筛选
          </button>
        </div>
        {searchMessage && (
          <p role="status" className="mb-3 rounded-lg bg-slate-800/70 px-3 py-2 text-xs leading-5 text-slate-300">
            {searchMessage}
          </p>
        )}

        <div className="space-y-3">
          {isLoading ? (
            <div className="text-center py-8 text-slate-500 text-sm animate-pulse">Searching nearby services...</div>
          ) : nearbyPois.length > 0 ? (
            nearbyPois.map((home, idx) => (
              <motion.div
                key={home.id || idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * idx }}
                className="bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl flex items-center justify-between hover:border-slate-600 transition-colors"
              >
                <div className="flex-1 pr-4 min-w-0">
                  <h3 className="text-white font-medium truncate">{home.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                    {home.distance >= 0 && (
                      <span className="bg-slate-700/50 px-1.5 py-0.5 rounded text-slate-400 shrink-0">
                        {home.distance > 1000 ? `${(home.distance / 1000).toFixed(1)}km` : `${home.distance}m`}
                      </span>
                    )}
                    <span className="truncate">{home.address}</span>
                  </div>
                </div>
                {home.tel ? (
                  <a 
                    href={`tel:${home.tel.split(';')[0]}`}
                    className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-all shrink-0"
                  >
                    <AlertCircle size={18} />
                  </a>
                ) : (
                  <button 
                    type="button"
                    aria-label={`查看${home.name}的演示说明`}
                    onClick={openDefaultModal}
                    className="w-10 h-10 bg-slate-700/30 text-slate-500 rounded-full flex items-center justify-center hover:bg-slate-700 hover:text-slate-300 transition-all shrink-0"
                  >
                    <AlertCircle size={18} />
                  </button>
                )}
              </motion.div>
            ))
          ) : (
             <div className="text-center py-8 text-slate-500 text-sm">没有匹配的演示记录。</div>
          )}
        </div>
      </section>

      {/* Cost Estimator */}
      <section className="px-6 py-6 bg-slate-800/20">
         <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Calculator size={18} className="text-indigo-500" />
            费用计算样例
         </h2>
         <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 shadow-lg">
            <div className="space-y-4">
               {estimateOptions.map((option) => (
                  <div 
                    key={option.id}
                    onClick={() => toggleService(option.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                       selectedServices.includes(option.id)
                          ? "bg-indigo-500/10 border-indigo-500/50"
                          : "bg-slate-900/50 border-slate-700 hover:border-slate-600"
                    }`}
                  >
                     <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                           selectedServices.includes(option.id)
                              ? "bg-indigo-500 border-indigo-500"
                              : "border-slate-600"
                        }`}>
                           {selectedServices.includes(option.id) && <UserCheck size={12} className="text-white" />}
                        </div>
                        <span className="text-slate-200 text-sm font-medium">{option.label}</span>
                     </div>
                     <span className="text-indigo-400 font-mono">${option.price}</span>
                  </div>
               ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700 flex items-center justify-between">
               <div className="flex flex-col">
                  <span className="text-xs text-slate-400">演示金额 · 非报价</span>
                  <span className="text-2xl font-bold text-white font-mono">
                     <span className="text-sm align-top mr-0.5">$</span>
                     {estimatedTotal}
                  </span>
               </div>
               <button 
                  onClick={handleEstimateBook}
                  className="bg-white text-indigo-600 px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg active:scale-95 transition-transform"
               >
                  查看演示说明
               </button>
            </div>
         </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 py-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <ShieldCheck size={18} className="text-indigo-500" />
          套餐价格样例
        </h2>
        <div className="flex flex-col gap-4 pb-4 sm:flex-row">
          {prices.map((item, idx) => (
            <div 
              key={idx} 
              className={`relative w-full min-w-0 shrink-0 p-5 rounded-2xl border sm:w-[280px] sm:min-w-[280px] ${
                item.recommend 
                  ? "bg-slate-800 border-indigo-500/50 shadow-lg shadow-indigo-900/10" 
                  : "bg-slate-800/30 border-slate-700/50"
              }`}
            >
              {item.recommend && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
                  示例套餐
                </div>
              )}
              <h3 className="text-white font-bold text-lg">{item.title}</h3>
              <div className="mt-2 flex items-baseline gap-1 text-indigo-400">
                <span className="text-sm">$</span>
                <span className="text-2xl font-bold font-mono">{item.price}</span>
              </div>
              <p className="text-slate-500 text-xs mt-2">{item.desc}</p>
              
              <div className="my-4 h-px bg-slate-700/50" />
              
              <ul className="space-y-2 mb-6">
                {item.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-sm text-slate-300">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    {feat}
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={openDefaultModal}
                className={`w-full py-2.5 rounded-xl font-medium text-sm transition-colors ${
                  item.recommend 
                    ? "bg-indigo-600 text-white hover:bg-indigo-500" 
                    : "bg-slate-700 text-slate-200 hover:bg-slate-600"
                }`}
              >
                查看演示说明
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Action Button */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-30"
      >
        <button
          type="button"
          aria-label="查看原型演示说明"
          onClick={openDefaultModal}
          className="bg-indigo-600 hover:bg-indigo-500 text-white w-14 h-14 rounded-full shadow-2xl shadow-indigo-500/40 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative"
        >
          <div className="absolute inset-0 bg-indigo-400 rounded-full animate-ping opacity-20" />
          <AlertCircle size={24} />
        </button>
      </motion.div>

    </main>
  );
}
