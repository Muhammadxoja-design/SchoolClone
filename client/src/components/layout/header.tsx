import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Bell, Menu } from "lucide-react";

interface HeaderProps {
  currentPage: {
    label: string;
    subtitle: string;
  };
  onSidebarToggle: () => void;
}

export default function Header({ currentPage, onSidebarToggle }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-white shadow-sm border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onSidebarToggle}
            data-testid="sidebar-toggle"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div>
            <h2 className="text-xl font-semibold text-slate-800" data-testid="page-title">
              {currentPage.label}
            </h2>
            <p className="text-sm text-slate-500" data-testid="page-subtitle">
              {currentPage.subtitle}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64"
              data-testid="global-search"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
          </div>
          
          <Button variant="ghost" size="icon" className="relative" data-testid="notifications">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center">
              <i className="fas fa-user text-sm"></i>
            </div>
            <div className="text-sm">
              <div className="font-medium text-slate-800">Admin</div>
              <div className="text-slate-500">Boshqaruvchi</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
