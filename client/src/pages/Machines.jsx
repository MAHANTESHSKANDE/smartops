import { useEffect, useState } from 'react';
import api from '../services/api';
import MachineCard from '../components/MachineCard';
import { useSocket } from '../hooks/useSocket';

export default function Machines() {
  const [machines, setMachines] = useState([]);
  const { machineUpdate } = useSocket();

  useEffect(() => { api.get('/machines').then(r => setMachines(r.data)); }, []);

  useEffect(() => {
    if (machineUpdate) {
      setMachines(prev => prev.map(m =>
        m.id === machineUpdate.machineId
          ? { ...m, status: machineUpdate.status, temperature: machineUpdate.temperature, vibration: machineUpdate.vibration }
          : m
      ));
    }
  }, [machineUpdate]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Machine Monitor</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {machines.map(m => <MachineCard key={m.id} machine={m} />)}
      </div>
    </div>
  );
}