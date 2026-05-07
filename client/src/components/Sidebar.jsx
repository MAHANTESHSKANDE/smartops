import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Cpu, Users, Package, Bell, Zap } from 'lucide-react';

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/machines', icon: Cpu, label: 'Machines' },
  { to: '/employees', icon: Users, label: 'Employees' },
  { to: '/inventory', icon: Package, label: 'Inventory' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  return (
    <aside className="w-64 bg-[#1e293b] border-r border-[#334155] flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-[#334155]">
        <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Zap size={20} />
        </div>
        <span className="text-xl font-bold text-white">SmartOps</span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ to, icon: Icon, label }) => (
          <Link key={to} to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              pathname === to
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:bg-[#334155] hover:text-white'
            }`}>
            <Icon size={18} />
            <span className="font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}