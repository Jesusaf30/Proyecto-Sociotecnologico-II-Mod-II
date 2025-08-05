import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings
} from 'lucide-react';

const menuItems = [
  {
    name: 'Panel de Control',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    name: 'Gestión de Cursos',
    href: '/admin/courses',
    icon: BookOpen,
  },
  {
    name: 'Estudiantes',
    href: '/admin/students',
    icon: Users,
  },
  {
    name: 'Reportes',
    href: '/admin/reports',
    icon: BarChart3,
  },
  {
    name: 'Configuración',
    href: '/admin/settings',
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const location = useLocation();

  return (
    <div className="fixed left-0 top-16 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-40">
      <nav className="p-4 pt-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.href ||
                           (item.href !== '/admin' && location.pathname.startsWith(item.href));
            
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : 'text-gray-500'}`} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}