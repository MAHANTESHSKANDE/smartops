const statusColors = {
  running: 'bg-emerald-500',
  idle: 'bg-slate-400',
  warning: 'bg-amber-400',
  error: 'bg-red-500',
};

export default function MachineCard({ machine }) {
  return (
    <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-5">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-white">{machine.name}</h3>
        <span className={`text-xs px-2 py-1 rounded-full text-white ${statusColors[machine.status] || 'bg-slate-500'}`}>
          {machine.status}
        </span>
      </div>
      <p className="text-slate-400 text-sm mb-3">📍 {machine.location}</p>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="bg-[#0f172a] rounded-lg p-2">
          <p className="text-slate-500 text-xs">Temperature</p>
          <p className="text-orange-400 font-bold">{machine.temperature}°C</p>
        </div>
        <div className="bg-[#0f172a] rounded-lg p-2">
          <p className="text-slate-500 text-xs">Vibration</p>
          <p className="text-blue-400 font-bold">{machine.vibration} Hz</p>
        </div>
      </div>
    </div>
  );
}