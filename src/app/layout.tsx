import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import { Toaster } from "react-hot-toast";
import { SearchProvider } from "./context/SearchContext";

export const metadata: Metadata = {
  title: "Shopping App",
  description: "TgBot bilan ishlaydigan shopping app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="min-h-screen flex flex-col bg-[#F8F8F8] overflow-x-hidden">
        <SearchProvider>
          <Navbar />
          <Toaster position="top-right" />
          <main className="flex-1 mb-16">{children}</main>
          <BottomNav />
        </SearchProvider>
      </body>
    </html>
  );
}
