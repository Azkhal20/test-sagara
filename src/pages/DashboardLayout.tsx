// src/pages/DashboardLayout.tsx
import { useState } from "react";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import { LogOut, Menu, X, Home, Users, FileText, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
  };

  const navItems: NavItem[] = [
    { label: "Dashboard", path: "/dashboard", icon: <Home className="w-5 h-5" /> },
    { label: "Users", path: "/dashboard/users", icon: <Users className="w-5 h-5" /> },
    { label: "Reports", path: "/dashboard/reports", icon: <FileText className="w-5 h-5" /> },
  ];

  const currentPath = location.pathname;

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="h-screen w-screen bg-gray-50 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`
            fixed md:relative inset-y-0 left-0 z-50
            bg-white border-r border-gray-200 flex flex-col
            transition-all duration-300 ease-in-out
            ${isSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"}
            ${isCollapsed ? "md:w-16" : "md:w-64"}
          `}
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            {/* Logo + Text - HIDDEN WHEN COLLAPSED */}
            <div className={`flex items-center space-x-3 transition-opacity duration-300 ${isCollapsed ? "md:opacity-0 md:w-0 md:overflow-hidden" : "opacity-100"}`}>
              <div className="bg-amber-500 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 12h3v8h14v-8h3L12 2z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900 whitespace-nowrap">Test Sagara</h1>
            </div>

            {/* Collapse Button (Desktop) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex hover:bg-amber-100"
            >
              {isCollapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </Button>

            {/* Close Button (Mobile) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => {
                      navigate(item.path);
                      setIsSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center rounded-lg transition-all
                      ${isCollapsed ? "md:justify-center md:px-3" : "justify-start px-4 space-x-3"}
                      py-3 hover:bg-amber-100 hover:text-amber-700
                      ${currentPath === item.path ? "bg-amber-100 text-amber-700 font-medium" : "text-gray-600"}
                    `}
                  >
                    <div className="flex-shrink-0">{item.icon}</div>
                    <span className={`transition-opacity duration-300 ${isCollapsed ? "md:opacity-0 md:w-0 md:overflow-hidden" : "opacity-100"}`}>
                      {item.label}
                    </span>
                    {currentPath === item.path && !isCollapsed && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className={`
                w-full transition-all
                ${isCollapsed ? "md:justify-center md:px-3" : "justify-start"}
                py-3 hover:bg-amber-100 hover:text-amber-700
              `}
            >
              <LogOut className="w-4 h-4 flex-shrink-0" />
              <span className={`ml-2 items-center transition-opacity duration-300 ${isCollapsed ? "md:opacity-0 md:w-0 md:overflow-hidden" : "opacity-100"}`}>
                Logout
              </span>
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* MOBILE MENU BUTTON - HIDDEN ON DESKTOP */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSidebarOpen(true)}
                  className="md:hidden"  // ← PASTIKAN INI ADA
                >
                  <Menu className="w-5 h-5" />
                </Button>

                <h2 className="text-xl font-semibold text-gray-800">
                  {currentPath.includes("users") ? "Users Management" :
                   currentPath.includes("reports") ? "Reports & Analytics" :
                   "Dashboard Overview"}
                </h2>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name || "User"}</p>
                  <p className="text-xs text-gray-500">{user.email || "user@example.com"}</p>
                </div>
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}