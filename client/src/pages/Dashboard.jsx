import { useEffect, useState } from 'react';
import { Cpu, Users, Package, Bell } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import StatCard from '../components/StatCard';
import MachineCard from '../components/MachineCard';
import { useSocket } from '../hooks/useSocket';
import api from '../services/api';

export default function Dashboard() {
  const [machines, setMachines] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [chartData, setChartData] = useState([]);
  const { machineUpdate } = useSocket();

  useEffect(() => {
    api.get('/machines').then(r => setMachines(r.data));
    api.get('/alerts').then(r => setAlerts(r.data));
    api.get('/employees').then(r => setEmployees(r.data));
  }, []);

  useEffect(() => {
    if (machineUpdate) {
      setChartData(prev => [...prev.slice(-10), {
        time: new Date(machineUpdate.timestamp).toLocaleTimeString(),
        temp: parseFloat(machineUpdate.temperature),
        vib: parseFloat(machineUpdate.vibration),
      }]);
    }
  }, [machineUpdate]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Operations Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Machines" value={machines.length} icon={Cpu} color="bg-indigo-600/20 text-indigo-400" />
        <StatCard title="Active Employees" value={employees.filter(e=>e.status==='active').length} icon={Users} color="bg-emerald-600/20 text-emerald-400" />
        <StatCard title="Active Alerts" value={alerts.filter(a=>!a.resolved).length} icon={Bell} color="bg-red-600/20 text-red-400" sub="Unresolved" />
        <StatCard title="Machines Running" value={machines.filter(m=>m.status==='running').length} icon={Cpu} color="bg-amber-600/20 text-amber-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-5">
          <h2 className="font-semibold text-white mb-4">🔴 Live Machine Telemetry</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
              <Line type="monotone" dataKey="temp" stroke="#f97316" strokeWidth={2} dot={false} name="Temp °C" />
              <Line type="monotone" dataKey="vib" stroke="#6366f1" strokeWidth={2} dot={false} name="Vibration Hz" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-5">
          <h2 className="font-semibold text-white mb-4">⚠️ Recent Alerts</h2>
          <div className="space-y-3 max-h-52 overflow-y-auto">
            {alerts.slice(0, 8).map((a) => (
              <div key={a.id} className="flex items-start gap-3 bg-[#0f172a] rounded-lg p-3">
                <span className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${a.severity === 'high' ? 'bg-red-500' : a.severity === 'medium' ? 'bg-amber-400' : 'bg-blue-400'}`} />
                <div>
                  <p className="text-sm text-white">{a.message}</p>
                  <p className="text-xs text-slate-500">{a.machine_id} · {new Date(a.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {alerts.length === 0 && <p className="text-slate-500 text-sm">No alerts</p>}
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-semibold text-white mb-4">🏭 Machine Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {machines.map(m => <MachineCard key={m.id} machine={m} />)}
        </div>
      </div>
    </div>
  );
}