import { Link, useLocation } from "wouter";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location] = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
          data-testid="sidebar-overlay"
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-white shadow-lg w-64 flex-shrink-0 border-r border-slate-200 fixed lg:relative z-50 h-full transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        data-testid="sidebar"
      >
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center">
              <i className="fas fa-graduation-cap text-lg"></i>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">EduManage</h1>
              <p className="text-xs text-slate-500">Maktab Tizimi</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = location === item.path;
              
              return (
                <li key={item.id}>
                  <Link href={item.path}>
                    <a 
                      className={cn(
                        "flex items-center px-4 py-3 rounded-lg font-medium transition-colors",
                        isActive 
                          ? "text-primary bg-blue-50" 
                          : "text-slate-600 hover:text-primary hover:bg-slate-50"
                      )}
                      onClick={onClose}
                      data-testid={`nav-${item.id}`}
                    >
                      <i className={`${item.icon} w-5 mr-3`}></i>
                      {item.label}
                    </a>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
