import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <header className="h-16 bg-[#1e293b] border-b border-[#334155] flex items-center justify-between px-6">
      <div>
        <span className="text-slate-400 text-sm">Welcome back,</span>
        <span className="ml-2 font-semibold text-white">{user?.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-[#334155] px-3 py-1.5 rounded-full">
          <User size={14} className="text-indigo-400" />
          <span className="text-xs text-slate-300 capitalize">{user?.role}</span>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}