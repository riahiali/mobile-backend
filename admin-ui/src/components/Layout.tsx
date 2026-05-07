import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Activity, Bell, ActivitySquare, Shield } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { name: 'Dashboard', to: '/', icon: LayoutDashboard },
  { name: 'Users & Roles', to: '/users', icon: Users },
  { name: 'Activity Feed', to: '/feed', icon: Activity },
  { name: 'Notifications', to: '/notifications', icon: Bell },
  { name: 'API Logs', to: '/api-logs', icon: ActivitySquare },
];

export function Sidebar() {
  return (
    <div className="flex h-screen bg-white shadow-xl w-64 flex-col border-r border-gray-100">
      <div className="flex items-center gap-3 p-5 h-16 border-b border-gray-100 font-bold text-xl text-blue-900 tracking-tight">
        <Shield className="w-6 h-6 text-blue-600" />
        Admin Portal
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium text-sm",
                isActive 
                  ? "bg-blue-50 text-blue-700" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-100 text-xs text-gray-400">
        Mobile Backend v1.0
      </div>
    </div>
  );
}

export function Layout() {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto w-full flex flex-col">
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-8 shadow-sm justify-end">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
              AD
            </div>
            <span className="text-sm font-medium text-gray-700">Admin User</span>
          </div>
        </header>
        <div className="flex-1 p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
