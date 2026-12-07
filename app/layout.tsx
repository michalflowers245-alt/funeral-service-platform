import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "叠乐买 | 殡葬服务体验原型",
  description: "用于预览殡葬服务点列表与费用计算交互的界面原型；数据为演示内容，暂未接入真实服务。",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={cn(inter.className, "bg-slate-900 text-zinc-400 min-h-screen antialiased")}>
        {children}
      </body>
    </html>
  );
}
