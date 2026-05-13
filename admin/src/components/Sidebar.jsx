import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  Phone, 
  Mail, 
  TrendingUp, 
  Target,
  Shield,
  FileText,
  Calendar,
  HelpCircle
} from 'lucide-react';

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    current: (pathname) => pathname === '/dashboard'
  },
  {
    name: 'Leads',
    href: '/leads',
    icon: Users,
    current: (pathname) => pathname === '/leads'
  },
  {
    name: 'Campaigns',
    href: '/campaigns',
    icon: Target,
    current: (pathname) => pathname === '/campaigns'
  },
  {
    name: 'Users',
    href: '/users',
    icon: Users,
    current: (pathname) => pathname === '/users',
    roles: ['admin', 'superadmin']
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    current: (pathname) => pathname === '/analytics'
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    current: (pathname) => pathname === '/settings'
  }
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg h-full flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="text-xl font-bold text-gray-800">LeadsThru</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = item.current(location.pathname);
          const hasPermission = !item.roles || item.roles.includes('admin'); // Simplified for demo
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : hasPermission
                    ? 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    : 'text-gray-400 cursor-not-allowed'
              }`}
              style={!hasPermission ? { pointerEvents: 'none' } : {}}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'text-blue-700' : hasPermission ? 'text-gray-500' : 'text-gray-400'}`} />
              <span className="ml-3">{item.name}</span>
              {!hasPermission && (
                <span className="ml-2 text-xs text-gray-400">(No Access)</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200 mt-auto">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          <div>
            <div className="text-sm font-medium text-gray-700">Admin User</div>
            <div className="text-xs text-gray-500">admin@leadsthru.com</div>
          </div>
        </div>
      </div>
    </div>
  );
}
