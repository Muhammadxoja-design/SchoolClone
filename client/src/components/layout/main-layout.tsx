import { useState } from "react";
import { useLocation } from "wouter";
import Sidebar from "./sidebar";
import Header from "./header";
import { NAVIGATION_ITEMS } from "@/lib/constants";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPage = NAVIGATION_ITEMS.find(item => item.path === location) || NAVIGATION_ITEMS[0];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header 
          currentPage={currentPage}
          onSidebarToggle={() => setSidebarOpen(true)}
        />
        
        <div className="flex-1 overflow-y-auto p-6" data-testid="main-content">
          {children}
        </div>
      </main>
    </div>
  );
}
