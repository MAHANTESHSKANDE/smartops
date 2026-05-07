import { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [form, setForm] = useState({ machine_id: '', type: 'Temperature', message: '', severity: 'medium' });

  const load = () => api.get('/alerts').then(r => setAlerts(r.data));
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    await api.post('/alerts', form);
    toast.success('Alert created');
    load();
  };

  const severityColor = (s) => s === 'high' ? 'bg-red-600/20 text-red-400' : s === 'medium' ? 'bg-amber-600/20 text-amber-400' : 'bg-blue-600/20 text-blue-400';

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Alerts</h1>
      <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        <input placeholder="Machine ID (e.g. M001)" value={form.machine_id} onChange={e => setForm({...form, machine_id: e.target.value})}
          className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500" />
        <input placeholder="Message" value={form.message} onChange={e => setForm({...form, message: e.target.value})}
          className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500" />
        <select value={form.severity} onChange={e => setForm({...form, severity: e.target.value})}
          className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white text-sm">
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <button onClick={handleAdd} className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-4 py-2 text-sm font-medium">
          + Create Alert
        </button>
      </div>
      <div className="space-y-3">
        {alerts.map(a => (
          <div key={a.id} className="bg-[#1e293b] border border-[#334155] rounded-xl p-4 flex items-center gap-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${severityColor(a.severity)}`}>{a.severity}</span>
            <div className="flex-1">
              <p className="text-white text-sm">{a.message}</p>
              <p className="text-slate-500 text-xs mt-0.5">{a.machine_id} · {a.type} · {new Date(a.created_at).toLocaleString()}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${a.resolved ? 'bg-emerald-600/20 text-emerald-400' : 'bg-slate-600/20 text-slate-400'}`}>
              {a.resolved ? 'Resolved' : 'Open'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}