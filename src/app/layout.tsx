import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HomeDash - Learning Dashboard",
  description: "Your personalized learning dashboard with AI-powered tutor matching",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#F8F9FB] min-h-screen flex text-slate-800 antialiased`}>
        <Sidebar />
        <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
          <div className="p-6 md:p-8 flex-1 max-w-[1440px] mx-auto w-full pt-8 md:pt-10">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
