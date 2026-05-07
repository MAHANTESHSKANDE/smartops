import { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', department: '', shift: 'Morning', status: 'active' });

  const load = () => api.get('/employees').then(r => setEmployees(r.data));
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    await api.post('/employees', form);
    toast.success('Employee added!');
    load();
    setForm({ name: '', department: '', shift: 'Morning', status: 'active' });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Employees</h1>
      <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
          className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500" />
        <input placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})}
          className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500" />
        <select value={form.shift} onChange={e => setForm({...form, shift: e.target.value})}
          className="bg-[#0f172a] border border-[#334155] rounded-lg px-3 py-2 text-white text-sm focus:outline-none">
          <option>Morning</option><option>Evening</option><option>Night</option>
        </select>
        <button onClick={handleAdd} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium">
          + Add Employee
        </button>
      </div>
      <div className="bg-[#1e293b] border border-[#334155] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#0f172a] text-slate-400">
            <tr>
              {['Name', 'Department', 'Shift', 'Status'].map(h => (
                <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.id} className="border-t border-[#334155] hover:bg-[#334155]/30">
                <td className="px-5 py-3 text-white font-medium">{e.name}</td>
                <td className="px-5 py-3 text-slate-300">{e.department}</td>
                <td className="px-5 py-3 text-slate-300">{e.shift}</td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${e.status === 'active' ? 'bg-emerald-600/20 text-emerald-400' : 'bg-amber-600/20 text-amber-400'}`}>
                    {e.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}