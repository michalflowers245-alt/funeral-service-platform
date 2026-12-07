"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    services?: string[];
    price?: number;
  };
}

export default function ContactModal({ isOpen, onClose, initialData }: ContactModalProps) {
  const hasEstimate = typeof initialData?.price === "number";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[101] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <motion.button
            type="button"
            aria-label="关闭演示说明"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-dialog-title"
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg rounded-t-3xl border border-slate-700 bg-slate-900 p-6 pb-8 shadow-2xl sm:rounded-2xl"
          >
            <button
              type="button"
              aria-label="关闭演示说明"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="flex items-start gap-3 pr-8">
              <span className="mt-0.5 rounded-full bg-amber-400/10 p-2 text-amber-300">
                <AlertCircle size={20} />
              </span>
              <div>
                <h2 id="demo-dialog-title" className="text-lg font-semibold text-white">
                  当前为交互演示
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  预约、客服回拨和真实服务尚未接入。此页面不会拨打电话、提交表单、收集手机号或读取位置。
                </p>
              </div>
            </div>

            {hasEstimate && (
              <div className="mt-5 rounded-xl border border-slate-700 bg-slate-800/70 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">演示估算 · 非服务报价</p>
                {initialData?.services && initialData.services.length > 0 && (
                  <p className="mt-2 text-sm text-slate-300">{initialData.services.join("、")}</p>
                )}
                <p className="mt-2 text-2xl font-semibold text-white">${initialData?.price?.toLocaleString("en-US")}</p>
              </div>
            )}

            <p className="mt-5 text-xs leading-5 text-slate-400">
              服务点、地址和金额都是未经核验的演示内容，请勿用于真实安排、紧急求助或价格决策。
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              返回演示
            </button>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
}
